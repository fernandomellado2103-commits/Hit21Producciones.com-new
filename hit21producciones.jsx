import { useState, useEffect, useRef, useCallback } from "react";

const DEFAULT_DATA = {
  artists: [
    { id: "1", name: "Merche", genre: "Pop · Balada", image: "https://hit21producciones.com/wp-content/uploads/2024/05/Merche.png", description: "De vuelta en los escenarios con sus grandes éxitos y sus mejores nuevas creaciones. Nuevo lanzamiento: \"Soy Superviviente\".", tags: ["Pop español", "Gira nacional", "Nuevo single"], spotifyUrl: "https://open.spotify.com/artist/merche", visible: true }
  ],
  events: [
    { id: "e1", artist: "Merche", city: "Sevilla", venue: "Mairena del Alcor", day: "28", month: "Jun", year: "2024", status: "available", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/MAIRENA.webp" },
    { id: "e2", artist: "Merche", city: "Cádiz", venue: "Sanlúcar", day: "05", month: "Jul", year: "2024", status: "soldout", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/SANLUCAR.webp" },
    { id: "e3", artist: "Merche", city: "Madrid", venue: "Fuenlabrada", day: "26", month: "Jul", year: "2024", status: "last", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/FUENLABRADA.webp" },
    { id: "e4", artist: "Merche", city: "Murcia", venue: "Águilas", day: "16", month: "Ago", year: "2024", status: "available", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/AGUILAS.webp" },
    { id: "e5", artist: "Merche", city: "Jaén", venue: "Arjona", day: "20", month: "Ago", year: "2024", status: "available", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/ARJONA.webp" },
    { id: "e6", artist: "Merche", city: "Murcia", venue: "Cartagena", day: "23", month: "Ago", year: "2024", status: "available", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/CARTAGENA.webp" },
    { id: "e7", artist: "Merche", city: "Jaén", venue: "Jabalquinto", day: "28", month: "Sep", year: "2024", status: "available", ticketUrl: "#", image: "https://hit21producciones.com/wp-content/uploads/2024/06/JABALQUINTO.webp" }
  ],
  news: [
    { id: "n1", title: "Merche en Pasapalabra", date: "14/05/2024", image: "https://hit21producciones.com/wp-content/uploads/2024/05/timthumb-1-1.webp", excerpt: "Nos complace anunciar que Merche participó en el reconocido concurso «Pasapalabra». Esta experiencia destaca su versatilidad y carisma, reflejando el apoyo constante que brindamos a nuestros artistas.", url: "#" },
    { id: "n2", title: "Merche en La Resistencia", date: "08/05/2024", image: "https://hit21producciones.com/wp-content/uploads/2024/05/timthumb-1.webp", excerpt: "¡No te pierdas la divertida entrevista a uno de nuestros artistas más queridos! Una muestra de nuestro compromiso con el management de artistas y acompañamiento cercano.", url: "#" }
  ],
  services: [
    { id: "s1", title: "Management de Artista", description: "Gestión integral de la carrera artística, planificación estratégica y desarrollo profesional personalizado.", icon: "user" },
    { id: "s2", title: "Contratación", description: "Negociación y cierre de contratos artísticos, garantizando las mejores condiciones para cada actuación.", icon: "doc" },
    { id: "s3", title: "Producción de Eventos", description: "Organización y producción de espectáculos de primer nivel, cuidando cada detalle de principio a fin.", icon: "play" },
    { id: "s4", title: "Marketing", description: "Estrategias de comunicación y promoción para maximizar la visibilidad y el alcance del artista.", icon: "bell" },
    { id: "s5", title: "Asesoramiento y Acompañamiento", description: "Apoyo continuo y consejo profesional en cada etapa de la trayectoria artística.", icon: "chat" }
  ],
  gallery: [
    { id: "g1", src: "https://hit21producciones.com/wp-content/uploads/2024/05/541d86fc510169162c425ddf95a60862-scaled.webp", label: "Córdoba" },
    { id: "g2", src: "https://hit21producciones.com/wp-content/uploads/2024/05/225ca4cfd73e0ce8f1b72a56824e7e33-scaled.webp", label: "Córdoba" },
    { id: "g3", src: "https://hit21producciones.com/wp-content/uploads/2024/05/9f11d559524040516ab18ed0ffa7ab0f-scaled.webp", label: "Málaga" },
    { id: "g4", src: "https://hit21producciones.com/wp-content/uploads/2024/05/ce39ddba908188700a48b1b84e4c7601-scaled.webp", label: "Málaga" },
    { id: "g5", src: "https://hit21producciones.com/wp-content/uploads/2024/05/unnamed-file-scaled.webp", label: "Sevilla" },
    { id: "g6", src: "https://hit21producciones.com/wp-content/uploads/2024/05/e2507b07f694de212a261b4d30eedc64-1-scaled.webp", label: "Granada" },
    { id: "g7", src: "https://hit21producciones.com/wp-content/uploads/2024/05/96e34203b19472ed74cef8908de72a0f-1-scaled.webp", label: "Granada" },
    { id: "g8", src: "https://hit21producciones.com/wp-content/uploads/2024/05/01-1.webp", label: "Ciudad Real" },
    { id: "g9", src: "https://hit21producciones.com/wp-content/uploads/2024/05/01-2.webp", label: "Barcelona" },
    { id: "g10", src: "https://hit21producciones.com/wp-content/uploads/2024/05/02-2.webp", label: "Barcelona" }
  ],
  siteInfo: {
    phone: "954 542 324",
    phoneLink: "+34954542324",
    whatsapp: "659926247",
    whatsappLink: "34659926247",
    email: "contratacion@hit21producciones.com",
    instagram: "https://www.instagram.com/hit21produccionesymanagement/",
    facebook: "https://www.facebook.com/Hit21Producciones",
    linkedin: "https://www.linkedin.com/company/hit21-producciones-y-management-sl/",
    twitter: "https://x.com/Hit21Production",
    heroTitle: "Somos la agencia de representación que necesita tu carrera",
    heroSubtitle: "Contrataciones, promociones, asesoramiento, acompañamiento… ¡¡Todo para que sigas creciendo!!",
    aboutText: "HIT21 es una agencia de management y organización de eventos, con sede en Córdoba. Contamos con más de 10 años de experiencia en el sector de la música, ofreciendo servicios de contratación, management, producción y promoción de espectáculos de primer nivel.",
    adminPassword: "hit21admin"
  }
};

const ICONS = {
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  doc: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  play: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>,
  bell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  chat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  whatsapp: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  trash: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  edit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  up: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>,
};

const statusLabels = { available: "Comprar Entradas", soldout: "Sold Out", last: "Últimas Entradas" };
const statusColors = { available: { bg: "#e8f0fa", color: "#1a3a6b" }, soldout: { bg: "#fce8e8", color: "#d63c3c" }, last: { bg: "#fef3e0", color: "#c88a10" } };

async function loadData() {
  try {
    const r = await window.storage.get("hit21-data");
    return r ? JSON.parse(r.value) : DEFAULT_DATA;
  } catch { return DEFAULT_DATA; }
}
async function saveData(data) {
  try { await window.storage.set("hit21-data", JSON.stringify(data)); } catch (e) { console.error(e); }
}

function useScrollAnim() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Anim({ children, dir = "up", delay = 0, className = "", style = {} }) {
  const [ref, vis] = useScrollAnim();
  const base = { opacity: vis ? 1 : 0, transition: `all 0.8s cubic-bezier(.22,1,.36,1) ${delay}s` };
  const transforms = { up: "translateY(35px)", left: "translateX(-40px)", right: "translateX(40px)", scale: "scale(0.92)" };
  return <div ref={ref} className={className} style={{ ...base, transform: vis ? "none" : transforms[dir] || transforms.up, ...style }}>{children}</div>;
}

// ====== MAIN APP ======
export default function App() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState("home");
  const [mobileNav, setMobileNav] = useState(false);
  const [fab, setFab] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminAuth, setAdminAuth] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminTab, setAdminTab] = useState("events");
  const [editItem, setEditItem] = useState(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => { loadData().then(setData); }, []);
  useEffect(() => {
    const h = () => { setScrolled(window.scrollY > 50); setShowBackTop(window.scrollY > 400); };
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);

  const save = useCallback(async (newData) => { setData(newData); await saveData(newData); }, []);

  if (!data) return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sora',sans-serif", color: "#1a3a6b" }}>Cargando...</div>;

  const { siteInfo: info } = data;
  const navItems = [
    { key: "home", label: "Inicio" }, { key: "artists", label: "Artistas" },
    { key: "agenda", label: "Agenda" }, { key: "services", label: "Servicios" },
    { key: "about", label: "Quiénes Somos" }, { key: "gallery", label: "Galería" },
    { key: "news", label: "Noticias" }, { key: "contact", label: "Contacto" }
  ];

  const goPage = (p) => { setPage(p); setMobileNav(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const renderPage = () => {
    switch (page) {
      case "artists": return <ArtistsPage data={data} goPage={goPage} />;
      case "agenda": return <AgendaPage data={data} goPage={goPage} />;
      case "services": return <ServicesPage data={data} goPage={goPage} />;
      case "about": return <AboutPage data={data} />;
      case "gallery": return <GalleryPage data={data} />;
      case "news": return <NewsPage data={data} />;
      case "contact": return <ContactPage data={data} />;
      default: return <HomePage data={data} goPage={goPage} />;
    }
  };

  return (
    <div style={{ fontFamily: "'Sora',sans-serif", color: "#4a5068", background: "#fff", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Sora:wght@300;400;500;600;700&family=Bebas+Neue&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#2b5ea7;border-radius:3px}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes fabPulse{0%,100%{box-shadow:0 4px 20px rgba(37,211,102,.3)}50%{box-shadow:0 4px 30px rgba(37,211,102,.6)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        input,textarea,select{font-family:'Sora',sans-serif}
        .admin-input{width:100%;padding:10px 14px;border:1px solid #dde3ee;border-radius:8px;font-size:14px;outline:none;transition:border .3s}
        .admin-input:focus{border-color:#2b5ea7}
        .admin-btn{padding:8px 20px;border:none;border-radius:8px;font-family:'Sora',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .3s;letter-spacing:.5px}
        .admin-btn-primary{background:#1a3a6b;color:#fff}.admin-btn-primary:hover{background:#2b5ea7}
        .admin-btn-danger{background:#fce8e8;color:#d63c3c}.admin-btn-danger:hover{background:#d63c3c;color:#fff}
        .admin-btn-outline{background:transparent;border:1.5px solid #dde3ee;color:#4a5068}.admin-btn-outline:hover{border-color:#1a3a6b;color:#1a3a6b}
      `}</style>

      {/* TOPBAR */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, padding: "7px 20px", background: "#0e2246", color: "rgba(255,255,255,.85)", fontSize: 12, fontWeight: 400, flexWrap: "wrap" }}>
        <a href={`tel:${info.phoneLink}`} style={{ display: "flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,.85)" }}><span style={{ width: 13, height: 13 }}>{ICONS.phone}</span>{info.phone}</a>
        <a href={`https://api.whatsapp.com/send?phone=${info.whatsappLink}&text=Hola,%20quiero%20información`} target="_blank" style={{ display: "flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,.85)" }}><span style={{ width: 13, height: 13 }}>{ICONS.whatsapp}</span>WhatsApp</a>
        <a href={`mailto:${info.email}`} style={{ display: "flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,.85)" }}><span style={{ width: 13, height: 13 }}>{ICONS.mail}</span>{info.email}</a>
      </div>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: scrolled ? "8px 5%" : "14px 5%", background: "rgba(255,255,255,.92)", backdropFilter: "blur(20px) saturate(1.4)", borderBottom: "1px solid rgba(26,58,107,.08)", transition: "all .4s cubic-bezier(.22,1,.36,1)", boxShadow: scrolled ? "0 2px 8px rgba(26,58,107,.06)" : "none" }}>
        <span onClick={() => goPage("home")} style={{ cursor: "pointer", fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, letterSpacing: 3, color: "#1a3a6b", fontWeight: 400 }}>HIT21</span>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }} className="nav-desktop">
          {navItems.filter(n => n.key !== "contact").map(n => (
            <span key={n.key} onClick={() => goPage(n.key)} style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".8px", textTransform: "uppercase", color: page === n.key ? "#1a3a6b" : "#4a5068", cursor: "pointer", borderBottom: page === n.key ? "2px solid #2b5ea7" : "2px solid transparent", paddingBottom: 4, transition: "all .3s" }}>{n.label}</span>
          ))}
          <span onClick={() => goPage("contact")} style={{ padding: "8px 22px", background: "#1a3a6b", color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, cursor: "pointer", transition: "all .3s" }}>Contacto</span>
        </div>
        <button onClick={() => setMobileNav(true)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", width: 24, height: 24, color: "#1a3a6b" }} className="nav-hamburger">{ICONS.menu}</button>
      </nav>
      <style>{`@media(max-width:900px){.nav-desktop{display:none!important}.nav-hamburger{display:block!important}}`}</style>

      {/* MOBILE NAV */}
      {mobileNav && <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(255,255,255,.98)", backdropFilter: "blur(30px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
        <button onClick={() => setMobileNav(false)} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", cursor: "pointer", width: 28, height: 28, color: "#1a1f2e" }}>{ICONS.close}</button>
        {navItems.map(n => <span key={n.key} onClick={() => goPage(n.key)} style={{ fontFamily: "'DM Serif Display',serif", fontSize: 26, color: "#1a1f2e", cursor: "pointer" }}>{n.label}</span>)}
      </div>}

      {/* PAGE CONTENT */}
      {renderPage()}

      {/* FOOTER */}
      <footer style={{ padding: "48px 6% 20px", background: "#0e2246", color: "rgba(255,255,255,.7)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, paddingBottom: 32, borderBottom: "1px solid rgba(255,255,255,.06)" }}>
          <div style={{ maxWidth: 300 }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, letterSpacing: 3, color: "#fff" }}>HIT21</div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,.4)", lineHeight: 1.7, fontWeight: 300, marginTop: 10 }}>Agencia de management y organización de eventos musicales con sede en Córdoba. Más de 10 años impulsando carreras artísticas.</p>
          </div>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <h4 style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#4a8fd4", marginBottom: 12, fontWeight: 600 }}>Navegación</h4>
              {navItems.map(n => <div key={n.key}><span onClick={() => goPage(n.key)} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,.45)", marginBottom: 8, fontWeight: 300, cursor: "pointer" }}>{n.label}</span></div>)}
            </div>
            <div>
              <h4 style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#4a8fd4", marginBottom: 12, fontWeight: 600 }}>Contacto</h4>
              <a href={`tel:${info.phoneLink}`} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,.45)", marginBottom: 8, fontWeight: 300 }}>{info.phone}</a>
              <a href={`tel:+34${info.whatsapp}`} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,.45)", marginBottom: 8, fontWeight: 300 }}>{info.whatsapp}</a>
              <a href={`mailto:${info.email}`} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,.45)", marginBottom: 8, fontWeight: 300 }}>Email</a>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, flexWrap: "wrap", gap: 8 }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,.25)", fontWeight: 300 }}>© 2026 Hit21 Producciones & Management S.L.</p>
          <div style={{ display: "flex", gap: 16 }}>
            {["Aviso legal", "Cookies", "Privacidad"].map(t => <span key={t} style={{ fontSize: 11, color: "rgba(255,255,255,.25)", cursor: "pointer" }}>{t}</span>)}
          </div>
        </div>
      </footer>

      {/* FLOATING CONTACT MENU */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 90, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
        {fab && <>
          <a href={`tel:${info.phoneLink}`} style={{ width: 48, height: 48, borderRadius: "50%", background: "#1a3a6b", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,.2)", color: "#fff", animation: "fabPulse 2s ease infinite" }}><span style={{ width: 20, height: 20 }}>{ICONS.phone}</span></a>
          <a href={`mailto:${info.email}`} style={{ width: 48, height: 48, borderRadius: "50%", background: "#2b5ea7", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,.2)", color: "#fff" }}><span style={{ width: 20, height: 20 }}>{ICONS.mail}</span></a>
          <a href={`https://api.whatsapp.com/send?phone=${info.whatsappLink}&text=Hola,%20quiero%20información`} target="_blank" style={{ width: 48, height: 48, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(37,211,102,.3)", color: "#fff" }}><span style={{ width: 20, height: 20 }}>{ICONS.whatsapp}</span></a>
        </>}
        <button onClick={() => setFab(!fab)} style={{ width: 56, height: 56, borderRadius: "50%", background: fab ? "#d63c3c" : "#25d366", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,.3)", color: "#fff", transition: "all .3s", transform: fab ? "rotate(45deg)" : "none" }}><span style={{ width: 24, height: 24 }}>{fab ? ICONS.close : ICONS.whatsapp}</span></button>
      </div>

      {/* BACK TO TOP */}
      {showBackTop && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ position: "fixed", bottom: 24, left: 24, zIndex: 90, width: 44, height: 44, borderRadius: "50%", background: "#1a3a6b", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: "0 4px 15px rgba(26,58,107,.3)" }}><span style={{ width: 18, height: 18 }}>{ICONS.up}</span></button>}

      {/* ADMIN BUTTON */}
      <button onClick={() => setShowAdmin(true)} style={{ position: "fixed", bottom: 90, right: 24, zIndex: 89, width: 40, height: 40, borderRadius: "50%", background: "#0e2246", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.5)", boxShadow: "0 2px 10px rgba(0,0,0,.2)", opacity: 0.6, transition: "opacity .3s" }} onMouseEnter={e => e.target.style.opacity = 1} onMouseLeave={e => e.target.style.opacity = 0.6}><span style={{ width: 18, height: 18 }}>{ICONS.settings}</span></button>

      {/* ADMIN PANEL */}
      {showAdmin && <AdminPanel data={data} save={save} adminAuth={adminAuth} setAdminAuth={setAdminAuth} adminPass={adminPass} setAdminPass={setAdminPass} adminTab={adminTab} setAdminTab={setAdminTab} editItem={editItem} setEditItem={setEditItem} onClose={() => { setShowAdmin(false); setEditItem(null); }} />}
    </div>
  );
}

// ====== PAGES ======
function PageHero({ label, title, highlight, subtitle }) {
  return (
    <div style={{ position: "relative", padding: "100px 6% 60px", background: "linear-gradient(160deg,#fff 30%,#e8f0fa 100%)", overflow: "hidden", textAlign: "center" }}>
      <div style={{ position: "absolute", right: "-10%", top: "-20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(74,143,212,.06),transparent 70%)", pointerEvents: "none" }} />
      <Anim delay={0.1}><div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#2b5ea7", fontWeight: 600, marginBottom: 10 }}><span style={{ width: 28, height: 2, background: "#2b5ea7", borderRadius: 1, display: "inline-block" }} />{label}</div></Anim>
      <Anim delay={0.2}><h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(2rem,4.5vw,3.2rem)", fontWeight: 400, color: "#1a1f2e", lineHeight: 1.15, marginBottom: 12 }}>{title} <span style={{ color: "#2b5ea7" }}>{highlight}</span></h1></Anim>
      <Anim delay={0.3}><p style={{ fontSize: 16, color: "#8890a5", maxWidth: 550, margin: "0 auto", lineHeight: 1.8, fontWeight: 300 }}>{subtitle}</p></Anim>
    </div>
  );
}

function HomePage({ data, goPage }) {
  const { siteInfo: info } = data;
  return (<>
    {/* HERO */}
    <section style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "center", overflow: "hidden", background: "#fff" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 30%,rgba(74,143,212,.07) 0%,transparent 55%),radial-gradient(ellipse at 20% 80%,rgba(26,58,107,.04) 0%,transparent 50%),linear-gradient(160deg,#fff 40%,#e8f0fa 100%)" }} />
      <div style={{ position: "absolute", right: "-5%", top: "5%", width: "55%", height: "90%", background: "linear-gradient(135deg,rgba(26,58,107,.03),rgba(74,143,212,.06))", borderRadius: "0 0 0 40%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: "8%", top: "15%", width: 350, height: 350, border: "1px solid rgba(26,58,107,.06)", borderRadius: "50%", animation: "float 8s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2, padding: "0 5%", maxWidth: 680, marginLeft: "3%" }}>
        <Anim delay={0.2}><div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 16px 6px 6px", background: "#e8f0fa", borderRadius: 30, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#2b5ea7", fontWeight: 600, marginBottom: 24 }}><span style={{ width: 24, height: 24, borderRadius: "50%", background: "#1a3a6b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg viewBox="0 0 24 24" style={{ width: 10, height: 10, stroke: "#fff", fill: "none", strokeWidth: 2.5 }}><polygon points="5 3 19 12 5 21 5 3" /></svg></span>Agencia de representación artística</div></Anim>
        <Anim delay={0.3}><h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(2.4rem,5.5vw,4.2rem)", fontWeight: 400, lineHeight: 1.1, color: "#1a1f2e", marginBottom: 20 }}>{info.heroTitle}</h1></Anim>
        <Anim delay={0.45}><p style={{ fontSize: 16, lineHeight: 1.8, color: "#4a5068", maxWidth: 500, marginBottom: 32, fontWeight: 300 }}>{info.heroSubtitle}</p></Anim>
        <Anim delay={0.6}><div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button onClick={() => goPage("services")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "13px 28px", background: "#1a3a6b", color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(26,58,107,.2)" }}>Nuestros servicios <span style={{ width: 15, height: 15 }}>{ICONS.arrow}</span></button>
          <button onClick={() => goPage("contact")} style={{ padding: "13px 28px", background: "transparent", border: "1.5px solid rgba(26,58,107,.18)", color: "#1a3a6b", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, cursor: "pointer" }}>Contáctanos</button>
        </div></Anim>
        <Anim delay={0.75}><div style={{ display: "flex", gap: 40, marginTop: 44, paddingTop: 32, borderTop: "1px solid rgba(26,58,107,.08)", flexWrap: "wrap" }}>
          {[["+ 10", "Años de experiencia"], ["+200", "Eventos producidos"], ["100%", "Compromiso"]].map(([n, l]) => <div key={l}><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 42, color: "#1a3a6b", lineHeight: 1 }}>{n}</div><div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#8890a5", marginTop: 4, fontWeight: 500 }}>{l}</div></div>)}
        </div></Anim>
      </div>
    </section>
    {/* MARQUEE */}
    <div style={{ overflow: "hidden", padding: "16px 0", background: "#1a3a6b" }}><div style={{ display: "flex", gap: 36, whiteSpace: "nowrap", animation: "marquee 30s linear infinite" }}>
      {["Management", "Contratación", "Producción de Eventos", "Marketing", "Asesoramiento", "Acompañamiento", "Management", "Contratación", "Producción de Eventos", "Marketing", "Asesoramiento", "Acompañamiento"].map((t, i) => <span key={i} style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 5, textTransform: "uppercase", color: "rgba(255,255,255,.25)", display: "flex", alignItems: "center", gap: 24, flexShrink: 0 }}>{t}<span style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,.3)", flexShrink: 0 }} /></span>)}
    </div></div>
    {/* SERVICES PREVIEW */}
    <section style={{ padding: "80px 6%", background: "#f7f9fc" }}>
      <Anim><div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 40px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#2b5ea7", fontWeight: 600, marginBottom: 10 }}><span style={{ width: 28, height: 2, background: "#2b5ea7", borderRadius: 1, display: "inline-block" }} />Lo que hacemos</div>
        <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 400, color: "#1a1f2e", lineHeight: 1.2, marginBottom: 10 }}>Representantes de artistas musicales</h2>
        <p style={{ fontSize: 15, color: "#8890a5", lineHeight: 1.8, fontWeight: 300 }}>Management, contratación, producción de eventos, marketing, asesoramiento y acompañamiento personalizado.</p>
      </div></Anim>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, maxWidth: 1000, margin: "0 auto" }}>
        {data.services.slice(0, 3).map((s, i) => <Anim key={s.id} delay={i * .1}><div style={{ padding: "28px 22px", background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, textAlign: "center", transition: "all .4s", cursor: "default" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#e8f0fa", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "#1a3a6b" }}><span style={{ width: 22, height: 22 }}>{ICONS[s.icon]}</span></div>
          <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 17, color: "#1a1f2e", marginBottom: 6 }}>{s.title}</h3>
          <p style={{ fontSize: 13, color: "#8890a5", lineHeight: 1.7, fontWeight: 300 }}>{s.description}</p>
        </div></Anim>)}
      </div>
      <Anim delay={0.3}><div style={{ textAlign: "center", marginTop: 32 }}>
        <button onClick={() => goPage("services")} style={{ padding: "12px 28px", background: "transparent", border: "1.5px solid rgba(26,58,107,.18)", color: "#1a3a6b", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>Todos los servicios <span style={{ width: 14, height: 14 }}>{ICONS.arrow}</span></button>
      </div></Anim>
    </section>
    {/* CLIENTS */}
    <section style={{ padding: "60px 6%", textAlign: "center" }}>
      <Anim><h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 400, color: "#1a1f2e", marginBottom: 32 }}>Han confiado en nosotros</h2></Anim>
      <Anim delay={0.2}><div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        {[1,2,3,4,5,6,7].map(n => <img key={n} src={`https://hit21producciones.com/wp-content/uploads/2024/05/0${n}.webp`} alt="" style={{ height: 32, opacity: .25, filter: "grayscale(1)" }} />)}
      </div></Anim>
    </section>
  </>);
}

function ArtistsPage({ data, goPage }) {
  return (<>
    <div style={{ background: "#0e2246", color: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 80% 20%,rgba(74,143,212,.15) 0%,transparent 50%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", padding: "100px 6% 60px", textAlign: "center" }}>
        <Anim delay={0.1}><div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#4a8fd4", fontWeight: 600, marginBottom: 10 }}><span style={{ width: 28, height: 2, background: "#4a8fd4", borderRadius: 1, display: "inline-block" }} />Nuestro talento</div></Anim>
        <Anim delay={0.2}><h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(2rem,4.5vw,3.2rem)", fontWeight: 400, color: "#fff", lineHeight: 1.15 }}>Los artistas que representamos</h1></Anim>
      </div>
      <div style={{ padding: "0 6% 80px" }}>
        {data.artists.filter(a => a.visible).map(a => <Anim key={a.id} dir="scale" delay={0.3}>
          <div style={{ maxWidth: 500, margin: "0 auto", borderRadius: 14, overflow: "hidden", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)" }}>
            <div style={{ aspectRatio: "3/4", overflow: "hidden", position: "relative" }}>
              <img src={a.image} alt={a.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(14,34,70,.95) 0%,rgba(14,34,70,.3) 40%,transparent 70%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 28, zIndex: 2 }}>
                <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 36, color: "#fff" }}>{a.name}</div>
                <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#4a8fd4", fontWeight: 500, margin: "4px 0 12px" }}>{a.genre}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,.6)", lineHeight: 1.7, fontWeight: 300, marginBottom: 16 }}>{a.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>{a.tags.map(t => <span key={t} style={{ padding: "4px 12px", border: "1px solid rgba(255,255,255,.12)", borderRadius: 20, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "rgba(255,255,255,.6)" }}>{t}</span>)}</div>
                <button onClick={() => goPage("agenda")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 22px", background: "#2b5ea7", color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, border: "none", cursor: "pointer" }}>Ver agenda <span style={{ width: 14, height: 14 }}>{ICONS.arrow}</span></button>
              </div>
            </div>
          </div>
        </Anim>)}
      </div>
    </div>
  </>);
}

function AgendaPage({ data }) {
  return (<>
    <PageHero label="Próximos eventos" title="Agenda de" highlight="conciertos y eventos" subtitle="No te pierdas las próximas actuaciones de nuestros artistas por toda España." />
    <section style={{ padding: "60px 6%", background: "#f7f9fc" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 18 }}>
        {data.events.map((ev, i) => <Anim key={ev.id} delay={Math.min(i * .1, .5)}>
          <div style={{ background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, overflow: "hidden", transition: "all .4s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 20px 12px" }}>
              <div style={{ textAlign: "center", padding: "10px 14px", background: "#e8f0fa", borderRadius: 10, minWidth: 65 }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#1a3a6b", lineHeight: 1 }}>{ev.day}</div>
                <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#2b5ea7", marginTop: 2, fontWeight: 600 }}>{ev.month}</div>
              </div>
              <div>
                <h4 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 17, color: "#1a1f2e" }}>{ev.venue}</h4>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4, fontSize: 13, color: "#8890a5" }}><span style={{ width: 13, height: 13, color: "#2b5ea7" }}>{ICONS.pin}</span>{ev.city}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px", borderTop: "1px solid rgba(26,58,107,.08)" }}>
              <span style={{ fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", color: "#8890a5", fontWeight: 600 }}>{ev.artist}</span>
              {ev.ticketUrl && ev.ticketUrl !== "#" ? (
                <a href={ev.ticketUrl} target="_blank" rel="noopener noreferrer" style={{ padding: "5px 14px", borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", background: statusColors[ev.status]?.bg, color: statusColors[ev.status]?.color }}>{statusLabels[ev.status]}</a>
              ) : (
                <span style={{ padding: "5px 14px", borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", background: statusColors[ev.status]?.bg, color: statusColors[ev.status]?.color }}>{statusLabels[ev.status]}</span>
              )}
            </div>
          </div>
        </Anim>)}
      </div>
    </section>
  </>);
}

function ServicesPage({ data, goPage }) {
  return (<>
    <PageHero label="Lo que hacemos" title="Servicios que impulsan tu" highlight="carrera artística" subtitle="En Hit21 ofrecemos soluciones integrales para artistas y eventos." />
    <section style={{ padding: "60px 6%", background: "#f7f9fc" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
        {data.services.map((s, i) => <Anim key={s.id} delay={i * .1}>
          <div style={{ padding: "30px 24px", background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, transition: "all .4s" }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#e8f0fa", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, color: "#1a3a6b" }}><span style={{ width: 24, height: 24 }}>{ICONS[s.icon]}</span></div>
            <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#1a1f2e", marginBottom: 8 }}>{s.title}</h3>
            <p style={{ fontSize: 14, color: "#8890a5", lineHeight: 1.7, fontWeight: 300 }}>{s.description}</p>
          </div>
        </Anim>)}
      </div>
    </section>
    <section style={{ padding: "60px 6%", textAlign: "center" }}>
      <Anim><h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, color: "#1a1f2e", marginBottom: 12 }}>¿Necesitas alguno de nuestros servicios?</h2>
      <p style={{ fontSize: 15, color: "#8890a5", marginBottom: 24, fontWeight: 300 }}>Cuéntanos tu proyecto y te ayudamos a hacerlo realidad.</p>
      <button onClick={() => goPage("contact")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "13px 28px", background: "#1a3a6b", color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", borderRadius: 30, border: "none", cursor: "pointer" }}>Contactar ahora <span style={{ width: 15, height: 15 }}>{ICONS.arrow}</span></button></Anim>
    </section>
  </>);
}

function AboutPage({ data }) {
  return (<>
    <PageHero label="Quiénes somos" title="La agencia que impulsa" highlight="tu carrera" subtitle="Más de 10 años de experiencia en la industria musical, con sede en Córdoba." />
    <section style={{ padding: "70px 6%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", maxWidth: 1100, margin: "0 auto" }} className="about-grid"><style>{`@media(max-width:800px){.about-grid{grid-template-columns:1fr!important}}`}</style>
        <Anim dir="left"><div style={{ position: "relative" }}>
          <img src="https://hit21producciones.com/wp-content/uploads/2024/05/Imagen.jpg" alt="Hit21" style={{ width: "100%", borderRadius: 14, boxShadow: "0 20px 60px rgba(26,58,107,.1)" }} />
          <div style={{ position: "absolute", bottom: -20, right: -20, padding: "20px 28px", background: "#1a3a6b", color: "#fff", borderRadius: 14, boxShadow: "0 30px 80px rgba(26,58,107,.12)", textAlign: "center" }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, lineHeight: 1 }}>+10</div>
            <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", opacity: .8 }}>Años en el sector</div>
          </div>
        </div></Anim>
        <Anim dir="right"><div>
          <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", color: "#1a1f2e", lineHeight: 1.2, marginBottom: 16 }}>Management, producción y pasión por la música</h2>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: "#4a5068", fontWeight: 300, marginBottom: 20 }}>{data.siteInfo.aboutText}</p>
          {["Experiencia contrastada en la industria", "Acompañamiento integral y personalizado", "Cobertura en todo el territorio nacional", "Producción de eventos de primer nivel"].map(t => <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: "#e8f0fa", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#2b5ea7" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}><polyline points="20 6 9 17 4 12" /></svg></div>
            <span style={{ fontSize: 14, color: "#1a1f2e", fontWeight: 500 }}>{t}</span>
          </div>)}
        </div></Anim>
      </div>
    </section>
    {/* Coverage */}
    <section style={{ padding: "60px 6%", background: "#f7f9fc" }}>
      <Anim><div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#2b5ea7", fontWeight: 600, marginBottom: 10 }}><span style={{ width: 28, height: 2, background: "#2b5ea7", borderRadius: 1, display: "inline-block" }} />Giras nacionales</div>
        <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, color: "#1a1f2e" }}>Cobertura en todo el territorio nacional</h2>
      </div></Anim>
      <Anim delay={0.2}><div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 700, margin: "0 auto" }}>
        {["Córdoba","Sevilla","Málaga","Granada","Madrid","Barcelona","Cádiz","Murcia","Ciudad Real","Jaén","Cartagena","Valencia"].map(c => <span key={c} style={{ padding: "8px 16px", background: "#e8f0fa", border: "1px solid rgba(26,58,107,.06)", borderRadius: 30, fontSize: 13, color: "#1a3a6b", fontWeight: 500, cursor: "default" }}>{c}</span>)}
      </div></Anim>
    </section>
  </>);
}

function GalleryPage({ data }) {
  return (<>
    <PageHero label="Nuestro trabajo" title="Galería de" highlight="eventos" subtitle="Momentos inolvidables de nuestros eventos y giras por toda España." />
    <section style={{ padding: "60px 6%", background: "#f7f9fc" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 12 }}>
        {data.gallery.map((g, i) => <Anim key={g.id} delay={Math.min(i * .08, .5)}>
          <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", aspectRatio: "4/3", cursor: "pointer" }}>
            <img src={g.src} alt={g.label} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .6s" }} loading="lazy" />
            <div style={{ position: "absolute", bottom: 12, left: 14, fontSize: 13, color: "#fff", fontWeight: 500, textShadow: "0 1px 4px rgba(0,0,0,.5)" }}>{g.label}</div>
          </div>
        </Anim>)}
      </div>
    </section>
  </>);
}

function NewsPage({ data }) {
  return (<>
    <PageHero label="Actualidad" title="Últimas" highlight="noticias" subtitle="Mantente al día de las novedades de nuestros artistas y eventos." />
    <section style={{ padding: "60px 6%", background: "#f7f9fc" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(360px,1fr))", gap: 20 }}>
        {data.news.map((n, i) => <Anim key={n.id} delay={i * .15}>
          <div style={{ background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ aspectRatio: "16/9", overflow: "hidden" }}><img src={n.image} alt={n.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#2b5ea7", fontWeight: 600, marginBottom: 6 }}>{n.date}</div>
              <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#1a1f2e", marginBottom: 8, lineHeight: 1.3 }}>{n.title}</h3>
              <p style={{ fontSize: 13, color: "#8890a5", lineHeight: 1.7, fontWeight: 300 }}>{n.excerpt}</p>
            </div>
          </div>
        </Anim>)}
      </div>
    </section>
  </>);
}

function ContactPage({ data }) {
  const { siteInfo: info } = data;
  return (<>
    <PageHero label="Hablemos" title="¡Ponte en" highlight="contacto!" subtitle="¿Interesado en contratar a nuestros artistas? Estamos aquí para ayudarte." />
    <section style={{ padding: "60px 6%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 48, alignItems: "start", maxWidth: 1100, margin: "0 auto" }} className="contact-grid"><style>{`@media(max-width:800px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
        <Anim dir="left"><div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {[[ICONS.phone, "Teléfono", info.phone, `tel:${info.phoneLink}`], [ICONS.whatsapp, "WhatsApp", info.whatsapp, `https://api.whatsapp.com/send?phone=${info.whatsappLink}`], [ICONS.mail, "Email", info.email, `mailto:${info.email}`], [ICONS.pin, "Sede", "Córdoba, España", null]].map(([icon, title, val, href]) => <div key={title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, flexShrink: 0, background: "#e8f0fa", display: "flex", alignItems: "center", justifyContent: "center", color: "#1a3a6b" }}><span style={{ width: 18, height: 18 }}>{icon}</span></div>
              <div><h4 style={{ fontSize: 14, color: "#1a1f2e", marginBottom: 2, fontWeight: 600 }}>{title}</h4>{href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} style={{ fontSize: 14, color: "#8890a5", fontWeight: 300 }}>{val}</a> : <p style={{ fontSize: 14, color: "#8890a5", fontWeight: 300 }}>{val}</p>}</div>
            </div>)}
          </div>
        </div></Anim>
        <Anim dir="right"><div style={{ padding: 32, background: "#f7f9fc", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14 }}>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, color: "#1a1f2e", marginBottom: 20 }}>Envíanos un mensaje</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}><input className="admin-input" placeholder="Tu nombre" style={{ flex: 1 }} /><input className="admin-input" placeholder="Tu teléfono" style={{ flex: 1 }} /></div>
          <input className="admin-input" placeholder="tu@email.com" style={{ marginBottom: 12 }} />
          <select className="admin-input" style={{ marginBottom: 12, color: "#8890a5" }}><option>Selecciona una opción</option><option>Contratación de artistas</option><option>Producción de eventos</option><option>Management</option><option>Información general</option></select>
          <textarea className="admin-input" placeholder="Cuéntanos en qué podemos ayudarte..." style={{ marginBottom: 12, minHeight: 110, resize: "vertical" }} />
          <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12, color: "#8890a5", marginBottom: 16, cursor: "pointer" }}><input type="checkbox" style={{ accentColor: "#1a3a6b", marginTop: 2 }} />Acepto la Política de Privacidad</label>
          <button className="admin-btn admin-btn-primary" style={{ padding: "12px 28px", borderRadius: 30, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }} onClick={() => alert("¡Mensaje enviado!")}>Enviar mensaje</button>
        </div></Anim>
      </div>
    </section>
  </>);
}

// ====== ADMIN PANEL ======
function AdminPanel({ data, save, adminAuth, setAdminAuth, adminPass, setAdminPass, adminTab, setAdminTab, editItem, setEditItem, onClose }) {
  if (!adminAuth) return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 36, width: 380, maxWidth: "90vw", boxShadow: "0 30px 80px rgba(0,0,0,.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 22, color: "#1a1f2e" }}>Panel Admin</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", width: 24, height: 24, color: "#8890a5" }}>{ICONS.close}</button>
        </div>
        <p style={{ fontSize: 13, color: "#8890a5", marginBottom: 16 }}>Introduce la contraseña de administrador</p>
        <input type="password" className="admin-input" placeholder="Contraseña" value={adminPass} onChange={e => setAdminPass(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && adminPass === data.siteInfo.adminPassword) setAdminAuth(true); }} style={{ marginBottom: 16 }} />
        <button className="admin-btn admin-btn-primary" style={{ width: "100%" }} onClick={() => { if (adminPass === data.siteInfo.adminPassword) setAdminAuth(true); else alert("Contraseña incorrecta"); }}>Acceder</button>
      </div>
    </div>
  );

  const tabs = [
    { key: "events", label: "Conciertos" }, { key: "artists", label: "Artistas" },
    { key: "news", label: "Noticias" }, { key: "services", label: "Servicios" },
    { key: "gallery", label: "Galería" }, { key: "site", label: "Datos Web" }
  ];

  const deleteItem = (collection, id) => { if (confirm("¿Eliminar este elemento?")) save({ ...data, [collection]: data[collection].filter(x => x.id !== id) }); };
  const saveItem = (collection, item) => {
    const list = data[collection]; const idx = list.findIndex(x => x.id === item.id);
    if (idx >= 0) { list[idx] = item; } else { list.push(item); }
    save({ ...data, [collection]: [...list] }); setEditItem(null);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "stretch", justifyContent: "flex-end", backdropFilter: "blur(8px)" }}>
      <div style={{ background: "#f7f9fc", width: 720, maxWidth: "100vw", overflow: "auto", boxShadow: "-10px 0 40px rgba(0,0,0,.15)" }}>
        {/* Header */}
        <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#fff", padding: "16px 24px", borderBottom: "1px solid rgba(26,58,107,.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, color: "#1a1f2e" }}>Panel de Administración</h2>
          <button onClick={() => { onClose(); setEditItem(null); }} style={{ background: "none", border: "none", cursor: "pointer", width: 24, height: 24, color: "#8890a5" }}>{ICONS.close}</button>
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, padding: "12px 24px", background: "#fff", borderBottom: "1px solid rgba(26,58,107,.08)", flexWrap: "wrap" }}>
          {tabs.map(t => <button key={t.key} onClick={() => { setAdminTab(t.key); setEditItem(null); }} style={{ padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Sora',sans-serif", background: adminTab === t.key ? "#1a3a6b" : "transparent", color: adminTab === t.key ? "#fff" : "#8890a5", transition: "all .3s" }}>{t.label}</button>)}
        </div>
        <div style={{ padding: 24 }}>
          {editItem ? <EditForm item={editItem} tab={adminTab} onSave={saveItem} onCancel={() => setEditItem(null)} data={data} /> : <>
            {adminTab === "events" && <AdminList items={data.events} collection="events" onEdit={setEditItem} onDelete={deleteItem} onNew={() => setEditItem({ id: "e" + Date.now(), artist: "", city: "", venue: "", day: "", month: "", year: "2026", status: "available", ticketUrl: "", image: "" })} renderItem={ev => <><strong>{ev.venue}</strong> — {ev.artist} · {ev.day}/{ev.month}/{ev.year} · <span style={{ color: statusColors[ev.status]?.color }}>{statusLabels[ev.status]}</span></>} />}
            {adminTab === "artists" && <AdminList items={data.artists} collection="artists" onEdit={setEditItem} onDelete={deleteItem} onNew={() => setEditItem({ id: "a" + Date.now(), name: "", genre: "", image: "", description: "", tags: [], spotifyUrl: "", visible: true })} renderItem={a => <><strong>{a.name}</strong> — {a.genre}</>} />}
            {adminTab === "news" && <AdminList items={data.news} collection="news" onEdit={setEditItem} onDelete={deleteItem} onNew={() => setEditItem({ id: "n" + Date.now(), title: "", date: "", image: "", excerpt: "", url: "" })} renderItem={n => <><strong>{n.title}</strong> — {n.date}</>} />}
            {adminTab === "services" && <AdminList items={data.services} collection="services" onEdit={setEditItem} onDelete={deleteItem} onNew={() => setEditItem({ id: "s" + Date.now(), title: "", description: "", icon: "user" })} renderItem={s => <><strong>{s.title}</strong></>} />}
            {adminTab === "gallery" && <AdminList items={data.gallery} collection="gallery" onEdit={setEditItem} onDelete={deleteItem} onNew={() => setEditItem({ id: "g" + Date.now(), src: "", label: "" })} renderItem={g => <><strong>{g.label}</strong> — <span style={{ fontSize: 11, color: "#8890a5" }}>{g.src.slice(0, 50)}…</span></>} />}
            {adminTab === "site" && <SiteEditor data={data} save={save} />}
          </>}
        </div>
      </div>
    </div>
  );
}

function AdminList({ items, collection, onEdit, onDelete, onNew, renderItem }) {
  return (<>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <h3 style={{ fontSize: 16, color: "#1a1f2e", fontWeight: 600 }}>{items.length} elementos</h3>
      <button className="admin-btn admin-btn-primary" onClick={onNew} style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 14, height: 14 }}>{ICONS.plus}</span>Añadir nuevo</button>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map(item => <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 10, gap: 12 }}>
        <div style={{ flex: 1, fontSize: 14, color: "#4a5068", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{renderItem(item)}</div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <button className="admin-btn admin-btn-outline" onClick={() => onEdit(item)} style={{ padding: "6px 12px", display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 14, height: 14 }}>{ICONS.edit}</span>Editar</button>
          <button className="admin-btn admin-btn-danger" onClick={() => onDelete(collection, item.id)} style={{ padding: "6px 12px", display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 14, height: 14 }}>{ICONS.trash}</span></button>
        </div>
      </div>)}
    </div>
  </>);
}

