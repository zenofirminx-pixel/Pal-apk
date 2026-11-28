import { ArrowDownToLine, ArrowUpRight, MessageCircle, Camera, Sparkles, Bell, Search, Users, ShieldCheck, Smartphone } from 'lucide-react'

const APK_URL = 'https://github.com/zenofirminx-pixel/Pal-apk/releases/download/v1.0/app-debug.apk'
const RELEASE_URL = 'https://github.com/zenofirminx-pixel/Pal-apk/releases/tag/v1.0'
const REPO_URL = 'https://github.com/zenofirminx-pixel/Pal-apk'

const features = [
  {
    icon: Users,
    title: 'Un fil qui vous ressemble',
    text: 'Retrouvez les publications et les moments partagés par votre communauté.'
  },
  {
    icon: Camera,
    title: 'Stories',
    text: 'Partagez vos instants et découvrez ceux de vos amis.'
  },
  {
    icon: MessageCircle,
    title: 'Messages',
    text: 'Échangez avec vos amis dans un espace de conversation dédié.'
  },
  {
    icon: Sparkles,
    title: 'Pal AI',
    text: 'Découvrez votre assistant intelligent, directement intégré à Pal.'
  },
  {
    icon: Bell,
    title: 'Notifications',
    text: 'Restez informé des interactions et de votre activité.'
  },
  {
    icon: Search,
    title: 'Recherche',
    text: 'Découvrez des utilisateurs et développez votre réseau.'
  }
]

function PalMark({ large = false }) {
  return (
    <div className={`pal-mark ${large ? 'pal-mark-large' : ''}`} aria-label="Pal">
      <img src={`${import.meta.env.BASE_URL}assets/pal_logo.png`} alt="Logo Pal" />
    </div>
  )
}

function DownloadButton({ secondary = false }) {
  return (
    <a className={`download-button ${secondary ? 'download-button-secondary' : ''}`} href={APK_URL}>
      <ArrowDownToLine size={20} strokeWidth={2.4} />
      <span>Télécharger Pal</span>
    </a>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Pal, accueil">
          <PalMark />
          <span>Pal</span>
        </a>
        <a className="github-link" href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={16} />
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-content">
            <PalMark large />
            <div className="eyebrow"><span className="eyebrow-dot" /> DÉCOUVREZ PAL</div>
            <h1>Votre réseau.<br /><span>Votre univers.</span></h1>
            <p className="hero-copy">
              Partagez vos moments, échangez avec vos amis et découvrez
              une nouvelle façon de rester connectés avec Pal.
            </p>
            <div className="hero-actions">
              <DownloadButton />
              <a className="release-link" href={RELEASE_URL} target="_blank" rel="noreferrer">
                Voir la version 1.0 <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="release-meta">
              <span><Smartphone size={15} /> Android</span>
              <i />
              <span>Version 1.0</span>
              <i />
              <span>APK</span>
            </div>
          </div>
          <div className="hero-bottom-fade" />
        </section>

        <section className="features-section">
          <div className="section-heading">
            <div className="section-kicker">L'EXPÉRIENCE PAL</div>
            <h2>Tout commence <span>avec Pal.</span></h2>
            <p>Les outils essentiels pour faire vivre votre communauté.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }, index) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon"><Icon size={22} strokeWidth={2} /></div>
                <div className="feature-index">0{index + 1}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="download-panel">
          <div className="panel-orb" />
          <div className="panel-content">
            <div className="panel-icon"><ShieldCheck size={24} /></div>
            <div className="section-kicker">PAL ANDROID · V1.0</div>
            <h2>Prêt à entrer dans<br /><span>l'univers Pal ?</span></h2>
            <p>Téléchargez l'application Android depuis notre publication officielle GitHub Releases.</p>
            <DownloadButton />
            <a className="panel-release-link" href={RELEASE_URL} target="_blank" rel="noreferrer">
              Consulter la publication et ses détails <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <PalMark />
          <span>Pal</span>
        </a>
        <span className="copyright">© {new Date().getFullYear()} Pal. Tous droits réservés.</span>
        <a className="footer-github" href={REPO_URL} target="_blank" rel="noreferrer">Dépôt GitHub <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  )
}