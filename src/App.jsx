import AssistantDePal from "./components/AssistantDePal.jsx";
import React, { useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MessageCircle, Sparkles,
  Users, Camera, Bell, Search, ShieldCheck, BookOpen, Code2, CircleHelp,
  Smartphone, Globe2, ChevronDown, Check, Mail, Zap, Heart, Send, LockKeyhole
} from "lucide-react";

const DOWNLOAD = "/api/download";

const features = [
  { icon: Users, title: "Un fil qui vous ressemble", text: "Retrouvez les publications et les actualités partagées dans votre réseau." },
  { icon: Camera, title: "Stories & moments", text: "Partagez des instants en images et suivez les moments de votre communauté." },
  { icon: MessageCircle, title: "Pal Messenger", text: "Discutez avec vos amis dans un espace de messagerie intégré à Pal." },
  { icon: Sparkles, title: "Pal AI", text: "Un assistant intelligent intégré pour poser vos questions et vous aider au quotidien." },
  { icon: Bell, title: "Notifications", text: "Gardez un œil sur les interactions et les nouveautés de votre compte." },
  { icon: Search, title: "Découverte", text: "Recherchez des personnes et explorez les profils de la communauté." }
];

const docs = [
  { category: "Démarrer", title: "Installer Pal sur Android", body: "Téléchargez le fichier APK depuis le bouton officiel de cette page. Ouvrez le fichier téléchargé et suivez les instructions Android. Selon les paramètres de votre appareil, Android peut vous demander d'autoriser temporairement l'installation depuis la source utilisée. N'installez que les fichiers provenant d'une source que vous reconnaissez." },
  { category: "Démarrer", title: "Créer et sécuriser son compte", body: "Utilisez une adresse e-mail à laquelle vous avez accès et choisissez un mot de passe unique. Si Pal vous demande une vérification par e-mail ou une étape de sécurité supplémentaire, suivez les indications affichées dans l'application. Ne communiquez jamais vos codes de vérification à une autre personne." },
  { category: "Utiliser Pal", title: "Publier et interagir", body: "L'accueil rassemble les publications disponibles dans votre réseau. Selon les fonctionnalités activées dans votre version, vous pouvez publier du contenu, consulter les publications et interagir avec elles. Respectez les autres membres et ne publiez pas d'informations privées sans leur accord." },
  { category: "Utiliser Pal", title: "Stories", body: "Les stories servent à partager des moments visuels avec votre réseau. Vérifiez le contenu et les personnes qui pourront le voir avant de publier." },
  { category: "Utiliser Pal", title: "Messages et conversations", body: "Ouvrez l'espace Messages pour retrouver vos conversations. Pal AI est également accessible depuis l'expérience de messagerie. Évitez d'envoyer des informations sensibles dans une conversation." },
  { category: "Pal AI", title: "Découvrir Pal AI", body: "Pal AI est l'assistant intégré à la plateforme. Vous pouvez lui poser des questions, demander des explications ou de l'aide pour organiser vos idées. Comme tout assistant IA, ses réponses peuvent contenir des erreurs : vérifiez les informations importantes." },
  { category: "Compte & sécurité", title: "Protéger son compte", body: "Gardez votre mot de passe confidentiel, utilisez un appareil protégé par un verrouillage et ne partagez pas vos codes de connexion. Déconnectez-vous des appareils qui ne vous appartiennent pas. Signalez les comportements suspects par les canaux de support disponibles." }
];

