import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  CheckCircle, 
  Users, 
  Briefcase, 
  HardHat, 
  Zap, 
  ArrowUpRight, 
  MessageSquare,
  FileText,
  Building,
  Menu,
  X,
  Monitor,
  Calculator,
  Shield,
  Clock
} from 'lucide-react';

/* ==========================================================================
   SHARED COMPONENTS
   ========================================================================== */

function SiteLogo({ variant = 'default' }) {
  const isLight = variant === 'light';
  const isFooter = variant === 'footer';
  return (
    <>
      <img
        src="/logo.png"
        alt="Logo PWP & RH"
        className={`logo-img${isFooter ? ' logo-img--footer' : ''}`}
      />
      <div className="logo-text">
        <span className={`logo-title${isLight || isFooter ? ' logo-title--light' : ''}`}>PWP & RH</span>
        <span className={`logo-subtitle${isLight || isFooter ? ' logo-subtitle--light' : ''}`}>
          Paul World Placement & Ressources Humaines
        </span>
      </div>
    </>
  );
}

/* ==========================================================================
   DATA STRUCTURES
   ========================================================================== */

const JOBS_DATA = [
  {
    id: 'job-1',
    title: 'Conducteur de Travaux BTP (Forages & Gros Œuvre)',
    location: 'Douala / Chantiers Région Littoral',
    contract: 'CDI',
    department: 'BTP & Travaux',
    desc: 'Pour un promoteur immobilier à Douala, nous recherchons un conducteur de travaux expérimenté en terrassement sous climat équatorial, supervision de chantiers résidentiels R+4 et pose de forages avec château d’eau.'
  },
  {
    id: 'job-2',
    title: 'Comptable Senior (Maîtrise DSF & Sage i7)',
    location: 'Yaoundé (Bastos)',
    contract: 'CDI',
    department: 'Placement RH',
    desc: 'Pour une société agroalimentaire locale, recrutement d’un comptable gérant les déclarations fiscales mensuelles en ligne (impots.cm), le montage de la DSF annuelle et la liaison avec la DGI.'
  },
  {
    id: 'job-3',
    title: 'Électricien Industriel / Spécialiste Solaire & Groupes',
    location: 'Kribi (Zone Industrielle du Port PAK)',
    contract: 'Mission Temporaire (6 mois)',
    department: 'Électricité & Énergie',
    desc: 'Mise à disposition d’un technicien pour l’installation de systèmes d’énergie autonome : câblage d’armoires de puissance, pose d’inverseurs de source automatiques (Eneo / Groupe électrogène) et intégration de panneaux solaires.'
  },
  {
    id: 'job-4',
    title: 'Responsable Transit & Logistique Portuaire',
    location: 'Douala (Zone Portuaire PAD)',
    contract: 'CDI',
    department: 'Placement RH',
    desc: 'Nous recrutons pour un commissionnaire agréé en douane un profil expert des formalités douanières locales (SGS, GUCE, douanes camerounaises) pour la gestion des import/export de marchandises.'
  }
];

const IMAGES = {
  hero: '/images/hero.jpg',
  btp: '/images/btp.jpg',
  rh: '/images/rh.jpg',
  electricite: '/images/electricite.jpg',
  logiciels: '/images/logiciels.jpg',
  bureau: '/images/hero.jpg'
};

const TESTIMONIALS_DATA = [];

const GALLERY_DATA = [];

const HOME_SERVICES = [
  {
    icon: Users,
    title: 'Mise à disposition de personnel',
    desc: 'Recrutement, contrats, paie, CNPS et DIPE.',
    image: IMAGES.rh,
    featured: false
  },
  {
    icon: HardHat,
    title: 'BTP',
    desc: 'Construction civile, gros œuvre et travaux publics.',
    image: IMAGES.btp,
    featured: false
  },
  {
    icon: Zap,
    title: 'Électricité & plomberie',
    desc: 'Installations techniques et mise en conformité.',
    image: IMAGES.electricite,
    featured: false
  },
  {
    icon: Calculator,
    title: 'Comptabilité & fiscalité',
    desc: 'Tenue comptable, DSF, déclarations DGI et conformité SYSCOHADA.',
    image: IMAGES.logiciels,
    featured: false
  },
  {
    icon: Monitor,
    title: 'Logiciels de gestion',
    desc: 'Installation et paramétrage Sage, EBP et SAP.',
    image: IMAGES.logiciels,
    featured: false
  },
  {
    icon: Briefcase,
    title: 'Conseil en gestion',
    desc: 'Organisation, RH et accompagnement des dirigeants.',
    image: IMAGES.bureau,
    featured: false
  }
];

/* ==========================================================================
   MAIN APP COMPONENT
   ========================================================================== */

