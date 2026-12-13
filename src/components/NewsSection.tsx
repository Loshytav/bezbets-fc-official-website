import React, { useState } from 'react';
import { NewsArticle } from '../types/football';
import { ArrowUpRight } from 'lucide-react';

interface NewsSectionProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ articles, onSelectArticle }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Match Report', 'Coach Notes', 'First Team', 'Club News'];

  const filteredArticles = activeCategory === 'All'
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  return (
    <section id="news" className="py-16 sm:py-20 bg-[#0D0D12] border-b border-[#D4AF37]/15 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              Bezbets FC Newsroom
            </div>
            <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-1">
              Club News &amp; Features
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#16161D] rounded-lg border border-white/10 self-start sm:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#09090B]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group cursor-pointer bg-[#14141B] rounded-xl border border-white/10 hover:border-[#D4AF37]/60 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div className="relative aspect-[4/3] bg-[#0B0B0F] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#F5C542]">
                    <span>{article.kicker}</span>
                    <span className="text-neutral-600">·</span>
                    <span className="text-neutral-400">{article.readTime}</span>
                  </div>

                  <h3 className="font-athletic text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#F5C542] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                  <span>{article.date}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#F5C542] group-hover:translate-x-1 transition-transform">
                    Read
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
