import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';

export const BlogPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/blog/posts.json')
      .then(res => res.json())
      .then(data => {
        setPosts(data.posts || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="pt-28 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-gold animate-pulse">Chargement des articles...</div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <Link to="/" className="text-soft hover:text-gold text-sm flex items-center gap-1.5 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l'accueil</span>
          </Link>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card-2 border border-gold text-gold text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Blog & Guidance</span>
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-main leading-tight">
              Articles & Sagesse du <span className="text-gold-gradient">Vodun du Bénin</span>
            </h1>
            <p className="text-soft text-base sm:text-lg leading-relaxed">
              Explorez les traditions, les pratiques et les conseils de Medium Manu pour mieux comprendre l'accompagnement spirituel.
            </p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center text-muted py-20">Aucun article disponible pour le moment.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map(post => (
              <article
                key={post.slug}
                className="premium-card rounded-3xl overflow-hidden flex flex-col animate-fadeInUp"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col">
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

                  <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-main leading-tight hover:text-gold transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-soft leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-gold font-semibold text-sm flex items-center gap-1.5 hover:gap-3 transition-all"
                  >
                    <span>Lire l'article</span>
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
};
