import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  BookOpen, 
  ChevronRight, 
  Award, 
  CheckCircle, 
  Users, 
  Briefcase, 
  Shield, 
  HardHat, 
  Zap, 
  Search, 
  ArrowUpRight, 
  MessageSquare,
  FileText,
  Building,
  Menu,
  X,
  Sun,
  Droplet
} from 'lucide-react';

/* ==========================================================================
   DATA STRUCTURES - ADAPTED TO CAMEROONIAN & AFRICAN CONTEXT
   ========================================================================== */

const FORMATIONS_DATA = [
  {
    id: 'sage-compta',
    title: 'SAGE 100 Comptabilité i7 (SYSCOHADA Révisé)',
    category: 'Logiciels de Gestion',
    duration: '30 Heures',
    level: 'Tous niveaux',
    desc: 'Maîtrisez la comptabilité informatisée sous les règles strictes du SYSCOHADA Révisé applicable en zone CEMAC.',
    target: 'Comptables, assistants comptables, chefs de service financier au Cameroun.',
    program: [
      'Création et configuration du fichier comptable adapté au plan SYSCOHADA Révisé',
      'Paramétrage des journaux (Achats, Ventes, Caisse, Banque, Opérations Diverses)',
      'Saisie pratique des écritures et gestion de la TVA camerounaise (19.25%)',
      'Opérations de rapprochement bancaire et lettrage de comptes tiers',
      'Génération automatique de la liasse DSF (Déclaration Statistique et Fiscale)'
    ]
  },
  {
    id: 'sage-paie-cam',
    title: 'SAGE 100 Paie & RH (Spécificités Cameroun)',
    category: 'Logiciels de Gestion',
    duration: '30 Heures',
    level: 'Intermédiaire',
    desc: 'Éditez des bulletins de paie 100% conformes au Code du Travail camerounais et à la Loi de Finances en vigueur.',
    target: 'Responsables RH, gestionnaires de paie, comptables.',
    program: [
      'Création des fiches salariés et gestion du fichier personnel',
      'Paramétrage du barème de l’IRPP camerounais, de la taxe communale (TDL) et du FNE',
      'Configuration des cotisations sociales CNPS (Plafond de 750 000 FCFA à 8.4% ou 4.2%)',
      'Gestion des heures supplémentaires, primes imposables et indemnités de transport',
      'Édition du livre de paie et génération du fichier DIPE (Document Individuel de Cotisation) pour la télé-déclaration'
    ]
  },
  {
    id: 'fiscalite-cam',
    title: 'Fiscalité Pratique du Cameroun & Montage de DSF',
    category: 'Comptabilité / Fiscalité',
    duration: '40 Heures',
    level: 'Avancé',
    desc: 'Maîtrisez les procédures fiscales de la DGI (Direction Générale des Impôts) du Cameroun et sécurisez vos déclarations.',
    target: 'Comptables fiscaux, directeurs financiers, entrepreneurs en zone CEMAC.',
    program: [
      'Analyse de la Loi de Finances du Cameroun (mise à jour annuelle)',
      'Déclarations mensuelles en ligne (TVA, acompte d’IS à 2.2% ou 5.5%, retenues à la source)',
      'Calcul des impôts locaux : Patente, Taxe Foncière, Centimes Additionnels Communaux (CAC)',
      'Procédures de télé-déclaration sur le portail de la DGI Cameroun',
      'Montage complet de la liasse fiscale DSF (Système Normal SYSCOHADA)'
    ]
  },
  {
    id: 'sap-fi',
    title: 'SAP S/4HANA Financial Accounting (FI)',
    category: 'Logiciels de Gestion',
    duration: '45 Heures',
    level: 'Avancé',
    desc: 'Propulsez votre carrière à l’international et dans les grandes multinationales d’Afrique avec le module financier SAP.',
    target: 'Cadres financiers, consultants d’entreprise, experts-comptables.',
    program: [
      'Architecture ERP SAP et navigation générale',
      'Comptabilité générale (General Ledger) et structures organisationnelles',
      'Comptabilité fournisseurs (AP) et clients (AR) sur SAP S/4HANA',
      'Comptabilité des immobilisations (Asset Accounting)',
      'Étude de cas réel : Clôture mensuelle dans une filiale camerounaise'
    ]
  },
  {
    id: 'sage-gescom',
    title: 'SAGE 100 Gestion Commerciale i7',
    category: 'Logiciels de Gestion',
    duration: '25 Heures',
    level: 'Tous niveaux',
    desc: 'Gérez efficacement vos stocks, vos achats de marchandises et vos facturations clients.',
    target: 'Commerciaux, gestionnaires de stocks à Douala/Yaoundé, facturiers.',
    program: [
      'Création des articles, familles d’articles et gestion des dépôts physiques',
      'Traitement complet du cycle de vente (Devis, Bons de commande, BL, Factures)',
      'Gestion des approvisionnements (Bons de réception fournisseurs, suivi des coûts d’importation)',
      'Suivi des inventaires physiques et gestion des écarts',
      'Analyse des ventes et calcul des marges bénéficiaires'
    ]
  },
  {
    id: 'grh-afrique',
    title: 'Gestion des RH & Droit du Travail Camerounais',
    category: 'Ressources Humaines',
    duration: '30 Heures',
    level: 'Tous niveaux',
    desc: 'Apprenez à gérer les contrats de travail locaux et à prévenir les risques juridiques professionnels.',
    target: 'Chefs d’entreprise, DRH, juristes d’entreprise.',
    program: [
      'Règles de rédaction des contrats (CDI, CDD, Essai, Intérim au Cameroun)',
      'Rapports avec l’Inspection du Travail et procédures de licenciement',
      'Calcul des droits de fin de carrière, indemnités de licenciement et préavis',
      'Gestion du climat social et relations avec les délégués du personnel',
      'Application de la Convention Collective Nationale du secteur (BTP, Commerce, etc.)'
    ]
  },
  {
    id: 'excel-avance',
    title: 'Excel Avancé pour Analystes & Décideurs',
    category: 'Bureautique',
    duration: '20 Heures',
    level: 'Intermédiaire',
    desc: 'Créez des outils d’aide à la décision et automatisez vos rapports mensuels.',
    target: 'Contrôleurs de gestion, directeurs, chargés d’études.',
    program: [
      'Formules matricielles complexes et imbriquées',
      'Croisement et consolidation de bases de données (RECHERCHEX, INDEX, EQUIV)',
      'Tableaux Croisés Dynamiques (TCD) professionnels et graphiques avancés',
      'Création de tableaux de bord financiers interactifs',
      'Initiation aux Macros et à l’automatisation de base'
    ]
  }
];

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

