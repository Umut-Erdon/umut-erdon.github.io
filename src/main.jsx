import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, Download, Code2, Database, BrainCircuit, Globe2, Menu, X, ExternalLink } from 'lucide-react';
import './style.css';

const content = {
  tr: {
    nav: ['Hakkımda', 'Yetkinlikler', 'Projeler', 'Deneyim', 'İletişim'],
    available: 'Yeni fırsatlara açık',
    role: 'Yazılım Geliştirici',
    intro: 'Fikirleri çalışan dijital ürünlere dönüştürüyorum.',
    desc: 'Backend geliştirme, veritabanı yönetimi ve yapay zekâ destekli çözümler üzerine çalışan Bilgisayar Programcısı. Öğrenmeyi, üretmeyi ve gerçek problemlere teknolojiyle çözüm geliştirmeyi seviyorum.',
    work: 'Projelerimi keşfet',
    contact: 'İletişime geç',
    aboutLabel: '01 / HAKKIMDA',
    aboutTitle: 'Teknolojiyle üretmeyi, sürekli gelişmeyi seviyorum.',
    aboutText: 'Antalya Bilim Üniversitesi Bilgisayar Programcılığı mezunuyum. Eğitimim, stajım ve kişisel projelerim boyunca yazılım geliştirmenin farklı katmanlarında çalışma fırsatı buldum. Veritabanı tasarımından uygulama katmanına kadar süreci bütünsel ele almayı önemsiyorum.',
    aboutText2: 'Yazılımın yanında yapay zekâ, bilgisayarlı görü, ürün geliştirme ve iş geliştirme alanlarıyla da ilgileniyorum. Benim için iyi teknoloji yalnızca koddan ibaret değil; gerçek bir ihtiyaca anlaşılır ve sürdürülebilir bir çözüm sunmalı.',
    focus: 'Odak alanlarım',
    focusItems: ['Backend & API geliştirme', 'Veritabanı tasarımı', 'Yapay zekâ & bilgisayarlı görü', 'Ürün ve iş geliştirme'],
    skillsLabel: '02 / YETKİNLİKLER',
    skillsTitle: 'Kullandığım teknolojiler',
    skillsText: 'Projelerimde deneyim kazandığım araçlar ve teknolojiler.',
    projectsLabel: '03 / SEÇİLİ PROJELER',
    projectsTitle: 'Fikirden uygulamaya.',
    projectsText: 'Farklı ihtiyaçlara yönelik geliştirdiğim projelerden bazıları.',
    experienceLabel: '04 / DENEYİM & EĞİTİM',
    experienceTitle: 'Öğrenerek ve üreterek ilerliyorum.',
    internship: 'Yazılım Stajyeri',
    internshipDesc: 'İNNOVA YAZILIM · Haziran – Temmuz 2025 · 30 iş günü',
    internshipText: 'Ekip çalışması içerisinde telefon rehberi CRUD uygulaması geliştirme sürecinde görev aldım. Geliştirme araçları ve yazılım ekibi iş akışları konusunda deneyim kazandım.',
    education: 'Bilgisayar Programcılığı',
    educationDesc: 'Antalya Bilim Üniversitesi · Ön lisans · 2024–2026',
    educationText: 'Yazılım geliştirme, veritabanı yönetimi ve uygulama geliştirme temelleri üzerine eğitim.',
    contactLabel: '05 / İLETİŞİM',
    contactTitle: 'Birlikte bir şeyler geliştirelim.',
    contactText: 'Yeni iş fırsatları, projeler veya teknoloji üzerine fikir alışverişi için benimle iletişime geçebilirsin.',
    email: 'E-posta gönder',
    footer: 'Fikirleri ürüne dönüştürmeye devam.',
    viewProject: 'Projeyi incele',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    languages: 'Diller',
    turkish: 'Türkçe — Ana dil',
    english: 'İngilizce — A2 (geliştiriyorum)',
    location: 'Antalya, Türkiye · Açık: Uzaktan / Hibrit / Yerinde'
  },
  en: {
    nav: ['About', 'Skills', 'Projects', 'Experience', 'Contact'],
    available: 'Open to opportunities',
    role: 'Software Developer',
    intro: 'Turning ideas into working digital products.',
    desc: 'A Computer Programming graduate focused on backend development, database management and AI-powered solutions. I enjoy learning, building and solving real-world problems with technology.',
    work: 'Explore projects',
    contact: 'Get in touch',
    aboutLabel: '01 / ABOUT',
    aboutTitle: 'I enjoy building with technology and continuously improving.',
    aboutText: 'I graduated from Antalya Bilim University with an associate degree in Computer Programming. Through my education, internship and personal projects, I have gained experience across different layers of software development. I value understanding the full process, from database design to the application layer.',
    aboutText2: 'Beyond software development, I am interested in artificial intelligence, computer vision, product development and business development. To me, good technology is more than code: it should provide a clear and sustainable solution to a real need.',
    focus: 'Areas of focus',
    focusItems: ['Backend & API development', 'Database design', 'AI & computer vision', 'Product & business development'],
    skillsLabel: '02 / SKILLS',
    skillsTitle: 'Technologies I work with',
    skillsText: 'Tools and technologies I have used across my projects.',
    projectsLabel: '03 / SELECTED PROJECTS',
    projectsTitle: 'From idea to application.',
    projectsText: 'A selection of projects built for different needs.',
    experienceLabel: '04 / EXPERIENCE & EDUCATION',
    experienceTitle: 'Learning, building and moving forward.',
    internship: 'Software Development Intern',
    internshipDesc: 'INNOVA YAZILIM · June – July 2025 · 30 working days',
    internshipText: 'Contributed to the development of a phone book CRUD application within a team environment. Gained experience with development tools and software team workflows.',
    education: 'Computer Programming',
    educationDesc: 'Antalya Bilim University · Associate Degree · 2024–2026',
    educationText: 'Studied software development, database management and application development fundamentals.',
    contactLabel: '05 / CONTACT',
    contactTitle: 'Let’s build something together.',
    contactText: 'Feel free to reach out about opportunities, projects or exchanging ideas about technology.',
    email: 'Send an email',
    footer: 'Continuing to turn ideas into products.',
    viewProject: 'Explore project',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    languages: 'Languages',
    turkish: 'Turkish — Native',
    english: 'English — A2 (improving)',
    location: 'Antalya, Türkiye · Open to remote / hybrid / on-site'
  }
};

