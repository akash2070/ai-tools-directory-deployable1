import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, ThumbsUp, ThumbsDown, Flag, Reply } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  replies?: Comment[];
}

interface CommentsSectionProps {
  toolId: number;
  toolName: string;
}

export default function CommentsSection({ toolId, toolName }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "Alex K.",
      content: "Great tool! I've been using it for my development projects and it saves me hours of work every day.",
      timestamp: "2 hours ago",
      likes: 12,
      dislikes: 1,
      replies: [
        {
          id: 2,
          author: "Sarah M.",
          content: "Totally agree! The daily limit is reasonable too.",
          timestamp: "1 hour ago",
          likes: 5,
          dislikes: 0
        }
      ]
    },
    {
      id: 3,
      author: "Mike R.",
      content: "The pricing model is fair and the free tier is generous enough for small projects.",
      timestamp: "5 hours ago",
      likes: 8,
      dislikes: 0
    },
    {
      id: 4,
      author: "Lisa P.",
      content: "Interface could be more intuitive, but the results are excellent. Worth the learning curve.",
      timestamp: "1 day ago",
      likes: 6,
      dislikes: 2
    }
  ]);

  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyContent, setReplyContent] = useState("");

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !authorName.trim()) return;

    const comment: Comment = {
      id: Date.now(),
      author: authorName,
      content: newComment,
      timestamp: "Just now",
      likes: 0,
      dislikes: 0
    };

    setComments([comment, ...comments]);
    setNewComment("");
    setAuthorName("");
    
    trackEvent('comment_submitted', 'engagement', toolName);
  };

  const handleSubmitReply = (parentId: number) => {
    if (!replyContent.trim() || !authorName.trim()) return;

    const reply: Comment = {
      id: Date.now(),
      author: authorName,
      content: replyContent,
      timestamp: "Just now",
      likes: 0,
      dislikes: 0
    };

    setComments(comments.map(comment => {
      if (comment.id === parentId) {
        return {
          ...comment,
          replies: [...(comment.replies || []), reply]
        };
      }
      return comment;
    }));

    setReplyContent("");
    setReplyingTo(null);
    
    trackEvent('reply_submitted', 'engagement', toolName);
  };

  const handleLike = (commentId: number, isReply = false, parentId?: number) => {
    if (isReply && parentId) {
      setComments(comments.map(comment => {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: comment.replies?.map(reply => 
              reply.id === commentId 
                ? { ...reply, likes: reply.likes + 1 }
                : reply
            )
          };
        }
        return comment;
      }));
    } else {
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      ));
    }
    
    trackEvent('comment_liked', 'engagement', toolName);
  };

  const renderComment = (comment: Comment, isReply = false, parentId?: number) => (
    <div key={comment.id} className={`${isReply ? 'ml-8 mt-4' : 'mb-6'}`}>
      <Card className="bg-gray-50">
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-medium text-gray-900">{comment.author}</h4>
              <p className="text-xs text-gray-500">{comment.timestamp}</p>
            </div>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
              <Flag className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-gray-700 mb-3">{comment.content}</p>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleLike(comment.id, isReply, parentId)}
              className="text-gray-500 hover:text-green-600"
            >
              <ThumbsUp className="h-4 w-4 mr-1" />
              {comment.likes}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-500 hover:text-red-600"
            >
              <ThumbsDown className="h-4 w-4 mr-1" />
              {comment.dislikes}
            </Button>
            
            {!isReply && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReplyingTo(comment.id)}
                className="text-gray-500 hover:text-blue-600"
              >
                <Reply className="h-4 w-4 mr-1" />
                Reply
              </Button>
            )}
          </div>
          
          {replyingTo === comment.id && (
            <div className="mt-4 space-y-2">
              <Textarea
                placeholder="Write a reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[80px]"
              />
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  onClick={() => handleSubmitReply(comment.id)}
                  disabled={!replyContent.trim() || !authorName.trim()}
                >
                  Reply
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setReplyingTo(null)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      {comment.replies?.map(reply => renderComment(reply, true, comment.id))}
    </div>
  );

  return (
    <div className="mt-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Comments & Reviews ({comments.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Add Comment Form */}
          <form onSubmit={handleSubmitComment} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="author">Your Name</Label>
                <Input
                  id="author"
                  placeholder="Enter your name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="comment">Share your experience with {toolName}</Label>
              <Textarea
                id="comment"
                placeholder="Write your comment or review..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[100px]"
                required
              />
            </div>
            
            <Button 
              type="submit" 
              disabled={!newComment.trim() || !authorName.trim()}
              className="btn-touch"
            >
              Post Comment
            </Button>
          </form>
          
          <Separator />
          
          {/* Comments List */}
          <div className="space-y-4">
            {comments.length > 0 ? (
              comments.map(comment => renderComment(comment))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No comments yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>
          
          {/* Community Guidelines */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Community Guidelines</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Be respectful and constructive in your feedback</li>
              <li>• Share genuine experiences with the tool</li>
              <li>• Avoid spam, promotional content, or inappropriate language</li>
              <li>• Help others by providing useful insights and tips</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}