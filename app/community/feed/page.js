'use client'

import { useState, useEffect } from 'react';
import { Search, Users, FileText, MessageCircle, Heart, Paperclip, Link, Send, Image, Calendar, ArrowLeft, MessageSquare } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import { useVoiceControl } from '@/context/VoiceControlContext';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

const samplePosts = [
  {
    id: 1,
    author: {
      name: "Priya Sharma",
      location: "Mumbai, Maharashtra",
      avatar: "PS",
      date: "1/15/2024"
    },
    content: `Just completed my first week at the tech startup internship! The mentorship here is incredible. Special thanks to the PM Internship Scheme for this amazing opportunity. Here are 3 key things I learned:

1. Always ask questions - no question is too small
2. Document your learning journey  
3. Network with fellow interns

Feeling grateful and excited for the weeks ahead! 🚀`,
    attachment: {
      type: "link",
      title: "Startup Internship Survival Guide",
      url: "#"
    },
    engagement: {
      likes: 24,
      comments: 8,
      shares: 3
    },
    category: "experiences"
  },
  {
    id: 2,
    author: {
      name: "Rahul Kumar",
      location: "Delhi, NCR",
      avatar: "RK",
      date: "1/14/2024"
    },
    content: `Quick tip for all interns: Don't be afraid to make mistakes! My mentor told me that mistakes are just learning opportunities in disguise. 

Yesterday I accidentally sent an email to the wrong client, but instead of panicking, I immediately informed my supervisor. They appreciated my honesty and helped me draft a proper follow-up email.

Moral of the story: Own your mistakes and learn from them! 💪`,
    engagement: {
      likes: 18,
      comments: 12,
      shares: 5
    },
    category: "tips"
  },
  {
    id: 3,
    author: {
      name: "Anita Patel",
      location: "Bangalore, Karnataka",
      avatar: "AP",
      date: "1/13/2024"
    },
    content: `Has anyone here done an internship in data science? I'm starting mine next week and would love some advice on:

- What tools should I familiarize myself with?
- How to make the most of the learning experience?
- Any common pitfalls to avoid?

Thanks in advance! 🙏`,
    engagement: {
      likes: 15,
      comments: 23,
      shares: 2
    },
    category: "questions"
  }
];

