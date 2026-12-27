import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Code2,
  Database,
  BrainCircuit,
  Globe2,
  Menu,
  X,
  ExternalLink,
  Download,
  Plane
} from 'lucide-react';
import './style.css';

const content = {
  tr: {
    nav: ['Hakkımda', 'Yetkinlikler', 'Projeler', 'Deneyim', 'İletişim'],
    available: 'Akay Travel’da Air Ticketing Agent olarak çalışıyorum',
    role: 'Yazılım Geliştirici | Girişimci Zihin, Üretken Bakış Açısı',
    intro: 'Fikirleri çalışan dijital ürünlere dönüştürüyorum.',
    desc: 'Büyük düşünmeyi, yeni fikirler keşfetmeyi ve gördüğüm fırsatları gerçeğe dönüştürmeyi seviyorum. Teknoloji benim için yalnızca bir araç değil, yeni şeyler inşa etmenin bir yolu. Öğrenmekten, denemekten ve kendi fikirlerimin peşinden gitmekten vazgeçmeyen; her zaman daha iyisini hedefleyen biriyim.',
    work: 'Projelerimi keşfet',
    contact: 'İletişime geç',
    aboutLabel: 'HAKKIMDA',
    aboutTitle: 'Teknolojiyle üretmeyi, sürekli gelişmeyi seviyorum.',
    aboutText: 'Bilgisayar Programcılığı mezunuyum. C#, Python, PHP ve SQL ile ilgileniyor, uygulamalı yazılım projeleri geliştiriyorum.',
    aboutText2: 'Backend geliştirme, veritabanı yönetimi, web teknolojileri ve yapay zekâya ilgi duyuyor, teknolojiyi iş süreçleriyle buluşturmayı önemsiyorum.',
    focus: 'Odak alanlarım',
    focusItems: ['Backend & API geliştirme', 'Veritabanı tasarımı', 'Yapay zekâ & bilgisayarlı görü', 'Ürün ve iş geliştirme'],
    skillsLabel: 'YETKİNLİKLER',
    skillsTitle: 'Kullandığım teknolojiler',
    skillsText: 'Projelerimde deneyim kazandığım araçlar ve teknolojiler.',
    projectsLabel: 'SEÇİLİ PROJELER',
    projectsTitle: 'Fikirden uygulamaya.',
    projectsText: 'Farklı ihtiyaçlara yönelik geliştirdiğim projelerden bazıları.',
    experienceLabel: 'DENEYİM & EĞİTİM',
    experienceTitle: 'Öğrenerek ve üreterek ilerliyorum.',
    job: 'Air Ticketing Agent',
    jobDesc: 'Akay Travel · Devam ediyor',
    jobText: 'Havayolu biletleme departmanında çalışıyor; rezervasyon süreçleri, biletleme operasyonları ve müşteri iletişimi konularında uygulamalı deneyim kazanıyorum.',
    jobDate: 'Aralık 2026 – Günümüz',
    internship: 'Yazılım Stajyeri',
    internshipDesc: 'İNNOVA YAZILIM · Haziran – Temmuz 2025 · 30 iş günü',
    internshipText: 'Ekip içinde telefon rehberi uygulamasının geliştirilmesinde görev aldım. Veri yönetimi altyapısında kayıt oluşturma, listeleme, güncelleme ve silme (CRUD) işlevlerini uyguladım; Visual Studio Code ile kod yazma, düzenleme ve hata ayıklama süreçlerinde çalıştım. Ekip içi koordinasyon ve teknik bilgi paylaşımıyla kurumsal yazılım iş akışlarını yakından deneyimledim.',
    education: 'Bilgisayar Programcılığı',
    educationDesc: 'Antalya Bilim Üniversitesi · Ön lisans · 2024–2026',
    educationText: 'Yazılım geliştirme, veritabanı yönetimi ve uygulama geliştirme temelleri üzerine eğitim.',
    contactLabel: 'İLETİŞİM',
    contactTitle: 'Birlikte bir şeyler geliştirelim.',
    contactText: 'Projeler, iş birlikleri veya teknoloji üzerine fikir alışverişi için benimle iletişime geçebilirsin.',
    email: 'E-posta gönder',
    footer: 'Fikirleri ürüne dönüştürmeye devam.',
    viewProject: 'Projeyi incele',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    languages: 'Diller',
    turkish: 'Türkçe — Ana dil',
    english: 'İngilizce — A2 (geliştiriyorum)',
    location: 'Antalya, Türkiye',
    downloadCv: 'CV’mi indir',
    whyLabel: 'Neden',
    contribLabel: 'Katkım',
    soon: 'Önizleme yakında',
    learnLabel: 'Şu an üzerinde çalıştıklarım',
    certLabel: 'Sertifikalar & etkinlikler',
    certName: '“Yapay Zeka ile Startup Kurmak” tecrübe paylaşımı',
    certIssuer: 'Antalya Bilim Üniversitesi · Teknoloji Transfer Ofisi · Katılım belgesi',
    certDate: '21 Nisan 2026',
    certView: 'Belgeyi görüntüle'
  },

  en: {
    nav: ['About', 'Skills', 'Projects', 'Experience', 'Contact'],
    available: 'Currently an Air Ticketing Agent at Akay Travel',
    role: 'Software Developer | Entrepreneurial Mind, Creative Outlook',
    intro: 'Turning ideas into working digital products.',
    desc: 'I like to think big, explore new ideas and turn the opportunities I see into reality. For me, technology is not just a tool but a way to build new things. I keep learning, experimenting and pursuing my own ideas, always aiming for better.',
    work: 'Explore projects',
    contact: 'Get in touch',
    aboutLabel: 'ABOUT',
    aboutTitle: 'I enjoy building with technology and continuously improving.',
    aboutText: 'I am a Computer Programming graduate. I work with C#, Python, PHP and SQL and build practical software projects.',
    aboutText2: 'I am interested in backend development, database management, web technologies and AI, and in connecting technology with business processes.',
    focus: 'Areas of focus',
    focusItems: ['Backend & API development', 'Database design', 'AI & computer vision', 'Product & business development'],
    skillsLabel: 'SKILLS',
    skillsTitle: 'Technologies I work with',
    skillsText: 'Tools and technologies I have used across my projects.',
    projectsLabel: 'SELECTED PROJECTS',
    projectsTitle: 'From idea to application.',
    projectsText: 'A selection of projects built for different needs.',
    experienceLabel: 'EXPERIENCE & EDUCATION',
    experienceTitle: 'Learning, building and moving forward.',
    job: 'Air Ticketing Agent',
    jobDesc: 'Akay Travel · Current',
    jobText: 'Working in the air ticketing department, gaining practical experience in airline reservation processes, ticketing operations and customer communication.',
    jobDate: 'December 2026 – Present',
    internship: 'Software Development Intern',
    internshipDesc: 'INNOVA YAZILIM · June – July 2025 · 30 working days',
    internshipText: 'Took part in building a phone book application within a team. Implemented create, read, update and delete (CRUD) functions in the data management layer, and worked on writing, editing and debugging code in Visual Studio Code. Experienced corporate software workflows first-hand through team coordination and technical knowledge sharing.',
    education: 'Computer Programming',
    educationDesc: 'Antalya Bilim University · Associate Degree · 2024–2026',
    educationText: 'Studied software development, database management and application development fundamentals.',
    contactLabel: 'CONTACT',
    contactTitle: 'Let’s build something together.',
    contactText: 'Feel free to reach out about projects, collaborations or exchanging ideas about technology.',
    email: 'Send an email',
    footer: 'Continuing to turn ideas into products.',
    viewProject: 'Explore project',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    languages: 'Languages',
    turkish: 'Turkish — Native',
    english: 'English — A2 (improving)',
    location: 'Antalya, Türkiye',
    downloadCv: 'Download my CV',
    whyLabel: 'Why',
    contribLabel: 'My contribution',
    soon: 'Preview coming soon',
    learnLabel: 'What I’m working on now',
    certLabel: 'Certificates & events',
    certName: '“Building a Startup with AI” experience-sharing event',
    certIssuer: 'Antalya Bilim University · Technology Transfer Office · Certificate of attendance',
    certDate: 'April 21, 2026',
    certView: 'View certificate'
  }
};

