import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { MessageCircle, Send, User, Calendar } from "lucide-react";
import { toast } from "sonner";

const Support = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    {
      id: 1,
      text: "This PDF editor is amazing! So easy to use and completely free. The client-side processing is a huge plus for privacy.",
      author: "Anonymous User",
      date: "2025-01-10",
      likes: 12
    },
    {
      id: 2,
      text: "Would love to see handwriting recognition feature added. That would make this tool perfect for my workflow.",
      author: "PDF Lover",
      date: "2025-01-12",
      likes: 8
    },
    {
      id: 3,
      text: "The signature feature works great! Finally a PDF tool that doesn't require registration or uploading files.",
      author: "Document Pro",
      date: "2025-01-14",
      likes: 15
    }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please enter your comment before submitting.");
      return;
    }

    setIsSubmitting(true);

    // Simulate adding a new comment
    setTimeout(() => {
      const newComment = {
        id: comments.length + 1,
        text: comment,
        author: "Anonymous",
        date: new Date().toISOString().split('T')[0],
        likes: 0
      };

      setComments([newComment, ...comments]);
      setComment("");
      setIsSubmitting(false);
      toast.success("Your comment has been posted successfully!");
    }, 800);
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

      {/* Comment Form Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Share Your Feedback
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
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
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Community Feedback
            </h2>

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
                          {comment.date}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-3">
                        {comment.text}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                          <span>👍</span>
                          <span>{comment.likes}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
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
                  Yes, all comments are completely anonymous. We don't collect any personal information
                  when you post a comment. Your privacy is important to us.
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
                  How can I report a bug or issue?
                </h3>
                <p className="text-muted-foreground">
                  You can report bugs or issues through this community feedback section.
                  Please provide as much detail as possible about the issue you're experiencing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Share your experiences, suggest new features, and connect with other users.
            </p>
            <Button asChild>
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