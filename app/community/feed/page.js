'use client'

import { useState, useEffect } from 'react';
import { Search, Users, FileText, MessageCircle, Heart, Paperclip, Link, Send, Image, Calendar, ArrowLeft, MessageSquare } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import { useVoiceControl } from '@/context/VoiceControlContext';

export default function CommunityFeed() {
  const { speak, processVoiceCommand } = useVoiceControl();
  const { t } = useTranslation();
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

  // Initialize posts with sample data
  useEffect(() => {
    setPosts(samplePosts);
  }, []);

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
    <div className="min-h-screen bg-gray-50">
      {/* Custom Header with Logo */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Back Button Only */}
            <div className="flex items-center">
              <button 
                onClick={() => window.location.href = '/community'}
                className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="text-sm">Back</span>
              </button>
            </div>
            
            {/* Community Header */}
            <div className="flex-1 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Student Community</h1>
              <p className="text-lg text-gray-600">Connect, share, and grow together</p>
            </div>
            
            {/* Community Stats */}
            <div className="flex space-x-6 text-sm text-gray-600">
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
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search posts, people, or locations"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
            ✅ Post shared successfully! Your post has been added to the community feed.
          </div>
        )}

        {/* Post Creation Section */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm border border-gray-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-semibold">
              You
            </div>
            <div className="flex-1">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-1">Share with the community</h3>
                <p className="text-sm text-gray-600">Tell others about your internship journey</p>
              </div>
              
              {!showPostForm ? (
                <button
                  onClick={() => setShowPostForm(true)}
                  className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl text-left text-gray-500 hover:border-green-400 hover:text-green-600 transition-colors"
                >
                  Share your internship experience, tips, or questions with fellow interns...
                </button>
              ) : (
                <form onSubmit={handlePostSubmit} className="space-y-4">
                  <textarea
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="Share your internship experience, tips, or questions with fellow interns..."
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
                    rows={4}
                    maxLength={1000}
                  />
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-4">
                      <button
                        type="button"
                        className="flex items-center px-3 py-2 text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Image className="w-4 h-4 mr-2" />
                        Image
                      </button>
                      <button
                        type="button"
                        className="flex items-center px-3 py-2 text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <Link className="w-4 h-4 mr-2" />
                        Link
                      </button>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-gray-500">{postContent.length}/1000</span>
                      <button
                        type="button"
                        onClick={() => setShowPostForm(false)}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={!postContent.trim()}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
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

        {/* Community Feed */}
        <div className="space-y-6">
          {posts
            .filter(post => activeCategory === 'all' || post.category === activeCategory)
            .map((post) => (
            <div key={post.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              {/* Post Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-semibold">
                  {post.author.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    {post.author.date}
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="mb-4">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line">{post.content}</p>
              </div>

              {/* Attachment */}
              {post.attachment && (
                <div className="mb-4">
                  <a
                    href={post.attachment.url}
                    className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                  >
                    <Link className="w-4 h-4 mr-2" />
                    {post.attachment.title}
                  </a>
                </div>
              )}

              {/* Engagement Metrics */}
              <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => handleLikePost(post.id)}
                  className={`flex items-center transition-colors ${
                    likedPosts.has(post.id) 
                      ? 'text-red-500' 
                      : 'text-gray-600 hover:text-red-500'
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
                  className="flex items-center text-gray-600 hover:text-blue-500 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span>Reply</span>
                </button>
              </div>

              {/* Reply Form */}
              {showReplyForm[post.id] && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <form onSubmit={(e) => handleReplySubmit(post.id, e)} className="space-y-3">
                    <textarea
                      value={replyText[post.id] || ''}
                      onChange={(e) => handleReplyTextChange(post.id, e.target.value)}
                      placeholder="Write a reply..."
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
                      rows={3}
                    />
                    <div className="flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => handleReplyToggle(post.id)}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={!replyText[post.id]?.trim()}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    {post.replies.length} {post.replies.length === 1 ? 'Reply' : 'Replies'}
                  </div>
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="flex space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold text-sm">
                        {reply.author.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-gray-900 text-sm">{reply.author.name}</span>
                          <span className="text-gray-500 text-xs">{reply.date}</span>
                        </div>
                        <p className="text-gray-800 text-sm">{reply.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-8">
          <button className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  );
}