export default function CommunityFeed() {
  const { speak, processVoiceCommand } = useVoiceControl();
  const { t } = useTranslation();
  const { theme } = useDaisyTheme();
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [postContent, setPostContent] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [posts, setPosts] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [replyText, setReplyText] = useState({});
  const [showReplyForm, setShowReplyForm] = useState({});

  const categories = [
    { id: 'all', label: 'All Posts', count: 156, active: true },
    { id: 'experiences', label: 'Experiences', count: 78 },
    { id: 'tips', label: 'Tips & Advice', count: 45 },
    { id: 'questions', label: 'Questions', count: 23 },
    { id: 'success', label: 'Success Stories', count: 10 }
  ];

  // Initialize posts with sample data on mount
  useEffect(() => {
    setMounted(true);
    setPosts(samplePosts);
  }, []);

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return null;
  }

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleLikePost = (postId) => {
    setLikedPosts(prev => {
      const newLikedPosts = new Set(prev);
      if (newLikedPosts.has(postId)) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }
      return newLikedPosts;
    });

    // Update the post's like count
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              engagement: { 
                ...post.engagement, 
                likes: likedPosts.has(postId) 
                  ? post.engagement.likes - 1 
                  : post.engagement.likes + 1 
              } 
            }
          : post
      )
    );
  };

  const handleReplyToggle = (postId) => {
    setShowReplyForm(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleReplySubmit = (postId, e) => {
    e.preventDefault();
    const replyContent = replyText[postId];
    
    if (replyContent && replyContent.trim()) {
      // Create new reply object
      const newReply = {
        id: Date.now(),
        author: {
          name: "You",
          avatar: "Y"
        },
        content: replyContent,
        date: new Date().toLocaleDateString()
      };

      // Add reply to the post
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                replies: [...(post.replies || []), newReply],
                engagement: { 
                  ...post.engagement, 
                  comments: (post.engagement.comments || 0) + 1 
                } 
              }
            : post
        )
      );

      // Clear reply text and close form
      setReplyText(prev => ({ ...prev, [postId]: '' }));
      setShowReplyForm(prev => ({ ...prev, [postId]: false }));
    }
  };

  const handleReplyTextChange = (postId, text) => {
    setReplyText(prev => ({ ...prev, [postId]: text }));
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (postContent.trim()) {
      // Create new post object
      const newPost = {
        id: Date.now(), // Simple ID generation
        author: {
          name: "You",
          location: "Your Location",
          avatar: "Y",
          date: new Date().toLocaleDateString()
        },
        content: postContent,
        engagement: {
          likes: 0,
          comments: 0,
          shares: 0
        },
        category: "experiences" // Default category
      };

      // Add new post to the beginning of the posts array
      setPosts(prevPosts => [newPost, ...prevPosts]);
      
      // Show success message
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
      
      // Clear form and close
      setPostContent('');
      setShowPostForm(false);
    }
  };

  return (
    <>
      <style jsx>{`
        .community-container[data-theme="${theme}"] {
          background: hsl(var(--b1));
          color: hsl(var(--bc));
          min-height: 100vh;
        }
        .community-container[data-theme="${theme}"] .bg-base-100 {
          background: hsl(var(--b1)) !important;
        }
        .community-container[data-theme="${theme}"] .bg-base-200 {
          background: hsl(var(--b2)) !important;
        }
        .community-container[data-theme="${theme}"] .bg-base-300 {
          background: hsl(var(--b3)) !important;
        }
        .community-container[data-theme="${theme}"] .text-base-content {
          color: hsl(var(--bc)) !important;
        }
        .community-container[data-theme="${theme}"] .border-base-200 {
          border-color: hsl(var(--b2)) !important;
        }
        .community-container[data-theme="${theme}"] .border-base-300 {
          border-color: hsl(var(--b3)) !important;
        }
        .community-container[data-theme="${theme}"] .text-primary {
          color: hsl(var(--p)) !important;
        }
        .community-container[data-theme="${theme}"] .bg-primary {
          background: hsl(var(--p)) !important;
        }
        .community-container[data-theme="${theme}"] .bg-success {
          background: hsl(var(--su)) !important;
        }
        .community-container[data-theme="${theme}"] .text-success {
          color: hsl(var(--su)) !important;
        }
        .community-container[data-theme="${theme}"] .border-primary {
          border-color: hsl(var(--p)) !important;
        }
        .community-container[data-theme="${theme}"] .hover\\:bg-primary:hover {
          background: hsl(var(--p)) !important;
        }
        .community-container[data-theme="${theme}"] .focus\\:ring-primary:focus {
          --tw-ring-color: hsl(var(--p));
        }
      `}</style>

      <div className="community-container" data-theme={theme}>
        {/* Custom Header with Logo */}
        <div className="bg-base-100 border-b border-base-200">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              {/* Back Button Only */}
              <div className="flex items-center">
                <button 
                  onClick={() => window.location.href = '/community'}
                  className="flex items-center text-base-content opacity-70 hover:opacity-100 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  <span className="text-sm">Back</span>
                </button>
              </div>
              
              {/* Community Header */}
              <div className="flex-1 text-center">
                <h1 className="text-4xl font-bold text-base-content mb-2">Student Community</h1>
                <p className="text-lg text-base-content opacity-70">Connect, share, and grow together</p>
              </div>
              
              {/* Community Stats */}
              <div className="flex space-x-6 text-sm text-base-content opacity-70">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  <span>1,247 members</span>
                </div>
                <div className="flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  <span>156 posts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Search and Filter Section */}
          <div className="mb-8">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-base-content opacity-50 w-5 h-5" />
              <input
                type="text"
                placeholder="Search posts, people, or locations"
                className="input input-bordered w-full pl-12 pr-4 bg-base-100 text-base-content focus:border-primary"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`btn btn-sm rounded-full ${
                    activeCategory === category.id
                      ? 'btn-primary'
                      : 'btn-outline btn-primary'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Success Message */}
          {showSuccessMessage && (
            <div className="alert alert-success mb-6">
              <span>✅ Post shared successfully! Your post has been added to the community feed.</span>
            </div>
          )}

          {/* Post Creation Section */}
          <div className="card bg-base-100 shadow-sm border border-base-200 mb-8">
            <div className="card-body">
              <div className="flex items-start space-x-4">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-12 h-12">
                    <span className="text-sm font-semibold">You</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="mb-4">
                    <h3 className="font-semibold text-base-content mb-1">Share with the community</h3>
                    <p className="text-sm text-base-content opacity-70">Tell others about your internship journey</p>
                  </div>
                  
                  {!showPostForm ? (
                    <button
                      onClick={() => setShowPostForm(true)}
                      className="w-full p-4 border-2 border-dashed border-base-300 rounded-xl text-left text-base-content opacity-60 hover:border-primary hover:text-primary transition-colors bg-base-100"
                    >
                      Share your internship experience, tips, or questions with fellow interns...
                    </button>
                  ) : (
                    <form onSubmit={handlePostSubmit} className="space-y-4">
                      <textarea
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        placeholder="Share your internship experience, tips, or questions with fellow interns..."
                        className="textarea textarea-bordered w-full bg-base-100 text-base-content focus:border-primary"
                        rows={4}
                        maxLength={1000}
                      />
                      <div className="flex justify-between items-center">
                        <div className="flex space-x-4">
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm text-base-content opacity-70 hover:text-primary"
                          >
                            <Image className="w-4 h-4 mr-2" />
                            Image
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm text-base-content opacity-70 hover:text-primary"
                          >
                            <Link className="w-4 h-4 mr-2" />
                            Link
                          </button>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-base-content opacity-60">{postContent.length}/1000</span>
                          <button
                            type="button"
                            onClick={() => setShowPostForm(false)}
                            className="btn btn-ghost btn-sm"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={!postContent.trim()}
                            className="btn btn-primary btn-sm"
                          >
                            Share Post
                            <Send className="w-4 h-4 ml-2" />
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Community Feed */}
          <div className="space-y-6">
            {posts
              .filter(post => activeCategory === 'all' || post.category === activeCategory)
              .map((post) => (
              <div key={post.id} className="card bg-base-100 shadow-sm border border-base-200">
                <div className="card-body">
                  {/* Post Header */}
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="avatar placeholder">
                      <div className="bg-primary text-primary-content rounded-full w-12 h-12">
                        <span className="text-sm font-semibold">{post.author.avatar}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-base-content">{post.author.name}</h3>
                      </div>
                      <div className="flex items-center text-sm text-base-content opacity-60">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.author.date}
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <p className="text-base-content leading-relaxed whitespace-pre-line">{post.content}</p>
                  </div>

                  {/* Attachment */}
                  {post.attachment && (
                    <div className="mb-4">
                      <a
                        href={post.attachment.url}
                        className="btn btn-outline btn-primary btn-sm"
                      >
                        <Link className="w-4 h-4 mr-2" />
                        {post.attachment.title}
                      </a>
                    </div>
                  )}

                  {/* Engagement Metrics */}
                  <div className="flex items-center space-x-6 pt-4 border-t border-base-200">
                    <button 
                      onClick={() => handleLikePost(post.id)}
                      className={`btn btn-ghost btn-sm ${
                        likedPosts.has(post.id) 
                          ? 'text-error' 
                          : 'text-base-content opacity-70 hover:text-error'
                      }`}
                    >
                      <Heart 
                        className={`w-4 h-4 mr-2 ${
                          likedPosts.has(post.id) ? 'fill-current' : ''
                        }`} 
                      />
                      <span>{post.engagement.likes}</span>
                    </button>
                    
                    <button 
                      onClick={() => handleReplyToggle(post.id)}
                      className="btn btn-ghost btn-sm text-base-content opacity-70 hover:text-info"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      <span>Reply</span>
                    </button>
                  </div>

                  {/* Reply Form */}
                  {showReplyForm[post.id] && (
                    <div className="mt-4 p-4 bg-base-200 rounded-lg">
                      <form onSubmit={(e) => handleReplySubmit(post.id, e)} className="space-y-3">
                        <textarea
                          value={replyText[post.id] || ''}
                          onChange={(e) => handleReplyTextChange(post.id, e.target.value)}
                          placeholder="Write a reply..."
                          className="textarea textarea-bordered w-full bg-base-100 text-base-content focus:border-primary"
                          rows={3}
                        />
                        <div className="flex justify-end space-x-3">
                          <button
                            type="button"
                            onClick={() => handleReplyToggle(post.id)}
                            className="btn btn-ghost btn-sm"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={!replyText[post.id]?.trim()}
                            className="btn btn-primary btn-sm"
                          >
                            Reply
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Replies Section */}
                  {post.replies && post.replies.length > 0 && (
                    <div className="mt-4 space-y-3">
                      <div className="text-sm font-medium text-base-content opacity-80 mb-2">
                        {post.replies.length} {post.replies.length === 1 ? 'Reply' : 'Replies'}
                      </div>
                      {post.replies.map((reply) => (
                        <div key={reply.id} className="flex space-x-3 p-3 bg-base-200 rounded-lg">
                          <div className="avatar placeholder">
                            <div className="bg-info text-info-content rounded-full w-8 h-8">
                              <span className="text-xs font-semibold">{reply.author.avatar}</span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-base-content text-sm">{reply.author.name}</span>
                              <span className="text-base-content opacity-50 text-xs">{reply.date}</span>
                            </div>
                            <p className="text-base-content text-sm">{reply.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-8">
            <button className="btn btn-primary btn-wide">
              Load More Posts
            </button>
          </div>
        </div>
      </div>
    </>
  );
}