const projects = [
  {
    no: '01',
    name: 'DevFlow',
    type: 'Project & workflow management',
    descTr: 'Departman, yönetici ve çalışan rolleriyle görev ve proje süreçlerini yönetmek için geliştirilmiş web tabanlı MVP.',
    descEn: 'A web-based MVP for managing tasks and project workflows with department, manager and employee roles.',
    whyTr: 'Ekiplerin görev, proje ve çalışan takibini dağınık araçlar yerine tek yerde, rollere göre yönetebilmesi için.',
    whyEn: 'So teams can manage tasks, projects and people in one place, based on roles, instead of scattered tools.',
    roleTr: 'ASP.NET Core Web API, Entity Framework Core ve SQL Server ile arka ucu, React ile arayüzü geliştirdim.',
    roleEn: 'Built the backend with ASP.NET Core Web API, Entity Framework Core and SQL Server, and the interface with React.',
    stack: ['.NET 8', 'ASP.NET Core Web API', 'EF Core', 'SQL Server', 'React'],
    url: 'https://github.com/Umut-Erdon/DevFlow_MVP',
    img: '/proje-devflow.webp',
    label: 'GitHub repository'
  },
  {
    no: '02',
    name: 'YOUFRAME',
    type: 'Interactive profile experience',
    descTr: 'Kısa bir soru akışıyla kullanıcıya kişisel profil sonucu sunan, Türkçe ve İngilizce destekli web uygulaması.',
    descEn: 'A Turkish and English web experience that creates a personal profile result through a short interactive questionnaire.',
    whyTr: 'Kullanıcıların 6 kısa soruyla kişisel, profesyonel ve dijital profilini hızlıca keşfedebilmesi için.',
    whyEn: 'So people can quickly discover their personal, professional and digital profile through 6 short questions.',
    roleTr: 'Soru akışını, sonuç ekranını ve Türkçe/İngilizce dil desteğini React ve Vite ile geliştirdim, Vercel’de yayınladım.',
    roleEn: 'Built the question flow, result screen and Turkish/English support with React and Vite, and deployed it on Vercel.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    url: 'https://youframe-one.vercel.app',
    img: '/proje-youframe.webp',
    label: 'Live website'
  },
  {
    no: '03',
    name: 'Restaurant Occupancy AI',
    type: 'AI & Computer Vision',
    descTr: 'YOLOv8 ve görüntü işleme yaklaşımıyla restoran doluluk takibine yönelik masaüstü uygulaması.',
    descEn: 'A desktop application exploring restaurant occupancy monitoring with YOLOv8 and computer vision.',
    whyTr: 'Restoranların masa doluluğunu ve yoğunluğu elle saymak yerine kamera görüntüsünden otomatik takip edebilmesi için.',
    whyEn: 'So restaurants can track table occupancy and crowd density automatically from camera footage instead of counting by hand.',
    roleTr: 'Bölge bazlı nesne tespitini, veritabanı entegrasyonunu ve masaüstü yönetim arayüzünü geliştirdim.',
    roleEn: 'Built zone-based object detection, database integration and the desktop management interface.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'PySide6', 'MS SQL'],
    url: 'https://github.com/Umut-Erdon/Restaurant-occupancy-yolo',
    img: '/image.webp',
    label: 'GitHub repository'
  },
  {
    no: '04',
    name: 'NABIZ',
    type: 'Feedback platform',
    descTr: 'Kullanıcıların anonim geri bildirim bırakabildiği Flask ve MySQL tabanlı web uygulaması.',
    descEn: 'A Flask and MySQL-based web application where users can submit anonymous feedback.',
    whyTr: 'Çalışanların çekinmeden geri bildirim verebilmesi ve kurumların bunu somut aksiyonlara dönüştürebilmesi için.',
    whyEn: 'So employees can give feedback without hesitation, and organizations can turn it into concrete action.',
    roleTr: 'Rol bazlı yetkilendirmeyi, dinamik anket yönetimini, veri izolasyonunu ve raporlama modüllerini geliştirdim.',
    roleEn: 'Built role-based authorization, dynamic survey management, data isolation and reporting modules.',
    stack: ['Python', 'Flask', 'MySQL', 'SQLAlchemy'],
    url: 'https://github.com/Umut-Erdon',
    img: '/proje-nabiz.webp',
    label: 'GitHub profile'
  },
  {
    no: '05',
    name: 'LifeTrack',
    type: 'Personal analytics desktop app',
    descTr: 'Ekran süresi ve uyku düzenini kaydedip haftalık grafiklerle takip etmeni sağlayan, verileri yerel olarak saklayan masaüstü uygulaması.',
    descEn: 'A desktop app that logs screen time and sleep, shows weekly charts and keeps all data stored locally.',
    whyTr: 'Dijital alışkanlıkların ve uyku düzeninin farkına varmak için; veriler bir sunucuya gitmeden bilgisayarda kalır.',
    whyEn: 'To become aware of digital habits and sleep patterns, with all data kept on the computer instead of a server.',
    roleTr: 'Ekran süresi ve uyku kayıtlarını, haftalık grafikleri, raporları ve açık/koyu temalı arayüzü geliştirdim.',
    roleEn: 'Built screen time and sleep logging, weekly charts, reports and a light/dark themed interface.',
    stack: ['Python', 'Desktop app'],
    url: 'https://github.com/Umut-Erdon/LifeTrack',
    img: '/proje-lifetrack.webp',
    label: 'GitHub repository'
  },
  {
    no: '06', name: 'Çalışanın Nabzı', type: 'Employee feedback analysis',
    img: '/proje-calisanin-nabzi.webp',
    descTr: 'Yaklaşık 6.000 otel çalışanının yanıtına dayanan, SMS doğrulamalı geri bildirim ve analiz sistemi.',
    descEn: 'An employee feedback and analysis system based on about 6,000 hotel employee responses, with SMS authentication.',
    stack: ['Python', 'Flask', 'MySQL', 'SQLAlchemy', 'SMS doğrulama']
  },
  {
    no: '07', name: 'SinematiX Otomasyonu', type: 'Windows desktop automation',
    descTr: '.NET Framework 4.8 ile geliştirilmiş Windows masaüstü otomasyon projesi.',
    descEn: 'A Windows desktop automation project built with .NET Framework 4.8.',
    stack: ['.NET Framework 4.8']
  }
];