const TESTIMONIALS_DATA = [
  {
    quote: "Le paramétrage spécifique de notre logiciel Sage Paie par les experts de PWP & RH a mis fin à nos erreurs de calcul d'IRPP et de cotisations CNPS. Nos télé-déclarations DIPE se font désormais en 5 minutes.",
    author: "M. Kamdem Elie",
    role: "Directeur Général, Établissements Kamdem & Fils (Yaoundé)"
  },
  {
    quote: "Pour nos chantiers immobiliers à Bonapriso et Kotto, PWP & RH nous fournit en moins de 48h des maçons, ferrailleurs et électriciens hautement qualifiés. Leur gestion des contrats d'intérim est irréprochable.",
    author: "Mme Sandrine Ngo Ndjock",
    role: "Directrice Technique, CAM-BAT Construction (Douala)"
  },
  {
    quote: "La formation pratique sur la Déclaration Statistique et Fiscale (DSF) SYSCOHADA animée par PWP & RH a permis à nos équipes comptables d'internaliser le montage du bilan annuel. Un excellent retour sur investissement.",
    author: "M. Ibrahim Bello",
    role: "Directeur Financier, Société Forestière du Littoral"
  }
];

const PROJECTS_DATA = [
  {
    title: "Résidence Autonome (Bonapriso)",
    category: "BTP, Électricité & Eau",
    client: "Promoteur Immobilier VIP",
    desc: "Gros œuvre R+3, installation d'un système de secours électrique (Panneaux solaires 15kVA + Inverseur de source pour groupe de secours) et forage d'eau avec château d'eau de 3000L.",
    image: "/service_btp.jpg"
  },
  {
    title: "Déploiement Sage i7 & Fiscalité DGI",
    category: "Logiciels de gestion",
    client: "Société des Bois du Cameroun",
    desc: "Installation réseau, paramétrage comptable et paie multi-sites pour 4 filiales à Douala, Kribi, Yaoundé et Bertoua. Formation de 12 collaborateurs.",
    image: "/service_it.jpg"
  },
  {
    title: "Mise à Disposition de Personnel (PAK)",
    category: "Placement RH",
    client: "Terminal Containers de Kribi",
    desc: "Sourcing et placement de 45 électriciens industriels, logisticiens et techniciens de maintenance pour le démarrage de la deuxième phase du port de Kribi.",
    image: "/service_rh.jpg"
  },
  {
    title: "Électrification de Coopérative Agro",
    category: "Électricité & Énergie",
    client: "Coopérative Caféière de l'Ouest",
    desc: "Étude technique et câblage électrique d'une usine de traitement de café à Bafoussam. Installation d'un groupe électrogène de 250kVA et armoire d'inversion automatique.",
    image: "/hero_pwp.jpg"
  }
];

