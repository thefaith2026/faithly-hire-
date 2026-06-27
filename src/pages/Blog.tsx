import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { 
  BookOpen, Clock, Calendar, ArrowLeft, ArrowUpRight, 
  ChevronRight, Sparkles, User, Heart, MessageCircle
} from 'lucide-react';

export default function Blog() {
  const { blogs } = useApp();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const activeArticle = blogs.find(b => b.slug === selectedSlug);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Back button if in detail view */}
      {selectedSlug && (
        <button 
          onClick={() => setSelectedSlug(null)}
          className="flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 hover:underline text-left"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog Directory
        </button>
      )}

      {/* Detail View */}
      {selectedSlug && activeArticle ? (
        <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-6">
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 px-2.5 py-0.5 bg-blue-950/40 border border-blue-900/30 rounded-lg">
              {activeArticle.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display leading-tight">
              {activeArticle.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-neutral-500">
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {activeArticle.author}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeArticle.readTime} min read</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeArticle.date}</span>
            </div>
          </div>

          {/* Article Contents */}
          <div className="text-xs text-neutral-300 leading-relaxed whitespace-pre-line space-y-4 border-t border-neutral-950 pt-6">
            {activeArticle.content}
          </div>

          {/* Bottom call to action inside blog */}
          <div className="p-5 rounded-2xl bg-blue-950/20 border border-blue-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
            <div>
              <h4 className="text-xs font-bold text-white">Optimize your application to this article standards</h4>
              <p className="text-[10px] text-neutral-400">Run your resume through our automated keyword matching tool.</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold px-4 py-2 rounded-xl">
              Go to Resume Builder
            </button>
          </div>
        </div>
      ) : (
        /* Blog Directory List */
        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Career Strategy</span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">Career Intel Blog</h1>
            <p className="text-neutral-500 text-xs">Aesthetic, high-density manuals detailing technical resume architecture and interview compensation negotiation.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div 
                key={blog.slug}
                className="rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-neutral-850 transition-all overflow-hidden flex flex-col justify-between text-left"
              >
                {/* Decorative thumbnail placeholder */}
                <div className="h-32 bg-gradient-to-br from-blue-950/80 to-neutral-900/60 p-5 flex flex-col justify-between">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-blue-400 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800 self-start">
                    {blog.category}
                  </span>
                  <BookOpen className="w-6 h-6 text-blue-500/35" />
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] text-neutral-500 font-bold">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readTime} mins</span>
                      <span>{blog.date}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">{blog.title}</h3>
                    <p className="text-neutral-400 text-[11px] leading-relaxed line-clamp-3">{blog.description}</p>
                  </div>

                  <button 
                    onClick={() => setSelectedSlug(blog.slug)}
                    className="w-full py-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-xl text-[10px] font-bold text-blue-400 text-center flex items-center justify-center gap-1 mt-4"
                  >
                    Read Strategy <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
