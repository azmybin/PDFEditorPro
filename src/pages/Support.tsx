import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { MessageCircle, Send, User, Calendar, Mail, ThumbsUp, Reply as ReplyIcon } from "lucide-react";
import { toast } from "sonner";

interface Reply {
  id: string;
  text: string;
  date: string;
  isAuthor: boolean;
}

interface Comment {
  id: string;
  text: string;
  author: string;
  date: string;
  likes: number;
  likedBy?: string[];
  replies?: Reply[];
}

interface CommentsResponse {
  comments: Comment[];
  total: number;
  page: number;
  hasMore: boolean;
}

const Support = () => {
  const [comment, setComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [totalComments, setTotalComments] = useState(0);

  // Generate a unique user ID for tracking likes
  const [userId, setUserId] = useState<string>("");

  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || "your-email@example.com";

  useEffect(() => {
    // Generate or retrieve user ID for likes
    let storedUserId = localStorage.getItem('pdf_editor_user_id');
    if (!storedUserId) {
      storedUserId = `user_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('pdf_editor_user_id', storedUserId);
    }
    setUserId(storedUserId);
    
    fetchComments(1);
  }, []);

  const fetchComments = async (pageNum: number) => {
    try {
      const response = await fetch(`/api/support?page=${pageNum}&limit=10`);
      if (response.ok) {
        const data: CommentsResponse = await response.json();
        if (pageNum === 1) {
          setComments(data.comments);
        } else {
          setComments(prev => [...prev, ...data.comments]);
        }
        setHasMore(data.hasMore);
        setTotalComments(data.total);
        setPage(data.page);
      }
    } catch (error) {
      console.error("Failed to fetch comments:", error);
      toast.error("Failed to load comments");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please enter your comment before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text: comment, 
          author: authorName.trim() || "Anonymous" 
        })
      });

      if (response.ok) {
        const newComment = await response.json();
        setComments(prev => [newComment, ...prev]);
        setTotalComments(prev => prev + 1);
        setComment("");
        setAuthorName("");
        toast.success("Your comment has been posted successfully!");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to post comment. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (commentId: string, currentLikes: number) => {
    try {
      const response = await fetch("/api/support", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          commentId, 
          action: 'like',
          userId 
        })
      });

      if (response.ok) {
        const updatedComment = await response.json();
        setComments(prev => prev.map(c => 
          c.id === commentId ? updatedComment : c
        ));
      }
    } catch (error) {
      console.error("Failed to like comment:", error);
    }
  };

  const loadMore = () => {
    fetchComments(page + 1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <Layout
      title="Support & Feedback | PDFEdit Pro"
      description="Share your feedback, suggestions, and experiences with PDFEdit Pro. Join the community discussion."
      keywords="PDF editor feedback, PDF tool comments, PDF editor community, PDF editor suggestions"
    >
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <MessageCircle className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
              Support & Community
            </h1>
            <p className="text-xl text-muted-foreground">
              Share your thoughts, suggestions, and experiences with our PDF editing tools.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Directly Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-3">
                Need Direct Support?
              </h2>
              <p className="text-muted-foreground mb-6">
                Have a bug report, privacy concern, or business inquiry? 
                Contact me directly via email.
              </p>
              <Button asChild variant="default">
                <a href={`mailto:${supportEmail}?subject=PDFEdit Pro Support&body=Hi,%0A%0AI'm contacting you about PDFEdit Pro...`}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Comment Form Section */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Share Your Feedback
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="author" className="block text-sm font-medium text-foreground mb-2">
                    Name (Optional)
                  </label>
                  <Input
                    id="author"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Your name or nickname"
                  />
                </div>

                <div>
                  <label htmlFor="comment" className="block text-sm font-medium text-foreground mb-2">
                    Your Comment or Suggestion
                  </label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts about our PDF editor, suggest new features, or tell us how you're using the tool..."
                    rows={5}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span>Posting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Post Comment
                    </>
                  )}
                </Button>
              </form>
            </div>

            <div className="mt-8 bg-secondary/30 border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Community Guidelines
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Be respectful and constructive in your comments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Share your experiences and suggestions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Report bugs or issues you've encountered</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Request new features or improvements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>No spam or promotional content</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground mb-2 text-center">
              Community Feedback
            </h2>
            {totalComments > 0 && (
              <p className="text-center text-muted-foreground mb-8">
                {totalComments} comment{totalComments !== 1 ? 's' : ''} shared
              </p>
            )}

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading comments...</p>
              </div>
            ) : comments.length === 0 ? (
              <div className="text-center py-12 bg-secondary/30 rounded-2xl border border-border">
                <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No comments yet. Be the first to share your thoughts!</p>
              </div>
            ) : (
              <>
                <div className="space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="bg-card border border-border rounded-xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-foreground">{comment.author}</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(comment.date)}
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-3">
                            {comment.text}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <button 
                              className="flex items-center gap-1 hover:text-foreground transition-colors"
                              onClick={() => handleLike(comment.id, comment.likes)}
                            >
                              <ThumbsUp className="h-4 w-4" />
                              <span>{comment.likes}</span>
                              <span className="text-muted-foreground">likes</span>
                            </button>
                            <button 
                              className="flex items-center gap-1 hover:text-foreground transition-colors text-muted-foreground"
                              onClick={() => {
                                toast.info("Admin replies coming soon!");
                              }}
                            >
                              <ReplyIcon className="h-4 w-4" />
                              <span>Reply</span>
                            </button>
                          </div>
                          
                          {/* Replies */}
                          {comment.replies && comment.replies.length > 0 && (
                            <div className="mt-4 ml-4 space-y-3 border-l-2 border-primary/20 pl-4">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="text-sm">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium text-foreground">
                                      {reply.isAuthor ? 'PDFEdit Pro Team' : 'User'}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      {formatDate(reply.date)}
                                    </span>
                                  </div>
                                  <p className="text-muted-foreground">{reply.text}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-8 text-center">
                    <Button
                      onClick={loadMore}
                      variant="outline"
                      size="lg"
                    >
                      Load More Comments
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  Is my comment truly anonymous?
                </h3>
                <p className="text-muted-foreground">
                  Yes, you can choose to remain anonymous by not entering a name. 
                  We don't collect any personal information when you post a comment.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  How do you use the feedback from this community?
                </h3>
                <p className="text-muted-foreground">
                  We regularly review all community feedback to improve our PDF editing tools.
                  Feature requests and suggestions are considered for future updates.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  How can I report a bug or sensitive issue?
                </h3>
                <p className="text-muted-foreground">
                  For bugs or sensitive issues, please contact us directly via email 
                  using the "Send Email" button above. This ensures your report 
                  gets immediate attention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Share your experiences, suggest new features, and connect with other users.
            </p>
            <Button asChild size="lg">
              <a href="#comment-form">
                Share Your Feedback
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Support;
