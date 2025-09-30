
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import {
  ArrowRight,
  Palette,
  Sparkles,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  ChevronRight,
  FileText,
  Star,
  Filter,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import projectsData from "@/data/projects.json";

type Project = {
  title: string;
  tags: string[];
  href: string;
  image: string;
  desc: string;
  slug?: string;
};

// ===== Paths & Palette =====
const HERO_PATH = "/hero.png";
const HERO_FALLBACK =
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d5c1d4188786339.65a130c530602.jpg";

const BASE_PALETTE = {
  primary: "#d4145a",
  dark: "#1b1464",
  light: "#ffffff",
};

// ===== Helpers =====
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const SoftCard = ({ children, className = "", style }) => (
  <div className={`rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl ${className}`} style={style}>
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm"
    style={{ borderColor: `#ffffff33`, background: `#ffffff0f`, color: `#ffffff` }}
  >
    <Sparkles className="w-4 h-4" /> {children}
  </span>
);

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const projects: Project[] = (projectsData.projects as Project[]).map((p) => ({ ...p, slug: slugify(p.title) }));

const testimonials = [
  { name: "Marta Correia", role: "Fundadora, Café Aurora", quote: "A Lua captou a essência da nossa marca de primeira. O resultado ficou elegante e vendemos mais!", avatar: "https://i.pravatar.cc/120?img=5" },
  { name: "Pedro Lima", role: "Produtor, North Fest", quote: "Entrega impecável, identidade marcante e prazos cumpridos. Voltaremos a trabalhar juntos.", avatar: "https://i.pravatar.cc/120?img=15" },
  { name: "Julia Mendes", role: "E-commerce Moda", quote: "As artes de social elevaram a taxa de clique e deixaram a marca muito mais coesa.", avatar: "https://i.pravatar.cc/120?img=32" },
];

// ===== Root App with Router & Theme =====
export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Self tests
  useEffect(() => {
    Object.values(BASE_PALETTE).forEach((v) => console.assert(/^#([0-9a-f]{3}){1,2}$/i.test(v), `palette color invalid: ${v}`));
    projects.forEach((p, i) => ["title", "tags", "href", "image", "desc", "slug"].forEach((k) => console.assert((p as any)[k], `projects[${i}].${k} missing`)));
    console.assert(new Set(projects.map((p) => p.slug)).size === projects.length, "slugs must be unique");
    projects.forEach((p, i) => console.assert(/^https?:\/\//.test(p.href), `projects[${i}].href must be URL`));
  }, []);

  const themeVars = theme === "dark" ? { bg: "#0f1240", text: BASE_PALETTE.light, card: "#ffffff0d" } : { bg: BASE_PALETTE.light, text: "#0f1240", card: "#00000008" };

  return (
    <BrowserRouter>
      <div className="min-h-screen relative" style={{ color: themeVars.text, background: themeVars.bg }}>
        <BreathingBackdrop theme={theme} />
        <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
        <Routes>
          <Route path="/" element={<Home theme={theme} themeVars={themeVars} />} />
          <Route path="/projeto/:slug" element={<ProjectDetail theme={theme} themeVars={themeVars} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

// ===== Backdrop (breathing gradient) =====
function BreathingBackdrop({ theme }: { theme: "dark" | "light" }) {
  const c1 = BASE_PALETTE.primary;
  const c2 = BASE_PALETTE.dark;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: [0.55, 0.75, 0.55] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `radial-gradient(60% 40% at 15% 20%, ${c1}33, transparent 60%), radial-gradient(40% 35% at 80% 10%, ${c2}66, transparent 70%), radial-gradient(50% 50% at 10% 90%, #ffffff26, transparent 70%)` }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        initial={{ opacity: 0.2 }}
        animate={{ opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        style={{ background: `linear-gradient(135deg, ${c2}55, transparent 60%)` }}
      />
    </>
  );
}

// ===== Navbar =====
function Navbar({ theme, onToggleTheme }: { theme: "dark" | "light"; onToggleTheme: () => void }) {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl" style={{ background: theme === "dark" ? "#0f1240cc" : "#ffffffcc", color: theme === "dark" ? BASE_PALETTE.light : "#0f1240" }}>
      <Section className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
  <motion.div
    className="h-9 w-9 rounded-2xl shadow-[0_0_40px_-10px_rgba(212,20,90,0.8)] flex items-center justify-center"
    style={{ background: BASE_PALETTE.primary }}
    initial={{ rotate: -10, scale: 0.9 }}
    animate={{ rotate: 0, scale: 1 }}
    transition={{ type: "spring", stiffness: 120, damping: 10 }}
  >
    <Moon className="h-5 w-5 text-white" />
  </motion.div>
</div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] opacity-80">Estúdio</div>
            <Link to="/" className="text-lg font-semibold">Lua Design</Link>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm opacity-90">
          <a href="#projetos" className="hover:opacity-100">Projetos</a>
          <a href="#servicos" className="hover:opacity-100">Serviços</a>
          <a href="#sobre" className="hover:opacity-100">Sobre</a>
          <a href="#contato" className="hover:opacity-100">Contato</a>
          <Button className="rounded-xl" style={{ background: BASE_PALETTE.primary, color: BASE_PALETTE.light }}>Pedir Orçamento</Button>
          <button aria-label="toggle theme" onClick={onToggleTheme} className="p-2 rounded-lg border border-white/10 bg-white/10">{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
        </nav>
        <button onClick={() => setNavOpen((v) => !v)} className="md:hidden p-2 rounded-lg bg-white/10 border border-white/20">
          <ChevronRight className={`h-5 w-5 transition-transform ${navOpen ? "rotate-90" : ""}`} />
        </button>
      </Section>
      <AnimatePresence>
        {navOpen && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="md:hidden overflow-hidden border-t border-white/10" style={{ background: theme === "dark" ? "#0f1240f2" : "#fffffff2" }}>
            <Section className="py-3 grid grid-cols-2 gap-2 text-sm">
              {["Projetos", "Serviços", "Sobre", "Contato"].map((label) => (
                <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setNavOpen(false)} className="rounded-lg px-3 py-2 bg-white/10 border border-white/10">{label}</a>
              ))}
              <button onClick={() => { onToggleTheme(); setNavOpen(false); }} className="rounded-lg px-3 py-2 bg-white/10 border border-white/10 flex items-center gap-2">
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} Tema
              </button>
            </Section>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ===== Home Page =====
function Home({ theme, themeVars }: { theme: "dark" | "light"; themeVars: { bg: string; text: string; card: string } }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useTransform(mx, [0, 1], [-10, 10]);
  const y = useTransform(my, [0, 1], [-10, 10]);

  const allTags = useMemo(() => ["Todos", ...Array.from(new Set(projects.flatMap((p) => p.tags)))], []);
  const [activeTag, setActiveTag] = useState("Todos");
  const filtered = useMemo(() => (activeTag === "Todos" ? projects : projects.filter((p) => p.tags.includes(activeTag))), [activeTag]);

  return (
    <>
      <ScrollProgress />
      {/* HERO */}
      <Section className="pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge>Branding • UI/UX • Social</Badge>
            <FancyHeadline theme={theme}>
              <span>Design que dá</span><span className="inline-flex items-center gap-2">voz <span className="px-3 py-1 rounded-full text-sm" style={{ background: BASE_PALETTE.primary, color: "#fff" }}>+ impacto</span></span><span>à sua <em className="not-italic font-extrabold">marca</em>.</span>
            </FancyHeadline>
            <p className="mt-6 text-lg max-w-xl opacity-90">Eu sou <span className="font-medium">Lua</span>, designer gráfica. Identidades visuais, interfaces e campanhas que conectam — com estratégia e beleza.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projetos"><Button className="rounded-xl" style={{ background: BASE_PALETTE.primary, color: BASE_PALETTE.light }}>Ver projetos <ArrowRight className="ml-2 h-4 w-4" /></Button></a>
              <a href="#contato" className="rounded-xl px-4 py-2 border border-white/20 bg-white/10">Falar com a Lua</a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 text-sm opacity-90">
              <SoftCard className="p-4 text-center"><div className="text-2xl font-bold">30+</div><div>Marcas</div></SoftCard>
              <SoftCard className="p-4 text-center"><div className="text-2xl font-bold">6</div><div>Áreas criativas</div></SoftCard>
              <SoftCard className="p-4 text-center"><div className="text-2xl font-bold">∞</div><div>Ideias</div></SoftCard>
            </div>
          </div>

          <motion.div className="relative" initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}
            onMouseMove={(e: any) => { const rect = e.currentTarget.getBoundingClientRect(); const px = (e.clientX - rect.left) / rect.width; const py = (e.clientY - rect.top) / rect.height; mx.set(px); my.set(py); }}>
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
              <motion.img alt="Lua Design hero" className="h-full w-full object-cover" style={{ x, y }} initial={{ y: 0, rotate: 0 }} animate={{ rotate: [0, 0.6, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} src={HERO_PATH}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = HERO_FALLBACK; }} />
            </div>
            <motion.div className="absolute -bottom-6 -left-6 hidden lg:block" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}>
              <SoftCard className="px-4 py-3 text-sm opacity-90">Agenda aberta para novos projetos ✨</SoftCard>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* SERVIÇOS */}
      <Section id="servicos" className="py-14">
        <div className="flex items-end justify-between mb-6"><h2 className="text-3xl md:text-4xl font-semibold">Serviços</h2></div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Palette className="h-6 w-6" />, title: "Branding Completo", items: ["Naming & Logo", "Guia de Estilo", "Kit Social"] },
            { icon: <Sparkles className="h-6 w-6" />, title: "UI/UX & Web", items: ["Website/App", "Protótipos", "Design System"] },
            { icon: <FileText className="h-6 w-6" />, title: "Campanhas & Print", items: ["Posters", "Materiais de Evento", "Packaging"] },
          ].map((s, i) => (
            <SoftCard key={i} className="p-6 group hover:shadow-2xl transition-shadow">
              <div className="flex items-center gap-2 text-lg font-medium">{s.icon} {s.title}</div>
              <ul className="mt-3 space-y-2 opacity-90">
                {s.items.map((it, k) => (<li key={k} className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full" style={{ background: BASE_PALETTE.primary }} /> {it}</li>))}
              </ul>
            </SoftCard>
          ))}
        </div>
      </Section>

      {/* PROJETOS */}
      <Section id="projetos" className="py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <h2 className="text-3xl md:text-4xl font-semibold">Projetos</h2>
          <div className="flex items-center gap-3">
            <Filter className="h-4 w-4 opacity-70" />
            <div className="flex flex-wrap gap-2">
              {allTags.map((t) => (
                <button key={t} onClick={() => setActiveTag(t)} className={`px-3 py-1 rounded-full text-sm border ${activeTag === t ? "bg-white/20" : "bg-white/10"}`} style={{ borderColor: "#ffffff22" }}>{t}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (<ProjectCard key={p.slug} p={p} i={i} />))}
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section className="py-16" id="sobre">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Clientes</h2>
        <div className="relative overflow-hidden">
          <div className="flex gap-6">
            {testimonials.map((t, i) => (
              <SoftCard key={i} className="p-6 min-w-[300px] max-w-md">
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full border border-white/20" />
                  <div><div className="font-medium">{t.name}</div><div className="text-sm opacity-80">{t.role}</div></div>
                </div>
                <p className="mt-4 opacity-90">“{t.quote}”</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTATO */}
      <Section id="contato" className="py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">Vamos criar algo bonito?</h2>
            <p className="mt-3 opacity-80">Conte um pouco sobre o seu projeto e receba uma proposta personalizada.</p>
            <div className="mt-6 flex gap-3 opacity-90">
              <a href="mailto:raisalua9@gmail.com" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2"><Mail className="h-4 w-4" /> raisalua9@gmail.com</a>
              <a href="tel:+351910000000" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2"><Phone className="h-4 w-4" /> +351 964 675 677</a>
            </div>
            <div className="mt-6 flex gap-3 opacity-80">
              <a href="https://www.behance.net/rlua" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4"><path fill="currentColor" d="M4 7h7a3 3 0 0 1 0 6H4V7m7-2H2v14h2v-6h7a5 5 0 0 0 0-10M14 7h6v2h-6V7m1 4h5.5a3.5 3.5 0 1 1 0 7H15v-2h5.5a1.5 1.5 0 1 0 0-3H15v-2Z"/></svg>
                Behance
              </a>
              <a href="https://www.instagram.com/designerrlua/" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:opacity-100"><Instagram className="h-4 w-4" /> Instagram</a>
              <a href="https://www.linkedin.com/in/raisalua/" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:opacity-100"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            </div>
          </div>

          <SoftCard className="p-6">
            <form action="https://formspree.io/f/xbldzzzz" method="POST" className="grid gap-4">
              <div><label className="text-sm opacity-80">Nome</label><input name="name" required className="mt-1 w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 outline-none" placeholder="Seu nome" /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-sm opacity-80">Email</label><input name="email" type="email" required className="mt-1 w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 outline-none" placeholder="voce@exemplo.com" /></div>
                <div><label className="text-sm opacity-80">Orçamento</label><select name="budget" className="mt-1 w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 outline-none"><option>Até €500</option><option>€500 — €1500</option><option>€1500 — €3000</option><option>€3000+</option></select></div>
              </div>
              <div><label className="text-sm opacity-80">Mensagem</label><textarea name="message" rows={4} required className="mt-1 w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 outline-none" placeholder="Conte sobre seu projeto" /></div>
              <Button type="submit" className="rounded-xl" style={{ background: BASE_PALETTE.primary, color: BASE_PALETTE.light }}>Enviar mensagem</Button>
            </form>
          </SoftCard>
        </div>
      </Section>
    </>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const navigate = useNavigate();
  return (
    <motion.button onClick={() => navigate(`/projeto/${p.slug}`)} className="text-left group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05 }}>
      <img src={p.image} alt={p.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition" />
      <div className="absolute bottom-0 p-4">
        <div className="text-sm mb-1 flex flex-wrap gap-2 opacity-90">{p.tags.map((t: string) => (<span key={t} className="rounded-full bg-black/50 px-2 py-0.5 border border-white/10">{t}</span>))}</div>
        <h4 className="text-lg font-semibold">{p.title}</h4>
        <p className="text-sm opacity-80 mt-1 max-w-sm">{p.desc}</p>
      </div>
    </motion.button>
  );
}

// ===== Project Detail Page =====
function ProjectDetail({ theme, themeVars }: { theme: "dark" | "light"; themeVars: { bg: string; text: string; card: string } }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    console.assert(slug && typeof slug === "string", "slug param missing");
    console.assert(project, `project not found for slug: ${slug}`);
  }, [slug]);

  if (!project) return (
    <Section className="py-24 text-center">
      <h1 className="text-3xl font-semibold mb-4">Projeto não encontrado</h1>
      <Button onClick={() => navigate(-1)} className="rounded-xl" style={{ background: BASE_PALETTE.primary, color: BASE_PALETTE.light }}>Voltar</Button>
    </Section>
  );

  const gallery = [project.image, project.image, project.image];
  const [idx, setIdx] = useState(0);

  return (
    <>
      <Section className="pt-16 pb-10">
        <button onClick={() => navigate(-1)} className="text-sm opacity-80 hover:opacity-100">← Voltar</button>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
  <span
    className="inline-block bg-clip-text text-transparent"
    style={{
      backgroundImage: `linear-gradient(90deg, ${BASE_PALETTE.primary}, ${BASE_PALETTE.light})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    }}
  >
    {project.title}
  </span>
</h1>

        <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((t) => (<span key={t} className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-sm">{t}</span>))}</div>
      </Section>
      <Section className="pb-16">
        <SoftCard className="overflow-hidden">
          <div className="relative aspect-video bg-black/40">
            <img src={gallery[idx]} alt={project.title} className="w-full h-full object-cover" />
            <button aria-label="anterior" onClick={() => setIdx((idx - 1 + gallery.length) % gallery.length)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 border border-white/20 px-3 py-2">‹</button>
            <button aria-label="próxima" onClick={() => setIdx((idx + 1) % gallery.length)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 border border-white/20 px-3 py-2">›</button>
          </div>
          <div className="p-6 grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h3 className="text-xl font-semibold mb-2">Sobre o projeto</h3>
              <p className="opacity-90">{project.desc}</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {["Briefing & Pesquisa", "Conceito & Direção de Arte", "Design & Iterações", "Entrega & Suporte"].map((step, i) => (
                  <SoftCard key={i} className="p-4"><div className="text-sm opacity-80">Etapa {i + 1}</div><div className="text-base font-medium">{step}</div></SoftCard>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <a href={project.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 w-full justify-center">Ver no Behance</a>
              <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 w-full justify-center">Voltar ao início</Link>
            </div>
          </div>
        </SoftCard>
      </Section>
    </>
  );
}

function NotFound() {
  return (
    <Section className="py-24 text-center">
      <h1 className="text-3xl font-semibold mb-4">Página não encontrada</h1>
      <Link to="/" className="underline">Voltar ao início</Link>
    </Section>
  );
}

// ===== Footer =====
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <Section className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 opacity-90">
        <div>© {new Date().getFullYear()} Lua Design — Todos os direitos reservados</div>
        <div className="flex items-center gap-6 text-sm">
          <a href="#projetos" className="hover:opacity-100">Portfólio</a>
          <a href="#servicos" className="hover:opacity-100">Serviços</a>
          <a href="#contato" className="hover:opacity-100">Contato</a>
        </div>
      </Section>
    </footer>
  );
}

// ===== Fancy Headline =====
function FancyHeadline({ children, theme }: { children: any; theme: "dark" | "light" }) {
  return (
    <div className="mt-6">
      <motion.h1 className="text-5xl md:text-6xl leading-[1.05] font-extrabold tracking-tight relative" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        style={{ WebkitTextStroke: theme === "dark" ? "1px rgba(255,255,255,0.15)" : "1px rgba(27,20,100,0.2)" }}>
        <motion.span className="bg-clip-text text-transparent inline-block" initial={{ backgroundPositionX: 0 }} animate={{ backgroundPositionX: [0, 200, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ backgroundImage: `linear-gradient(90deg, ${BASE_PALETTE.primary}, ${theme === "dark" ? "#ffffff" : BASE_PALETTE.dark})`, backgroundSize: "200% 100%" }}>
          {children}
        </motion.span>
        <span className="block mt-3 h-1 rounded-full" style={{ background: BASE_PALETTE.primary, width: "60%" }} />
      </motion.h1>
    </div>
  );
}

// ===== Scroll Progress =====
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / (h.scrollHeight - h.clientHeight); setProgress(p); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60]">
      <div className="h-1 bg-white/10" />
      <div className="h-1" style={{ width: `${Math.min(100, progress * 100)}%`, background: BASE_PALETTE.primary }} />
    </div>
  );
}
