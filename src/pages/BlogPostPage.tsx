import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MessageCircle, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogPostPageProps {
  whatsappNumber: string;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ whatsappNumber }) => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  const whatsappClean = whatsappNumber.replace(/[^0-9]/g, '');
  const directWhatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    `Bonjour Medium Manu, j'ai lu votre article "${post?.title}" et j'aimerais en discuter.`
  )}`;

  useEffect(() => {
    fetch('/blog/posts.json')
      .then(res => res.json())
      .then(data => {
        const found = (data.posts || []).find((p: BlogPost) => p.slug === slug);
        setPost(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Blog Medium Manu`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [post]);

  if (loading) {
    return (
      <main className="pt-28 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-gold animate-pulse">Chargement de l'article...</div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="pt-28 pb-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-serif-luxury text-3xl font-bold text-main mb-4">Article introuvable</h1>
          <p className="text-soft mb-6">Cet article n'existe pas ou a été déplacé.</p>
          <Link to="/blog" className="text-gold font-semibold hover:underline">
            Voir tous les articles
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 min-h-screen">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">

        <Link to="/blog" className="text-soft hover:text-gold text-sm flex items-center gap-1.5 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span>Tous les articles</span>
        </Link>

        <header className="space-y-6 mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="px-2 py-1 rounded-full bg-card-2 border border-gold text-gold font-semibold">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            )}
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-main leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-soft leading-relaxed">
            {post.excerpt}
          </p>

          <div className="rounded-3xl overflow-hidden h-64 sm:h-80 border border-gold">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </header>

        <div
          className="prose prose-sm sm:prose-base max-w-none text-soft leading-relaxed space-y-6
                     prose-headings:font-serif-luxury prose-headings:text-main
                     prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8
                     prose-p:text-soft prose-strong:text-main
                     prose-ul:text-soft prose-li:marker:text-gold
                     prose-a:text-gold hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-card border border-gold text-center space-y-4">
          <BookOpen className="w-8 h-8 text-gold mx-auto" />
          <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-main">
            Vous souhaitez aller plus loin ?
          </h2>
          <p className="text-sm text-soft max-w-xl mx-auto">
            Medium Manu répond à vos questions et vous propose un accompagnement spirituel personnalisé, discret et sans engagement.
          </p>
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-main font-bold text-sm shadow-lg hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Poser ma question sur WhatsApp</span>
          </a>
        </div>

      </article>
    </main>
  );
};
