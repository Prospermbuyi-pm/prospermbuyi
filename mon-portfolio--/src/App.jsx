import { useEffect, useState } from 'react'
import './App.css'

const translations = {
  fr: {
    nav: [
      ['about', 'À propos'],
      ['skills', 'Compétences'],
      ['projects', 'Projets'],
      ['education', 'Formation'],
    ],
    availability: 'Disponible pour de nouveaux projets',
    greeting: 'Bonjour, je suis',
    name: 'Prospère Mbuyi',
    role: 'Développeur web & mobile',
    intro:
      'Je conçois des expériences numériques modernes et des applications utiles, du web au mobile, avec une attention particulière portée à la qualité et aux données.',
    contact: 'Parlons de votre projet',
    viewProject: 'Voir le projet',
    based: 'Basé à Lubumbashi, RDC',
    aboutLabel: 'Mon profil',
    aboutTitle: 'La technologie au service des idées.',
    aboutText:
      'Développeur polyvalent et titulaire d’un Master en Gestion Informatique à l’ITM Lubumbashi, je crée des solutions numériques adaptées aux besoins des personnes et des organisations. Du développement d’interfaces web et mobiles à la gestion des données, j’accompagne chaque projet avec méthode et curiosité.',
    specialties: [
      ['01', 'Web', 'Interfaces web modernes avec React.js'],
      ['02', 'Mobile', 'Applications avec React Native et Flutter'],
      ['03', 'Python', 'Applications desktop avec CustomTkinter'],
      ['04', 'Données', 'Conception, gestion et analyse de données'],
    ],
    skillsLabel: 'Mon savoir-faire',
    skillsTitle: 'Des compétences complémentaires.',
    skillsIntro:
      'Une boîte à outils polyvalente pour construire, connecter et faire évoluer vos produits numériques.',
    skillGroups: [
      {
        title: 'Développement web',
        items: ['React.js', 'JavaScript', 'HTML & CSS'],
      },
      {
        title: 'Développement mobile',
        items: ['React Native', 'Flutter', 'Applications multiplateformes'],
      },
      {
        title: 'Programmation',
        items: ['Python', 'CustomTkinter', 'Applications desktop'],
      },
      {
        title: 'Données & outils',
        items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Firebase', 'Excel avancé'],
      },
    ],
    projectLabel: 'Sélection',
    projectTitle: 'Un projet concret.',
    projectType: 'Site web · ONG · Lubumbashi',
    projectName: 'ONGD IDA',
    projectDescription:
      'Un site web pour l’Initiative Dignité et Autonomisation, une organisation engagée dans la protection de l’enfant, l’éducation et l’autonomisation des jeunes filles à Lubumbashi.',
    projectLink: 'ongida.vercel.app',
    projectCta: 'Visiter le site',
    educationLabel: 'Mon parcours',
    educationTitle: 'Formation académique.',
    degree: 'Master en Gestion Informatique',
    school: 'ISTAM Lubumbashi',
    educationNote:
      'Une formation supérieure en gestion informatique, au croisement de la technologie et des besoins des organisations.',
    contactLabel: 'Une idée en tête ?',
    contactTitle: 'Donnons vie à votre prochain projet.',
    contactText:
      'Vous avez un projet web, mobile ou de gestion de données ? Échangeons sur vos besoins.',
    whatsapp: 'Me contacter sur WhatsApp',
    footer: 'Conçu avec soin à Lubumbashi.',
    themeLight: 'Passer en mode clair',
    themeDark: 'Passer en mode sombre',
    language: 'Passer en anglais',
    portraitAlt: 'Portrait de Prospère Mbuyi',
  },
  en: {
    nav: [
      ['about', 'About'],
      ['skills', 'Skills'],
      ['projects', 'Projects'],
      ['education', 'Education'],
    ],
    availability: 'Open to new projects',
    greeting: "Hello, I'm",
    name: 'Prospère Mbuyi',
    role: 'Web & Mobile Developer',
    intro:
      'I build modern digital experiences and useful applications, from web to mobile, with a strong focus on quality and data.',
    contact: "Let's talk about your project",
    viewProject: 'View project',
    based: 'Based in Lubumbashi, DRC',
    aboutLabel: 'About me',
    aboutTitle: 'Technology in service of ideas.',
    aboutText:
      'A versatile developer with a Master’s degree in IT Management from ITM Lubumbashi, I create digital solutions tailored to the needs of people and organizations. From web and mobile interfaces to data management, I approach every project with care and curiosity.',
    specialties: [
      ['01', 'Web', 'Modern web interfaces with React.js'],
      ['02', 'Mobile', 'Applications with React Native and Flutter'],
      ['03', 'Python', 'Desktop applications with CustomTkinter'],
      ['04', 'Data', 'Data design, management and analysis'],
    ],
    skillsLabel: 'What I do',
    skillsTitle: 'A versatile skill set.',
    skillsIntro:
      'A flexible toolkit to build, connect and grow your digital products.',
    skillGroups: [
      {
        title: 'Web development',
        items: ['React.js', 'JavaScript', 'HTML & CSS'],
      },
      {
        title: 'Mobile development',
        items: ['React Native', 'Flutter', 'Cross-platform apps'],
      },
      {
        title: 'Programming',
        items: ['Python', 'CustomTkinter', 'Desktop apps'],
      },
      {
        title: 'Data & tools',
        items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Firebase', 'Advanced Excel'],
      },
    ],
    projectLabel: 'Selected work',
    projectTitle: 'A project in the real world.',
    projectType: 'Website · NGO · Lubumbashi',
    projectName: 'ONGD IDA',
    projectDescription:
      'A website for Initiative Dignité et Autonomisation, an organization committed to child protection, education and the empowerment of young women in Lubumbashi.',
    projectLink: 'ongida.vercel.app',
    projectCta: 'Visit website',
    educationLabel: 'My background',
    educationTitle: 'Academic education.',
    degree: 'Master’s in IT Management',
    school: 'ISTAM Lubumbashi',
    educationNote:
      'Graduate-level training in IT management, connecting technology with the needs of organizations.',
    contactLabel: 'Have an idea?',
    contactTitle: "Let's bring your next project to life.",
    contactText:
      'Have a web, mobile or data management project? Let’s talk about what you need.',
    whatsapp: 'Contact me on WhatsApp',
    footer: 'Made with care in Lubumbashi.',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
    language: 'Passer en français',
    portraitAlt: 'Portrait of Prospère Mbuyi',
  },
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState('fr')
  const [theme, setTheme] = useState('light')
  const t = translations[language]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = language
    const pageTitle = language === 'fr'
      ? 'Prospère Mbuyi — Développeur web & mobile'
      : 'Prospère Mbuyi — Web & Mobile Developer'
    const pageDescription = language === 'fr'
      ? 'Portfolio de Prospère Mbuyi, développeur web et mobile à Lubumbashi. React.js, React Native, Flutter, Python et gestion de données.'
      : 'Portfolio of Prospère Mbuyi, web and mobile developer in Lubumbashi. React.js, React Native, Flutter, Python and data management.'

    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:locale"]')?.setAttribute(
      'content',
      language === 'fr' ? 'fr_FR' : 'en_US',
    )
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', pageTitle)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', pageDescription)
  }, [theme, language])

  const whatsappUrl = `https://wa.me/243973334127?text=${encodeURIComponent(
    language === 'fr'
      ? 'Bonjour Prospère, je vous contacte au sujet de votre portfolio.'
      : 'Hello Prospère, I am reaching out about your portfolio.',
  )}`

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Prospère Mbuyi, accueil">
          <span className="wordmark-mark">P</span>
          <span>prospère<span className="wordmark-dot">.</span></span>
        </a>

        <nav className="desktop-nav" aria-label={language === 'fr' ? 'Navigation principale' : 'Main navigation'}>
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button language-button"
            type="button"
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            aria-label={t.language}
            title={t.language}
          >
            {language === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            className="icon-button theme-button"
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? t.themeDark : t.themeLight}
            title={theme === 'light' ? t.themeDark : t.themeLight}
          >
            {theme === 'light' ? '☾' : '☼'}
          </button>
          <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp <ArrowIcon diagonal />
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              {t.availability}
            </div>
            <p className="eyebrow">{t.greeting}</p>
            <h1>{t.name}<span className="heading-period">.</span></h1>
            <p className="hero-role">{t.role}</p>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                {t.contact} <ArrowIcon />
              </a>
              <a className="text-link" href="#projects">
                {t.viewProject} <ArrowIcon diagonal />
              </a>
            </div>
            <p className="location"><span aria-hidden="true">⌖</span> {t.based}</p>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-accent" />
              <img src="/ma%20photo.jpeg" alt={t.portraitAlt} className="portrait-image" />
              <div className="portrait-caption">
                <span className="caption-label">DEVELOPER</span>
                <span className="caption-code">&lt;code /&gt;</span>
              </div>
            </div>
            <div className="floating-card">
              <span className="floating-card-icon">✳</span>
              <span>{language === 'fr' ? 'Du code, avec intention.' : 'Code, with intention.'}</span>
            </div>
            <span className="visual-orbit orbit-one" />
            <span className="visual-orbit orbit-two" />
          </div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading">
            <p className="eyebrow">{t.aboutLabel}</p>
            <h2>{t.aboutTitle}</h2>
          </div>
          <div className="about-content">
            <p className="about-copy">{t.aboutText}</p>
            <div className="specialties-grid">
              {t.specialties.map(([number, title, description]) => (
                <article className="specialty" key={number}>
                  <span className="specialty-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-block" id="skills">
          <div className="section-wrap">
            <div className="section-heading skills-heading">
              <p className="eyebrow">{t.skillsLabel}</p>
              <h2>{t.skillsTitle}</h2>
              <p className="section-intro">{t.skillsIntro}</p>
            </div>
            <div className="skills-grid">
              {t.skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-heading">
            <p className="eyebrow">{t.projectLabel}</p>
            <h2>{t.projectTitle}</h2>
          </div>
          <article className="project-card">
            <div className="project-art" aria-hidden="true">
              <div className="project-window">
                <div className="window-top"><i /><i /><i /><span>ongida.vercel.app</span></div>
                <div className="window-content">
                  <span className="project-mini-label">ONGD IDA</span>
                  <span className="project-art-title">
                    {language === 'fr' ? 'Dignité. Autonomie. Avenir.' : 'Dignity. Empowerment. Future.'}
                  </span>
                  <span className="project-art-line" />
                  <span className="project-art-line short" />
                  <span className="project-art-button" />
                </div>
              </div>
              <span className="project-art-orbit" />
            </div>
            <div className="project-details">
              <p className="project-type">{t.projectType}</p>
              <h3>{t.projectName}</h3>
              <p className="project-description">{t.projectDescription}</p>
              <a className="project-link" href="https://ongida.vercel.app" target="_blank" rel="noreferrer">
                {t.projectCta} <ArrowIcon diagonal />
              </a>
              <span className="project-url">{t.projectLink}</span>
            </div>
          </article>
        </section>

        <section className="education section-block" id="education">
          <div className="section-wrap education-inner">
            <div className="section-heading">
              <p className="eyebrow">{t.educationLabel}</p>
              <h2>{t.educationTitle}</h2>
            </div>
            <article className="education-card">
              <span className="education-symbol" aria-hidden="true">✳</span>
              <div className="education-details">
                <p className="education-level">{language === 'fr' ? 'DIPLÔME DE MASTER' : 'MASTER’S DEGREE'}</p>
                <h3>{t.degree}</h3>
                <p className="education-school">{t.school}</p>
                <p className="education-note">{t.educationNote}</p>
              </div>
              <span className="education-location">Lubumbashi, RDC</span>
            </article>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-orb" aria-hidden="true" />
          <p className="eyebrow">{t.contactLabel}</p>
          <h2>{t.contactTitle}</h2>
          <p className="contact-description">{t.contactText}</p>
          <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
            {t.whatsapp} <ArrowIcon diagonal />
          </a>
          <p className="contact-number">+243 973 334 127</p>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">P</span>
          <span>prospère<span className="wordmark-dot">.</span></span>
        </a>
        <p>{t.footer}</p>
        <a className="back-to-top" href="#home" aria-label={language === 'fr' ? 'Retour en haut' : 'Back to top'}>↑</a>
      </footer>
    </div>
  )
}

export default App