function EditForm({ item, tab, onSave, onCancel, data }) {
  const [form, setForm] = useState({ ...item, tags: Array.isArray(item.tags) ? item.tags.join(", ") : "" });
  const set = (k, v) => setForm({ ...form, [k]: v });
  const collection = tab === "site" ? null : tab;

  const fields = {
    events: [["artist", "Artista"], ["venue", "Lugar/Evento"], ["city", "Ciudad"], ["day", "Día"], ["month", "Mes (Ene/Feb/...)"], ["year", "Año"], ["status", "Estado", "select", ["available", "soldout", "last"]], ["ticketUrl", "URL de venta de entradas"], ["image", "URL de imagen"]],
    artists: [["name", "Nombre"], ["genre", "Género"], ["image", "URL de imagen"], ["description", "Descripción", "textarea"], ["tags", "Tags (separados por coma)"], ["spotifyUrl", "URL Spotify"], ["visible", "Visible", "checkbox"]],
    news: [["title", "Título"], ["date", "Fecha"], ["image", "URL de imagen"], ["excerpt", "Extracto", "textarea"], ["url", "URL del artículo"]],
    services: [["title", "Título"], ["description", "Descripción", "textarea"], ["icon", "Icono", "select", ["user", "doc", "play", "bell", "chat"]]],
    gallery: [["src", "URL de imagen"], ["label", "Etiqueta ciudad"]]
  };

  const handleSave = () => {
    const saved = { ...form };
    if (tab === "artists" && typeof saved.tags === "string") saved.tags = saved.tags.split(",").map(t => t.trim()).filter(Boolean);
    onSave(collection, saved);
  };

  return (
    <div style={{ background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, padding: 28 }}>
      <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#1a1f2e", marginBottom: 20 }}>{data[collection]?.find(x => x.id === item.id) ? "Editar" : "Nuevo"} elemento</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {(fields[tab] || []).map(([key, label, type, opts]) => (
          <div key={key}>
            <label style={{ display: "block", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#8890a5", fontWeight: 600, marginBottom: 4 }}>{label}</label>
            {type === "textarea" ? <textarea className="admin-input" value={form[key] || ""} onChange={e => set(key, e.target.value)} style={{ minHeight: 80, resize: "vertical" }} /> :
             type === "select" ? <select className="admin-input" value={form[key] || ""} onChange={e => set(key, e.target.value)}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select> :
             type === "checkbox" ? <input type="checkbox" checked={!!form[key]} onChange={e => set(key, e.target.checked)} style={{ accentColor: "#1a3a6b" }} /> :
             <input className="admin-input" value={form[key] || ""} onChange={e => set(key, e.target.value)} />}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <button className="admin-btn admin-btn-primary" onClick={handleSave}>Guardar cambios</button>
        <button className="admin-btn admin-btn-outline" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}

function SiteEditor({ data, save }) {
  const [form, setForm] = useState({ ...data.siteInfo });
  const set = (k, v) => setForm({ ...form, [k]: v });
  const fields = [["heroTitle", "Título del Hero"], ["heroSubtitle", "Subtítulo del Hero"], ["aboutText", "Texto Quiénes Somos", "textarea"], ["phone", "Teléfono visible"], ["phoneLink", "Teléfono enlace (con prefijo)"], ["whatsapp", "WhatsApp número"], ["whatsappLink", "WhatsApp con prefijo país"], ["email", "Email de contacto"], ["instagram", "URL Instagram"], ["facebook", "URL Facebook"], ["linkedin", "URL LinkedIn"], ["twitter", "URL Twitter/X"], ["adminPassword", "Contraseña del admin"]];
  return (
    <div style={{ background: "#fff", border: "1px solid rgba(26,58,107,.08)", borderRadius: 14, padding: 28 }}>
      <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#1a1f2e", marginBottom: 20 }}>Datos generales de la web</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {fields.map(([key, label, type]) => <div key={key}>
          <label style={{ display: "block", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#8890a5", fontWeight: 600, marginBottom: 4 }}>{label}</label>
          {type === "textarea" ? <textarea className="admin-input" value={form[key] || ""} onChange={e => set(key, e.target.value)} style={{ minHeight: 80, resize: "vertical" }} /> :
           <input className="admin-input" type={key === "adminPassword" ? "password" : "text"} value={form[key] || ""} onChange={e => set(key, e.target.value)} />}
        </div>)}
      </div>
      <button className="admin-btn admin-btn-primary" style={{ marginTop: 20 }} onClick={() => save({ ...data, siteInfo: form })}>Guardar datos</button>
    </div>
  );
}