const GALLERY_DATA = [
  { image: "/hero_pwp.jpg", category: "Équipe", title: "Notre équipe RH au siège de Douala (Ange Raphael)" },
  { image: "/service_btp.jpg", category: "Chantiers", title: "Construction résidentielle avec forage intégré à Kotto" },
  { image: "/service_rh.jpg", category: "Équipe", title: "Entretiens de recrutement pour les métiers portuaires" },
  { image: "/service_it.jpg", category: "Formations", title: "Session pratique de montage de DSF sur Sage Comptabilité" },
  { image: "/service_btp.jpg", category: "Chantiers", title: "Pose d'armoires d'inversion Eneo / Groupe" },
  { image: "/hero_pwp.jpg", category: "Formations", title: "Remise officielle des attestations agréées MINEFOP" }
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
            <div className="logo-icon">P</div>
            <div className="logo-text">
              <span className="logo-title">PWP & RH</span>
              <span className="logo-subtitle">Cameroun — Douala & Yaoundé</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              <li className={`nav-link ${activePage === 'a-propos' ? 'active' : ''}`} onClick={() => navigateTo('a-propos')}>À Propos</li>
              <li className={`nav-link ${activePage === 'services' ? 'active' : ''}`} onClick={() => navigateTo('services')}>Nos Services</li>
              <li className={`nav-link ${activePage === 'formations' ? 'active' : ''}`} onClick={() => navigateTo('formations')}>Formations</li>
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
          border: '1px solid rgba(244, 243, 236, 0.9)',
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
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('formations')}>Formations</span>
          <span style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, cursor: 'pointer' }} onClick={() => navigateTo('realisations')}>Réalisations</span>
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
        {activePage === 'formations' && <FormationsPage />}
        {activePage === 'realisations' && <RealisationsPage navigateTo={navigateTo} />}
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
  // Stats auto-increment animation simulation
  const [stats, setStats] = useState({ experience: 0, clients: 0, formations: 0, staff: 0 });

  useEffect(() => {
    const duration = 1500; // ms
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        experience: Math.min(10, Math.floor((10 / steps) * step)),
        clients: Math.min(150, Math.floor((150 / steps) * step)),
        formations: Math.min(1000, Math.floor((1000 / steps) * step)),
        staff: Math.min(500, Math.floor((500 / steps) * step))
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="container hero-section">
        <div className="hero-content">
          <span className="hero-tagline">Cabinet agréé MINEFOP Cameroun</span>
          <h1>Expertise en capital humain & autonomie technique</h1>
          <p className="hero-description">
            Paul World Placement & Ressources Humaines (PWP & RH) structure la croissance des entreprises au Cameroun : recrutement légal CNPS/DIPE, chantiers BTP avec forages intégrés, systèmes électriques de secours et formations certifiantes.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigateTo('contact')}>Demander un Devis</button>
            <button className="btn-secondary" onClick={() => navigateTo('services')}>Nos Services</button>
          </div>
          <div style={{ marginTop: '2.5rem' }}>
            <span className="minefop-badge">
              <Award size={16} /> Agrément MINEFOP N° 319/MINEFOP (République du Cameroun)
            </span>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-img-container">
            <img src="/hero_pwp.jpg" alt="PWP & RH - Siège de Douala" className="hero-img" />
          </div>
          <div className="hero-accent-box">
            <h3 className="hero-accent-title">Depuis 2016</h3>
            <p className="hero-accent-text">Douala — Yaoundé — Kribi</p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="container stats-grid">
          <div className="stat-item">
            <div className="stat-number">{stats.experience}+</div>
            <div className="stat-label">Années d'exercice locale</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.clients}+</div>
            <div className="stat-label">Entreprises Partenaires</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.formations}+</div>
            <div className="stat-label">Apprenants Certifiés</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.staff}+</div>
            <div className="stat-label">Profils Placés en Intérim</div>
          </div>
        </div>
      </section>

      {/* Core Values / Business Snapshot */}
      <section className="section container">
        <div className="section-header">
          <span className="subtitle">Nos Branches Clés</span>
          <h2>Des solutions adaptées aux réalités locales</h2>
          <p>
            Nous allions la conformité administrative aux contraintes infrastructurelles (électricité, eau potable, logiciels ERP) pour assurer la continuité de vos activités au Cameroun.
          </p>
        </div>

        <div className="services-snapshot-grid">
          {/* Card 1: Placement RH */}
          <div className="service-card">
            <div className="service-icon-box">
              <Users size={24} />
            </div>
            <h3>Intérim & Placement</h3>
            <p>
              Mise à disposition rapide de personnel temporaire ou permanent. Gestion des contrats, de la paie, des déclarations CNPS et documents DIPE au Cameroun.
            </p>
            <button className="btn-text" onClick={() => navigateTo('services')} style={{ alignSelf: 'flex-start' }}>En savoir plus <ChevronRight size={16} /></button>
          </div>

          {/* Card 2: BTP & Travaux */}
          <div className="service-card">
            <div className="service-icon-box">
              <HardHat size={24} />
            </div>
            <h3>BTP, Forages & Énergie</h3>
            <p>
              Réalisation de chantiers de construction civile R+X, forage d'eau avec château d'eau, plomberie et réseaux électriques autonomes (solaire / groupe électrogène).
            </p>
            <button className="btn-text" onClick={() => navigateTo('services')} style={{ alignSelf: 'flex-start' }}>En savoir plus <ChevronRight size={16} /></button>
          </div>

          {/* Card 3: Formations Logiciels */}
          <div className="service-card">
            <div className="service-icon-box">
              <BookOpen size={24} />
            </div>
            <h3>Formations Progiciels</h3>
            <p>
              Installation, configuration et formation agréée sur Sage i7 (SYSCOHADA), SAP, EBP, bureautique Excel avancé et fiscalité de la Direction Générale des Impôts (DGI).
            </p>
            <button className="btn-text" onClick={() => navigateTo('formations')} style={{ alignSelf: 'flex-start' }}>Découvrir le catalogue <ChevronRight size={16} /></button>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Section */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center', textAlign: 'left' }}>
          <div>
            <span className="subtitle" style={{ color: 'var(--accent-dark)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em' }}>Agrément de l'État</span>
            <h2 style={{ marginTop: '0.5rem' }}>Délivrance d'attestations officielles certifiées MINEFOP</h2>
            <p style={{ marginTop: '1.5rem', fontSize: '1.05rem' }}>
              En tant que cabinet de formation professionnelle continue agréé par le **Ministère de l'Emploi et de la Formation Professionnelle (MINEFOP)** sous le numéro **319/MINEFOP**, nous proposons des parcours de formation certifiants.
            </p>
            <p style={{ fontSize: '1.05rem' }}>
              Nos attestations de fin de formation facilitent l'insertion professionnelle immédiate en s'appuyant sur des ateliers de saisie réelle basés sur la fiscalité camerounaise et le système comptable SYSCOHADA.
            </p>
            <ul style={{ listStyle: 'none', margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem' }}>
                <CheckCircle size={18} style={{ color: 'var(--accent)' }} /> Certifications conformes aux exigences du MINEFOP
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem' }}>
                <CheckCircle size={18} style={{ color: 'var(--accent)' }} /> Formations axées sur la Loi des Finances du Cameroun
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem' }}>
                <CheckCircle size={18} style={{ color: 'var(--accent)' }} /> Enseignement dispensé par des praticiens seniors locaux
              </li>
            </ul>
            <button className="btn-primary" onClick={() => navigateTo('a-propos')}>Notre Identité & Rôle</button>
          </div>
          <div style={{ border: '1px solid var(--border-dark)', padding: '3rem 2rem', backgroundColor: 'var(--accent-light)', textAlign: 'center' }}>
            <Award size={64} style={{ color: 'var(--accent-dark)', marginBottom: '1.5rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--primary)', marginBottom: '1rem' }}>Agrément Ministériel</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>République du Cameroun</p>
            <div style={{ height: '1px', backgroundColor: 'var(--border-dark)', margin: '1.5rem 0' }}></div>
            <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', letterSpacing: '0.05em' }}>N° 319/MINEFOP</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>Reconnu sur toute l'étendue du territoire national</p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <TestimonialSlider />
    </div>
  );
}