const faqs = [
  ["Pal est-il disponible sur iPhone ?", "Cette version du site présente le téléchargement Android (APK). Une disponibilité iOS ne doit pas être considérée comme acquise tant qu'une version officielle n'est pas publiée."],
  ["Le téléchargement est-il gratuit ?", "Le site fournit le fichier APK de Pal via son endpoint de téléchargement. Consultez les informations affichées dans l'application pour connaître les éventuelles conditions d'utilisation."],
  ["Pourquoi Android affiche-t-il un avertissement ?", "Android peut afficher un avertissement lorsqu'une application est installée depuis un fichier APK. Vérifiez toujours que le fichier provient du site officiel que vous avez choisi d'utiliser."],
  ["Comment accéder à Pal AI ?", "Après connexion, Pal AI est accessible depuis l'espace prévu dans l'application. Dans la messagerie, il apparaît dans l'expérience de conversations."],
  ["Où trouver de l'aide ?", "Consultez la documentation de cette page. Pour une demande nécessitant une réponse de l'équipe, utilisez une adresse de support officielle lorsqu'elle sera publiée."]
];

function Logo() {
  return <a className="brand" href="#top" aria-label="Pal, accueil"><span className="brand-mark">P</span><span>al</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["La plateforme", "#platform"], ["Fonctionnalités", "#features"], ["Documentation", "#docs"], ["Protocole", "#protocol"], ["À propos", "#about"]];
  return <header className="header">
    <div className="nav wrap">
      <Logo />
      <nav className={open ? "nav-links show" : "nav-links"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn btn-small nav-download" href={DOWNLOAD}><ArrowDown size={16}/> Télécharger</a>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"></span> LE RÉSEAU SOCIAL QUI RASSEMBLE</div>
        <h1>Votre réseau.<br/><span>Votre univers.</span></h1>
        <p className="hero-lead">Les conversations, les moments et l'intelligence artificielle réunis dans un même espace. Entrez dans l'univers Pal.</p>
        <div className="hero-actions">
          <a className="btn" href={DOWNLOAD}><ArrowDown size={18}/> Télécharger Pal pour Android</a>
          <a className="text-link" href="#platform">Explorer la plateforme <ArrowRight size={17}/></a>
        </div>
        <div className="hero-meta"><span><Smartphone size={15}/> Android</span><i></i><span>Version 1.0</span><i></i><span>Fichier APK</span></div>
      </div>
      <div className="hero-art hero-art-photo" aria-label="Illustration promotionnelle de la communauté Pal">
        <img src="/images/pal-community.webp" alt="Des amis découvrent Pal sur leurs smartphones" />
        <div className="photo-badge"><span className="online"></span> Pal Messenger & Pal AI</div>
      </div>
    </div>
    <div className="hero-bottom wrap"><span>CONNECTER LES IDÉES</span><span className="hero-line"></span><span>PARTAGER LES MOMENTS</span><span className="hero-line"></span><span>CRÉER DU LIEN</span></div>
  </section>;
}

