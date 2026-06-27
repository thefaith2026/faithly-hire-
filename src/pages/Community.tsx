import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, Sparkles, Send, Heart, Flame, Users, 
  HelpCircle, Trash2, ArrowUpCircle, Share2, Search,
  Briefcase, CheckCircle2, UserCheck, AlertCircle, Info, Tag
} from 'lucide-react';

export default function Community() {
  const { 
    posts, 
    createPost, 
    upvotePost, 
    addComment, 
    comments, 
    user, 
    addXp 
  } = useApp();

  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // New Post Form state
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'question' | 'win' | 'tip' | 'interview_experience' | 'general'>('question');
  const [newContent, setNewContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [outcome, setOutcome] = useState<'Got Interview' | 'Got Offer' | 'Rejected' | 'Pending'>('Pending');
  const [tagsString, setTagsString] = useState('');

  const [expandedCommentsId, setExpandedCommentsId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    // Process tags
    const tags = tagsString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    // If empty tags, auto-add type as tag
    if (tags.length === 0) {
      tags.push(newType.charAt(0).toUpperCase() + newType.slice(1));
    }

    createPost({
      title: newTitle,
      content: newContent,
      postType: newType,
      isAnonymous,
      tags,
      companyName: ['win', 'tip', 'interview_experience'].includes(newType) ? companyName : undefined,
      jobTitle: ['win', 'tip', 'interview_experience'].includes(newType) ? jobTitle : undefined,
      outcome: ['win', 'tip', 'interview_experience'].includes(newType) ? outcome : undefined,
    });

    // Reset form
    setNewTitle('');
    setNewContent('');
    setIsAnonymous(false);
    setCompanyName('');
    setJobTitle('');
    setOutcome('Pending');
    setTagsString('');
    
    addXp(30, "Created a community forum post");
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;
    addComment(postId, commentInput.trim());
    setCommentInput('');
  };

  // Filter & Search Logic
  const filteredPosts = posts.filter(post => {
    // 1. Filter by category
    if (filter !== 'all' && post.postType !== filter) return false;
    
    // 2. Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(query);
      const matchContent = post.content.toLowerCase().includes(query);
      const matchCompany = post.companyName?.toLowerCase().includes(query) || false;
      const matchJob = post.jobTitle?.toLowerCase().includes(query) || false;
      const matchTags = post.tags.some(tag => tag.toLowerCase().includes(query));
      
      return matchTitle || matchContent || matchCompany || matchJob || matchTags;
    }
    
    return true;
  });

  // Unique list of posters for leaderboards
  const leaderboard = [
    { name: 'David Kojo', level: 14, postsCount: 18, xp: 6200, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
    { name: 'Elena Rostova', level: 12, postsCount: 15, xp: 5400, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
    { name: 'Sarah Jenkins', level: 9, postsCount: 12, xp: 4100, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
    { name: 'Marcus Chen', level: 8, postsCount: 9, xp: 3750, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { name: user?.name || 'You', level: user?.level || 1, postsCount: posts.filter(p => p.userId === user?.id).length, xp: user?.xp || 150, avatar: user?.avatarUrl || '' }
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Active Forums</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">Community Board</h1>
          <p className="text-neutral-500 text-xs">Share interview tips, celebrate job offers, and access direct corporate referrals.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search discussions, companies, tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 placeholder-neutral-500 pl-10 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Post list & creation (70%) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Create Post Form */}
          <form onSubmit={handleCreatePost} className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-500" /> Write a Post
              </h3>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="anonymousToggle"
                  checked={isAnonymous} 
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="rounded border-neutral-850 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5 bg-neutral-950"
                />
                <label htmlFor="anonymousToggle" className="text-[10px] text-neutral-400 font-semibold cursor-pointer">
                  Post Anonymously
                </label>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <input 
                  type="text" 
                  placeholder="Title of your post..." 
                  value={newTitle} 
                  onChange={e => setNewTitle(e.target.value)}
                  required
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>
              <div className="space-y-1.5">
                <select 
                  value={newType} 
                  onChange={e => setNewType(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="question">Question 💬</option>
                  <option value="win">Win 🎉</option>
                  <option value="tip">Referral / Tip 💼</option>
                  <option value="interview_experience">Interview Experience 🧠</option>
                  <option value="general">General Discussion 🌐</option>
                </select>
              </div>
            </div>

            {/* Type-Specific Smart Fields */}
            {['win', 'tip', 'interview_experience'].includes(newType) && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900/60 grid sm:grid-cols-3 gap-3 text-xs"
              >
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1 uppercase tracking-wider">Company Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Stripe, Linear"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1 uppercase tracking-wider">Job Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Frontend Engineer"
                    value={jobTitle}
                    onChange={e => setJobTitle(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1 uppercase tracking-wider">Interview Outcome</label>
                  <select
                    value={outcome}
                    onChange={e => setOutcome(e.target.value as any)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-2 py-1.5 text-xs text-neutral-300 focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Got Interview">Got Interview</option>
                    <option value="Got Offer">Got Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </motion.div>
            )}

            <div className="space-y-1.5">
              <textarea 
                rows={4} 
                placeholder={
                  newType === 'win' ? "Celebrate with the team! What roles? What tools or tricks on FaithlyHire did you use?" :
                  newType === 'tip' ? "Share hot internal leads, referral instructions, or career tricks..." :
                  newType === 'interview_experience' ? "Describe the rounds, interview questions, dynamic rating scale, or specific coding tasks..." :
                  "What’s on your mind? Introduce yourself, ask a question, or list referable openings..."
                } 
                value={newContent} 
                onChange={e => setNewContent(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-4 text-xs text-white resize-none focus:outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 items-center">
              <div className="relative">
                <Tag className="absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-500" />
                <input 
                  type="text" 
                  placeholder="Tags (comma separated, e.g. React, Stripe)" 
                  value={tagsString} 
                  onChange={e => setTagsString(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl pl-9 pr-4 py-2 text-[11px] text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>

              <div className="flex justify-end gap-2">
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2 rounded-xl transition-all shadow-md shadow-blue-900/20"
                >
                  Publish Post
                </button>
              </div>
            </div>
            <p className="text-[10px] text-neutral-500">Be supportive and respectful. Earn +30 XP on publish.</p>
          </form>

          {/* Filtering buttons */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'All Posts' },
              { id: 'question', label: 'Questions 💬' },
              { id: 'win', label: 'Wins 🎉' },
              { id: 'tip', label: 'Tips & Referrals 💼' },
              { id: 'interview_experience', label: 'Interview Prep 🧠' },
              { id: 'general', label: 'General Discussion 🌐' }
            ].map(tag => (
              <button
                key={tag.id}
                onClick={() => setFilter(tag.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border shrink-0 transition-all ${
                  filter === tag.id 
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400' 
                    : 'bg-neutral-900/60 border-neutral-850 text-neutral-500 hover:border-neutral-700'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-neutral-900/20 border border-neutral-900 space-y-3">
                <Info className="w-8 h-8 text-neutral-600 mx-auto" />
                <h3 className="text-sm font-bold text-neutral-400">No discussions found</h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">Be the first to ask a question or share a referral to start a conversation!</p>
              </div>
            ) : (
              filteredPosts.map((post) => {
                const showComments = post.id === expandedCommentsId;
                const postComments = comments.filter(c => c.postId === post.id);
                const hasUpvoted = user ? post.upvotedBy.includes(user.id) : false;

                return (
                  <motion.div 
                    layout
                    key={post.id} 
                    className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-4 transition-all hover:border-neutral-850"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-neutral-950 border border-neutral-800 overflow-hidden flex items-center justify-center font-bold text-sm text-neutral-400 uppercase">
                            {post.isAnonymous ? (
                              <Users className="w-5 h-5 text-neutral-500" />
                            ) : post.userAvatar ? (
                              <img src={post.userAvatar} alt="" className="w-full h-full object-cover" />
                            ) : (
                              post.userName.substring(0, 2)
                            )}
                          </div>
                          {!post.isAnonymous && (
                            <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white font-black text-[8px] h-4 w-4 rounded-full flex items-center justify-center border border-neutral-900">
                              {post.userLevel}
                            </span>
                          )}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                            {post.userName}
                            {!post.isAnonymous && post.userLevel >= 10 && (
                              <span className="text-[9px] bg-green-950 text-green-400 border border-green-900 px-1 py-0.2 rounded font-semibold scale-90">
                                Ambassador 🎖️
                              </span>
                            )}
                          </h4>
                          <p className="text-[10px] text-neutral-500">
                            {new Date(post.createdAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-lg ${
                        post.postType === 'win' ? 'text-green-400 bg-green-950/40 border-green-900/30' :
                        post.postType === 'question' ? 'text-blue-400 bg-blue-950/40 border-blue-900/30' :
                        post.postType === 'tip' ? 'text-purple-400 bg-purple-950/40 border-purple-900/30' :
                        'text-neutral-400 bg-neutral-950/40 border-neutral-900/30'
                      }`}>
                        {post.postType === 'interview_experience' ? 'Interview Prep' : post.postType}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-bold text-white leading-snug">{post.title}</h3>
                      
                      {/* Company & Job Context Info */}
                      {(post.companyName || post.jobTitle) && (
                        <div className="flex flex-wrap gap-2 text-[10px] pb-1.5">
                          {post.companyName && (
                            <span className="flex items-center gap-1 px-2.5 py-1 bg-neutral-950 border border-neutral-900 rounded-lg text-neutral-300">
                              <Briefcase className="w-3 h-3 text-neutral-500" />
                              {post.companyName}
                            </span>
                          )}
                          {post.jobTitle && (
                            <span className="px-2.5 py-1 bg-neutral-950 border border-neutral-900 rounded-lg text-neutral-300">
                              {post.jobTitle}
                            </span>
                          )}
                          {post.outcome && (
                            <span className={`flex items-center gap-1 px-2.5 py-1 border rounded-lg font-semibold ${
                              post.outcome === 'Got Offer' ? 'bg-green-950 text-green-400 border-green-900' :
                              post.outcome === 'Got Interview' ? 'bg-blue-950 text-blue-400 border-blue-900' :
                              'bg-neutral-950 text-neutral-400 border-neutral-900'
                            }`}>
                              {post.outcome === 'Got Offer' && <CheckCircle2 className="w-3 h-3" />}
                              {post.outcome}
                            </span>
                          )}
                        </div>
                      )}

                      <p className="text-xs text-neutral-400 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                    </div>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.tags.map(tag => (
                          <span key={tag} className="text-[9px] bg-neutral-950 text-neutral-500 px-2 py-0.5 rounded-md hover:text-white transition-colors cursor-pointer" onClick={() => setSearchQuery(tag)}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions Row */}
                    <div className="flex gap-4 items-center text-xs text-neutral-500 pt-3 border-t border-neutral-950">
                      <button 
                        onClick={() => {
                          upvotePost(post.id);
                          addXp(5, "Upvoted post");
                        }}
                        className={`flex items-center gap-1.5 transition-colors ${
                          hasUpvoted ? 'text-blue-400 font-bold' : 'hover:text-white'
                        }`}
                      >
                        <ArrowUpCircle className={`w-4 h-4 ${hasUpvoted ? 'text-blue-400 fill-blue-500/10' : 'text-neutral-500'}`} />
                        <span>Upvote ({post.upvotes})</span>
                      </button>
                      
                      <button 
                        onClick={() => setExpandedCommentsId(showComments ? null : post.id)}
                        className={`flex items-center gap-1.5 hover:text-white transition-colors ${
                          showComments ? 'text-neutral-200' : ''
                        }`}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Comments ({postComments.length})</span>
                      </button>
                    </div>

                    {/* Expanded Comments Panel */}
                    <AnimatePresence>
                      {showComments && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4 mt-3">
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" /> Comments ({postComments.length})
                            </h4>
                            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                              {postComments.length === 0 ? (
                                <p className="text-[10px] text-neutral-600 italic">No comments yet. Write a friendly response below!</p>
                              ) : (
                                postComments.map((comment) => (
                                  <div key={comment.id} className="text-xs space-y-1 p-3 rounded-xl bg-neutral-900/40 border border-neutral-900">
                                    <div className="flex justify-between text-[9px] text-neutral-500">
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-4 h-4 rounded-full bg-neutral-950 overflow-hidden flex items-center justify-center font-black text-[8px] text-neutral-500">
                                          {comment.userAvatar ? (
                                            <img src={comment.userAvatar} alt="" className="w-full h-full object-cover" />
                                          ) : (
                                            comment.userName.substring(0, 1)
                                          )}
                                        </div>
                                        <span className="font-bold text-neutral-300">{comment.userName}</span>
                                      </div>
                                      <span>
                                        {new Date(comment.createdAt).toLocaleDateString(undefined, {
                                          month: 'short',
                                          day: 'numeric',
                                          hour: 'numeric',
                                          minute: 'numeric'
                                        })}
                                      </span>
                                    </div>
                                    <p className="text-neutral-400 text-xs pl-5 leading-relaxed">{comment.content}</p>
                                  </div>
                                ))
                              )}
                            </div>

                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                placeholder="Type a helpful, friendly comment..." 
                                value={commentInput} 
                                onChange={e => setCommentInput(e.target.value)}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') {
                                    handleAddComment(post.id);
                                  }
                                }}
                                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                              />
                              <button 
                                onClick={() => handleAddComment(post.id)}
                                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-xl transition-all"
                              >
                                Send
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Column: Community Guidelines & Highlights (30%) */}
        <div className="lg:col-span-4 space-y-6 text-left">
          
          {/* Community Leaderboard */}
          <div className="p-5 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Community Standings</h3>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Unlock prestigious rank badges by contributing referrals, answering resume architecture questions, or logging interview wins.
            </p>
            <div className="space-y-2.5">
              {leaderboard.map((member, index) => {
                const isCurrentUser = member.name === user?.name;
                return (
                  <div 
                    key={member.name} 
                    className={`flex items-center justify-between p-2 rounded-xl border text-xs ${
                      isCurrentUser 
                        ? 'bg-blue-950/20 border-blue-900/40 text-blue-300' 
                        : 'bg-neutral-950 border-neutral-900 text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[10px] text-neutral-500 w-3">#{index + 1}</span>
                      <div className="w-7 h-7 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden flex items-center justify-center font-bold">
                        {member.avatar ? (
                          <img src={member.avatar} alt="" className="w-full h-full object-cover" />
                        ) : (
                          member.name.substring(0, 1)
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{member.name}</p>
                        <p className="text-[9px] text-neutral-500 uppercase tracking-wide">Level {member.level}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono font-bold text-[10px]">{member.xp} XP</p>
                      <p className="text-[8px] text-neutral-500">{member.postsCount} posts</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Guidelines */}
          <div className="p-5 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Forums Conduct</h3>
            <ul className="text-xs text-neutral-400 space-y-2 list-disc list-inside">
              <li>Keep referral links updated and relevant</li>
              <li>Respect private contact agreements</li>
              <li>No spam or cold advertisements</li>
              <li>Encourage and support each other!</li>
            </ul>
          </div>

          {/* Stats Summary */}
          <div className="p-5 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Active Discussions</span>
              <span className="font-mono font-bold text-white">{posts.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Total Replies</span>
              <span className="font-mono font-bold text-white">{comments.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Community Rank</span>
              <span className="font-mono font-bold text-green-400">98th Percentile</span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