/* ==========================================================================
   PAGE: A PROPOS (ABOUT)
   ========================================================================== */

function AProposPage({ navigateTo }) {
  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Notre Cabinet</span>
        <h2>Une structure camerounaise proche de vos réalités</h2>
        <p>
          Découvrez notre parcours à Douala, Yaoundé et Kribi, ainsi que nos solutions de formation et d'ingénierie technique depuis 2016.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3 className="about-intro-title">Paul World Placement & Ressources Humaines</h3>
          <p>
            Fondé en 2016 à Douala, PWP & RH s’est structuré pour répondre aux faiblesses opérationnelles récurrentes des entreprises d’Afrique subsaharienne : le manque de personnel directement qualifié pour l’utilisation des logiciels ERP et les pannes récurrentes d’infrastructures techniques (eau et électricité).
          </p>
          <p>
            Pour y répondre, nous avons associé une direction de ressources humaines chevronnée, capable de recruter et de gérer administrativement des dizaines d’employés pour de grands groupes industriels, à une équipe d’ingénieurs et techniciens de terrain gérant chantiers immobiliers, forages, installations solaires et déploiements informatiques.
          </p>

          <div className="about-minefop-section">
            <h4 className="about-minefop-title">Agrément d'État N° 319/MINEFOP</h4>
            <p className="about-minefop-text">
              Notre agrément délivré par le MINEFOP valide la rigueur pédagogique de notre centre et permet aux entreprises d'inscrire leurs salariés dans le cadre du plan de développement des compétences, en conformité totale avec le système fiscal et comptable SYSCOHADA.
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '2rem', textAlign: 'left', fontFamily: 'var(--font-serif)' }}>Notre Chronologie locale</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2016</div>
              <div className="timeline-title">Lancement des activités RH à Douala</div>
              <p className="timeline-desc">Assistance en recrutement et placement temporaire de personnel d'exécution pour les entreprises de la zone portuaire de Douala (PAD).</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2019</div>
              <div className="timeline-title">Création de la branche Technique BTP & Énergie</div>
              <p className="timeline-desc">Face à la forte demande en autonomie industrielle, intégration de services d'installation de groupes, panneaux solaires, et de réalisation de forages d'eau résidentiels et industriels.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2022</div>
              <div className="timeline-title">Agrément National MINEFOP N° 319</div>
              <p className="timeline-desc">Homologation de nos parcours de formation continue certifiants sur les logiciels Sage Comptabilité/Paie et la fiscalité camerounaise.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Values */}
      <div style={{ marginTop: '6rem' }}>
        <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Nos Principes Fondamentaux</h3>
        <p style={{ maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          La rigueur africaine d'exécution au service de la conformité internationale.
        </p>

        <div className="values-grid">
          <div className="value-item">
            <span className="value-number">01</span>
            <h4 className="value-title">Rigueur Fiscale</h4>
            <p className="value-desc">Nous garantissons le strict respect des lois de finances locales camerounaises et la bonne application du SYSCOHADA.</p>
          </div>
          <div className="value-item">
            <span className="value-number">02</span>
            <h4 className="value-title">Sécurisation légale</h4>
            <p className="value-desc">Gestion stricte des déclarations CNPS et du DIPE pour écarter tout risque juridique d'indemnité ou de redressement pour nos clients.</p>
          </div>
          <div className="value-item">
            <span className="value-number">03</span>
            <h4 className="value-title">Autonomie Technique</h4>
            <p className="value-desc">Dans tous nos chantiers de BTP et d'électricité, nous pensons à l'indépendance énergétique (solaire/groupe) et hydraulique (forage).</p>
          </div>
          <div className="value-item">
            <span className="value-number">04</span>
            <h4 className="value-title">Proximité (Ange Raphael)</h4>
            <p className="value-desc">Basés face à l’Hôtel Le Sélect de Douala, à proximité des pôles universitaires comme l’IUT, nous restons réactifs et proches de nos partenaires.</p>
          </div>
        </div>
      </div>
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
        <span className="subtitle">Prestations B2B & Techniques</span>
        <h2>Des services structurants pour l'entreprise camerounaise</h2>
        <p>
          De la mise à disposition réglementaire de personnel technique à la sécurisation énergétique de vos bâtiments, nous couvrons vos besoins essentiels.
        </p>
      </div>

      <div className="services-list-container">
        {/* Service 1: Placement RH */}
        <div className="service-row">
          <div className="service-row-content">
            <span className="service-row-num">01</span>
            <h3>Mise à Disposition de Personnel & Intérim</h3>
            <p>
              Bénéficiez d'une main-d'œuvre qualifiée sans alourdir votre gestion administrative interne. Nous gérons le recrutement, les contrats, le versement des salaires, et l'établissement des DIPE et CNPS.
            </p>
            <p>
              Nous mettons à votre disposition des profils variés : ouvriers qualifiés du BTP, manutentionnaires portuaires pour Douala et Kribi, secrétaires administratifs ou comptables Sage.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Conformité Code du Travail</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Télé-déclaration CNPS & DIPE</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Contrats d'intérim sécurisés</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Remplacement rapide de profils</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander des profils</button>
          </div>
          <div className="service-row-img-container">
            <img src="/service_rh.jpg" alt="Intérim PWP Cameroun" className="service-row-img" />
          </div>
        </div>

        {/* Service 2: BTP & Forages */}
        <div className="service-row reverse">
          <div className="service-row-content">
            <span className="service-row-num">02</span>
            <h3>BTP & Forages d'Eau Potable</h3>
            <p>
              Nous réalisons vos projets immobiliers commerciaux et d'habitation au Cameroun, en intégrant systématiquement des solutions d'autonomie en eau potable (indispensables face aux coupures de réseau).
            </p>
            <p>
              Nos équipes effectuent des forages profonds, installent des pompes immergées de qualité, des châteaux d'eau sur pylônes métalliques et des filtres de potabilisation.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Gros œuvre & Rénovation R+X</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Forages & Châteaux d'eau</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Pompage solaire et électrique</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Plomberie et assainissement</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Proposer mon projet BTP</button>
          </div>
          <div className="service-row-img-container">
            <img src="/service_btp.jpg" alt="BTP Forage Cameroun" className="service-row-img" />
          </div>
        </div>

        {/* Service 3: Electricité et Energie de Secours */}
        <div className="service-row">
          <div className="service-row-content">
            <span className="service-row-num">03</span>
            <h3>Électricité Générale & Autonomie Énergétique</h3>
            <p>
              Faites face aux délestages d'énergie réguliers au Cameroun (Eneo) grâce à nos solutions d'énergie de secours adaptées.
            </p>
            <p>
              Nous installons des armoires d'inversion automatique Eneo / Groupe Électrogène, des parcs de panneaux solaires avec batteries, et réalisons la mise en conformité électrique contre les surtensions destructrices.
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Armoire d'Inversion automatique</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Panneaux solaires photovoltaïques</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Câblage industriel basse tension</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Protections parafoudres et surtensions</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('contact')}>Demander une étude électrique</button>
          </div>
          <div className="service-row-img-container">
            <img src="/service_it.jpg" alt="Électricité Énergie Cameroun" className="service-row-img" />
          </div>
        </div>

        {/* Service 4: Logiciels de gestion */}
        <div className="service-row reverse">
          <div className="service-row-content">
            <span className="service-row-num">04</span>
            <h3>Installation & Paramétrage de Logiciels</h3>
            <p>
              Nous installons vos bases de données SQL Server et paramétrons vos logiciels de gestion SAGE i7 (Comptabilité, Paie, Gestion Commerciale) selon la fiscalité camerounaise et la liasse fiscale DSF en vigueur.
            </p>
            <p>
              Nos configurations prennent en compte les taux locaux de la CNPS, l'impôt sur le revenu (IRPP), le versement patronal au Fonds National de l'Emploi (FNE) et la taxe de développement local (TDL).
            </p>
            <ul className="service-feature-list">
              <li className="service-feature-item"><CheckCircle size={16} /> Paramétrage IRPP/CNPS Cameroun</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Intégration bases de données SQL</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Liaison avec la DSF SYSCOHADA</li>
              <li className="service-feature-item"><CheckCircle size={16} /> Assistance technique sur site</li>
            </ul>
            <button className="btn-secondary" onClick={() => navigateTo('formations')}>Consulter les formations</button>
          </div>
          <div className="service-row-img-container">
            <img src="/service_it.jpg" alt="Intégration Logiciels Sage Cameroun" className="service-row-img" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   PAGE: FORMATIONS (TRAINING CATALOG)
   ========================================================================== */

function FormationsPage() {
  const [filter, setFilter] = useState('Tous');
  const [selectedFormation, setSelectedFormation] = useState(null);

  const filteredFormations = filter === 'Tous' 
    ? FORMATIONS_DATA 
    : FORMATIONS_DATA.filter(f => f.category === filter);

  const categories = ['Tous', 'Logiciels de Gestion', 'Comptabilité / Fiscalité', 'Ressources Humaines', 'Bureautique'];

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Agrément N° 319/MINEFOP</span>
        <h2>Formations Professionnelles & Pratiques</h2>
        <p>
          Acquérez des compétences directement opérationnelles pour le marché du travail camerounais et de la sous-région CEMAC.
        </p>
      </div>

      {/* Filter Buttons */}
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

      {/* Formations Grid */}
      <div className="formations-grid">
        {filteredFormations.map(formation => (
          <div key={formation.id} className="formation-card">
            <span className="formation-category">{formation.category}</span>
            <h4>{formation.title}</h4>
            <div className="formation-meta">
              <span className="formation-meta-item"><Clock size={14} /> {formation.duration}</span>
              <span className="formation-meta-item"><Award size={14} /> {formation.level}</span>
            </div>
            <p className="formation-desc">{formation.desc}</p>
            <button 
              className="btn-text" 
              style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
              onClick={() => setSelectedFormation(formation)}
            >
              Détails & Inscription <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedFormation && (
        <div className="modal-overlay" onClick={() => setSelectedFormation(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedFormation(null)}><X size={24} /></button>
            <span className="modal-category">{selectedFormation.category}</span>
            <h3 className="modal-title">{selectedFormation.title}</h3>
            
            <div className="modal-meta">
              <span className="modal-meta-item"><Clock size={16} /> <strong>Volume Horaire :</strong> {selectedFormation.duration}</span>
              <span className="modal-meta-item"><Award size={16} /> <strong>Niveau d'entrée :</strong> {selectedFormation.level}</span>
            </div>

            <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
              <h4 className="modal-section-title">Objectifs pédagogiques</h4>
              <p>{selectedFormation.desc}</p>

              <h4 className="modal-section-title">Profils des participants</h4>
              <p>{selectedFormation.target}</p>

              <h4 className="modal-section-title">Contenu détaillé du programme</h4>
              <ul className="modal-list">
                {selectedFormation.program.map((item, idx) => (
                  <li key={idx} className="modal-list-item">{item}</li>
                ))}
              </ul>

              <div style={{ backgroundColor: 'var(--accent-light)', padding: '1.5rem', marginTop: '2.5rem', border: '1px solid rgba(197, 168, 128, 0.2)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
                  <strong>Modalités :</strong> Cours pratiques sur PC, séances du soir (pour professionnels) et cours du jour. Attestations certifiées MINEFOP remises en fin de parcours après examen écrit et cas pratique.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <a href={`https://wa.me/237694244666?text=Bonjour,%20je%20souhaite%20m'inscrire%20à%20la%20formation%20${selectedFormation.title}`} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>
                    S'inscrire via WhatsApp
                  </a>
                  <a href="mailto:paulworld2016@yahoo.com" className="btn-secondary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>
                    Devis et Calendrier de Session (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   PAGE: REALISATIONS (PORTFOLIO & PROJECTS)
   ========================================================================== */

function RealisationsPage({ navigateTo }) {
  return (
    <div className="animate-fade-in">
      <div className="container section">
        <div className="section-header">
          <span className="subtitle">Nos chantiers & Déploiements</span>
          <h2>Projets Réalisés au Cameroun</h2>
          <p>
            Découvrez nos chantiers de construction civile, installations électriques autonomes et intégrations informatiques achevées avec succès.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS_DATA.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-img-box">
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
              <span className="project-client">{project.client}</span>
              <h4>{project.title}</h4>
              <p style={{ fontSize: '0.95rem', marginBottom: 0 }}>{project.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => navigateTo('contact')}>Démarrer une collaboration</button>
        </div>
      </div>

      <TestimonialSlider />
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

  const categories = ['Tous', 'Équipe', 'Chantiers', 'Formations'];

  const filteredGallery = filter === 'Tous'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === filter);

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Nos activités en images</span>
        <h2>Galerie Photos de l'Équipe & Chantiers</h2>
        <p>
          Découvrez la vie au sein de notre cabinet à Douala, le quotidien de nos techniciens de BTP sur site et nos salles d'études pratiques.
        </p>
      </div>

      {/* Filter Buttons */}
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

      {/* Grid */}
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
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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
    <div className="container section animate-fade-in">
      <div className="section-header">
        <span className="subtitle">Douala — Cameroun</span>
        <h2>Contact & Demande de tarification</h2>
        <p>
          Bénéficiez d'une étude technique et commerciale gratuite sous 24h pour vos projets au Cameroun.
        </p>
      </div>

      <div className="contact-layout">
        {/* Contact Info Side */}
        <div className="contact-info-panel">
          <p className="contact-intro-desc">
            Passez directement à notre cabinet ou prenez contact avec nos chargés d'affaires par téléphone.
          </p>

          <div className="contact-details-list">
            <div className="contact-detail-card">
              <div className="contact-detail-icon"><MapPin size={20} /></div>
              <div className="contact-detail-content">
                <h5>Adresse du Bureau principal</h5>
                <p>Ange Raphael, Face Hôtel Le Sélect</p>
                <p>(À côté de l’IUT de Douala)</p>
                <p>BP 5257 Douala — Cameroun</p>
              </div>
            </div>

            <div className="contact-detail-card">
              <div className="contact-detail-icon"><Phone size={20} /></div>
              <div className="contact-detail-content">
                <h5>Secrétariat & Direction</h5>
                <p><a href="tel:+237694244666">(+237) 694 24 46 66</a> (WhatsApp Direct)</p>
                <p><a href="tel:+237652128663">(+237) 652 12 86 63</a></p>
              </div>
            </div>

            <div className="contact-detail-card">
              <div className="contact-detail-icon"><Mail size={20} /></div>
              <div className="contact-detail-content">
                <h5>Courriel Professionnel</h5>
                <p><a href="mailto:paulworld2016@yahoo.com">paulworld2016@yahoo.com</a></p>
              </div>
            </div>
          </div>

          {/* Map Location Mockup */}
          <div className="contact-map-card">
            <div className="contact-map-placeholder">
              <MapPin size={36} />
              <p style={{ fontWeight: 500, color: 'var(--primary)', marginBottom: '0.25rem' }}>PWP & RH - Douala</p>
              <p style={{ fontSize: '0.85rem', maxWidth: '300px' }}>Ange Raphael, face Hôtel Le Sélect, à proximité de l’IUT de Douala, Cameroun</p>
              <a 
                href="https://maps.google.com/?q=Hotel+Le+Select+Douala+Cameroun" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-text" 
                style={{ marginTop: '1rem', fontSize: '0.85rem' }}
              >
                Ouvrir la carte <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Side */}
        <div className="contact-form-panel">
          <h3>Formulaire d’Étude & Devis</h3>
          <p>Indiquez vos besoins en effectifs d'intérim, vos projets de BTP/électricité ou le module de formation souhaité.</p>

          {formSubmitted ? (
            <div className="form-success-alert animate-fade-in">
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--success)', marginBottom: '0.5rem' }}>Message transmis !</h4>
              <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                Votre demande d'étude de prix ou d'information a été transmise à notre service administratif. Un consultant compétent se chargera de vous recontacter par e-mail ou téléphone sous 24h ouvrées.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Nom complet ou Nom de l'Entreprise *</label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  className="form-control" 
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-company">Votre Fonction / Secteur d'activité</label>
                <input 
                  type="text" 
                  id="contact-company" 
                  name="company" 
                  className="form-control" 
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Ex: Responsable RH, Gérant BTP..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Adresse e-mail de contact *</label>
                  <input 
                    type="email" 
                    id="contact-email" 
                    name="email" 
                    className="form-control" 
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Téléphone (WhatsApp actif de préférence) *</label>
                  <input 
                    type="tel" 
                    id="contact-phone" 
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
                <label className="form-label" htmlFor="contact-service">Prestation ciblée</label>
                <select 
                  id="contact-service" 
                  name="service" 
                  className="form-control"
                  style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23c5a880\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                  value={formData.service}
                  onChange={handleInputChange}
                >
                  <option value="Placement RH">Mise à disposition / Intérim RH</option>
                  <option value="BTP / Forage">BTP & Forages d'eau potable</option>
                  <option value="Electricite & Energie">Électricité industrielle & Solaire autonome</option>
                  <option value="Formations Sage / SAP">Formations agréées Sage / SAP / DSF</option>
                  <option value="Conseil fiscal">Conseil Fiscal et Administratif</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-msg">Détaillez vos besoins *</label>
                <textarea 
                  id="contact-msg" 
                  name="message" 
                  className="form-control" 
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Décrivez de manière précise votre besoin (nombre de profils d'intérim souhaités, volume d'un forage, modules Sage à installer...)"
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Soumettre ma demande de Devis
              </button>
            </form>
          )}
        </div>
      </div>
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
            Le présent site internet est édité par l’entreprise **Paul World Placement & Ressources Humaines (PWP & RH)**, cabinet de conseil, d’ingénierie et de formation continue agréé par l'État du Cameroun.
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
            <div className="legal-info-box" style={{ borderLeftColor: 'var(--primary)' }}>
              <h4>Agrément Ministériel</h4>
              <p><strong>Autorité de tutelle :</strong> Ministère de l'Emploi et de la Formation Professionnelle (MINEFOP)</p>
              <p><strong>Numéro d’agrément :</strong> N° 319/MINEFOP</p>
              <p><strong>Type :</strong> Établissement de Formation Professionnelle Continue habilité à délivrer des attestations certifiées.</p>
            </div>
          </div>
        </div>

        <div className="legal-section">
          <h3>2. Propriété Intellectuelle</h3>
          <p>
            Tous les textes, fiches descriptives des programmes de formation, photographies des chantiers techniques et éléments graphiques de cette vitrine sont protégés par les lois camerounaises et internationales sur la propriété intellectuelle. Toute extraction ou copie du contenu sans autorisation écrite de la direction générale est passible de sanctions pour contrefaçon.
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
    { text: "Inscriptions ouvertes - Session pratique SAGE & SAP (SYSCOHADA Révisé) - Douala & Yaoundé", badge: "Formations" },
    { text: "Recrutement urgent : Électricien Solaire / Groupes Électrogènes à Kribi (PAK)", badge: "Emplois" },
    { text: "Certifications agréées MINEFOP sous le N° 319/MINEFOP - Éligible au FNE", badge: "Agrément" }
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
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 8500);

    return () => clearInterval(timer);
  }, []);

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
        <div className="footer-info-col" style={{ textAlign: 'left' }}>
          <div className="logo-wrapper" style={{ color: '#ffffff' }}>
            <div className="logo-icon" style={{ borderColor: 'var(--accent)', color: '#ffffff' }}>P</div>
            <div className="logo-text">
              <span className="logo-title" style={{ color: '#ffffff' }}>PWP & RH</span>
              <span className="logo-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>Cameroun — Douala & Yaoundé</span>
            </div>
          </div>
          <p>
            Cabinet multisectoriel de référence au Cameroun depuis 2016. Expertise agréée en recrutement, intérim (CNPS/DIPE), chantiers BTP, forages d'eau, électricité autonome et formations logicielles certifiées (N° 319/MINEFOP).
          </p>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h4 className="footer-col-title">Navigation</h4>
          <ul className="footer-links">
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('accueil')}>Accueil</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('a-propos')}>À Propos</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('services')}>Nos Services B2B</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('formations')}>Formations Sage & SAP</span></li>
            <li><span style={{ cursor: 'pointer' }} onClick={() => navigateTo('realisations')}>Projets Réalisés</span></li>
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
        <span>Enregistré sous le RCCM RC/DLA/2016/B/2519 — Agrément MINEFOP N° 319</span>
      </div>
    </footer>
  );
}

export default App;
