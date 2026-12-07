import { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Atom, Bot, Boxes, Check,
  ChevronDown, Code2, Compass, Gamepad2, Globe2, Layers3, Menu,
  Moon, Orbit, Search, Shield, Sparkles, Sun, X, Zap
} from 'lucide-react';

type Project = {
  name: string; category: string; description: string; url: string;
  icon: typeof Orbit; status: 'Coming soon' | 'In development';
  accent: string; featured?: boolean;
};

const projects: Project[] = [
  { name: 'LUPIN MOVIES', category: 'Entertainment', description: 'A home for discovering movies and entertainment experiences.', url: 'https://movies.lupinverse.site', icon: Orbit, status: 'Coming soon', accent: 'cyan', featured: true },
  { name: 'LUPIN AI', category: 'AI & Technology', description: 'A growing collection of intelligent tools and AI-powered experiences.', url: 'https://ai.lupinverse.site', icon: Bot, status: 'Coming soon', accent: 'violet', featured: true },
  { name: 'LUPIN APPS', category: 'Applications', description: 'Useful applications and software built for everyday digital life.', url: 'https://apps.lupinverse.site', icon: Boxes, status: 'Coming soon', accent: 'blue' },
  { name: 'LUPIN GAMES', category: 'Gaming', description: 'Interactive worlds, experiments and gaming projects.', url: 'https://games.lupinverse.site', icon: Gamepad2, status: 'Coming soon', accent: 'pink' },
  { name: 'LUPIN STUDIO', category: 'Web Development', description: 'Digital design, websites and creative development services.', url: 'https://studio.lupinverse.site', icon: Code2, status: 'Coming soon', accent: 'cyan' },
  { name: 'LUPIN HUB', category: 'Community', description: 'A connected space for communities, collaboration and updates.', url: 'https://hub.lupinverse.site', icon: Globe2, status: 'Coming soon', accent: 'violet' },
];