function SectionHeading({kicker, title, text, center=true}) {
  return <div className={`section-heading ${center ? "center" : ""}`}><div className="eyebrow">{kicker}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Platform() {
  return <section className="section platform-section" id="platform">
    <div className="wrap">
      <SectionHeading kicker="UN ESPACE, PLUSIEURS POSSIBILITÉS" title={<>Tout votre monde<br/><span>au même endroit.</span></>} text="Pal rassemble les outils essentiels pour rester en contact, partager et découvrir."/>
      <div className="platform-grid">
        <div className="platform-main panel">
          <div className="panel-top"><span className="panel-label">PAL MESSENGER</span><span className="live-label"><i/> CONNECTÉ</span></div>
          <div className="messenger-preview">
            <div className="chat-list"><b>Messages</b><div className="chat-person active"><div className="avatar av2">M</div><div><b>Maya</b><small>À tout à l'heure !</small></div><em>2</em></div><div className="chat-person"><div className="avatar av3">A</div><div><b>Alex</b><small>Tu as vu ça ?</small></div></div><div className="chat-person"><div className="avatar av4">S</div><div><b>Sam</b><small>Merci beaucoup</small></div></div></div>
            <div className="chat-window"><div className="chat-title"><div className="avatar av2">M</div><div><b>Maya</b><small>Conversation</small></div></div><div className="bubble bubble-in">Salut ! Tu avances sur ton projet ?</div><div className="bubble bubble-out">Oui, je te montre bientôt ✨</div><div className="bubble bubble-in short">Trop bien !</div><div className="chat-input">Écrire un message… <Send size={14}/></div></div>
          </div>
          <div className="panel-caption"><h3>Les échanges au cœur de Pal.</h3><p>Une expérience de messagerie intégrée à votre réseau.</p></div>
        </div>
        <div className="platform-side">
          <div className="ai-feature panel"><img className="ai-robot-image" src="/images/pal-ai.webp" alt="Illustration de Pal AI" /><div className="ai-orb"><Sparkles size={25}/></div><div className="panel-label">VOTRE ASSISTANT</div><h3>La curiosité<br/>a son espace.</h3><p>Pal AI vous accompagne dans vos questions et vos idées.</p><a href="#features" className="round-arrow"><ArrowUpRight/></a></div>
          <div className="community-card"><div className="community-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><b>Un réseau qui grandit</b><p>Retrouvez vos proches et découvrez de nouveaux horizons.</p></div>
        </div>
      </div>
    </div>
  </section>;
}

function Features() {
  return <section className="section features-section" id="features">
    <div className="wrap"><SectionHeading kicker="L'EXPÉRIENCE PAL" title="Pensé pour vos connexions." text="Chaque espace a son rôle. Ensemble, ils donnent vie à votre univers social."/>
      <div className="feature-grid">{features.map(({icon:Icon,title,text},i)=><article className="feature-card" key={title}><div className="feature-icon"><Icon size={21}/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p><div className="feature-arrow"><ArrowUpRight size={17}/></div></article>)}</div>
    </div>
  </section>;
}

function Docs() {
  const [active, setActive] = useState("Tous");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(0);
  const categories = ["Tous", ...new Set(docs.map(d=>d.category))];
  const visible = useMemo(()=>docs.filter(d=>(active==="Tous"||d.category===active) && (d.title+" "+d.body).toLowerCase().includes(query.toLowerCase())),[active,query]);
  return <section className="section docs-section" id="docs"><div className="wrap">
    <SectionHeading kicker="CENTRE D'AIDE" title={<>La documentation<br/><span>Pal, simplement.</span></>} text="Retrouvez les informations essentielles pour découvrir et utiliser la plateforme."/>
    <div className="docs-layout">
      <aside className="docs-aside"><div className="docs-aside-icon"><BookOpen/></div><h3>Centre de documentation</h3><p>Les premiers repères pour profiter de Pal en toute sérénité.</p><div className="docs-aside-note"><ShieldCheck size={17}/> Conseils de sécurité inclus</div></aside>
      <div className="docs-content"><div className="docs-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher dans la documentation…"/></div><div className="doc-tabs">{categories.map(c=><button key={c} className={active===c?"selected":""} onClick={()=>{setActive(c);setExpanded(0)}}>{c}</button>)}</div>
        <div className="accordion">{visible.map((d,i)=><article className={`doc-item ${expanded===i?"open":""}`} key={d.title}><button onClick={()=>setExpanded(expanded===i?-1:i)}><span><small>{d.category}</small><b>{d.title}</b></span><ChevronDown size={18}/></button>{expanded===i&&<p>{d.body}</p>}</article>)}{visible.length===0&&<p className="empty-state">Aucun résultat. Essayez un autre terme.</p>}</div>
      </div>
    </div>
  </div></section>;
}

function Protocol() {
  const items = [
    ["01","Application","L'application Android constitue l'interface utilisée par les membres."],
    ["02","API Pal","Les échanges entre l'application et les services passent par une API web."],
    ["03","Données","Les données de la plateforme sont gérées côté serveur avec Firebase / Firestore."],
    ["04","Pal AI","L'assistant est intégré à l'expérience Pal et communique avec les services prévus à cet effet."]
  ];
  return <section className="section protocol-section" id="protocol"><div className="wrap protocol-wrap">
    <div className="protocol-intro"><div className="eyebrow">ARCHITECTURE & TRANSPARENCE</div><h2>Le protocole<br/><span>Pal.</span></h2><p>Une architecture pensée autour d'une application, de services connectés et d'un espace de données centralisé.</p><div className="protocol-note"><LockKeyhole size={18}/><span>Les échanges avec les services web doivent être effectués via des connexions sécurisées HTTPS.</span></div></div>
    <div className="protocol-steps">{items.map(([n,t,d])=><div className="protocol-step" key={n}><span className="step-number">{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={17}/></div>)}</div>
  </div></section>;
}

function About() {
  return <section className="section about-section" id="about"><div className="wrap about-grid">
    <div><div className="eyebrow">UNE VISION SANS FRONTIÈRES</div><h2>Né d'une idée.<br/><span>Construit pour demain.</span></h2><p>Pal est un projet indépendant qui ambitionne de réunir les conversations, le partage et l'intelligence artificielle au sein d'une même plateforme sociale.</p><div className="origin-stamp"><img className="origin-photo" src="/images/pal-origin.webp" alt="Illustration des horizons DRC-USA" /><b>DRC <span>—</span> USA</b><small>Une vision qui dépasse les frontières.</small><div>🇨🇩 <i>✦</i> 🇺🇸</div></div></div>
    <div className="creator-card"><img className="creator-photo" src="/images/pal-creator.webp" alt="Portrait illustratif associé à la présentation du créateur" /><div className="creator-mark">P</div><div className="creator-label">À L'ORIGINE DU PROJET</div><h3>Firmin</h3><p>Créateur de Pal.</p><div className="creator-rule"></div><span>Une idée, une vision et l'ambition de construire un espace social connecté.</span></div>
  </div></section>;
}

function FAQ() {
  const [open,setOpen]=useState(0);
  return <section className="section faq-section" id="support"><div className="wrap faq-wrap"><div><div className="eyebrow">BESOIN D'UN REPÈRE ?</div><h2>Les réponses<br/><span>à vos questions.</span></h2><p>Quelques informations utiles pour commencer avec Pal.</p><a href="#docs" className="text-link">Voir toute la documentation <ArrowRight size={17}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${open===i?"active":""}`} key={q}><button onClick={()=>setOpen(open===i?-1:i)}>{q}<ChevronDown size={18}/></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-main"><div><Logo/><p>Votre réseau. Votre univers.</p></div><div className="footer-links"><a href="#platform">Plateforme</a><a href="#docs">Documentation</a><a href="#protocol">Protocole Pal</a><a href="#support">Support</a></div><a className="btn btn-small" href={DOWNLOAD}><ArrowDown size={16}/> Télécharger</a></div><div className="footer-bottom"><span>Pal · DRC-USA 🇨🇩 🇺🇸</span><span>Créé par Firmin · © {new Date().getFullYear()} Pal. Tous droits réservés.</span><span>Un projet indépendant.</span></div></div></footer>;
}

function App() {
  return <><Header/><main><Hero/><Platform/><Features/><Docs/><Protocol/><About/><FAQ/><section className="final-cta"><div className="wrap cta-inner"><div><div className="eyebrow">VOTRE PROCHAIN ESPACE SOCIAL</div><h2>Prêt à entrer dans<br/><span>l'univers Pal ?</span></h2><p>Découvrez Pal sur Android et commencez votre expérience.</p></div><a className="btn btn-large" href={DOWNLOAD}><ArrowDown size={19}/> Télécharger Pal <ArrowUpRight size={18}/></a></div></section></main><Footer/><div className="sticky-download"><div><b>Pal pour Android</b><small>Version 1.0 · APK</small></div><a className="btn btn-small" href={DOWNLOAD}><ArrowDown size={16}/> Télécharger</a></div><AssistantDePal/></>;
}

export default App;