/* Blog: listado de artículos (#/blog) y artículo individual (#/blog?articulo=<id>).
   Datos en SITE.blog (src/contenidos-data.js). */
(function () {
  const { useState, useEffect } = React;
  const { Reveal, Boton, PageHero, BandaCita, Icono } = window.UI;
  const SITE = window.SITE;

  const B = SITE.blog || { categorias: [], articulos: [] };
  const CATS = B.categorias || [];
  const ARTS = (B.articulos || []).slice().sort((a, b) => (a.fecha < b.fecha ? 1 : -1));

  function categoria(id) { return CATS.find((c) => c.id === id) || { id, nombre: id, icono: "libro", tono: 165 }; }
  function autor(id) { return (SITE.equipo || []).find((m) => m.id === id) || null; }
  function fecha(f, corta) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || "");
    if (!m) return f || "";
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString("es-ES", { day: "numeric", month: corta ? "short" : "long", year: "numeric" });
  }
  function sinTildes(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function enlace(id) { return "#/blog?articulo=" + encodeURIComponent(id); }

  function leerArticulo() {
    const q = (window.location.hash.split("?")[1] || "");
    const m = /(?:^|&)articulo=([^&]+)/.exec(q);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function useArticulo() {
    const [id, setId] = useState(leerArticulo());
    useEffect(() => {
      const f = () => { setId(leerArticulo()); window.scrollTo({ top: 0, behavior: "instant" }); };
      window.addEventListener("hashchange", f);
      return () => window.removeEventListener("hashchange", f);
    }, []);
    return id;
  }

  /* ---------- Piezas visuales ---------- */
  function Portada({ art, grande }) {
    const c = categoria(art.categoria);
    return (
      <div className={"blog-portada" + (grande ? " blog-portada--grande" : "")} style={{ "--tono": c.tono }} aria-hidden="true">
        {art.imagen
          ? <img src={art.imagen} alt="" loading="lazy" />
          : <Icono nombre={c.icono} tam={grande ? 64 : 44} />}
      </div>
    );
  }

  function Autor({ id, compacto }) {
    const a = autor(id);
    if (!a) return null;
    return (
      <span className={"blog-autor" + (compacto ? " blog-autor--compacto" : "")}>
        <img src={a.foto} alt="" />
        <span><strong>{a.nombre}</strong>{!compacto && <small>{a.tratamiento}</small>}</span>
      </span>
    );
  }

  function Tarjeta({ art, i }) {
    const c = categoria(art.categoria);
    return (
      <Reveal retraso={(i % 3) * 90} className="blog-tarjeta-caja">
        <article className="blog-tarjeta" style={{ "--tono": c.tono }}>
          <Portada art={art} />
          <div className="blog-tarjeta__cuerpo">
            <p className="blog-meta">
              <span className="blog-cat">{c.nombre}</span>
              <span>{art.lectura} min de lectura</span>
            </p>
            <h3><a href={enlace(art.id)} className="blog-tarjeta__enlace">{art.titulo}</a></h3>
            <p className="texto-suave">{art.resumen}</p>
            <div className="blog-tarjeta__pie">
              <Autor id={art.autor} compacto />
              <time dateTime={art.fecha}>{fecha(art.fecha, true)}</time>
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  /* ---------- Listado ---------- */
  function Listado() {
    const [cat, setCat] = useState("");
    const [busca, setBusca] = useState("");
    const q = sinTildes(busca.trim());
    const destacado = ARTS[0];
    const filtrando = !!(cat || q);
    const lista = ARTS.filter((a) => (!cat || a.categoria === cat) &&
      (!q || sinTildes(a.titulo + " " + a.resumen + " " + categoria(a.categoria).nombre).indexOf(q) !== -1))
      .filter((a) => filtrando || a !== destacado);

    return (
      <React.Fragment>
        <PageHero sobretitulo="Blog" titulo="Entender para poder ayudar" texto={B.intro} />

        {destacado && (
          <section className="seccion seccion--compacta">
            <div className="contenedor">
              <Reveal>
                <a href={enlace(destacado.id)} className="blog-destacado" style={{ "--tono": categoria(destacado.categoria).tono }}>
                  <Portada art={destacado} grande />
                  <div className="blog-destacado__texto">
                    <span className="pildora pildora--acento">Último artículo</span>
                    <p className="blog-meta"><span className="blog-cat">{categoria(destacado.categoria).nombre}</span><span>{fecha(destacado.fecha)}</span></p>
                    <h2>{destacado.titulo}</h2>
                    <p>{destacado.resumen}</p>
                    <span className="blog-leer">Leer artículo <Icono nombre="flecha" tam={18} /></span>
                  </div>
                </a>
              </Reveal>
            </div>
          </section>
        )}

        <section className="seccion">
          <div className="contenedor">
            <div className="blog-filtros">
              <div className="blog-chips" role="group" aria-label="Filtrar por categoría">
                <button type="button" className={"cont-chip" + (!cat ? " cont-chip--activo" : "")} aria-pressed={!cat} onClick={() => setCat("")}>Todas</button>
                {CATS.filter((c) => ARTS.some((a) => a.categoria === c.id)).map((c) => (
                  <button key={c.id} type="button" className={"cont-chip" + (cat === c.id ? " cont-chip--activo" : "")} aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? "" : c.id)}>
                    {c.nombre}
                  </button>
                ))}
              </div>
              <label className="blog-buscar">
                <span className="sr-only">Buscar en el blog</span>
                <input type="search" placeholder="Buscar artículos…" value={busca} onChange={(e) => setBusca(e.target.value)} />
              </label>
            </div>

            <p className="texto-suave blog-cuenta" aria-live="polite">
              {filtrando ? (lista.length === 1 ? "1 artículo" : lista.length + " artículos") : "Más artículos"}
            </p>

            {lista.length === 0 ? (
              <div className="tarjeta blog-vacio">
                <h3>No hay artículos con esa búsqueda</h3>
                <button type="button" className="btn btn--secundario btn--pequeno" onClick={() => { setCat(""); setBusca(""); }}>Ver todos</button>
              </div>
            ) : (
              <div className="blog-rejilla">
                {lista.map((a, i) => <Tarjeta key={a.id} art={a} i={i} />)}
              </div>
            )}
          </div>
        </section>
        <BandaCita />
      </React.Fragment>
    );
  }

  /* ---------- Artículo ---------- */
  function Bloque({ b }) {
    if (b.h) return <h2>{b.h}</h2>;
    if (b.lista) return <ul>{b.lista.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    if (b.cita) return <blockquote className="blog-cita">{b.cita}</blockquote>;
    if (b.consejo) return <aside className="blog-consejo"><Icono nombre="hoja" tam={22} /><p>{b.consejo}</p></aside>;
    return <p>{b.p}</p>;
  }

  function Articulo({ art }) {
    const c = categoria(art.categoria);
    const a = autor(art.autor);
    const i = ARTS.indexOf(art);
    const relacionados = ARTS.filter((x) => x !== art && x.categoria === art.categoria)
      .concat(ARTS.filter((x) => x !== art && x.categoria !== art.categoria)).slice(0, 3);

    /* setTimeout: el efecto de App (título por ruta) se ejecuta después que este */
    useEffect(() => {
      const t = setTimeout(() => { document.title = art.titulo + " · Blog · " + SITE.nombre; }, 0);
      return () => { clearTimeout(t); document.title = "Blog · " + SITE.nombre; };
    }, [art]);

    return (
      <React.Fragment>
        <article className="blog-articulo" style={{ "--tono": c.tono }}>
          <header className="blog-articulo__cabecera">
            <div className="contenedor contenedor--estrecho">
              <a href="#/blog" className="blog-volver"><span aria-hidden="true">←</span> Volver al blog</a>
              <p className="blog-meta"><span className="blog-cat">{c.nombre}</span><span>{art.lectura} min de lectura</span><span>Para: {art.publico}</span></p>
              <h1>{art.titulo}</h1>
              <p className="blog-articulo__entradilla">{art.resumen}</p>
              <div className="blog-articulo__firma">
                <Autor id={art.autor} />
                <time dateTime={art.fecha}>{fecha(art.fecha)}</time>
              </div>
            </div>
          </header>

          <div className="contenedor contenedor--estrecho">
            <Portada art={art} grande />
            <div className="blog-texto">
              {(art.cuerpo || []).map((b, k) => <Bloque key={k} b={b} />)}
            </div>

            {art.difusion && art.difusion.length > 0 && (
              <div className="blog-difusion">
                <h2>Este tema también en nuestras redes</h2>
                <ul>{art.difusion.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            )}

            {art.fuentes && art.fuentes.length > 0 && (
              <div className="blog-fuentes texto-suave">
                <h2>Fuentes</h2>
                <ul>{art.fuentes.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            )}

            {a && (
              <div className="tarjeta blog-bio">
                <img src={a.foto} alt={a.nombre} />
                <div>
                  <p className="blog-bio__titulo">Escrito por <strong>{a.nombre}</strong></p>
                  <p className="texto-suave">{a.tratamiento} · {a.area}</p>
                  <a href="#/quienes-somos">Conoce al equipo</a>
                </div>
              </div>
            )}

            <p className="blog-aviso texto-suave">Este artículo es divulgativo y no sustituye una valoración profesional. Ante una urgencia, llama al 112.</p>

            <nav className="blog-nav" aria-label="Más artículos">
              {ARTS[i + 1] ? <a href={enlace(ARTS[i + 1].id)} className="blog-nav__op"><small>Anterior</small>{ARTS[i + 1].titulo}</a> : <span />}
              {ARTS[i - 1] ? <a href={enlace(ARTS[i - 1].id)} className="blog-nav__op blog-nav__op--sig"><small>Siguiente</small>{ARTS[i - 1].titulo}</a> : <span />}
            </nav>
          </div>
        </article>

        <section className="seccion seccion--alt">
          <div className="contenedor">
            <h2 className="blog-relacionados__titulo">Sigue leyendo</h2>
            <div className="blog-rejilla">
              {relacionados.map((r, k) => <Tarjeta key={r.id} art={r} i={k} />)}
            </div>
            <div className="inicio-seccion__pie"><Boton a="#/blog" variante="secundario">Ver todos los artículos</Boton></div>
          </div>
        </section>
        <BandaCita />
      </React.Fragment>
    );
  }

  function Blog() {
    const id = useArticulo();
    const art = id ? ARTS.find((a) => a.id === id) : null;
    if (id && !art) {
      return (
        <PageHero sobretitulo="Blog" titulo="No encontramos ese artículo" texto="Puede que el enlace haya cambiado.">
          <Boton a="#/blog">Ir al blog</Boton>
        </PageHero>
      );
    }
    return art ? <Articulo art={art} /> : <Listado />;
  }

  /* La antigua sección «Contenidos» redirige al blog */
  function RedirigeBlog() {
    useEffect(() => { window.location.replace("#/blog"); }, []);
    return null;
  }

  window.UI.blogRecientes = (n) => ARTS.slice(0, n);
  window.UI.blogCategoria = categoria;
  window.UI.blogEnlace = enlace;
  window.Pages["blog"] = Blog;
  window.Pages["contenidos"] = RedirigeBlog;
})();