const categories = ['All', 'AI & Technology', 'Applications', 'Gaming', 'Entertainment', 'Web Development', 'Community'];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);

  const visibleProjects = useMemo(() => projects.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  const nav = [
    ['Universe', '#universe'], ['About', '#about'], ['Contact', '#contact']
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@lupinverse.site');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = 'mailto:hello@lupinverse.site'; }
  };

  return (
    <div className={dark ? 'site dark' : 'site light'}>
      <div className="starfield" aria-hidden="true" />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" aria-label="LUPINVERSE home">
          <span className="brand-mark"><span>L</span><i /></span>
          <span className="brand-name">LUPIN<span>VERSE</span><small>EXPLORE BEYOND LIMITS</small></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#universe">Explore <ArrowUpRight size={15}/></a>
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> THE DIGITAL UNIVERSE</div>
            <h1>Explore<br/><span className="gradient-text">Beyond Limits.</span></h1>
            <p className="hero-description">One universe. Endless possibilities. Discover a connected world of technology, artificial intelligence, creativity and digital experiences.</p>
            <div className="hero-buttons">
              <a className="button primary" href="#universe">Explore the universe <ArrowUpRight size={17}/></a>
              <a className="button secondary" href="#about">Discover LUPINVERSE <ArrowDown size={16}/></a>
            </div>
            <div className="hero-proof"><div className="proof-icon"><Shield size={16}/></div><span>Built around ideas. Driven by innovation.</span></div>
            <div className="hero-metrics"><div><strong>06</strong><span>DESTINATIONS</span></div><i/><div><strong>01</strong><span>CONNECTED UNIVERSE</span></div><i/><div><strong>∞</strong><span>POSSIBILITIES</span></div></div>
          </div>
          <div className="universe-art" aria-label="Abstract digital universe illustration">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
            <div className="planet"><div className="planet-core"/><div className="planet-shine"/></div>
            <div className="orbit-node node-one"><Bot size={18}/></div>
            <div className="orbit-node node-two"><Gamepad2 size={18}/></div>
            <div className="orbit-node node-three"><Code2 size={18}/></div>
            <div className="orbit-node node-four"><Sparkles size={18}/></div>
            <div className="art-label label-top"><span/> DIGITAL ECOSYSTEM</div>
            <div className="art-label label-bottom">TECHNOLOGY <b>×</b> CREATIVITY</div>
          </div>
          <div className="hero-scroll"><span/> SCROLL TO EXPLORE</div>
        </section>

        <section className="ticker" aria-label="LUPINVERSE focus areas">
          <div><Atom/> TECHNOLOGY <i>✳</i> <Bot/> ARTIFICIAL INTELLIGENCE <i>✳</i> <Gamepad2/> GAMING <i>✳</i> <Layers3/> DIGITAL CREATIVITY <i>✳</i> <Globe2/> CONNECTIVITY</div>
        </section>

        <section className="section universe-section" id="universe">
          <div className="section-heading">
            <div><div className="eyebrow">01 / THE ECOSYSTEM</div><h2>One universe.<br/><span className="gradient-text">Many possibilities.</span></h2></div>
            <p>Explore the projects and digital destinations growing within the LUPINVERSE ecosystem.</p>
          </div>
          <div className="project-tools">
            <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search the universe..." aria-label="Search projects"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15}/></button>}</div>
            <div className="filter-wrap"><span>Explore by</span><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter projects">{categories.map(c => <option key={c}>{c}</option>)}</select><ChevronDown size={14}/></div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return <article className={`project-card accent-${project.accent} ${project.featured ? 'featured' : ''}`} key={project.name} style={{animationDelay: `${index * 65}ms`}}>
                <div className="card-top"><div className="project-icon"><Icon size={22}/></div>{project.featured && <span className="featured-label"><Sparkles size={11}/> FEATURED</span>}<span className="status"><i/>{project.status}</span></div>
                <div className="card-content"><div className="card-category">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p></div>
                <a className="card-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>Explore destination <ArrowUpRight size={17}/></a>
              </article>;
            })}
            {visibleProjects.length === 0 && <div className="empty-state"><Search size={25}/><h3>No destinations found</h3><p>Try another search or category.</p><button className="text-button" onClick={() => {setQuery('');setCategory('All')}}>Clear filters</button></div>}
          </div>
          <div className="universe-foot"><span><i className="live-dot"/> 6 destinations mapped · More worlds are on the way</span><span>THE UNIVERSE IS EXPANDING <ArrowUpRight size={14}/></span></div>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto-visual"><div className="manifesto-ring ring-one"/><div className="manifesto-ring ring-two"/><div className="manifesto-core"><span>L</span><small>∞</small></div><div className="manifesto-caption">A NEW DIGITAL FRONTIER</div></div>
          <div className="manifesto-copy"><div className="eyebrow">02 / OUR VISION</div><h2>Not just a brand.<br/><span className="gradient-text">A whole universe.</span></h2><p>LUPINVERSE is an independent digital ecosystem bringing ideas to life through technology, software, artificial intelligence, entertainment and creative experiences.</p><p>Every project has its own purpose. Together, they form one connected universe built to explore what is possible.</p><div className="vision-points"><div><Zap size={17}/><span>Innovation without boundaries</span></div><div><Compass size={17}/><span>Ideas turned into experiences</span></div><div><Orbit size={17}/><span>Independent projects, one universe</span></div></div></div>
        </section>

        <section className="cta-section">
          <div className="cta-glow"/><div className="eyebrow">03 / YOUR NEXT MOVE</div>
          <h2>Ready to enter<br/><span className="gradient-text">the universe?</span></h2>
          <p>Have an idea, a project or an opportunity to collaborate? Let's make something meaningful.</p>
          <a className="button primary" href="https://wa.me/48699530153" target="_blank" rel="noreferrer">Let's connect <ArrowUpRight size={17}/></a>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><span>L</span><i/></span><span className="brand-name">LUPIN<span>VERSE</span><small>EXPLORE BEYOND LIMITS</small></span></a><p>A universe of technology, creativity<br/>and digital innovation.</p></div>
          <div className="footer-col"><h4>EXPLORE</h4><a href="#universe">Our universe</a><a href="#about">Our vision</a><a href="#contact">Contact</a></div>
          <div className="footer-col"><h4>DESTINATIONS</h4><a href="https://movies.lupinverse.site">Movies</a><a href="https://ai.lupinverse.site">AI & Technology</a><a href="https://apps.lupinverse.site">Applications</a><a href="https://games.lupinverse.site">Games</a></div>
          <div className="footer-col"><h4>GET IN TOUCH</h4><a href="tel:+48699530153">+48 699 530 153</a><a href="https://wa.me/48699530153" target="_blank" rel="noreferrer">WhatsApp ↗</a><button className="footer-copy" onClick={copyEmail}>{copied ? <><Check size={14}/> Copied</> : 'hello@lupinverse.site'}</button></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} LUPINVERSE. All rights reserved.</span><span>INDEPENDENTLY BUILT · ALWAYS EVOLVING</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

export default App;