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
import './animations.css';
import './extras.css';
import useSiteEffects from './useSiteEffects';

const content = {
  tr: {
    nav: ['Hakkımda', 'Yetkinlikler', 'Projeler', 'Deneyim', 'İletişim'],
    available: 'Akay Tour’da Air Ticketing Agent olarak çalışıyorum',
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
    job: 'Air Ticketing Agent',
    jobDesc: 'AKAY TOUR',
    jobText: 'Amadeus, Pegasus ve THY sistemlerini kullanarak uçuş seçeneklerini araştırıyor, yolcuların ihtiyacına uygun rezervasyonları oluşturuyor ve bilet satın alma işlemlerini gerçekleştiriyorum.',
    jobDate: '24 Aralık 2026 – Günümüz',
    internship: 'Yazılım Stajyeri',
    internshipDesc: 'İNNOVA YAZILIM · Haziran – Temmuz 2025 · 30 iş günü',
    internshipText: 'Ekip içinde telefon rehberi uygulamasının geliştirilmesinde görev aldım. Veri yönetimi altyapısında kayıt oluşturma, listeleme, güncelleme ve silme (CRUD) işlevlerini uyguladım; Visual Studio Code ile kod yazma, düzenleme ve hata ayıklama süreçlerinde çalıştım. Ekip içi koordinasyon ve teknik bilgi paylaşımıyla kurumsal yazılım iş akışlarını yakından deneyimledim.',
    education: 'Bilgisayar Programcılığı',
    educationDesc: 'Antalya Bilim Üniversitesi · Ön lisans · 2024–2026',
    educationText: 'Yazılım geliştirme, veritabanı yönetimi ve uygulama geliştirme temelleri üzerine eğitim.',
    contactLabel: '05 / İLETİŞİM',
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
    available: 'Currently an Air Ticketing Agent at Akay Tour',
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
    job: 'Air Ticketing Agent',
    jobDesc: 'AKAY TOUR',
    jobText: 'I search flight options using Amadeus and the Pegasus and Turkish Airlines systems, create reservations that match passengers’ needs and complete ticket purchases.',
    jobDate: 'December 24, 2026 – Present',
    internship: 'Software Development Intern',
    internshipDesc: 'INNOVA YAZILIM · June – July 2025 · 30 working days',
    internshipText: 'Took part in building a phone book application within a team. Implemented create, read, update and delete (CRUD) functions in the data management layer, and worked on writing, editing and debugging code in Visual Studio Code. Experienced corporate software workflows first-hand through team coordination and technical knowledge sharing.',
    education: 'Computer Programming',
    educationDesc: 'Antalya Bilim University · Associate Degree · 2024–2026',
    educationText: 'Studied software development, database management and application development fundamentals.',
    contactLabel: '05 / CONTACT',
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
    img: '/proje-devflow.png',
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
    img: '/proje-youframe.png',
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
    img: '/image.png',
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
    img: '/proje-nabiz.png',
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
    img: '/proje-lifetrack.png',
    label: 'GitHub repository'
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

const jobStack = ['Amadeus', 'Pegasus', 'THY'];

const internshipStack = ['CRUD', 'Visual Studio Code'];

const learning = [
  { tr: ['C# & .NET', 'Backend geliştirme ve Windows Forms uygulamaları'], en: ['C# & .NET', 'Backend development and Windows Forms applications'] },
  { tr: ['Python', 'Otomasyon ve yapay zekâ uygulamaları'], en: ['Python', 'Automation and AI applications'] },
  { tr: ['SQL & Veritabanı Yönetimi', 'MS SQL Server, MySQL ve veri modelleme'], en: ['SQL & Database Management', 'MS SQL Server, MySQL and data modeling'] },
  { tr: ['React & JavaScript', 'Modern web arayüzleri geliştirme'], en: ['React & JavaScript', 'Building modern web interfaces'] },
  { tr: ['YOLOv8 & OpenCV', 'Görüntü işleme ve nesne tespiti'], en: ['YOLOv8 & OpenCV', 'Image processing and object detection'] }
];

function App() {
  const [lang, setLang] = useState('tr');
  const [menu, setMenu] = useState(false);

  useSiteEffects();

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
  const navIds = ['about', 'skills', 'projects', 'experience', 'contact'];

  const skills = [
    {
      icon: <Code2 />,
      title: 'Development',
      items: ['C#', '.NET', 'Python', 'PHP', 'JavaScript', 'React', 'HTML / CSS']
    },
    {
      icon: <Database />,
      title: 'Database',
      items: ['SQL Server', 'MySQL', 'Entity Framework Core', 'SQLAlchemy']
    },
    {
      icon: <BrainCircuit />,
      title: 'AI & Computer Vision',
      items: ['YOLOv8', 'OpenCV', 'AI-assisted workflows']
    },
    {
      icon: <Globe2 />,
      title: 'Tools & Workflow',
      items: ['Git & GitHub', 'Visual Studio', 'VS Code', 'REST API', 'Vite']
    }
  ];

  return (
    <div className="site-shell">

      <SocialLinks variant="rail" />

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

          <a className="nav-cta" href="#contact">
            {t.contact}
            <ArrowUpRight size={15} />
          </a>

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
          <div className="hero-grid"></div>

          <div className="hero-content">
            <a className="eyebrow" href="#experience">
              <span className="status-dot"></span>
              {t.available}
            </a>

            <p className="hero-kicker">
              UMUT ERDÖN <span>·</span> {t.role.toUpperCase()}
            </p>

            <h1>
              {t.intro.split(' ').slice(0, -2).join(' ')}
              {' '}
              <em>{t.intro.split(' ').slice(-2).join(' ')}</em>
            </h1>

            <p className="hero-desc">{t.desc}</p>

            <div className="hero-buttons">
              <a className="button button-light" href="#projects">
                {t.work}
                <ArrowUpRight size={17} />
              </a>

              <a className="button button-outline" href="#contact">
                {t.contact}
                <ArrowUpRight size={17} />
              </a>
              <a className="button button-outline" href="/cv-tr.pdf" download="Umut-Erdon-CV.pdf">
                {t.downloadCv}
                <Download size={17} />
              </a>
            </div>

            <div className="hero-meta">
              <span>{t.location}</span>
              <span className="meta-line"></span>
              <span>01 — 05</span>
            </div>

            <SocialLinks variant="row" />
          </div>

          <div className="hero-orbit">
            <div className="orbit-ring ring-one"></div>
            <div className="orbit-ring ring-two"></div>
            <div className="orbit-flight" aria-hidden="true"><Plane size={22} /></div>
            <div className="orbit-core">UE<span>.</span></div>
            <div className="orbit-caption">
              DEVELOP<br />
              · CREATE<br />
              · IMPROVE
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            SCROLL TO EXPLORE <span>↓</span>
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">{t.aboutLabel}</div>

          <div className="about-layout">
            <div>
<img className="about-photo" src="/portre-avatar.jpg" alt="Umut Erdön" />              <h2>{t.aboutTitle}</h2>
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

          <div className="skill-grid">
            {skills.map((s, i) => (
              <article className="skill-card" key={s.title}>
                <div className="skill-top">
                  <span className="skill-icon">{s.icon}</span>
                  <span className="skill-number">0{i + 1}</span>
                </div>

                <h3>{s.title}</h3>

                <div className="tag-list">
                  {s.items.map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="learning-block">
            <span className="mini-label">{t.learnLabel}</span>
            <ul className="learning-list">
              {learning.map(l => (
                <li className="learning-item" key={l.en[0]}>
                  <strong>{l[lang][0]}</strong>
                  <span>{l[lang][1]}</span>
                </li>
              ))}
            </ul>
          </div>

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
                <span className="project-no">{p.no}</span>

                <div className="project-main">
                  {p.img ? (
                    <button type="button" className="project-shot" onClick={() => setZoom(p)} aria-label={p.name}>
                      <img src={p.img} alt={p.name} loading="lazy" />
                    </button>
                  ) : (
                    <div className="project-shot project-shot--empty">{t.soon}</div>
                  )}
                  <span className="project-type">{p.type}</span>
                  <h3>{p.name}</h3>

                  <p>{lang === 'tr' ? p.descTr : p.descEn}</p>

                  <dl className="project-facts">
                    <div>
                      <dt>{t.whyLabel}</dt>
                      <dd>{lang === 'tr' ? p.whyTr : p.whyEn}</dd>
                    </div>
                    <div>
                      <dt>{t.contribLabel}</dt>
                      <dd>{lang === 'tr' ? p.roleTr : p.roleEn}</dd>
                    </div>
                  </dl>

                  <div className="tag-list">
                    {p.stack.map(x => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>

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
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-label">{t.experienceLabel}</div>

          <h2>{t.experienceTitle}</h2>

          <div className="timeline">
            <article className="timeline-item timeline-item--current">
              <span className="timeline-dot"></span>

              <div>
                <span className="timeline-date">{t.jobDate} · {jobDuration(lang)}</span>
                <div className="job-head">
                  <img className="job-logo" src="/akay-logo.png" alt="Akay Travel Service" />
                  <div>
                    <h3>{t.job}</h3>
                    <span className="timeline-sub">{t.jobDesc}</span>
                  </div>
                </div>
                <p>{t.jobText}</p>
                <div className="tag-list">
                  {jobStack.map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <span className="timeline-dot"></span>

              <div>
                <span className="timeline-date">2025</span>
                <h3>{t.internship}</h3>
                <span className="timeline-sub">{t.internshipDesc}</span>
                <p>{t.internshipText}</p>
                <div className="tag-list">
                  {internshipStack.map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <span className="timeline-dot"></span>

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

          <div className="contact-bottom">
            <span>{t.location}</span>

            <div className="socials">
              <a
                href="https://github.com/Umut-Erdon"
                target="_blank"
                rel="noreferrer"
              >
                GH {t.github}
              </a>

              <a
                href="https://www.linkedin.com/in/umut-erd%C3%B6n-15872732b/"
                target="_blank"
                rel="noreferrer"
              >
                IN {t.linkedin}
              </a>
            </div>
          </div>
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
            <button className="lightbox-close" onClick={() => setZoom(null)} aria-label="Close">
              <X size={20} />
            </button>
            <img src={zoom.img} alt={zoom.name} />
            <div className="lightbox-bar">
              <span>{zoom.name}</span>
              <a href={zoom.url} target="_blank" rel="noreferrer">
                {t.viewProject}
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);