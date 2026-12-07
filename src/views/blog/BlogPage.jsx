'use client';

/**
 * Blog · listado v10. Cabecera noche + grano; listado en día con buscador,
 * filtros por categoría/etiqueta, tarjetas con portada de bits y paginación.
 * La lógica de datos (Sanity) no cambia.
 */
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Bit, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import SiteShell from '@/components/site/SiteShell';
import PostCard, { POSTCARD_CSS } from '@/components/site/PostCard';
import { getPosts, getCategories, getTags } from '../../lib/sanity';

const SITE_DOMAIN = 'swaraya.ai';

const CSS = `
.bl-h1{font-size:72px;margin:22px 0 0;max-width:1000px}
.bl-lead{font-size:18px;line-height:1.65;color:var(--text-2);max-width:620px;margin:28px 0 0}
.bl-bar{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:28px 0;border-bottom:1px solid var(--line-2)}
.bl-search{position:relative;width:min(420px,100%)}
.bl-search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--text-3)}
.bl-search input{width:100%;height:46px;padding:0 14px 0 42px;background:var(--surface);border:1px solid var(--line-2);border-radius:6px;font-size:15px;color:var(--text);transition:border-color .15s}
.bl-search input::placeholder{color:var(--text-3)}
.bl-search input:focus{outline:none;border-color:var(--text)}
.bl-ftog{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 16px;background:none;border:1px solid var(--line-2);border-radius:6px;color:var(--text);cursor:pointer}
.bl-ftog[aria-expanded="true"]{border-color:var(--text)}
.bl-fp{margin-top:24px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:10px;display:grid;grid-template-columns:1fr 1fr;gap:28px}
.bl-fp h3{margin:0 0 14px;color:var(--text-3);font-weight:500}
.bl-chips{display:flex;flex-wrap:wrap;gap:8px}
.bl-chip{height:32px;padding:0 12px;border-radius:4px;border:1px solid var(--line-2);background:none;color:var(--text-2);font-size:13px;cursor:pointer;transition:background-color .15s,color .15s,border-color .15s}
.bl-chip:hover{border-color:var(--text);color:var(--text)}
.bl-chip[aria-pressed="true"]{background:var(--text);border-color:var(--text);color:var(--bg)}
.bl-clear{grid-column:1/-1;justify-self:start;background:none;border:0;padding:0;color:var(--text);text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.bl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}
.bl-sk{min-height:400px;background:var(--surface);border:1px solid var(--line);border-radius:10px}
.bl-empty{padding:80px 0;text-align:center;color:var(--text-2)}
.bl-pages{display:flex;justify-content:center;gap:8px;margin-top:64px}
.bl-pg{width:40px;height:40px;border-radius:4px;border:1px solid var(--line-2);background:none;color:var(--text-2);font-family:var(--f-mono);font-size:12px;cursor:pointer}
.bl-pg:hover{border-color:var(--text);color:var(--text)}
.bl-pg[aria-current="page"]{background:var(--text);border-color:var(--text);color:var(--bg)}
@media (max-width:1000px){.bl-grid{grid-template-columns:1fr 1fr}}
@media (max-width:900px){.bl-h1{font-size:44px}}
@media (max-width:640px){.bl-grid{grid-template-columns:1fr}.bl-bar{flex-direction:column;align-items:stretch}.bl-search{width:100%}.bl-ftog{justify-content:center}.bl-fp{grid-template-columns:1fr}}
`;

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchPosts();
    fetchCategories();
    fetchTags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, selectedCategory, selectedTag, searchQuery]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const data = await getPosts({
        page: currentPage,
        perPage: 6,
        site: SITE_DOMAIN,
        category: selectedCategory || undefined,
        tag: selectedTag || undefined,
        search: searchQuery || undefined,
      });
      setPosts(data.posts);
      setTotalPages(data.total_pages);
    } catch (err) {
      console.error('Error fetching posts:', err);
    }
    setLoading(false);
  };

  const fetchCategories = async () => {
    try {
      const data = await getCategories(SITE_DOMAIN);
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchTags = async () => {
    try {
      const data = await getTags(SITE_DOMAIN);
      setTags(data);
    } catch (err) {
      console.error('Error fetching tags:', err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPosts();
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedTag('');
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <SiteShell testId="blog-page">
      <style dangerouslySetInnerHTML={{ __html: CSS + POSTCARD_CSS }} />

      {/* Cabecera */}
      <section data-theme="noche" className="sx-hd grain" data-screen-label="Blog · cabecera">
        <div className="sx-in" style={{ position: 'relative', zIndex: 2 }}>
          <Kicker>Insights</Kicker>
          <RevealTitle as="h1" className="display bl-h1" lines={['Perspectivas sobre', 'inteligencia aplicada']} data-testid="blog-headline" />
          <p className="bl-lead">
            Investigación, análisis y reflexiones sobre arquitectura de IA, agentes autónomos,
            gobernanza y el futuro de la inteligencia empresarial.
          </p>
        </div>
      </section>

      {/* Buscador, filtros y listado */}
      <section data-theme="dia" className="sx" style={{ paddingTop: 0 }} data-screen-label="Blog · artículos">
        <div className="sx-in">
          <div className="bl-bar">
            <form onSubmit={handleSearch} className="bl-search" role="search">
              <Search aria-hidden="true" />
              <input
                type="text"
                placeholder="Buscar artículos…"
                aria-label="Buscar artículos"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="blog-search-input"
              />
            </form>
            <button type="button" className="bl-ftog mono-label" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)} data-testid="blog-filters-toggle">
              <Bit state={selectedCategory || selectedTag ? 'ink' : 'off'} size={8} />
              Filtros
            </button>
          </div>

          {showFilters && (
            <div className="bl-fp" data-testid="blog-filters">
              <div>
                <h3 className="mono-label">Categorías</h3>
                <div className="bl-chips">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      className="bl-chip"
                      aria-pressed={selectedCategory === cat.name}
                      onClick={() => { setSelectedCategory(selectedCategory === cat.name ? '' : cat.name); setCurrentPage(1); }}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mono-label">Tags</h3>
                <div className="bl-chips">
                  {tags.slice(0, 10).map((tag) => (
                    <button
                      key={tag.name}
                      type="button"
                      className="bl-chip"
                      aria-pressed={selectedTag === tag.name}
                      onClick={() => { setSelectedTag(selectedTag === tag.name ? '' : tag.name); setCurrentPage(1); }}
                    >
                      {tag.name}
                    </button>
                  ))}
                </div>
              </div>
              {(selectedCategory || selectedTag) && (
                <button type="button" onClick={clearFilters} className="bl-clear">Limpiar filtros</button>
              )}
            </div>
          )}

          {loading ? (
            <div className="bl-grid" aria-busy="true">
              {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="bl-sk" />)}
            </div>
          ) : posts.length === 0 ? (
            <div className="bl-empty">
              <p style={{ margin: '0 0 16px' }}>No se encontraron artículos</p>
              <button type="button" onClick={clearFilters} className="bl-clear" style={{ justifySelf: 'center' }}>Limpiar filtros</button>
            </div>
          ) : (
            <div className="bl-grid">
              {posts.map((post) => (
                <article key={post.id} data-testid={`blog-post-card-${post.id}`}>
                  <PostCard post={post} />
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="bl-pages" aria-label="Paginación">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className="bl-pg"
                  aria-current={currentPage === page ? 'page' : undefined}
                  onClick={() => setCurrentPage(page)}
                >
                  {String(page).padStart(2, '0')}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </SiteShell>
  );
};

export default BlogPage;
