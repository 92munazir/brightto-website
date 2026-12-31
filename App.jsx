import React from 'react';
import { ArrowUpRight, Sun, Zap, Activity, Cpu, Code2, CheckCircle2, Menu, Phone, Mail, MapPin, ArrowRight, Leaf, Gauge, Building2 } from 'lucide-react';

const services = [
  { icon: Sun, number: '01', title: 'Solar Energy Solutions', text: 'Practical solar solutions for homes and businesses — designed around your energy needs.', tags: ['On-grid', 'Off-grid', 'Hybrid'] },
  { icon: Zap, number: '02', title: 'Electrical Solutions', text: 'Electrical project support and solutions focused on safety, reliability and performance.', tags: ['Electrical projects', 'Energy systems', 'Support'] },
  { icon: Activity, number: '03', title: 'Industrial IoT', text: 'Connect machines, collect operational data and turn plant information into useful insights.', tags: ['IIoT', 'Monitoring', 'Dashboards'] },
  { icon: Code2, number: '04', title: 'Software & Applications', text: 'Purpose-built web applications and business software that simplify everyday operations.', tags: ['Web applications', 'Java', 'React'] },
];

const highlights = [
  { icon: Gauge, title: 'Smart energy visibility', text: 'Bring consumption and generation information into one clear view.' },
  { icon: Cpu, title: 'Connected operations', text: 'Make industrial data more accessible for monitoring and decision-making.' },
  { icon: Leaf, title: 'A more efficient future', text: 'Explore technology-led ways to use energy and resources thoughtfully.' },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <div className="topline"><span>ENERGY · ELECTRICAL · TECHNOLOGY</span><span>Building smarter solutions from Purulia, West Bengal</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="BrightTo Enterprises home">
        <span className="brand-mark"><Sun size={25} strokeWidth={2.4}/><i /></span>
        <span className="brand-name">BRIGHT<span>TO</span><small>ENTERPRISES</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu /></button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#approach" onClick={closeMenu}>Our approach</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INNOVATION FOR EVERYDAY PROGRESS</div>
          <h1>Powering a<br/><em>smarter</em> future.</h1>
          <p className="hero-lead">Bringing together clean energy, electrical expertise and digital technology to create solutions that move people and businesses forward.</p>
          <div className="hero-actions"><a className="btn btn-green" href="#services">Explore our services <ArrowUpRight size={18}/></a><a className="text-link" href="#about">Discover BrightTo <ArrowRight size={17}/></a></div>
          <div className="hero-note"><span className="pulse-dot"/> SOLUTIONS FOR HOMES, BUSINESSES & INDUSTRY</div>
        </div>
        <div className="hero-art" aria-label="Illustration of solar energy and connected technology">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="sun-core"><Sun size={76} strokeWidth={1.15}/></div>
          <div className="solar-panel"><div className="panel-grid"/><div className="panel-shine"/></div>
          <div className="energy-path path-a"/><div className="energy-path path-b"/>
          <div className="float-card card-energy"><span className="mini-icon"><Zap size={16}/></span><span><b>Clean energy</b><small>Designed for your needs</small></span></div>
          <div className="float-card card-data"><span className="mini-icon mini-blue"><Activity size={16}/></span><span><b>Connected systems</b><small>Data into decisions</small></span></div>
          <div className="art-caption">ENERGY MEETS TECHNOLOGY <span>●</span></div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span className="bottom-rule"/><span>BRIGHT IDEAS. REAL-WORLD IMPACT.</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">01 — WHO WE ARE</div>
        <div className="intro-content"><h2>One enterprise.<br/><span>Multiple possibilities.</span></h2><div><p className="intro-text">BrightTo Enterprises brings energy and technology together. We work across solar energy, electrical solutions, industrial IoT and software development — helping customers explore practical solutions for a changing world.</p><p className="muted">Our focus is simple: understand the requirement, choose the right technology and build a solution that is useful in the real world.</p><a className="under-link" href="#contact">Talk to our team <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading"><div><div className="section-kicker">02 — WHAT WE DO</div><h2>Solutions built<br/>around <span>your world.</span></h2></div><p>From the rooftop to the factory floor, we connect dependable solutions with modern technology.</p></div>
        <div className="service-grid">{services.map(({icon: Icon, number, title, text, tags}) => <article className="service-card" key={number}><div className="service-top"><span className="service-icon"><Icon size={23}/></span><span className="service-number">{number}</span></div><h3>{title}</h3><p>{text}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" className="card-arrow" aria-label={`Ask about ${title}`}><ArrowUpRight size={19}/></a></article>)}</div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="approach-head"><div className="section-kicker">03 — THE BRIGHTTO DIFFERENCE</div><h2>Technology should<br/><span>make life simpler.</span></h2><p>We look beyond products and features. We focus on how a solution works for the people using it.</p></div>
        <div className="highlight-list">{highlights.map(({icon: Icon, title, text}, i) => <div className="highlight" key={title}><span className="highlight-num">0{i+1}</span><span className="highlight-icon"><Icon size={21}/></span><div><h3>{title}</h3><p>{text}</p></div><CheckCircle2 className="highlight-check" size={19}/></div>)}</div>
      </section>

      <section className="cta-band"><div className="cta-orb"/><div><div className="section-kicker">HAVE A PROJECT IN MIND?</div><h2>Let's make it<br/><em>happen.</em></h2><p>Tell us what you are looking to build, improve or understand.</p></div><a className="btn btn-dark" href="#contact">Start a conversation <ArrowUpRight size={18}/></a></section>

      <section className="contact section-pad" id="contact"><div><div className="section-kicker">04 — GET IN TOUCH</div><h2>Good things<br/>start with a <span>hello.</span></h2><p className="contact-copy">Have a question about solar, electrical work, industrial IoT or software? Reach out to BrightTo Enterprises.</p></div><div className="contact-panel"><a href="mailto:brighttosolar@gmail.com"><span className="contact-icon"><Mail size={19}/></span><span><small>EMAIL US</small><b>brighttosolar@gmail.com</b></span><ArrowUpRight size={18}/></a><a href="tel:+919062123784"><span className="contact-icon"><Phone size={19}/></span><span><small>CALL US</small><b>+91 90621 23784</b></span><ArrowUpRight size={18}/></a><div className="contact-location"><span className="contact-icon"><MapPin size={19}/></span><span><small>BASED IN</small><b>Purulia, West Bengal, India</b></span></div><a className="contact-web" href="https://brightto.co.in" target="_blank" rel="noreferrer">brightto.co.in <ArrowUpRight size={16}/></a></div></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sun size={22}/><i/></span><span className="brand-name">BRIGHT<span>TO</span><small>ENTERPRISES</small></span></a><span>© {new Date().getFullYear()} BrightTo Enterprises. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;
