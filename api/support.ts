import { Redis } from '@upstash/redis';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Initialize Redis client
const kv = Redis.fromEnv();

export interface Comment {
  id: string;
  text: string;
  author: string;
  date: string;
  likes: number;
}

// GET - Fetch all comments
export async function GET(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const comments = await kv.get<Comment[]>('comments') || [];
    // Sort by date (newest first)
    const sortedComments = comments.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return res.status(200).json(sortedComments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    return res.status(500).json({ error: 'Failed to fetch comments' });
  }
}

// POST - Add a new comment
export async function POST(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, author } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Comment text is required' });
    }

    // Simple profanity filter (basic implementation)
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
      likes: 0
    };

    await kv.set('comments', [newComment, ...comments]);

    return res.status(201).json(newComment);
  } catch (error) {
    console.error('Error adding comment:', error);
    return res.status(500).json({ error: 'Failed to add comment' });
  }
}

// Handle preflight requests
export async function OPTIONS(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return res.status(200).end();
}
