/**
 * PostCard · tarjeta de artículo v10 (blog, relacionados).
 * Portada BitCover por slug, meta en mono, título 20/700, extracto y fecha.
 */
import Link from 'next/link';
import { Bit } from '@/components/brand';
import PostCover from '@/components/brand/PostCover';

export const fechaLarga = (d) => (d ? new Date(d).toLocaleDateString('es-ES', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Mexico_City',
}) : '');

export const POSTCARD_CSS = `
.pc{display:flex;flex-direction:column;height:100%;background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;color:var(--text);transition:border-color .2s}
.pc:hover{border-color:var(--line-2)}
.pc-cover{border-bottom:1px solid var(--line);overflow:hidden}
.pc-cover > *{transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.pc:hover .pc-cover > *{transform:scale(1.03)}
.pc-body{padding:22px 22px 24px;display:flex;flex-direction:column;gap:12px;flex:1}
.pc-meta{display:flex;align-items:center;gap:10px;color:var(--text-2)}
.pc-meta i{font-style:normal;color:var(--text-3)}
.pc-t{font-family:var(--f-ui);font-size:20px;font-weight:700;line-height:1.3;margin:0;letter-spacing:-.005em}
.pc-x{font-size:15px;line-height:1.6;color:var(--text-2);margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pc-date{margin-top:auto;padding-top:6px;color:var(--text-3)}
`;

const PostCard = ({ post, as: H = 'h2', testId }) => (
  <Link href={`/blog/${post.slug}`} className="pc" data-testid={testId}>
    <div className="pc-cover"><PostCover src={post.coverImage} seed={post.slug || post.title || ''} /></div>
    <div className="pc-body">
      <span className="pc-meta mono-label">
        <Bit state="ink" size={7} />
        {post.category}
        <i>·</i>
        <i>{post.readingTime || post.reading_time || '5'} min</i>
      </span>
      <H className="pc-t">{post.title}</H>
      {post.excerpt ? <p className="pc-x">{post.excerpt}</p> : null}
      <span className="pc-date mono-label">{fechaLarga(post.publishedAt || post.published_at)}</span>
    </div>
  </Link>
);

export default PostCard;