const projects = [
  { no:'01', name:'DevFlow', type:'Project & workflow management', descTr:'Departman, yönetici ve çalışan rolleriyle görev ve proje süreçlerini yönetmek için geliştirilmiş web tabanlı MVP.', descEn:'A web-based MVP for managing tasks and project workflows with department, manager and employee roles.', stack:['.NET 8','ASP.NET Core Web API','EF Core','SQL Server','React'], url:'https://github.com/Umut-Erdon/DevFlow_MVP', label:'GitHub repository' },
  { no:'02', name:'YOUFRAME', type:'Interactive profile experience', descTr:'Kısa bir soru akışıyla kullanıcıya kişisel profil sonucu sunan, Türkçe ve İngilizce destekli web uygulaması.', descEn:'A Turkish and English web experience that creates a personal profile result through a short interactive questionnaire.', stack:['React','Vite','JavaScript','CSS'], url:'https://youframe-one.vercel.app', label:'Live website' },
  { no:'03', name:'Restaurant Occupancy AI', type:'AI & Computer Vision', descTr:'YOLOv8 ve görüntü işleme yaklaşımıyla restoran doluluk takibine yönelik masaüstü uygulaması.', descEn:'A desktop application exploring restaurant occupancy monitoring with YOLOv8 and computer vision.', stack:['Python','YOLOv8','OpenCV','PySide6','MS SQL'], url:'https://github.com/Umut-Erdon', label:'GitHub profile' },
  { no:'04', name:'NABIZ', type:'Feedback platform', descTr:'Kullanıcıların anonim geri bildirim bırakabildiği Flask ve MySQL tabanlı web uygulaması.', descEn:'A Flask and MySQL-based web application where users can submit anonymous feedback.', stack:['Python','Flask','MySQL','SQLAlchemy'], url:'https://github.com/Umut-Erdon', label:'GitHub profile' }
];

