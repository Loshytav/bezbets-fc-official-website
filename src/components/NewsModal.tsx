import React from 'react';
import { X, Calendar, Clock, User } from 'lucide-react';
import { NewsArticle } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#131318] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col text-white">
        <div className="p-4 px-6 bg-[#D4AF37] text-[#09090B] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <ClubCrest size={28} />
            <span className="font-athletic text-xs uppercase tracking-wider font-black">
              Bezbets FC Newsroom · {article.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] rounded-lg transition-colors"
            aria-label="Close article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 text-xs text-[#F5C542] font-bold uppercase tracking-wider">
            <span>{article.kicker}</span>
            <span className="text-neutral-600">·</span>
            <span className="flex items-center gap-1 text-neutral-300">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span className="text-neutral-600">·</span>
            <span className="flex items-center gap-1 text-neutral-400">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white leading-[1.05] tracking-tight">
            {article.title}
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-medium leading-relaxed border-b border-white/10 pb-4">
            {article.summary}
          </p>

          <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#0B0B0F] border border-white/10">
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-400 py-2 border-b border-white/10">
            <User className="w-4 h-4 text-[#F5C542]" />
            <span>By <strong className="text-white">{article.author}</strong></span>
          </div>

          <div className="space-y-4 text-neutral-200 text-sm sm:text-base leading-relaxed">
            {article.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