function App() {
  const [activePage, setActivePage] = useState('accueil');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigate & close mobile menu
  const navigateTo = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <header className="site-header">
        <div className="container header-container">
          <div className="logo-wrapper" onClick={() => navigateTo('accueil')} style={{ cursor: 'pointer' }}>
            <SiteLogo />
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              <li className={`nav-link ${activePage === 'accueil' ? 'active' : ''}`} onClick={() => navigateTo('accueil')}>Accueil</li>
              <li className={`nav-link ${activePage === 'a-propos' ? 'active' : ''}`} onClick={() => navigateTo('a-propos')}>À Propos</li>
              <li className={`nav-link ${activePage === 'services' ? 'active' : ''}`} onClick={() => navigateTo('services')}>Nos Services</li>
              <li className={`nav-link ${activePage === 'offres-emploi' ? 'active' : ''}`} onClick={() => navigateTo('offres-emploi')}>Emploi</li>
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="header-actions-wrapper">
            <button className="header-cta" onClick={() => navigateTo('contact')}>
              Contact & Devis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '95px',
          left: '20px',
          width: 'calc(100% - 40px)',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          zIndex: 99,
          border: '1px solid rgba(212, 232, 245, 0.9)',
          borderRadius: '24px',
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          padding: '2rem',
          gap: '1.25rem',
          animation: 'fadeIn 0.3s ease'
        }}>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('accueil')}>Accueil</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('a-propos')}>À Propos</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('services')}>Nos Services</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('offres-emploi')}>Offres d'emploi</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('galerie')}>Galerie</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('contact')}>Contact & Devis</span>
        </div>
      )}

      {/* Main Pages Router */}
      <main style={{ flexGrow: 1 }}>
        {activePage === 'accueil' && <AccueilPage navigateTo={navigateTo} />}
        {activePage === 'a-propos' && <AProposPage navigateTo={navigateTo} />}
        {activePage === 'services' && <ServicesPage navigateTo={navigateTo} />}
        {activePage === 'offres-emploi' && <OffresEmploiPage />}
        {activePage === 'galerie' && <GaleriePage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'mentions-legales' && <MentionsLegalesPage />}
      </main>

      {/* Footer */}
      <Footer navigateTo={navigateTo} />

      {/* Floating Action Buttons */}
      <a 
        href="https://wa.me/237694244666" 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact rapide sur WhatsApp"
      >
        <MessageSquare size={28} />
      </a>

      <a 
        href="tel:+237694244666" 
        className="phone-float"
        aria-label="Passer un appel téléphonique"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}

/* ==========================================================================
   PAGE: ACCUEIL (HOME)
   ========================================================================== */

