'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { getRecentPosts } from '../lib/sanity';

const SITE_DOMAIN = 'swaraya.ai';

export const BlogPreview = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.2 });
  const [postsRef, postsVisible] = useScrollReveal({ threshold: 0.1 });

  useEffect(() => {
    fetchRecentPosts();
  }, []);

  const fetchRecentPosts = async () => {
    try {
      const data = await getRecentPosts(3, SITE_DOMAIN);
      setPosts(data);
    } catch (err) {
      console.error('Error fetching recent posts:', err);
    }
    setLoading(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'America/Mexico_City',
    });
  };

  return (
    <section className="bg-blanco" style={{ paddingTop: 64, paddingBottom: 96 }} id="blog">
      <div className="container-main">
        {/* Header · referencia: hairline superior + 32px, botón gris 42px */}
        <div 
          ref={headerRef}
          className={`flex flex-wrap items-end justify-between reveal ${headerVisible ? 'revealed' : ''}`}
          style={{ gap: 20, paddingTop: 32, borderTop: '1px solid rgba(13,15,14,0.10)', marginBottom: 48 }}
        >
          <div>
            <span className="label-accent block">
              Insights
            </span>
            <h2 className="heading-xl" style={{ margin: 0, lineHeight: 1.05 }}>
              Perspectivas sobre inteligencia aplicada
            </h2>
          </div>
          
          <Link 
            href="/blog"
            className="btn inline-flex items-center rounded-md transition-colors bg-[color:var(--tinta-06)] hover:bg-[color:var(--tinta-10)] text-[color:var(--tinta)]" style={{ height: 42, padding: '0 18px', fontSize: 15, fontWeight: 500 }}
          >
            Ver todos los artículos
          </Link>
        </div>

        {/* Posts Grid */}
        <div 
          ref={postsRef}
          className={`grid md:grid-cols-3 gap-6 md:gap-8 reveal-stagger ${postsVisible ? 'revealed' : ''}`}
        >
          {loading ? (
            // Loading skeleton
            [...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[16/9] bg-blanco rounded-xl mb-4" />
                <div className="h-3 bg-blanco rounded w-1/4 mb-3" />
                <div className="h-5 bg-blanco rounded w-3/4 mb-2" />
                <div className="h-4 bg-blanco rounded w-full" />
              </div>
            ))
          ) : (
            posts.map((post, index) => (
              <article
                key={post.id}
                className="group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Link href={`/blog/${post.slug}`} className="tarjeta block">
                  {/* Cover Image — duotono índigo unificado (Prompt B) */}
                  <div className="duotone-indigo relative aspect-[16/9] mb-5 rounded-xl overflow-hidden bg-[color:var(--blanco)] border border-[color:var(--borde-alfa)] transition-transform duration-500 group-hover:scale-[1.02]">
                    <img
                      src={post.coverImage || post.cover_image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[0.6875rem] font-medium text-tinta tracking-[0.18em] uppercase">
                      {post.category}
                    </span>
                    <span className="w-1 h-1 rounded-none bg-[color:var(--texto-apoyo)] opacity-40" />
                    <span className="flex items-center gap-1.5 text-[0.6875rem] text-[color:var(--texto-apoyo)]">
                      <Clock className="w-3 h-3" />
                      {post.readingTime || post.reading_time || '5'} min
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-base md:text-lg text-tinta mb-2.5 leading-snug group-hover:text-tinta transition-colors line-clamp-2"
                    style={{
                      fontFamily: "'Cabinet Grotesk', sans-serif",
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-[color:var(--texto-apoyo)] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
