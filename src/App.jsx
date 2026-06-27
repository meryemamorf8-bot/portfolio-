import { useState, useEffect, useRef } from "react";
// 👉 METS TA PHOTO ICI : place le fichier dans src/ et garde ce nom, ou change-le.
const photo = "https://placehold.co/300x300/0a0a0f/22d3ee?text=Meryem";
/* ─── Icônes SVG inline (aucune librairie à installer) ─── */
const I = ({ d, size = 20, fill = "none", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);
const Sun = (p) => <I {...p} d={["M12 1v2","M12 21v2","M4.2 4.2l1.4 1.4","M18.4 18.4l1.4 1.4","M1 12h2","M21 12h2","M4.2 19.8l1.4-1.4","M18.4 5.6l1.4-1.4","M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"]} />;
const Moon = (p) => <I {...p} d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />;
const Menu = (p) => <I {...p} d={["M3 12h18","M3 6h18","M3 18h18"]} />;
const Close = (p) => <I {...p} d={["M18 6L6 18","M6 6l12 12"]} />;
const Github = (p) => <I {...p} d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 20 4.8 4.8 4.8 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A4.8 4.8 0 0 0 5 4.8a5.2 5.2 0 0 0-1.4 3.7c0 5.1 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 9 17.8V22" />;
const Linkedin = (p) => <I {...p} d={["M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z","M2 9h4v12H2z","M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"]} />;
const Mail = (p) => <I {...p} d={["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z","M22 6l-10 7L2 6"]} />;
const MapPin = (p) => <I {...p} d={["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z","M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"]} />;
const ArrowUp = (p) => <I {...p} d={["M7 17L17 7","M7 7h10v10"]} />;
const Send = (p) => <I {...p} d={["M22 2L11 13","M22 2l-7 20-4-9-9-4 20-7z"]} />;
const Check = (p) => <I {...p} d={["M22 11.1V12a10 10 0 1 1-5.9-9.1","M22 4L12 14.1l-3-3"]} />;
const Chevron = (p) => <I {...p} d="M9 18l6-6-6-6" />;
const Code = (p) => <I {...p} d={["M16 18l6-6-6-6","M8 6l-6 6 6 6"]} />;
const Layers = (p) => <I {...p} d={["M12 2L2 7l10 5 10-5-10-5z","M2 17l10 5 10-5","M2 12l10 5 10-5"]} />;
const Sparkle = (p) => <I {...p} d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />;
const Sheet = (p) => <I {...p} d={["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z","M14 2v6h6","M8 13h8","M8 17h8","M8 9h2"]} />;
const Head = (p) => <I {...p} d="M3 14v-3a9 9 0 0 1 18 0v3m0 0a3 3 0 0 1-3 3h-1v-6h1a3 3 0 0 1 3 3zm-18 0a3 3 0 0 0 3 3h1v-6H6a3 3 0 0 0-3 3z" />;
const Database = (p) => <I {...p} d={["M12 2c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z","M20 5v6c0 1.7-3.6 3-8 3s-8-1.3-8-3V5","M20 11v6c0 1.7-3.6 3-8 3s-8-1.3-8-3v-6"]} />;

/* ─── TES LIENS (modifie ici si besoin) ─── */
const LINKS = {
  github: "https://github.com/meryemamorf8-bot",
  linkedin: "https://www.linkedin.com/in/meryem-amor-585427373/",
  email: "mailto:meryemamorf8@gmail.com",
};
const SOCIALS = [
  { Ic: Github, url: LINKS.github, label: "GitHub" },
  { Ic: Linkedin, url: LINKS.linkedin, label: "LinkedIn" },
  { Ic: Mail, url: LINKS.email, label: "Email" },
];

const SKILLS = [
  { name: "HTML & CSS", level: 90, icon: Code, hue: "from-orange-400 to-rose-500" },
  { name: "JavaScript", level: 80, icon: Code, hue: "from-amber-300 to-orange-500" },
  { name: "React", level: 78, icon: Layers, hue: "from-cyan-400 to-blue-500" },
  { name: "Tailwind CSS", level: 85, icon: Sparkle, hue: "from-teal-400 to-cyan-500" },
  { name: "Data Entry", level: 95, icon: Sheet, hue: "from-violet-400 to-purple-500" },
  { name: "Virtual Assistance", level: 92, icon: Head, hue: "from-fuchsia-400 to-pink-500" },
];

const PROJECTS = [
  { title: "EEG-CogState", desc: "Plateforme d'analyse de signaux EEG pour la classification d'états cognitifs (concentration / relaxation), avec machine learning et IA explicable (SHAP). Déployée en ligne avec Streamlit.", tags: ["Python", "Machine Learning", "Streamlit"], icon: Sparkle, accent: "from-emerald-500/20 to-teal-500/20", code: "https://github.com/meryemamorf8-bot/EEG-CogState", demo: "https://eeg-cogstate-dqoaafbqonhbgxnr7rvdys.streamlit.app/" },
  { title: "Portfolio Website", desc: "Personal portfolio built with React and Tailwind CSS, fully responsive with dark mode.", tags: ["React", "Tailwind", "UI/UX"], icon: Layers, accent: "from-cyan-500/20 to-blue-500/20" },
  { title: "Task Manager App", desc: "Responsive task management application built using React with local persistence.", tags: ["React", "Hooks", "State"], icon: Check, accent: "from-violet-500/20 to-fuchsia-500/20" },
  { title: "Data Entry Services", desc: "Professional administrative support, data organization and spreadsheet automation.", tags: ["Excel", "Admin", "Accuracy"], icon: Database, accent: "from-amber-500/20 to-orange-500/20" },
];

const NAV = ["Home", "About", "Skills", "Projects", "Contact"];

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${className} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const m = NAV.find((n) => n.toLowerCase() === e.target.id);
          if (m) setActive(m);
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const t = dark
    ? { bg: "bg-[#0a0a0f]", text: "text-zinc-100", sub: "text-zinc-400", card: "bg-white/[0.03] border-white/[0.08]", cardHover: "hover:border-cyan-400/40 hover:bg-white/[0.05]", nav: "bg-[#0a0a0f]/70 border-white/[0.06]", input: "bg-white/[0.04] border-white/10 text-zinc-100 placeholder-zinc-500", sectionAlt: "bg-white/[0.015]", pill: "bg-white/[0.05] border-white/10 text-zinc-300", ring: "border-[#0a0a0f]" }
    : { bg: "bg-[#faf9f6]", text: "text-zinc-900", sub: "text-zinc-600", card: "bg-white border-zinc-200/80 shadow-sm", cardHover: "hover:border-cyan-500/50 hover:shadow-lg", nav: "bg-[#faf9f6]/80 border-zinc-200/70", input: "bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400", sectionAlt: "bg-zinc-100/60", pill: "bg-zinc-100 border-zinc-200 text-zinc-700", ring: "border-[#faf9f6]" };

  return (
    <div className={`min-h-screen ${t.bg} ${t.text} transition-colors duration-500 selection:bg-cyan-400/30`} style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@600;700;800&display=swap');
        html { scroll-behavior: smooth; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes spin-slow { to { transform: rotate(360deg) } }
        @keyframes grow { from { width: 0 } }
        .font-display { font-family: 'Syne', sans-serif; }
      `}</style>

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-[120px] ${dark ? "bg-cyan-500/10" : "bg-cyan-400/20"}`} />
        <div className={`absolute top-1/3 -left-40 h-[26rem] w-[26rem] rounded-full blur-[120px] ${dark ? "bg-fuchsia-500/10" : "bg-violet-400/15"}`} />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 z-50 w-full backdrop-blur-xl border-b ${t.nav} transition-colors duration-500`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <button onClick={() => scrollTo("home")} className="font-display text-xl font-extrabold tracking-tight">
            Meryem<span className="text-cyan-400"> Amor</span>
          </button>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n}>
                <button onClick={() => scrollTo(n)} className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${active === n ? "text-cyan-400" : `${t.sub} hover:${dark ? "text-white" : "text-black"}`}`}>
                  {n}{active === n && <span className="absolute inset-0 -z-10 rounded-full bg-cyan-400/10" />}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark((d) => !d)} aria-label="Toggle theme" className={`grid h-10 w-10 place-items-center rounded-full border ${t.card} ${t.cardHover} transition`}>
              {dark ? <Sun size={18} className="text-amber-300" /> : <Moon size={18} className="text-indigo-500" />}
            </button>
            <button onClick={() => setMenuOpen((o) => !o)} className={`grid h-10 w-10 place-items-center rounded-full border md:hidden ${t.card}`} aria-label="Menu">
              {menuOpen ? <Close size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className={`border-t md:hidden ${t.nav}`}>
            <ul className="flex flex-col px-6 py-2">
              {NAV.map((n) => (
                <li key={n}>
                  <button onClick={() => scrollTo(n)} className={`flex w-full items-center justify-between py-3 text-sm font-medium ${t.sub}`}>{n} <Chevron size={16} /></button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 text-center">
        <Reveal>
          <div className="relative mb-8 inline-block">
            <div className="absolute inset-0 animate-[spin-slow_8s_linear_infinite] rounded-full bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-amber-400 blur-[2px]" />
            <div className={`relative h-36 w-36 overflow-hidden rounded-full border-4 ${t.ring} animate-[float_5s_ease-in-out_infinite]`}>
              <img src={photo} alt="Meryem Amor" className="h-full w-full object-cover" />
            </div>
            <span className={`absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white shadow-lg ring-4 ${t.ring}`}>
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <span className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm ${t.pill}`}>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />Available for freelance work
          </span>
        </Reveal>

        <Reveal delay={200}>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Computer Science<br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 bg-clip-text text-transparent">Student & Freelancer</span>
          </h1>
        </Reveal>

        <Reveal delay={300}>
          <p className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed ${t.sub}`}>
            Passionate about web development, problem solving, and building modern digital experiences. I also provide professional Virtual Assistant, Data Entry, and Administrative Support services with accuracy and efficiency.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button onClick={() => scrollTo("contact")} className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-105 hover:shadow-cyan-500/40">
              Hire Me<ArrowUp size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button onClick={() => scrollTo("projects")} className={`rounded-full border px-8 py-3.5 font-semibold transition hover:scale-105 ${t.card} ${t.cardHover}`}>View Projects</button>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-10 flex items-center gap-3">
            {SOCIALS.map(({ Ic, url, label }, i) => (
              <a key={i} href={url} target="_blank" rel="noreferrer" aria-label={label} className={`grid h-11 w-11 place-items-center rounded-full border transition hover:scale-110 hover:text-cyan-400 ${t.card} ${t.cardHover}`}><Ic size={18} /></a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className={`relative px-6 py-28 md:px-10 ${t.sectionAlt}`}>
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Get to know me</p>
            <h2 className="font-display mb-14 text-center text-4xl font-extrabold md:text-5xl">About Me</h2>
          </Reveal>
          <div className="grid items-center gap-10 md:grid-cols-5">
            <Reveal delay={100} className="md:col-span-2">
              <div className={`rounded-3xl border p-8 ${t.card}`}>
                <div className="flex items-center gap-3 text-cyan-400"><MapPin size={20} /><span className="font-semibold">Tunisia</span></div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[{ n: "1st", l: "Year CS" }, { n: "6+", l: "Skills" }, { n: "4+", l: "Projects" }, { n: "100%", l: "Dedication" }].map((s) => (
                    <div key={s.l} className={`rounded-2xl border p-4 text-center ${t.pill}`}>
                      <div className="font-display text-2xl font-extrabold text-cyan-400">{s.n}</div>
                      <div className={`text-xs ${t.sub}`}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={200} className="md:col-span-3">
              <p className={`text-lg leading-8 ${t.sub}`}>
                I am a first-year <span className={dark ? "text-white font-semibold" : "text-black font-semibold"}>Computer Science student</span> from Tunisia with a strong interest in software development and technology. I enjoy creating responsive websites using React and JavaScript while continuously improving my programming skills.
              </p>
              <p className={`mt-4 text-lg leading-8 ${t.sub}`}>
                My goal is to build impactful digital solutions and gain valuable experience through freelance projects — combining technical precision with reliable administrative support.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative px-6 py-28 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">What I bring</p>
            <h2 className="font-display mb-14 text-center text-4xl font-extrabold md:text-5xl">Skills & Expertise</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s, i) => {
              const Ic = s.icon;
              return (
                <Reveal key={s.name} delay={i * 80}>
                  <div className={`group h-full rounded-3xl border p-6 transition ${t.card} ${t.cardHover}`}>
                    <div className="mb-5 flex items-center justify-between">
                      <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.hue} text-white shadow-lg`}><Ic size={22} /></div>
                      <span className="font-display text-2xl font-extrabold opacity-20 transition group-hover:opacity-60">{s.level}%</span>
                    </div>
                    <h3 className="mb-3 text-lg font-bold">{s.name}</h3>
                    <div className={`h-2 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-zinc-200"}`}>
                      <div className={`h-full rounded-full bg-gradient-to-r ${s.hue}`} style={{ width: `${s.level}%`, animation: "grow 1.2s ease-out" }} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={`relative px-6 py-28 md:px-10 ${t.sectionAlt}`}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Selected work</p>
            <h2 className="font-display mb-14 text-center text-4xl font-extrabold md:text-5xl">Featured Projects</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PROJECTS.map((p, i) => {
              const Ic = p.icon;
              return (
                <Reveal key={p.title} delay={i * 100}>
                  <div className={`group relative h-full overflow-hidden rounded-3xl border p-7 transition ${t.card} ${t.cardHover}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 transition group-hover:opacity-100`} />
                    <div className="relative">
                      <div className="mb-6 flex items-center justify-between">
                        <div className={`grid h-12 w-12 place-items-center rounded-2xl border ${t.pill}`}><Ic size={22} className="text-cyan-400" /></div>
                        <ArrowUp size={20} className={`transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400 ${t.sub}`} />
                      </div>
                      <h3 className="mb-2 text-xl font-bold">{p.title}</h3>
                      <p className={`mb-5 text-sm leading-6 ${t.sub}`}>{p.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (<span key={tag} className={`rounded-full border px-3 py-1 text-xs font-medium ${t.pill}`}>{tag}</span>))}
                      </div>
                      {(p.code || p.demo) && (
                        <div className="mt-5 flex gap-3">
                          {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500/20"><Github size={14} /> Code</a>}
                          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/20"><ArrowUp size={14} /> Live Demo</a>}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative px-6 py-28 md:px-10">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Say hello</p>
            <h2 className="font-display mb-4 text-center text-4xl font-extrabold md:text-5xl">Let's Work Together</h2>
            <p className={`mx-auto mb-14 max-w-xl text-center ${t.sub}`}>Available for freelance projects, collaborations, and internships. Fill out the form and I'll get back to you shortly.</p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-5">
            <Reveal delay={100} className="md:col-span-2">
              <div className="flex h-full flex-col gap-4">
                <a href={LINKS.email} className={`flex items-center gap-4 rounded-2xl border p-5 transition hover:scale-[1.02] ${t.card} ${t.cardHover}`}>
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white"><Mail size={18} /></div>
                  <div className="min-w-0"><div className={`text-xs ${t.sub}`}>Email</div><div className="truncate font-semibold">meryemamorf8@gmail.com</div></div>
                </a>
                <div className={`flex items-center gap-4 rounded-2xl border p-5 ${t.card}`}>
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white"><MapPin size={18} /></div>
                  <div className="min-w-0"><div className={`text-xs ${t.sub}`}>Location</div><div className="truncate font-semibold">Tunisia</div></div>
                </div>
                <div className={`mt-auto flex gap-3 rounded-2xl border p-5 ${t.card}`}>
                  {SOCIALS.map(({ Ic, url, label }, i) => (<a key={i} href={url} target="_blank" rel="noreferrer" aria-label={label} className={`grid h-10 w-10 place-items-center rounded-xl border transition hover:scale-110 hover:text-cyan-400 ${t.pill}`}><Ic size={16} /></a>))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={200} className="md:col-span-3">
              <div className={`rounded-3xl border p-7 md:p-8 ${t.card}`}>
                {sent && (
                  <div className="mb-5 flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-emerald-400"><Check size={20} /><span className="text-sm font-medium">Message sent! I'll reply soon.</span></div>
                )}
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={`mb-1.5 block text-sm font-medium ${t.sub}`}>Name</label>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${t.input} ${errors.name ? "border-rose-400" : ""}`} />
                      {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label className={`mb-1.5 block text-sm font-medium ${t.sub}`}>Email</label>
                      <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${t.input} ${errors.email ? "border-rose-400" : ""}`} />
                      {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className={`mb-1.5 block text-sm font-medium ${t.sub}`}>Message</label>
                    <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${t.input} ${errors.message ? "border-rose-400" : ""}`} />
                    {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                  </div>
                  <button onClick={handleSubmit} className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02] hover:shadow-cyan-500/40">
                    Send Message<Send size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className={`border-t px-6 py-8 text-center ${t.nav}`}>
        <p className={`text-sm ${t.sub}`}>© {new Date().getFullYear()} <span className="font-semibold">Meryem Amor</span> — Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}