function App() {
  const [lang, setLang] = useState('tr');
  const [menu, setMenu] = useState(false);
  const t = content[lang];
  const navIds = ['about','skills','projects','experience','contact'];
  const skills = [
    { icon:<Code2/>, title:'Development', items:['C#','.NET','Python','PHP','JavaScript','React','HTML / CSS'] },
    { icon:<Database/>, title:'Database', items:['SQL Server','MySQL','Entity Framework Core','SQLAlchemy'] },
    { icon:<BrainCircuit/>, title:'AI & Computer Vision', items:['YOLOv8','OpenCV','AI-assisted workflows'] },
    { icon:<Globe2/>, title:'Tools & Workflow', items:['Git & GitHub','Visual Studio','VS Code','REST API','Vite'] }
  ];
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home">UE<span>.</span></a>
      <nav className={menu ? 'nav open' : 'nav'}>
        {t.nav.map((item,i)=><a key={item} href={'#'+navIds[i]} onClick={()=>setMenu(false)}>{item}</a>)}
      </nav>
      <div className="top-actions">
        <button className="lang" onClick={()=>setLang(lang==='tr'?'en':'tr')} aria-label="Change language"><Globe2 size={15}/>{lang==='tr'?'EN':'TR'}</button>
        <a className="nav-cta" href="#contact">{t.contact}<ArrowUpRight size={15}/></a>
        <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot"></span>{t.available}</div>
          <p className="hero-kicker">UMUT ERDÖN <span>·</span> {t.role.toUpperCase()}</p>
          <h1>{t.intro.split(' ').slice(0, -2).join(' ')} <em>{t.intro.split(' ').slice(-2).join(' ')}</em></h1>
          <p className="hero-desc">{t.desc}</p>
          <div className="hero-buttons">
            <a className="button button-light" href="#projects">{t.work}<ArrowUpRight size={17}/></a>
            <a className="button button-outline" href="#contact">{t.contact}<ArrowUpRight size={17}/></a>
          </div>
          <div className="hero-meta"><span>{t.location}</span><span className="meta-line"></span><span>01 — 05</span></div>
        </div>
        <div className="hero-orbit"><div className="orbit-ring ring-one"></div><div className="orbit-ring ring-two"></div><div className="orbit-core">UE<span>.</span></div><div className="orbit-caption">DEVELOP<br/>· CREATE<br/>· IMPROVE</div></div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-label">{t.aboutLabel}</div>
        <div className="about-layout">
          <div><h2>{t.aboutTitle}</h2><div className="accent-line"></div></div>
          <div className="about-copy"><p>{t.aboutText}</p><p>{t.aboutText2}</p>
            <div className="focus-block"><span className="mini-label">{t.focus}</span><div className="focus-list">{t.focusItems.map(x=><span key={x}>{x}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-label">{t.skillsLabel}</div>
        <div className="section-heading"><h2>{t.skillsTitle}</h2><p>{t.skillsText}</p></div>
        <div className="skill-grid">{skills.map((s,i)=><article className="skill-card" key={s.title}><div className="skill-top"><span className="skill-icon">{s.icon}</span><span className="skill-number">0{i+1}</span></div><h3>{s.title}</h3><div className="tag-list">{s.items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
        <div className="language-row"><span className="mini-label">{t.languages}</span><span>{t.turkish}</span><span>{t.english}</span></div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-label">{t.projectsLabel}</div>
        <div className="section-heading"><h2>{t.projectsTitle}</h2><p>{t.projectsText}</p></div>
        <div className="project-list">{projects.map(p=><article className="project" key={p.no}>
          <span className="project-no">{p.no}</span><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{lang==='tr'?p.descTr:p.descEn}</p><div className="tag-list">{p.stack.map(x=><span key={x}>{x}</span>)}</div></div>
          <a className="project-link" href={p.url} target="_blank" rel="noreferrer" aria-label={p.label}><ExternalLink size={19}/><span>{t.viewProject}</span></a>
        </article>)}</div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-label">{t.experienceLabel}</div>
        <h2>{t.experienceTitle}</h2>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-dot"></span><div><span className="timeline-date">2025</span><h3>{t.internship}</h3><span className="timeline-sub">{t.internshipDesc}</span><p>{t.internshipText}</p></div></article>
          <article className="timeline-item"><span className="timeline-dot"></span><div><span className="timeline-date">2024 — 2026</span><h3>{t.education}</h3><span className="timeline-sub">{t.educationDesc}</span><p>{t.educationText}</p></div></article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-label">{t.contactLabel}</div>
        <div className="contact-inner"><div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><a className="contact-mail" href="mailto:umut.erdon@example.com">umut.erdon@example.com <ArrowUpRight/></a></div>
        <div className="contact-bottom"><span>{t.location}</span><div className="socials"><a href="https://github.com/Umut-Erdon" target="_blank" rel="noreferrer"><Github size={17}/>{t.github}</a><a href="https://www.linkedin.com/in/umut-erd%C3%B6n-15872732b/" target="_blank" rel="noreferrer"><Linkedin size={17}/>{t.linkedin}</a></div></div>
      </section>
    </main>
    <footer><a className="brand" href="#home">UE<span>.</span></a><span>© {new Date().getFullYear()} UMUT ERDÖN</span><span>{t.footer}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);