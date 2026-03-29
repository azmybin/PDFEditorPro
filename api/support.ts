import { Redis } from '@upstash/redis';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Initialize Redis client
const kv = Redis.fromEnv();

export interface Reply {
  id: string;
  text: string;
  date: string;
  isAuthor: boolean;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  date: string;
  likes: number;
  likedBy?: string[];
  replies?: Reply[];
}

// Verify admin token
function verifyAdmin(req: VercelRequest): boolean {
  const authHeader = req.headers.authorization;
  const adminToken = process.env.ADMIN_SECRET_TOKEN;
  
  if (!adminToken) return false;
  return authHeader === `Bearer ${adminToken}`;
}

// Send Telegram notification
async function sendTelegramNotification(comment: Comment) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  console.log('Telegram config check:', {
    hasToken: !!botToken,
    hasChatId: !!chatId,
    tokenLength: botToken?.length || 0,
    chatIdValue: chatId || 'undefined'
  });

  if (!botToken || !chatId) {
    console.error('Telegram NOT configured - missing credentials');
    return;
  }

  const message = `
📬 *New Comment on PDFEdit Pro!*

*Author:* ${comment.author}
*Date:* ${new Date(comment.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })}

*Comment:*
${comment.text}

---
Manage: https://freepdfeditorpro.vercel.app/admin/comments
`.trim();

  console.log('Sending Telegram message to chat:', chatId);

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    console.log('Telegram API URL:', url.replace(botToken, '***'));
    
    // Create abort controller for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown',
      }),
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);

    console.log('Telegram API response status:', response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error('Telegram API error:', error);
    } else {
      const result = await response.json();
      console.log('Telegram notification sent successfully:', result);
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.error('Telegram notification timed out after 5 seconds');
    } else {
      console.error('Failed to send Telegram notification:', error);
    }
  }
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // GET - Fetch comments with pagination
  if (req.method === 'GET') {
    try {
      const { page = '1', limit = '10' } = req.query;
      const pageNum = parseInt(page as string);
      const limitNum = parseInt(limit as string);
      
      const comments = await kv.get<Comment[]>('comments') || [];
      
      // Sort by date (newest first)
      const sortedComments = comments.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      
      // Paginate
      const startIndex = (pageNum - 1) * limitNum;
      const endIndex = startIndex + limitNum;
      const paginatedComments = sortedComments.slice(startIndex, endIndex);
      
      return res.status(200).json({
        comments: paginatedComments,
        total: sortedComments.length,
        page: pageNum,
        hasMore: endIndex < sortedComments.length
      });
    } catch (error) {
      console.error('Error fetching comments:', error);
      return res.status(500).json({ error: 'Failed to fetch comments' });
    }
  }

  // POST - Add a new comment
  if (req.method === 'POST') {
    try {
      const { text, author } = req.body;

      if (!text || !text.trim()) {
        return res.status(400).json({ error: 'Comment text is required' });
      }

      // Simple profanity filter
      const profanityFilter = /(shit|fuck|bitch|asshole|damn)/gi;
      if (profanityFilter.test(text)) {
        return res.status(400).json({ error: 'Please keep comments respectful' });
      }

      const comments = await kv.get<Comment[]>('comments') || [];
      
      const newComment: Comment = {
        id: `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        text: text.trim(),
        author: author?.trim() || 'Anonymous',
        date: new Date().toISOString(),
        likes: 0,
        likedBy: [],
        replies: []
      };

      await kv.set('comments', [newComment, ...comments]);

      console.log('Comment saved, sending Telegram notification...');

      // Send Telegram notification (await to ensure it completes)
      await sendTelegramNotification(newComment);

      console.log('Comment posted successfully, response sent to client');

      return res.status(201).json(newComment);
    } catch (error) {
      console.error('Error adding comment:', error);
      return res.status(500).json({ error: 'Failed to add comment' });
    }
  }

  // PUT - Update comment (like, reply, or edit)
  if (req.method === 'PUT') {
    if (!verifyAdmin(req) && req.body.action !== 'like') {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const { commentId, action, text, userId } = req.body;
      const comments = await kv.get<Comment[]>('comments') || [];
      const commentIndex = comments.findIndex(c => c.id === commentId);

      if (commentIndex === -1) {
        return res.status(404).json({ error: 'Comment not found' });
      }

      const comment = comments[commentIndex];

      switch (action) {
        case 'like': {
          const likedBy = comment.likedBy || [];
          const isUnlike = likedBy.includes(userId || 'anonymous');
          
          if (isUnlike) {
            comment.likes = Math.max(0, comment.likes - 1);
            comment.likedBy = likedBy.filter(id => id !== userId);
          } else {
            comment.likes += 1;
            comment.likedBy = [...likedBy, userId || 'anonymous'];
          }
          break;
        }

        case 'reply': {
          if (!verifyAdmin(req)) {
            return res.status(401).json({ error: 'Only admin can reply' });
          }
          if (!text) {
            return res.status(400).json({ error: 'Reply text required' });
          }
          
          const reply: Reply = {
            id: `reply_${Date.now()}`,
            text: text.trim(),
            date: new Date().toISOString(),
            isAuthor: true
          };
          
          comment.replies = [...(comment.replies || []), reply];
          break;
        }

        case 'edit': {
          if (!verifyAdmin(req)) {
            return res.status(401).json({ error: 'Only admin can edit' });
          }
          comment.text = text.trim();
          break;
        }

        default:
          return res.status(400).json({ error: 'Invalid action' });
      }

      comments[commentIndex] = comment;
      await kv.set('comments', comments);

      return res.status(200).json(comment);
    } catch (error) {
      console.error('Error updating comment:', error);
      return res.status(500).json({ error: 'Failed to update comment' });
    }
  }

  // DELETE - Remove a comment
  if (req.method === 'DELETE') {
    if (!verifyAdmin(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const { commentId } = req.body;
      const comments = await kv.get<Comment[]>('comments') || [];
      const filteredComments = comments.filter(c => c.id !== commentId);

      if (comments.length === filteredComments.length) {
        return res.status(404).json({ error: 'Comment not found' });
      }

      await kv.set('comments', filteredComments);
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error deleting comment:', error);
      return res.status(500).json({ error: 'Failed to delete comment' });
    }
  }

  // Method not allowed
  res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