function Raven() {
  return <img className="raven" src="/kuzgun.png" alt="" aria-hidden="true" />;
}

const socials = [
  { name: 'GitHub', url: 'https://github.com/Umut-Erdon' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/umut-erd%C3%B6n-15872732b/' },
  { name: 'Instagram', url: 'https://www.instagram.com/umut_erdon/' }
];

function SocialIcon({ name }) {
  if (name === 'GitHub') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function SocialLinks({ variant }) {
  return (
    <div className={'social-links social-links--' + variant}>
      {socials.filter(x => x.url).map(x => (
        <a key={x.name} href={x.url} target="_blank" rel="noreferrer" aria-label={x.name} title={x.name}>
          <SocialIcon name={x.name} />
        </a>
      ))}
    </div>
  );
}

// İşe başlama tarihi (aylar 0'dan başlar: 11 = Aralık)
const JOB_START = new Date(2026, 11, 24);

function jobDuration(lang) {
  const now = new Date();
  let m = (now.getFullYear() - JOB_START.getFullYear()) * 12 + now.getMonth() - JOB_START.getMonth();
  if (now.getDate() < JOB_START.getDate()) m -= 1;
  const tr = lang === 'tr';
  if (m < 1) return tr ? '1 aydan az' : 'less than a month';
  const y = Math.floor(m / 12);
  const r = m % 12;
  const parts = [];
  if (y) parts.push(tr ? `${y} yıl` : `${y} ${y > 1 ? 'years' : 'year'}`);
  if (r) parts.push(tr ? `${r} ay` : `${r} ${r > 1 ? 'months' : 'month'}`);
  return parts.join(' ');
}

const internshipStack = ['CRUD', 'Visual Studio Code'];

const learning = [
  { tr: ['C# & .NET', 'Backend geliştirme ve Windows Forms uygulamaları'], en: ['C# & .NET', 'Backend development and Windows Forms applications'] },
  { tr: ['Python', 'Otomasyon ve yapay zekâ uygulamaları'], en: ['Python', 'Automation and AI applications'] },
  { tr: ['SQL & Veritabanı Yönetimi', 'MS SQL Server, MySQL ve veri modelleme'], en: ['SQL & Database Management', 'MS SQL Server, MySQL and data modeling'] },
  { tr: ['React & JavaScript', 'Modern web arayüzleri geliştirme'], en: ['React & JavaScript', 'Building modern web interfaces'] },
  { tr: ['YOLOv8 & OpenCV', 'Görüntü işleme ve nesne tespiti'], en: ['YOLOv8 & OpenCV', 'Image processing and object detection'] }
];

function App() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'tr'; } catch { return 'tr'; } });
  const [menu, setMenu] = useState(false);


  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = e => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoom]);

  const t = content[lang];
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch {}
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); }
    }));
    document.querySelectorAll('.section, .contact-section').forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('wait'); io.observe(el); }
    });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);
  const navIds = ['about', 'skills', 'projects', 'experience', 'contact'];

  const tr = lang === 'tr';
  const skills = [
    { title: tr ? 'Programlama Dilleri' : 'Programming Languages', items: ['C#', 'Python', 'PHP', 'JavaScript', 'SQL'] },
    { title: tr ? 'Backend Geliştirme' : 'Backend Development', items: ['.NET', 'ASP.NET Core Web API', 'EF Core', 'Flask', 'REST API'] },
    { title: tr ? 'Veritabanları' : 'Databases', items: ['SQL Server', 'MySQL', 'SQLAlchemy'] },
    { title: tr ? 'Yapay Zekâ' : 'Artificial Intelligence', items: ['YOLOv8', 'OpenCV', 'AI-assisted workflows'] },
    { title: tr ? 'Araçlar ve Teknolojiler' : 'Tools & Technologies', items: ['React', 'HTML / CSS', 'Git & GitHub', 'Visual Studio', 'VS Code', 'Vite'] }
  ];

  return (
    <div className="site-shell">


      <header className="topbar">
        <a className="brand" href="#home"><Raven />UE<span>.</span></a>

        <nav className={menu ? 'nav open' : 'nav'}>
          {t.nav.map((item, i) => (
            <a
              key={item}
              href={'#' + navIds[i]}
              onClick={() => setMenu(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="lang"
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            aria-label="Change language"
          >
            <Globe2 size={15} />
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div>
            <a className="badge" href="#experience"><span></span>{t.available}</a>
            <h1>Umut Erdön</h1>
            <p className="hero-role">{t.role}</p>
            <p className="hero-desc">{t.desc}</p>
            <div className="hero-buttons">
              <a className="button button-light" href="#projects">{t.nav[2]}</a>
              <a className="button" href="#contact">{t.contact}</a>
              <a className="button" href="/cv-tr.pdf" download="Umut-Erdon-CV.pdf">{t.downloadCv}<Download size={16} /></a>
            </div>
          </div>
          <div
            className="orbit"
            aria-hidden="true"
            onPointerMove={e => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--x', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
              e.currentTarget.style.setProperty('--y', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
            }}
            onPointerLeave={e => {
              e.currentTarget.style.setProperty('--x', 0);
              e.currentTarget.style.setProperty('--y', 0);
            }}
          >
            <i className="ring r1"></i>
            <i className="ring r2"></i>
            <div className="flight"><Plane size={24} /></div>
            <div className="core"><div>UE<span>.</span></div></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">{t.aboutLabel}</div>

          <div className="about-layout">
            <div>
              <img className="about-photo" src="/portre-avatar.jpg" alt="Umut Erdön" loading="lazy" />
              <h2>{t.aboutTitle}</h2>
              <div className="accent-line"></div>
            </div>

            <div className="about-copy">
              <p>{t.aboutText}</p>
              <p>{t.aboutText2}</p>

              <div className="focus-block">
                <span className="mini-label">{t.focus}</span>

                <div className="focus-list">
                  {t.focusItems.map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-label">{t.skillsLabel}</div>

          <div className="section-heading">
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsText}</p>
          </div>

          {skills.map(k => (
            <div className="skill-row" key={k.title}>
              <h3>{k.title}</h3>
              <div className="tag-list">{k.items.map(x => <span key={x}>{x}</span>)}</div>
            </div>
          ))}

          <div className="language-row">
            <span className="mini-label">{t.languages}</span>
            <span>{t.turkish}</span>
            <span>{t.english}</span>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-label">{t.projectsLabel}</div>

          <div className="section-heading">
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>

          <div className="project-list">
            {projects.map(p => (
              <article className="project" key={p.no}>
                

                <div className="project-main">
                  {p.img && (
                    <button type="button" className="project-shot" onClick={() => setZoom(p)} aria-label={p.name}>
                      <img src={p.img} alt={p.name} loading="lazy" />
                    </button>
                  )}
                  <span className="project-type">{p.type}</span>
                  <h3>{p.name}</h3>

                  <p>{lang === 'tr' ? p.descTr : p.descEn}</p>

                  <button type="button" className="more" onClick={() => setZoom(p)}>
                    {lang === 'tr' ? 'Detaylar' : 'Details'}
                  </button>
                  <div className="tag-list">
                    {p.stack.map(x => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>

                {p.url && (
                <a
                  className="project-link"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={p.label}
                >
                  <ExternalLink size={19} />
                  <span>{t.viewProject}</span>
                </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-label">{t.experienceLabel}</div>

          <h2>{t.experienceTitle}</h2>

          <div className="timeline">
            <article className="timeline-item timeline-item--current">
              <div className="mark"><img src="/akay-logo.png" alt="Akay Travel" /></div>
              <div>
                <span className="timeline-date">{t.jobDate} · {jobDuration(lang)}</span>
                <h3>{t.job}</h3>
                <span className="timeline-sub">{t.jobDesc}</span>
                <p>{t.jobText}</p>
              </div>
            </article>
            <article className="timeline-item">
              <div className="mark">İY</div>
              <div>
                <span className="timeline-date">2025</span>
                <h3>{t.internship}</h3>
                <span className="timeline-sub">{t.internshipDesc}</span>
                <p>{t.internshipText}</p>
                <div className="tag-list">{internshipStack.map(x => <span key={x}>{x}</span>)}</div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="mark">ABÜ</div>
              <div>
                <span className="timeline-date">2024 — 2026</span>
                <h3>{t.education}</h3>
                <span className="timeline-sub">{t.educationDesc}</span>
                <p>{t.educationText}</p>
              </div>
            </article>
          </div>

          <div className="cert-block">
            <span className="mini-label">{t.certLabel}</span>
            <article className="cert-card">
              <div>
                <h3>{t.certName}</h3>
                <p>{t.certIssuer}</p>
                <p>{t.certDate}</p>
              </div>
              <a className="button button-outline" href="/sertifika-yapay-zeka-startup.jpg" target="_blank" rel="noreferrer">
                {t.certView}
                <ArrowUpRight size={17} />
              </a>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-label">{t.contactLabel}</div>

          <div className="contact-inner">
            <div>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
            </div>

            <a
              className="contact-mail"
              href="mailto:umuterdon.software@gmail.com"
            >
              umuterdon.software@gmail.com
              <ArrowUpRight />
            </a>
          </div>

          <SocialLinks variant="row" />
        </section>

      </main>

      <footer>
        <a className="brand" href="#home"><Raven />UE<span>.</span></a>
        <span>© {new Date().getFullYear()} UMUT ERDÖN</span>
        <span>{t.footer}</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={zoom.name} onClick={() => setZoom(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" autoFocus onClick={() => setZoom(null)} aria-label="Close"><X size={18} /></button>
            {zoom.img && <img src={zoom.img} alt={zoom.name} />}
            <h3>{zoom.name}</h3>
            <p>{lang === 'tr' ? zoom.descTr : zoom.descEn}</p>
            {zoom.roleTr && (
              <>
                <span className="mini-label">{t.whyLabel}</span>
                <p>{lang === 'tr' ? zoom.whyTr : zoom.whyEn}</p>
                <span className="mini-label">{t.contribLabel}</span>
                <p>{lang === 'tr' ? zoom.roleTr : zoom.roleEn}</p>
              </>
            )}
            <div className="tag-list">{zoom.stack.map(x => <span key={x}>{x}</span>)}</div>
            {zoom.url && <a className="project-link" href={zoom.url} target="_blank" rel="noreferrer">{t.viewProject}<ExternalLink size={16} /></a>}
          </div>
        </div>
      )}

      {showTop && (
        <button type="button" className="to-top" aria-label={lang === 'tr' ? 'Yukarı dön' : 'Back to top'} onClick={() => window.scrollTo({ top: 0 })}>↑</button>
      )}

    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);