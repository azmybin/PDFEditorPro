import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Trash2, Reply, Edit, LogOut, Eye, EyeOff } from "lucide-react";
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
  replies?: Reply[];
}

interface CommentsResponse {
  comments: Comment[];
  total: number;
  page: number;
  hasMore: boolean;
}

const AdminComments = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [totalComments, setTotalComments] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [replyText, setReplyText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('admin_token');
    if (storedToken) {
      setAdminToken(storedToken);
      setIsAuthenticated(true);
      fetchComments(1, storedToken);
    }
  }, []);

  const handleLogin = () => {
    if (!adminToken.trim()) {
      toast.error("Please enter the admin token");
      return;
    }
    localStorage.setItem('admin_token', adminToken);
    setIsAuthenticated(true);
    fetchComments(1, adminToken);
    toast.success("Logged in successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setAdminToken("");
    setIsAuthenticated(false);
    setComments([]);
    toast.success("Logged out successfully");
  };

  const fetchComments = async (pageNum: number, token: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/support?page=${pageNum}&limit=10`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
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
      } else {
        toast.error("Failed to fetch comments. Check your admin token.");
      }
    } catch (error) {
      console.error("Failed to fetch comments:", error);
      toast.error("Failed to load comments");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReply = async () => {
    if (!replyText.trim() || !selectedComment) {
      toast.error("Please enter a reply");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/support", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          commentId: selectedComment.id,
          action: 'reply',
          text: replyText
        })
      });

      if (response.ok) {
        const updatedComment = await response.json();
        setComments(prev => prev.map(c =>
          c.id === selectedComment.id ? updatedComment : c
        ));
        setReplyText("");
        setReplyDialogOpen(false);
        toast.success("Reply posted successfully!");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to post reply");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedComment) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/support", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          commentId: selectedComment.id
        })
      });

      if (response.ok) {
        setComments(prev => prev.filter(c => c.id !== selectedComment.id));
        setTotalComments(prev => prev - 1);
        setDeleteDialogOpen(false);
        toast.success("Comment deleted successfully!");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to delete comment");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openReplyDialog = (comment: Comment) => {
    setSelectedComment(comment);
    setReplyText("");
    setReplyDialogOpen(true);
  };

  const openDeleteDialog = (comment: Comment) => {
    setSelectedComment(comment);
    setDeleteDialogOpen(true);
  };

  const loadMore = () => {
    fetchComments(page + 1, adminToken);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Admin Access</CardTitle>
            <CardDescription>
              Enter your admin token to manage comments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Admin Token"
                value={adminToken}
                onChange={(e) => setAdminToken(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button onClick={handleLogin} className="w-full">
              Login
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="w-full"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Comment Management
            </h1>
            <p className="text-muted-foreground">
              Manage and reply to user comments ({totalComments} total)
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => navigate('/support')}
            >
              <Eye className="h-4 w-4 mr-2" />
              View Public Page
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Comments List */}
        <div className="space-y-4">
          {isLoading && comments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading comments...</p>
            </div>
          ) : comments.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No comments yet
              </CardContent>
            </Card>
          ) : (
            comments.map((comment) => (
              <Card key={comment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{comment.author}</CardTitle>
                      <CardDescription>
                        {formatDate(comment.date)} • {comment.likes} likes
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openReplyDialog(comment)}
                      >
                        <Reply className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => openDeleteDialog(comment)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {comment.text}
                  </p>
                  
                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-4 ml-4 space-y-3 border-l-2 border-primary/20 pl-4">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="text-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-foreground flex items-center gap-1">
                              <EyeOff className="h-3 w-3" />
                              PDFEdit Pro Team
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
                </CardContent>
              </Card>
            ))
          )}

          {hasMore && (
            <div className="text-center pt-4">
              <Button
                onClick={loadMore}
                variant="outline"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Load More"}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Reply Dialog */}
      <Dialog open={replyDialogOpen} onOpenChange={setReplyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reply to Comment</DialogTitle>
            <DialogDescription>
              Your reply will be visible to everyone on the public page.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedComment && (
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Original comment:</p>
                <p className="text-sm">{selectedComment.text}</p>
              </div>
            )}
            <Textarea
              placeholder="Type your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={4}
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setReplyDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleReply}
              disabled={isSubmitting || !replyText.trim()}
            >
              {isSubmitting ? "Posting..." : "Post Reply"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Comment</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this comment? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedComment && (
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Comment by {selectedComment.author}:</p>
              <p className="text-sm">{selectedComment.text}</p>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Deleting..." : "Delete Comment"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminComments;
