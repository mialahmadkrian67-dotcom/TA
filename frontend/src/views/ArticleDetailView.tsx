import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Check,
  ExternalLink,
  Bookmark,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { Article } from '../types';
import { api, resolveImageUrl } from '../services/api';

interface ArticleDetailViewProps {
  article: Article;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
}

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({
  article,
  onBack,
  onSelectArticle,
}) => {
  const [copied, setCopied] = useState(false);
  const [allArticles, setAllArticles] = useState<Article[]>([]);

  useEffect(() => {
    api.getArticles()
      .then((data) => {
        if (data && data.length > 0) setAllArticles(data);
      })
      .catch(() => {});
  }, []);

  const relatedArticles = allArticles.filter((item) => item.id !== article.id).slice(0, 4);

  const paragraphs = article.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWA = () => {
    const text = encodeURIComponent(
      `*${article.title}*\n\n${article.excerpt}\n\nBaca selengkapnya di MI AL-AHMAD: ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <article className="pb-16 bg-slate-50/50 min-h-screen">
      {/* Article Header Banner */}
      <section className="bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-5">
            {/* Top Breadcrumb & Share Actions (integrated inside banner, non-sticky) */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs sm:text-sm">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 font-bold text-emerald-200 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Berita</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-bold text-white transition-all cursor-pointer backdrop-blur-xs"
                  title="Salin Tautan Berita"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin!' : 'Bagikan'}</span>
                </button>
                <button
                  onClick={handleShareWA}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs"
                  title="Bagikan ke WhatsApp"
                >
                  WhatsApp
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <Calendar className="w-4 h-4 text-amber-300" />
                {article.date}
              </span>
              {article.readTime && (
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Clock className="w-4 h-4 text-amber-300" />
                  {article.readTime}
                </span>
              )}
              {article.sourceName && (
                <span className="px-3 py-1 rounded-lg bg-white/10 text-emerald-200 text-xs font-semibold">
                  Sumber: {article.sourceName}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading leading-tight text-white tracking-tight">
              {article.title}
            </h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>

            <div className="pt-3 flex items-center gap-3 border-t border-white/15">
              <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold text-sm">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-white">{article.author}</p>
                <p className="text-xs sm:text-sm text-emerald-200 font-medium">{article.authorRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Article Body */}
          <div className="lg:col-span-8 space-y-6">
            {/* Featured Image */}
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-950">
              <img
                src={article.imageUrl || resolveImageUrl('/storage/articles/berita-maulana-ksm.jpg')}
                alt={article.title}
                className="w-full max-h-[340px] sm:max-h-[420px] object-cover object-center"
                onError={(e) => {
                  e.currentTarget.src = resolveImageUrl('/storage/articles/berita-maulana-ksm.jpg');
                }}
              />
            </div>

            {/* Content Container */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-5">
              {/* Highlight Excerpt Lead */}
              <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/80 border border-emerald-100 text-emerald-950 font-semibold text-sm sm:text-base leading-relaxed">
                {article.excerpt}
              </div>

              {/* Body Paragraphs */}
              <div className="space-y-5 text-slate-800 text-sm sm:text-base leading-relaxed font-body">
                {paragraphs.map((para, idx) => {
                  // Check if paragraph contains quote characters
                  const isQuote = para.startsWith('“') || para.startsWith('"') || para.includes('“');
                  if (isQuote && para.length > 80) {
                    return (
                      <div
                        key={idx}
                        className="my-5 p-5 sm:p-6 rounded-2xl bg-slate-50 border-l-4 border-amber-400 space-y-2 relative"
                      >
                        <Quote className="w-6 h-6 text-amber-500/60 mb-1" />
                        <p className="italic text-slate-800 font-medium text-sm sm:text-base leading-relaxed">
                          {para}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <p key={idx} className="leading-relaxed">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Tags & Source */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                {article.tags && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-bold text-slate-600">Topik Terkait:</span>
                    {article.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {article.sourceUrl && (
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
                    <div>
                      <p className="font-bold text-slate-900 text-base">Publikasi Eksternal Terverifikasi</p>
                      <p className="text-slate-600 text-sm">Berita ini telah dimuat di media daring nasional.</p>
                    </div>
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors shrink-0"
                    >
                      <span>Lihat Artikel Asli di Media</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Bottom Back Button */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={onBack}
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Semua Berita
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Author Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
                Tentang Liputan
              </span>
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 font-black flex items-center justify-center text-lg">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{article.author}</h4>
                  <p className="text-sm text-slate-500 font-medium">{article.authorRole}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dipublikasikan melalui kanal informasi resmi MI AL-AHMAD Krian untuk menyebarkan kabar prestasi dan kegiatan positif madrasah.
              </p>
            </div>

            {/* Related Articles */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold font-heading text-slate-900 text-lg">
                  Kabar & Prestasi Lainnya
                </h3>
              </div>

              <div className="space-y-3.5">
                {relatedArticles.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      onSelectArticle(rel);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-emerald-50/60 transition-colors cursor-pointer group"
                  >
                    <img
                      src={rel.imageUrl || resolveImageUrl('/storage/articles/berita-maulana-ksm.jpg')}
                      alt={rel.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0 group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.currentTarget.src = resolveImageUrl('/storage/articles/berita-maulana-ksm.jpg');
                      }}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="text-xs font-bold text-amber-700 uppercase">
                        {rel.category}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-slate-500">{rel.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
