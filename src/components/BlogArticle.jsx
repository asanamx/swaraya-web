'use client';

/**
 * Artículo del blog · v10. Cabecera noche + grano (meta, título, extracto,
 * etiquetas); lectura en día con portada de bits, prosa v10, compartir,
 * autor y artículos relacionados. El contenido y los vídeos no cambian.
 */
import { useState } from 'react';
import Link from 'next/link';
import { Twitter, Linkedin, Facebook, Link as LinkIcon, Check, Play } from 'lucide-react';
import { Kicker, Logo } from '@/components/brand';
import PostCover from '@/components/brand/PostCover';
import RevealTitle from '@/components/brand/RevealTitle';
import SiteShell from '@/components/site/SiteShell';
import PostCard, { POSTCARD_CSS, fechaLarga } from '@/components/site/PostCard';

// Vídeo de YouTube incrustado (carga diferida al pulsar).
const YouTubeEmbed = ({ videoId, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className="ba-video">
      <div className="ba-vbox">
        {!isLoaded ? (
          <button type="button" onClick={() => setIsLoaded(true)} className="ba-vbtn" aria-label={`Reproducir: ${title || 'vídeo'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
              alt={title || 'Video thumbnail'}
              onError={(e) => { e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; }}
            />
            <span className="ba-vshade" />
            <span className="ba-vplay"><Play className="w-6 h-6" fill="currentColor" /></span>
            {title && <span className="ba-vtitle mono-label">{title}</span>}
          </button>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title || 'YouTube video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      {title && isLoaded && <p className="nota" style={{ marginTop: 12, textAlign: 'center' }}>{title}</p>}
    </div>
  );
};

// Process content to embed videos
const processContentWithVideos = (htmlContent) => {
  if (!htmlContent) return { segments: [], hasVideos: false };

  const videoPattern = /\[VIDEO:([a-zA-Z0-9_-]+):([^\]]+)\]|🎬\s*Video recomendado:\s*(https:\/\/(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)[^\s<]*)/g;

  const segments = [];
  let lastIndex = 0;
  let match;
  let hasVideos = false;

  while ((match = videoPattern.exec(htmlContent)) !== null) {
    hasVideos = true;
    if (match.index > lastIndex) {
      segments.push({ type: 'html', content: htmlContent.slice(lastIndex, match.index) });
    }
    if (match[1]) {
      segments.push({ type: 'video', videoId: match[1], title: match[2] });
    } else if (match[4]) {
      segments.push({ type: 'video', videoId: match[4], title: 'Video recomendado' });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < htmlContent.length) {
    segments.push({ type: 'html', content: htmlContent.slice(lastIndex) });
  }

  if (segments.length === 0) {
    segments.push({ type: 'html', content: htmlContent });
  }

  return { segments, hasVideos };
};


const CSS = `
.ba-meta{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:40px;color:var(--text-2)}
.ba-cat{display:inline-flex;align-items:center;height:26px;padding:0 10px;border:1px solid var(--line-2);border-radius:3px;color:var(--text)}
.ba-meta i{font-style:normal;color:var(--text-3)}
.ba-h1{font-size:56px;margin:26px 0 0;max-width:1000px}
.ba-x{font-size:19px;line-height:1.6;color:var(--text-2);max-width:720px;margin:28px 0 0}
.ba-tags{display:flex;flex-wrap:wrap;gap:16px;margin-top:28px}
.ba-tags a{color:var(--text-3);transition:color .15s}
.ba-tags a:hover{color:var(--text)}
.ba-hd{position:relative;overflow:hidden}
.ba-hd.has-img{padding:120px 0 112px}
.ba-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(16,16,16,.94) 0%,rgba(16,16,16,.86) 45%,rgba(16,16,16,.42) 100%)}
@media (max-width:900px){.ba-hd.has-img{padding:64px 0 64px}.ba-scrim{background:rgba(16,16,16,.84)}}
.ba-cover{max-width:880px;margin:0 auto;background:var(--surface);border:1px solid var(--line-2);border-radius:10px;overflow:hidden}
.ba-wrap{max-width:720px;margin:72px auto 0}
.v10-prose{font-size:17px;line-height:1.8;color:var(--text-2)}
.v10-prose > *:first-child{margin-top:0}
.v10-prose p{margin:0 0 1.25em}
.v10-prose h1,.v10-prose h2{font-family:var(--f-display);font-stretch:125%;font-weight:500;letter-spacing:-.02em;line-height:1.15;color:var(--text);margin:2.1em 0 .7em}
.v10-prose h1{font-size:34px}
.v10-prose h2{font-size:28px}
.v10-prose h3,.v10-prose h4{font-size:20px;font-weight:700;line-height:1.35;color:var(--text);margin:1.8em 0 .6em}
.v10-prose a{color:var(--text);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.v10-prose strong{color:var(--text);font-weight:700}
.v10-prose ul,.v10-prose ol{margin:0 0 1.25em;padding:0}
.v10-prose ol{padding-left:1.4em}
.v10-prose ul{list-style:none}
.v10-prose li{margin:.45em 0}
.v10-prose ul li{position:relative;padding-left:22px}
.v10-prose ul li::before{content:"";position:absolute;left:0;top:.72em;width:7px;height:7px;background:var(--bit)}
.v10-prose blockquote{margin:1.8em 0;padding:2px 0 2px 24px;border-left:2px solid var(--text);font-family:var(--f-display);font-stretch:125%;font-weight:500;font-size:22px;line-height:1.4;letter-spacing:-.01em;color:var(--text)}
.v10-prose code{font-family:var(--f-mono);font-size:.86em;background:var(--surface-2);color:var(--text);padding:2px 6px;border-radius:3px}
.v10-prose pre{background:#101010;color:#F2F1EB;padding:20px 22px;border-radius:10px;overflow:auto;font-family:var(--f-mono);font-size:13px;line-height:1.6;margin:1.6em 0}
.v10-prose pre code{background:none;color:inherit;padding:0}
.v10-prose img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid var(--line-2);margin:1.8em 0}
.v10-prose hr{border:0;border-top:1px solid var(--line-2);margin:2.4em 0}
.v10-prose table{width:100%;border-collapse:collapse;font-size:15px;margin:1.6em 0}
.v10-prose th,.v10-prose td{border-top:1px solid var(--line-2);padding:10px 8px;text-align:left}
.ba-video{margin:2em 0}
.ba-vbox{position:relative;aspect-ratio:16/9;border:1px solid var(--line-2);border-radius:10px;overflow:hidden;background:#101010}
.ba-vbtn{position:absolute;inset:0;border:0;padding:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.ba-vbtn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ba-vshade{position:absolute;inset:0;background:rgba(16,16,16,.45)}
.ba-vplay{position:relative;width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:#C8E824;color:#101010;border-radius:4px;transition:transform .2s}
.ba-vbtn:hover .ba-vplay{transform:scale(1.06)}
.ba-vtitle{position:relative;color:#F2F1EB;padding:0 16px;text-align:center}
.ba-vbox iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ba-share{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:56px;padding-top:28px;border-top:1px solid var(--line-2)}
.ba-share span{color:var(--text-3)}
.ba-sbtns{display:flex;gap:8px}
.ba-sbtn{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line-2);border-radius:4px;background:none;color:var(--text);cursor:pointer;transition:background-color .15s,color .15s,border-color .15s}
.ba-sbtn:hover{background:var(--text);color:var(--bg);border-color:var(--text)}
.ba-author{display:flex;align-items:center;gap:16px;margin-top:28px;padding:20px;background:var(--surface);border:1px solid var(--line);border-radius:10px}
.ba-mono{width:48px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line-2);border-radius:4px;color:var(--text)}
.ba-author b{display:block;font-size:15px;font-weight:700}
.ba-author span{color:var(--text-3)}
.ba-rel-h{font-size:34px;margin:22px 0 0}
.ba-rel{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:48px}
@media (max-width:900px){.ba-h1{font-size:34px}.ba-x{font-size:17px}.ba-wrap{margin-top:48px}}
@media (max-width:640px){.ba-rel{grid-template-columns:1fr}.v10-prose{font-size:16px}.v10-prose h2{font-size:24px}}
`;

const BlogArticle = ({ post, relatedPosts = [] }) => {
  const [copied, setCopied] = useState(false);

  // URL canónica (igual en servidor y cliente: evita el desajuste de hidratación).
  const shareUrl = `https://swaraya.ai/blog/${post.slug}`;
  const shareText = `${post.title} | swaraya Insights`;

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const { segments } = processContentWithVideos(post.content);

  return (
    <SiteShell testId="blog-article">
      <style dangerouslySetInnerHTML={{ __html: CSS + POSTCARD_CSS }} />

      {/* Cabecera */}
      <section data-theme="noche" className={`sx-hd ba-hd ${post.coverImage ? 'has-img' : 'grain'}`} data-screen-label="Artículo · cabecera">
        {/* Fondo: la foto del post en tono lima con bits que se encienden una vez. */}
        {post.coverImage && (
          <>
            <PostCover fill src={post.coverImage} seed={post.slug || post.title || ''} ratio="21 / 9" cols={42} side="der" tint="lima" animate width={2000} alt="" priority />
            <span className="ba-scrim" aria-hidden="true" />
          </>
        )}
        <div className="sx-in" style={{ position: 'relative', zIndex: 2 }}>
          <Link href="/blog" className="v-back mono-label" data-testid="article-back">
            <span aria-hidden="true">←</span> Todos los artículos
          </Link>
          <div className="ba-meta mono-label">
            {post.category && <span className="ba-cat">{post.category}</span>}
            <span>{fechaLarga(post.publishedAt || post.published_at)}</span>
            <i>·</i>
            <span>{post.readingTime || post.reading_time || '5'} min de lectura</span>
          </div>
          <RevealTitle as="h1" className="display ba-h1" lines={[post.title]} data-testid="article-title" />
          {post.excerpt && <p className="ba-x">{post.excerpt}</p>}
          {(post.tags || []).length > 0 && (
            <div className="ba-tags mono-label">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>#{tag.replace(/\s+/g, '')}</Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lectura */}
      <article data-theme="dia" className="sx" style={{ paddingTop: 72 }}>
        <div className="sx-in">
          {!post.coverImage && <div className="ba-cover"><PostCover src={post.coverImage} seed={post.slug || post.title || ''} ratio="21 / 9" /></div>}

          <div className="ba-wrap" style={post.coverImage ? { marginTop: 0 } : undefined}>
            {segments.map((segment, index) => (
              segment.type === 'video'
                ? <YouTubeEmbed key={`video-${index}`} videoId={segment.videoId} title={segment.title} />
                : <div key={`html-${index}`} className="v10-prose" dangerouslySetInnerHTML={{ __html: segment.content }} />
            ))}

            <div className="ba-share">
              <span className="mono-label">Compartir artículo</span>
              <div className="ba-sbtns">
                <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="ba-sbtn" aria-label="Compartir en Twitter"><Twitter className="w-4 h-4" /></a>
                <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="ba-sbtn" aria-label="Compartir en LinkedIn"><Linkedin className="w-4 h-4" /></a>
                <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="ba-sbtn" aria-label="Compartir en Facebook"><Facebook className="w-4 h-4" /></a>
                <button type="button" onClick={copyLink} className="ba-sbtn" aria-label="Copiar enlace" data-testid="copy-link">
                  {copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="ba-author">
              <div className="ba-mono"><Logo variant="monograma" height={22} title="swaraya" /></div>
              <div>
                <b>{post.author?.name || 'swaraya'}</b>
                <span className="mono-label">Agencia de Inteligencia Aplicada</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Relacionados */}
      {relatedPosts.length > 0 && (
        <section data-theme="dia" className="sx" style={{ borderTop: '1px solid var(--line-2)' }} data-screen-label="Artículos relacionados">
          <div className="sx-in">
            <Kicker>Insights</Kicker>
            <RevealTitle className="display ba-rel-h" lines={['Artículos relacionados']} />
            <div className="ba-rel">
              {relatedPosts.map((relPost) => <PostCard key={relPost.id} post={relPost} as="h3" />)}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
};

export default BlogArticle;