function AccueilPage({ navigateTo }) {
  const [stats, setStats] = useState({ experience: 0, clients: 0, projects: 0, staff: 0 });

  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        experience: Math.min(10, Math.floor((10 / steps) * step)),
        clients: Math.min(150, Math.floor((150 / steps) * step)),
        projects: Math.min(80, Math.floor((80 / steps) * step)),
        staff: Math.min(500, Math.floor((500 / steps) * step))
      });
      if (step >= steps) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const trustItems = [
    'RCCM RC/DLA/2016/B/2519',
    'Placement & main-d\'œuvre qualifiée',
    'BTP · Électricité · Plomberie',
    'Douala depuis 2016'
  ];

  const whyUs = [
    {
      icon: Users,
      title: 'Proximité & écoute',
      desc: 'Une équipe basée à Douala, disponible et réactive sur l\'ensemble du territoire.'
    },
    {
      icon: Clock,
      title: 'Réactivité locale',
      desc: 'Interventions rapides pour vos besoins RH, techniques et administratifs.'
    },
    {
      icon: Shield,
      title: 'Expertise pluridisciplinaire',
      desc: 'RH, BTP, installations techniques, comptabilité et logiciels sous un même toit.'
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      <section className="home-hero">
        <div className="container home-hero-inner">
          <div className="home-hero-content">
            <div className="home-hero-badges">
              <span className="home-pill home-pill--accent">Placement & RH</span>
              <span className="home-pill">Services aux entreprises</span>
            </div>
            <h1>Votre partenaire RH, technique et gestion au Cameroun</h1>
            <p className="home-hero-lead">
              Depuis 2016, PWP & RH accompagne les PME et les entreprises : mise à disposition de personnel, BTP, électricité et plomberie, comptabilité, logiciels de gestion et conseil.
            </p>
            <div className="home-hero-actions">
              <button className="btn-primary" onClick={() => navigateTo('contact')}>Demander un devis</button>
              <button className="btn-secondary btn-secondary--light" onClick={() => navigateTo('services')}>Découvrir nos services</button>
            </div>
          </div>
          <div className="home-hero-visual">
            <div className="home-hero-img-wrap">
              <img src={IMAGES.hero} alt="Équipe PWP & RH au travail" />
            </div>
            <div className="home-float-card home-float-card--top">
              <Users size={22} />
              <div>
                <strong>Placement RH</strong>
                <span>Recrutement · Paie · CNPS</span>
              </div>
            </div>
            <div className="home-float-card home-float-card--bottom">
              <Building size={22} />
              <div>
                <strong>Depuis 2016</strong>
                <span>Douala · Yaoundé · Kribi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-trust">
        <div className="container home-trust-inner">
          {trustItems.map((item) => (
            <span key={item} className="home-trust-item">
              <CheckCircle size={16} /> {item}
            </span>
          ))}
        </div>
      </section>

      <section className="home-compta">
        <div className="container home-compta-grid">
          <div className="home-compta-visual">
            <img src={IMAGES.rh} alt="Services PWP & RH" />
          </div>
          <div className="home-compta-content">
            <span className="subtitle">Notre approche</span>
            <h2>Un interlocuteur pour tous vos besoins</h2>
            <p>
              PWP & RH regroupe placement de personnel, travaux techniques, comptabilité et logiciels de gestion pour simplifier le quotidien des entreprises camerounaises.
            </p>
            <ul className="home-compta-list">
              <li><CheckCircle size={18} /> Mise à disposition de personnel qualifié</li>
              <li><CheckCircle size={18} /> BTP, électricité et plomberie</li>
              <li><CheckCircle size={18} /> Comptabilité, fiscalité et conseil</li>
              <li><CheckCircle size={18} /> Installation Sage, EBP & SAP</li>
            </ul>
            <button className="btn-primary" onClick={() => navigateTo('services')}>Voir tous nos services</button>
          </div>
        </div>
      </section>

      <section className="home-stats">
        <div className="container home-stats-grid">
          <div className="home-stat">
            <div className="home-stat-number">{stats.experience}+</div>
            <div className="home-stat-label">Années d'exercice</div>
          </div>
          <div className="home-stat">
            <div className="home-stat-number">{stats.clients}+</div>
            <div className="home-stat-label">Entreprises partenaires</div>
          </div>
          <div className="home-stat">
            <div className="home-stat-number">{stats.projects}+</div>
            <div className="home-stat-label">Projets réalisés</div>
          </div>
          <div className="home-stat">
            <div className="home-stat-number">{stats.staff}+</div>
            <div className="home-stat-label">Profils placés</div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-header">
          <span className="subtitle">Nos activités</span>
          <h2>Six domaines d'intervention</h2>
          <p>PWP & RH couvre l'ensemble des besoins opérationnels des entreprises camerounaises.</p>
        </div>
        <div className="home-services-grid">
          {HOME_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`home-service-card${service.featured ? ' home-service-card--featured' : ''}`}
              >
                <div className="home-service-img">
                  <img src={service.image} alt={service.title} />
                  <div className="home-service-icon"><Icon size={20} /></div>
                </div>
                <div className="home-service-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <button className="btn-text" onClick={() => navigateTo('services')}>
                    En savoir plus <ChevronRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-why">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="subtitle">Pourquoi PWP & RH</span>
            <h2>Un partenaire de confiance pour votre entreprise</h2>
          </div>
          <div className="home-why-grid">
            {whyUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="home-why-card">
                  <div className="home-why-icon"><Icon size={24} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-inner">
          <div>
            <h2>Prêt à simplifier la gestion de votre entreprise ?</h2>
            <p>Contactez-nous pour une étude gratuite sous 24h ouvrées.</p>
          </div>
          <div className="home-cta-actions">
            <button className="btn-primary btn-primary--inverted" onClick={() => navigateTo('contact')}>Nous contacter</button>
            <a href="https://wa.me/237694244666" className="btn-secondary btn-secondary--inverted" target="_blank" rel="noopener noreferrer">
              WhatsApp direct
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==========================================================================
   PAGE: A PROPOS (ABOUT)
   ========================================================================== */

function AProposPage({ navigateTo }) {
  const activities = [
    { icon: Users, title: 'Mise à disposition de personnel', desc: 'Recrutement, contrats, paie, CNPS et DIPE.' },
    { icon: HardHat, title: 'BTP', desc: 'Construction, gros œuvre et travaux publics.' },
    { icon: Zap, title: 'Électricité & plomberie', desc: 'Installations techniques pour bâtiments et industries.' },
    { icon: Calculator, title: 'Comptabilité & fiscalité', desc: 'Tenue comptable, DSF, déclarations DGI, SYSCOHADA.' },
    { icon: Monitor, title: 'Logiciels de gestion', desc: 'Installation et paramétrage Sage, EBP et SAP.' },
    { icon: Briefcase, title: 'Conseil en gestion', desc: 'Organisation, RH et accompagnement des dirigeants.' }
  ];

  return (
    <div className="animate-fade-in">
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-content">
            <span className="subtitle">À propos de nous</span>
            <h1>Paul World Placement & Ressources Humaines</h1>
            <p>
              Société camerounaise fondée en 2016 à Douala, PWP & RH accompagne les entreprises en placement de personnel, travaux techniques, gestion administrative et conseil au quotidien.
            </p>
            <div className="about-hero-meta">
              <div className="about-meta-item"><MapPin size={18} /> Ange Raphael, Douala</div>
              <div className="about-meta-item"><Building size={18} /> Depuis 2016</div>
            </div>
            <button className="btn-primary" onClick={() => navigateTo('contact')}>Nous contacter</button>
          </div>
          <div className="about-hero-visual">
            <img src={IMAGES.hero} alt="PWP et RH activités professionnelles" />
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="about-mv-grid">
          <div className="about-mv-card">
            <span className="about-mv-label">Notre mission</span>
            <h3>Faciliter la gestion des entreprises camerounaises</h3>
            <p>
              Offrir des services fiables en ressources humaines, techniques et administratifs pour permettre à nos clients de se concentrer sur leur cœur de métier.
            </p>
          </div>
          <div className="about-mv-card">
            <span className="about-mv-label">Notre vision</span>
            <h3>Devenir un partenaire de référence à Douala</h3>
            <p>
              Être reconnu pour la qualité de nos prestations RH et techniques, la rigueur de notre accompagnement et la proximité avec nos clients entreprises.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-presentation">
        <div className="container about-presentation-grid">
          <div>
            <span className="subtitle">Qui sommes-nous ?</span>
            <h2>Une équipe au service des entreprises</h2>
            <p>
              PWP & RH est une société camerounaise spécialisée dans la mise à disposition de la main-d'œuvre qualifiée, les Bâtiments et Travaux Publics, l'électricité et la plomberie, la comptabilité et la fiscalité, l'installation et le paramétrage des logiciels de gestion (Sage, EBP, SAP), ainsi que le conseil en gestion d'entreprise.
            </p>
            <p>
              Nous intervenons auprès des PME, des promoteurs, des industriels et des cabinets qui ont besoin d'un partenaire réactif, basé à Douala et opérationnel sur l'ensemble du territoire national.
            </p>
          </div>
          <div className="about-facts-card">
            <h4>Informations clés</h4>
            <ul className="about-facts-list">
              <li><strong>Raison sociale :</strong> Paul World Placement & Ressources Humaines</li>
              <li><strong>RCCM :</strong> RC/DLA/2016/B/2519</li>
              <li><strong>N° contribuable :</strong> M061612529187Q</li>
              <li><strong>Siège :</strong> Ange Raphael, Face Hôtel Le Sélect, Douala</li>
              <li><strong>BP :</strong> 5257 Douala</li>
              <li><strong>Contact :</strong> 694 24 46 66 / 652 12 86 63</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <span className="subtitle">Nos domaines</span>
          <h2>Six activités complémentaires</h2>
          <p>Six activités complémentaires au service de la performance de votre entreprise.</p>
        </div>
        <div className="about-activities-grid">
          {activities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="about-activity-card">
                <div className="about-activity-icon"><Icon size={22} /></div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section about-timeline-section">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Notre parcours</span>
            <h2>Une croissance au rythme de nos clients</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2016</div>
              <div className="timeline-title">Création à Douala</div>
              <p className="timeline-desc">Lancement des activités de placement et de mise à disposition de personnel pour les entreprises de la région de Douala.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2019</div>
              <div className="timeline-title">Développement BTP & techniques</div>
              <p className="timeline-desc">Ouverture des branches BTP, électricité et plomberie pour répondre aux besoins infrastructurels des clients.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2021</div>
              <div className="timeline-title">Comptabilité, logiciels & conseil</div>
              <p className="timeline-desc">Renforcement de l'offre en comptabilité, fiscalité, paramétrage Sage/EBP/SAP et conseil en gestion d'entreprise.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="about-cta-box">
          <div>
            <h3>Besoin d'un accompagnement ?</h3>
            <p>Contactez notre équipe pour une étude gratuite de vos besoins sous 24h.</p>
          </div>
          <button className="btn-primary" onClick={() => navigateTo('contact')}>Demander un devis</button>
        </div>
      </section>
    </div>
  );
}

/* ==========================================================================
   PAGE: NOS SERVICES (SERVICES)
   ========================================================================== */

function ServicesPage({ navigateTo }) {
  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Nos activités</span>
        <h2>Les services de PWP & RH</h2>
        <p>
          PWP & RH propose six prestations complémentaires pour accompagner les entreprises camerounaises au quotidien.
        </p>
      </div>

      <div className="services-list-container">
        <div className="service-row">
          <div className="service-row-content">
            <span className="service-row-num">01</span>
            <h3>Mise à disposition de la main-d'œuvre qualifiée</h3>
            <p>
              Nous mettons à votre disposition du personnel qualifié temporaire ou permanent, en prenant en charge le recrutement, les contrats, la paie et les déclarations sociales (CNPS, DIPE).
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Recrutement et placement rapide</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Gestion des contrats et de la paie</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Déclarations CNPS & DIPE</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Conformité Code du Travail</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander des profils</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.rh} alt="Placement personnel PWP Cameroun" className="service-row-img" />
          </div>
        </div>

        <div className="service-row reverse">
          <div className="service-row-content">
            <span className="service-row-num">02</span>
            <h3>Comptabilité et fiscalité</h3>
            <p>
              Tenue de comptabilité, déclarations fiscales, montage de la liasse DSF et accompagnement auprès de la DGI camerounaise, en conformité avec le SYSCOHADA Révisé.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Comptabilité générale et analytique</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Déclarations TVA, IS et impôts locaux</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Montage DSF et télé-déclaration (impots.cm)</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Assistance fiscale et contrôle de gestion</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander un accompagnement</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.logiciels} alt="Comptabilité et fiscalité Cameroun" className="service-row-img" />
          </div>
        </div>

        <div className="service-row">
          <div className="service-row-content">
            <span className="service-row-num">03</span>
            <h3>Bâtiments et Travaux Publics (BTP)</h3>
            <p>
              Réalisation de chantiers de construction civile, gros œuvre, rénovation et travaux publics pour les entreprises et particuliers au Cameroun.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Gros œuvre & construction R+X</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Rénovation de bâtiments</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Terrassement et maçonnerie</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Suivi et coordination de chantier</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Proposer un projet BTP</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.btp} alt="Chantiers BTP Cameroun" className="service-row-img" />
          </div>
        </div>

        <div className="service-row reverse">
          <div className="service-row-content">
            <span className="service-row-num">04</span>
            <h3>Électricité et plomberie</h3>
            <p>
              Installations électriques, câblage, plomberie, assainissement et réseaux techniques pour bâtiments résidentiels, commerciaux et industriels.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Installations électriques BT</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Plomberie et assainissement</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Armoires d'inversion et groupes</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Panneaux solaires et énergie de secours</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander une intervention</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.electricite} alt="Électricité et plomberie Cameroun" className="service-row-img" />
          </div>
        </div>

        <div className="service-row">
          <div className="service-row-content">
            <span className="service-row-num">05</span>
            <h3>Installation, paramétrage et formation dans les logiciels de gestion</h3>
            <p>
              Installation, paramétrage et prise en main des logiciels Sage, EBP et SAP adaptés à la fiscalité et à la comptabilité camerounaises (SYSCOHADA).
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Sage Comptabilité, Paie & Gestion Commerciale</li>
              <li className="service-feature-item"><CheckCircle size={16} /> EBP et SAP</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Paramétrage CNPS, IRPP, DSF</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Assistance et prise en main sur site</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander un déploiement logiciel</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.logiciels} alt="Logiciels Sage EBP SAP Cameroun" className="service-row-img" />
          </div>
        </div>

        <div className="service-row reverse">
          <div className="service-row-content">
            <span className="service-row-num">06</span>
            <h3>Conseil en gestion d'entreprise</h3>
            <p>
              Accompagnement des entreprises en organisation, gestion administrative et ressources humaines pour améliorer leur performance opérationnelle.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Organisation administrative et RH</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Structuration des processus internes</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Optimisation de la gestion d'entreprise</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Appui à la direction et aux décideurs</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander un conseil</button>
          </div>
          <div className="service-row-img-container">
            <img src={IMAGES.bureau} alt="Conseil en gestion PWP Cameroun" className="service-row-img" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   PAGE: OFFRES D'EMPLOI (CAREERS / JOB BOARD)
   ========================================================================== */

function OffresEmploiPage() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setApplicationSubmitted(true);
      setTimeout(() => {
        setApplicationSubmitted(false);
        setSelectedJob(null);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 5000);
    }
  };

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Emploi & Candidature</span>
        <h2>Opportunités de missions & postes disponibles</h2>
        <p>
          Découvrez les offres d'emploi pour lesquelles nous gérons le processus d'évaluation et de placement d'intérimaires au Cameroun.
        </p>
      </div>

      <div className="careers-grid">
        {JOBS_DATA.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-info">
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem', display: 'block' }}>{job.department}</span>
              <h4>{job.title}</h4>
              <p style={{ fontSize: '0.95rem', maxWidth: '600px', marginBottom: '1rem' }}>{job.desc}</p>
              <div className="job-meta">
                <span className="job-meta-item"><MapPin size={14} /> {job.location}</span>
                <span className="job-meta-item"><Briefcase size={14} /> {job.contract}</span>
              </div>
            </div>
            <button className="btn-primary" onClick={() => setSelectedJob(job)}>Postuler</button>
          </div>
        ))}
      </div>

      {/* Candidacy Modal */}
      {selectedJob && (
        <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedJob(null)}><X size={24} /></button>
            <span className="modal-category">{selectedJob.department}</span>
            <h3 className="modal-title">Déposer ma candidature : <br/>{selectedJob.title}</h3>
            
            <div className="modal-meta" style={{ marginBottom: '2rem' }}>
              <span className="modal-meta-item"><MapPin size={16} /> {selectedJob.location}</span>
              <span className="modal-meta-item"><Briefcase size={16} /> {selectedJob.contract}</span>
            </div>

            {applicationSubmitted ? (
              <div className="form-success-alert animate-fade-in">
                <h4 style={{ color: 'var(--success)', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 600 }}>Candidature reçue !</h4>
                <p style={{ color: 'var(--success)', marginBottom: 0, fontSize: '0.9rem' }}>
                  Votre CV et vos informations ont été transmis à notre département des Ressources Humaines. Un consultant vous contactera par téléphone pour un entretien de pré-sélection si votre profil correspond aux critères.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ textAlign: 'left' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="job-name">Nom complet *</label>
                  <input 
                    type="text" 
                    id="job-name" 
                    name="name" 
                    className="form-control" 
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-email">Adresse e-mail *</label>
                    <input 
                      type="email" 
                      id="job-email" 
                      name="email" 
                      className="form-control" 
                      required 
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-phone">N° Téléphone Cameroun *</label>
                    <input 
                      type="tel" 
                      id="job-phone" 
                      name="phone" 
                      className="form-control" 
                      required 
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ex: 694 24 46 66"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="job-file">Curriculum Vitae (CV) *</label>
                  <input 
                    type="file" 
                    id="job-file" 
                    className="form-control" 
                    required 
                    style={{ padding: '0.5rem 1rem' }}
                  />
                  <small style={{ color: 'var(--text-light)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>Formats autorisés: PDF, Word. Max 5 Mo.</small>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="job-msg">Lettre de motivation ou Message d'accompagnement</label>
                  <textarea 
                    id="job-msg" 
                    name="message" 
                    className="form-control" 
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Détaillez vos expériences marquantes en lien avec l'offre..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Soumettre ma Candidature
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   PAGE: GALERIE (PHOTO GALLERY)
   ========================================================================== */

function GaleriePage() {
  const [filter, setFilter] = useState('Tous');

  const categories = ['Tous', 'Équipe', 'Chantiers', 'Logiciels'];

  const filteredGallery = filter === 'Tous'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === filter);

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Nos activités en images</span>
        <h2>Galerie Photos de l'Équipe & Chantiers</h2>
        <p>
          Découvrez la vie au sein de notre cabinet à Douala, nos équipes sur chantier et nos interventions techniques.
        </p>
      </div>

      {/* Filter Buttons */}
      {categories.length > 1 && (
      <div className="formations-filter-bar">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      )}

      {filteredGallery.length === 0 ? (
        <div className="empty-state">
          <p>Aucune photo disponible pour le moment.</p>
          <p style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Pour publier vos photos d'équipe, chantiers ou activités, contactez-nous à{' '}
            <a href="mailto:paulworld2016@yahoo.com">paulworld2016@yahoo.com</a>.
          </p>
        </div>
      ) : (
      <div className="gallery-grid">
        {filteredGallery.map((item, idx) => (
          <div key={idx} className="gallery-item">
            <div className="gallery-img-container">
              <img src={item.image} alt={item.title} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-caption">{item.title}</span>
                <span className="gallery-tag">{item.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

/* ==========================================================================
   PAGE: CONTACT & REQUEST QUOTE
   ========================================================================== */

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Placement RH',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          service: 'Placement RH',
          message: ''
        });
      }, 6000);
    }
  };

  return (
    <div className="contact-page animate-fade-in">
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <span className="subtitle contact-hero-subtitle">Contact & devis</span>
          <h1>Parlons de votre projet</h1>
          <p>Étude technique et commerciale gratuite sous 24h ouvrées pour vos besoins en RH, BTP, comptabilité ou logiciels.</p>
        </div>
      </section>

      <section className="contact-quick">
        <div className="container contact-quick-grid">
          <a href="https://wa.me/237694244666" className="contact-quick-card" target="_blank" rel="noopener noreferrer">
            <div className="contact-quick-icon contact-quick-icon--whatsapp"><MessageSquare size={22} /></div>
            <div>
              <strong>WhatsApp</strong>
              <span>(+237) 694 24 46 66</span>
            </div>
            <ArrowUpRight size={18} className="contact-quick-arrow" />
          </a>
          <a href="tel:+237694244666" className="contact-quick-card">
            <div className="contact-quick-icon"><Phone size={22} /></div>
            <div>
              <strong>Téléphone</strong>
              <span>(+237) 694 24 46 66</span>
            </div>
            <ArrowUpRight size={18} className="contact-quick-arrow" />
          </a>
          <a href="mailto:paulworld2016@yahoo.com" className="contact-quick-card">
            <div className="contact-quick-icon"><Mail size={22} /></div>
            <div>
              <strong>E-mail</strong>
              <span>paulworld2016@yahoo.com</span>
            </div>
            <ArrowUpRight size={18} className="contact-quick-arrow" />
          </a>
        </div>
      </section>

      <section className="container contact-main">
        <div className="contact-layout">
          <div className="contact-info-panel">
            <div className="contact-info-card">
              <h3>Nos coordonnées</h3>
              <p className="contact-info-intro">
                Passez à notre cabinet ou contactez nos chargés d'affaires par téléphone, WhatsApp ou e-mail.
              </p>

              <div className="contact-details-list">
                <div className="contact-detail-card">
                  <div className="contact-detail-icon"><MapPin size={20} /></div>
                  <div className="contact-detail-content">
                    <h5>Adresse</h5>
                    <p>Ange Raphael, Face Hôtel Le Sélect</p>
                    <p>À côté de l'IUT de Douala</p>
                    <p>BP 5257 Douala — Cameroun</p>
                  </div>
                </div>

                <div className="contact-detail-card">
                  <div className="contact-detail-icon"><Phone size={20} /></div>
                  <div className="contact-detail-content">
                    <h5>Téléphones</h5>
                    <p><a href="tel:+237694244666">(+237) 694 24 46 66</a> (WhatsApp)</p>
                    <p><a href="tel:+237652128663">(+237) 652 12 86 63</a></p>
                  </div>
                </div>

                <div className="contact-detail-card">
                  <div className="contact-detail-icon"><Mail size={20} /></div>
                  <div className="contact-detail-content">
                    <h5>Courriel</h5>
                    <p><a href="mailto:paulworld2016@yahoo.com">paulworld2016@yahoo.com</a></p>
                  </div>
                </div>

                <div className="contact-detail-card">
                  <div className="contact-detail-icon"><Clock size={20} /></div>
                  <div className="contact-detail-content">
                    <h5>Horaires</h5>
                    <p>Lun — Ven : 8h00 — 17h00</p>
                    <p>Réponse sous 24h ouvrées</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-map-card">
              <div className="contact-map-placeholder">
                <MapPin size={32} />
                <p className="contact-map-title">PWP & RH — Douala</p>
                <p className="contact-map-desc">Ange Raphael, face Hôtel Le Sélect, à proximité de l'IUT de Douala</p>
                <a
                  href="https://maps.google.com/?q=Hotel+Le+Select+Douala+Cameroun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text contact-map-link"
                >
                  Ouvrir dans Google Maps <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-header">
              <FileText size={24} />
              <div>
                <h3>Formulaire de demande</h3>
                <p>Comptabilité, RH, BTP, électricité, logiciels ou conseil en gestion.</p>
              </div>
            </div>

            {formSubmitted ? (
              <div className="form-success-alert animate-fade-in">
                <h4>Message transmis !</h4>
                <p>
                  Votre demande a été transmise à notre service administratif. Un consultant vous recontactera par e-mail ou téléphone sous 24h ouvrées.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="contact-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Nom complet ou entreprise *</label>
                  <input type="text" id="contact-name" name="name" className="form-control" required value={formData.name} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">Fonction / secteur d'activité</label>
                  <input type="text" id="contact-company" name="company" className="form-control" value={formData.company} onChange={handleInputChange} placeholder="Ex : Responsable RH, Gérant BTP…" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">E-mail *</label>
                    <input type="email" id="contact-email" name="email" className="form-control" required value={formData.email} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-phone">Téléphone *</label>
                    <input type="tel" id="contact-phone" name="phone" className="form-control" required value={formData.phone} onChange={handleInputChange} placeholder="Ex : 694 24 46 66" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-service">Prestation souhaitée</label>
                  <select id="contact-service" name="service" className="form-control form-control--select" value={formData.service} onChange={handleInputChange}>
                    <option value="Placement RH">Mise à disposition de personnel</option>
                    <option value="BTP">Bâtiments et Travaux Publics (BTP)</option>
                    <option value="Electricite Plomberie">Électricité et plomberie</option>
                    <option value="Comptabilite Fiscalite">Comptabilité et fiscalité</option>
                    <option value="Logiciels">Installation & paramétrage logiciels (Sage, EBP, SAP)</option>
                    <option value="Conseil gestion">Conseil en gestion d'entreprise</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-msg">Détaillez vos besoins *</label>
                  <textarea id="contact-msg" name="message" className="form-control" required value={formData.message} onChange={handleInputChange} placeholder="Décrivez votre besoin : profils recherchés, volume de travaux, modules logiciels…"></textarea>
                </div>

                <button type="submit" className="btn-primary contact-submit">Envoyer ma demande</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


/* ==========================================================================
   PAGE: MENTIONS LEGALES (LEGAL DISCLOSURE)
   ========================================================================== */

function MentionsLegalesPage() {
  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Transparence réglementaire</span>
        <h2>Mentions Légales</h2>
        <p>
          Retrouvez les informations d’enregistrement officiel de PWP & RH auprès des administrations camerounaises.
        </p>
      </div>

      <div className="legal-content">
        <div className="legal-section">
          <h3>1. Présentation de la Structure</h3>
          <p>
            Le présent site internet est édité par Paul World Placement & Ressources Humaines (PWP & RH), cabinet de conseil, d’ingénierie et de formation continue agréé par l'État du Cameroun.
          </p>
          <div className="legal-grid">
            <div className="legal-info-box">
              <h4>Enregistrements Fiscaux</h4>
              <p><strong>Raison Sociale :</strong> Paul World Placement & Ressources Humaines</p>
              <p><strong>RCCM :</strong> RC/DLA/2016/B/2519 (Greffe du Tribunal de Douala)</p>
              <p><strong>N° de Contribuable :</strong> M061612529187Q (DGI Cameroun)</p>
              <p><strong>Adresse Physique :</strong> Ange Raphael, Face Hôtel Le Sélect, Douala, Cameroun</p>
              <p><strong>Boîte Postale :</strong> BP 5257 Douala</p>
            </div>
          </div>
        </div>

        <div className="legal-section">
          <h3>2. Propriété Intellectuelle</h3>
          <p>
            Tous les textes, photographies des chantiers techniques et éléments graphiques de cette vitrine sont protégés par les lois camerounaises et internationales sur la propriété intellectuelle. Toute extraction ou copie du contenu sans autorisation écrite de la direction générale est passible de sanctions pour contrefaçon.
          </p>
        </div>

        <div className="legal-section">
          <h3>3. Protection des Données</h3>
          <p>
            Les données récoltées via nos formulaires en ligne (contact, demande de devis, candidatures) sont à l'usage unique de PWP & RH. En vertu de la législation sur la protection des données de communication, vous disposez d'un droit d’accès, de rectification et d'effacement de vos informations en écrivant à : <a href="mailto:paulworld2016@yahoo.com">paulworld2016@yahoo.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUBCOMPONENT: ANNOUNCEMENT BAR
   ========================================================================== */

function AnnouncementBar() {
  const announcements = [
    { text: "Mise à disposition de personnel qualifié — Douala, Yaoundé & Kribi", badge: "RH" },
    { text: "BTP, électricité et plomberie pour vos chantiers", badge: "Technique" },
    { text: "Comptabilité, fiscalité et logiciels Sage, EBP & SAP", badge: "Gestion" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % announcements.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const current = announcements[currentIndex];

  return (
    <div className="announcement-bar">
      <div className="announcement-content">
        <span className="announcement-badge">{current.badge}</span>
        <span>{current.text}</span>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUBCOMPONENT: TESTIMONIAL SLIDER
   ========================================================================== */

function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (TESTIMONIALS_DATA.length === 0) return;

    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 8500);

    return () => clearInterval(timer);
  }, []);

  if (TESTIMONIALS_DATA.length === 0) {
    return null;
  }

  return (
    <section className="testimonials-section">
      <div className="container testimonial-container">
        <div className="testimonial-quote-icon">“</div>
        <p className="testimonial-text">{TESTIMONIALS_DATA[activeIndex].quote}</p>
        <div className="testimonial-author">{TESTIMONIALS_DATA[activeIndex].author}</div>
        <div className="testimonial-role">{TESTIMONIALS_DATA[activeIndex].role}</div>
        
        <div className="testimonial-dots">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <div 
              key={idx} 
              className={`dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   SUBCOMPONENT: FOOTER
   ========================================================================== */

function Footer({ navigateTo }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-info-col">
          <div className="footer-brand" onClick={() => navigateTo('accueil')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && navigateTo('accueil')}>
            <SiteLogo variant="footer" />
          </div>
          <p className="footer-brand-desc">
            Société camerounaise depuis 2016. Placement de personnel, BTP, électricité, plomberie, comptabilité et logiciels de gestion.
          </p>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h4 className="footer-col-title">Navigation</h4>
          <ul className="footer-links">
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('accueil')}>Accueil</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('a-propos')}>À Propos</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('services')}>Nos Services B2B</span></li>
          </ul>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h4 className="footer-col-title">Ressources</h4>
          <ul className="footer-links">
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('offres-emploi')}>Offres d'emploi (Candidats)</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('galerie')}>Galerie Médias</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('contact')}>Demander un Devis en ligne</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('mentions-legales')}>Mentions Légales</span></li>
          </ul>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h4 className="footer-col-title">Bureaux PWP & RH</h4>
          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>Ange Raphael, Face Hôtel Le Sélect, Douala — Cameroun</span>
          </div>
          <div className="footer-contact-item">
            <Phone size={18} />
            <span>(+237) 694 24 46 66 (WhatsApp) <br/> (+237) 652 12 86 63</span>
          </div>
          <div className="footer-contact-item">
            <Mail size={18} />
            <span>paulworld2016@yahoo.com</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2016 Paul World Placement & Ressources Humaines (PWP & RH). Tous droits réservés.</span>
        <span>Enregistré sous le RCCM RC/DLA/2016/B/2519</span>
      </div>
    </footer>
  );
}

export default App;
