import type { SiteContent } from './types';

export const fr = {
  site: {
    name: 'Fe y Vida',
    legalName: 'Fondation Fe y Vida',
    tagline: 'La foi en Christ, la vie pour le monde',
    description:
      'Nous partageons l’Évangile de Jésus-Christ et exprimons son amour par des actions qui apportent espérance et aide à ceux qui en ont le plus besoin.',
    email: 'contacto@feyvidafundacion.org',
    phone: '',
    location: 'Nayarit, Mexique',
    donationUrl: 'https://whydonate.com/fundraising/nayarit?v=1f1y6if',
    donationProvider: 'WhyDonate',
    zelleUrl:
      'https://enroll.zellepay.com/qr-codes?data=ewogICJ0b2tlbiIgOiAiaW5mb0BmZXl2aWRhZnVuZGFjaW9uLmNvbSIsCiAgIm5hbWUiIDogIkZFIFkgVklEQSBGVU5EQUNJT04iLAogICJhY3Rpb24iIDogInBheW1lbnQiCn0=',
    donationEmail: 'info@feyvidafundacion.com',
    brandSubtitle: 'Fondation',
    social: {
      facebook: '',
      instagram: '',
      youtube: '',
    },
    navigation: [
      { label: 'Accueil', page: 'home' },
      { label: 'À propos', page: 'about' },
      { label: 'Programmes', page: 'programs' },
      { label: 'Projets', page: 'projects' },
      { label: 'Équipe', page: 'team' },
    ],
  },
  meta: {
    home: {
      title: 'Fondation Fe y Vida | La foi en Christ, la vie pour le monde',
      description:
        'Fondation Fe y Vida : nous partageons l’Évangile, apportons une aide humanitaire, l’éducation et l’espérance aux communautés vulnérables.',
    },
    about: {
      title: 'À propos | Fondation Fe y Vida',
      description:
        'Découvrez l’histoire de la Fondation Fe y Vida : plus de 13 ans à partager l’Évangile et à servir les communautés vulnérables.',
    },
    programs: {
      title: 'Programmes | Fondation Fe y Vida',
      description:
        'Découvrez les programmes de la Fondation Fe y Vida : alimentation, éducation, réponse aux catastrophes, santé et accès à l’eau.',
    },
    projects: {
      title: 'Projets | Fondation Fe y Vida',
      description:
        'Découvrez les brigades et les prochains projets de la Fondation Fe y Vida à Nayarit et dans d’autres communautés.',
    },
    team: {
      title: 'Équipe | Fondation Fe y Vida',
      description:
        'Rencontrez le conseil, les bénévoles et les collaborateurs de la Fondation Fe y Vida.',
    },
    contact: {
      title: 'Contact | Fondation Fe y Vida',
      description:
        'Écrivez-nous pour en savoir plus sur nos programmes, dons, bénévolat et brigades.',
    },
    donate: {
      title: 'Faire un don | Fondation Fe y Vida',
      description:
        'Faites un don en ligne par carte (Stripe), PayPal, WhyDonate ou Zelle depuis les États-Unis. Votre générosité apporte foi, amour et espérance.',
    },
  },
  common: {
    home: 'Accueil',
    contact: 'Contact',
    donate: 'Faire un don',
    menuOpen: 'Ouvrir le menu',
    primaryNav: 'Navigation principale',
    breadcrumb: 'Fil d’Ariane',
    wantSupport: 'Je veux aider',
    seeProjects: 'Voir les projets',
    supportProgram: 'Soutenir ce programme',
    waysToDonate: 'Voir les façons de donner',
    donateNow: 'Faire un don maintenant',
    openZelle: 'Ouvrir Zelle',
    moreInfo: 'Plus d’informations',
    volunteer: 'Bénévolat',
    learnMore: 'Découvrir le projet',
    email: 'E-mail',
    location: 'Localisation',
    beneficiary: 'Bénéficiaire',
    language: 'Langue',
    joinUs: 'Rejoignez-nous',
  },
  home: {
    hero: {
      titleTop: 'La foi en Christ,',
      titleBottom: 'la vie pour le monde.',
      description:
        'Nous apportons l’espérance, partageons l’Évangile et servons avec amour les familles et les communautés qui en ont le plus besoin.',
      primaryCta: 'Je veux aider',
      secondaryCta: 'Voir les projets',
    },
    about: {
      eyebrow: 'À propos',
      index: '01',
      title: 'Notre raison de servir',
      description:
        'Nous partageons l’Évangile de Jésus-Christ et exprimons son amour par des actions qui apportent espérance et aide à ceux qui en ont le plus besoin.',
      paragraph:
        'Fe y Vida est née du désir de partager ce que Dieu a mis entre nos mains : du temps, des connaissances, des ressources et une vocation. Nous travaillons main dans la main avec des bénévoles, des églises et des collaborateurs afin que chaque contribution devienne une occasion de servir son prochain avec amour, respect et compassion.',
      missionTitle: 'Mission',
      mission:
        'Partager l’Évangile de Jésus-Christ et exprimer son amour par des actions qui apportent l’espérance aux personnes, aux familles et aux communautés vulnérables, en répondant à leurs besoins spirituels et physiques.',
      visionTitle: 'Vision',
      vision:
        'Aller aussi loin que Dieu le permet, en apportant l’Évangile et de l’aide à chaque enfant, jeune, adulte et personne âgée, en reconnaissant que tous ont une dignité et méritent une main tendue.',
      imageAlt: 'Bénévoles de Fe y Vida au service de la communauté',
      imageCaption: 'Une foi qui se transforme en action',
      focus: ['Alimentation', 'Santé', 'Éducation', 'Eau', 'Construction'],
      processTitle: 'Notre façon de travailler',
      processDescription:
        'Un processus simple, proche et transparent pour servir chaque communauté.',
    },
    programs: {
      eyebrow: 'Ce que nous faisons',
      index: '02',
      title: 'La foi se transforme en action',
      description:
        'Nous répondons à des besoins réels par des projets concrets, en unissant nos efforts avec des bénévoles, des églises et des collaborateurs.',
      cardCta: 'Soutenir ce programme',
      imageAltPrefix: 'Image du programme',
    },
    project: {
      eyebrow: 'Projets',
      index: '03',
      title: 'Où nous servons',
      description:
        'Chaque brigade est une occasion d’apporter une aide concrète et de l’espérance à une communauté.',
      cta: 'Rejoindre le projet',
      badge: 'Prochaine brigade',
      date: 'Du 8 au 14 décembre',
      projectTitle: 'Communautés Huicahola de Nayarit',
      projectDescription:
        'Avec votre soutien, nous pouvons apporter de la nourriture, des soins médicaux gratuits, des médicaments, des produits de première nécessité, des matériaux de construction et des jouets aux familles de la région.',
      needs: [
        'Nourriture',
        'Soins médicaux gratuits',
        'Médicaments',
        'Produits de première nécessité',
        'Matériaux de construction',
        'Jouets',
      ],
      donateCta: 'Je veux aider',
      imageAlt: 'Communauté réunie pendant une brigade de Fe y Vida',
    },
    team: {
      eyebrow: 'Équipe',
      index: '04',
      title: 'Unis pour servir',
      description:
        'Une équipe de bénévoles, d’églises et de collaborateurs engagés à apporter l’espérance à ceux qui en ont le plus besoin.',
      imageAltPrefix: 'Portrait de',
    },
    faq: {
      eyebrow: 'Questions',
      index: '05',
      title: 'Ce que vous devez savoir',
      description: 'Si vous avez une autre question, écrivez-nous et nous serons heureux de vous aider.',
    },
    donate: {
      eyebrow: 'Faire un don · 06',
      title: 'Votre soutien peut faire la différence.',
      description:
        'Chaque contribution se transforme en nourriture, santé, éducation et espérance. Vous pouvez donner votre temps, vos connaissances, vos ressources ou rejoindre l’équipe comme bénévole.',
      primaryCta: 'Faire un don maintenant',
      secondaryCta: 'Découvrir le projet',
      secureBefore: 'Don sécurisé traité par',
      secureAfter: 'Vous serez redirigé vers leur plateforme pour finaliser votre contribution.',
      inKindTitle: 'Dons en nature',
      inKind:
        'Aliments non périssables, médicaments, vêtements en bon état, produits d’hygiène et matériaux de construction.',
      volunteerTitle: 'Bénévolat',
      volunteer:
        'Rejoignez les brigades et partagez votre temps et vos talents avec les communautés.',
      waysTitle: 'Façons de participer',
      waysDescription: 'Peu importe où vous êtes, il y a toujours une façon de vous joindre à nous.',
    },
    upcoming: {
      eyebrow: 'Prochains projets',
      title: 'Ce qui arrive',
      cta: 'Voir les façons de donner',
    },
  },
  pages: {
    about: {
      eyebrow: 'À propos',
      index: '01',
      headerTitle: 'Une histoire qui a commencé par un appel de Dieu',
      headerDescription:
        'Notre travail n’a pas commencé avec une fondation, mais avec un appel de Dieu et un cœur disposé à servir.',
      ctaTitle: 'Faites partie de cette nouvelle étape',
      ctaDescription:
        'Après 13 ans de service dans la foi, nous voulons aujourd’hui multiplier notre impact avec plus de personnes, d’églises et d’organisations.',
    },
    programs: {
      eyebrow: 'Programmes',
      index: '02',
      headerTitle: 'La foi se transforme en action',
      headerDescription:
        'Nous répondons à des besoins réels par des projets concrets, en unissant nos efforts avec des bénévoles, des églises et des collaborateurs.',
      ctaTitle: 'Soutenez un programme',
      ctaDescription:
        'Votre contribution nous permet d’apporter nourriture, éducation, santé et espérance à davantage de communautés.',
    },
    projects: {
      eyebrow: 'Projets',
      index: '03',
      headerTitle: 'Prochains projets',
      headerDescription:
        'Découvrez les campagnes et les brigades que nous préparons pour apporter de l’aide et de l’espérance à davantage de communautés.',
      ctaTitle: 'Aidez-nous à aller plus loin',
      ctaDescription:
        'Avec votre soutien, nous pouvons préparer la prochaine brigade et apporter nourriture, santé et espérance à plus de familles.',
    },
    team: {
      eyebrow: 'Équipe',
      index: '04',
      headerTitle: 'Unis pour servir',
      headerDescription:
        'Une équipe de bénévoles, d’églises et de collaborateurs engagés à apporter l’espérance à ceux qui en ont le plus besoin.',
      ctaTitle: 'Rejoignez l’équipe',
      ctaDescription:
        'Il y a toujours une façon de participer : comme bénévole, avec un don ou en partageant notre mission.',
    },
    contact: {
      eyebrow: 'Contact',
      index: '07',
      headerTitle: 'Nous sommes là pour vous servir',
      headerDescription:
        'Vous avez des questions ou souhaitez vous joindre à nous ? Écrivez-nous et nous serons heureux de partager plus d’informations.',
      sectionTitle: 'Parlons-en',
      sectionDescription:
        'Vous avez des questions, souhaitez faire un don ou rejoindre une brigade ? Écrivez-nous et nous serons heureux de partager plus d’informations.',
      emailLabel: 'E-mail',
      locationLabel: 'Localisation',
      donateCta: 'Faire un don maintenant',
    },
    donate: {
      eyebrow: 'Faire un don',
      index: '06',
      headerTitle: 'Des dons depuis les États-Unis et le monde',
      headerDescription:
        'Votre générosité apporte foi, amour et espérance aux familles et aux communautés qui en ont le plus besoin.',
      onlineEyebrow: 'Don en ligne',
      onlineTitle: 'Faire un don avec WhyDonate',
      onlineDescription:
        'Faites votre contribution par carte depuis le Mexique ou n’importe où dans le monde. Vous serez redirigé vers la plateforme sécurisée de WhyDonate pour finaliser votre don.',
      onlineCta: 'Faire un don en ligne',
      secureBefore: 'Don sécurisé traité par',
      zelleEyebrow: 'Depuis les États-Unis',
      zelleTitle: 'Faire un don avec Zelle',
      zelleDescription:
        'Envoyez votre don directement depuis l’application de votre banque.',
      beneficiaryLabel: 'Bénéficiaire',
      beneficiary: 'FE Y VIDA FUNDACION',
      emailLabel: 'E-mail',
      zelleCta: 'Ouvrir Zelle',
      zelleNote:
        'Zelle est un virement bancaire direct. Vérifiez toujours le nom du bénéficiaire avant d’envoyer.',
      paypalEyebrow: 'Aussi avec PayPal',
      paypalTitle: 'Faire un don avec PayPal',
      paypalDescription:
        'Utilisez votre solde ou compte PayPal pour un don unique ou mensuel. PayPal affichera ses propres montants et devises.',
      paypalCta: 'Continuer avec PayPal',
      paypalNote:
        'La page sécurisée de PayPal va s’ouvrir. Une fois terminé, vous pouvez revenir sur ce site.',
      helpBefore:
        'Chaque contribution se transforme en nourriture, santé, éducation et espérance. Si vous avez des questions sur votre don, écrivez-nous à',
      helpAfter: '.',
    },
  },
  donationForm: {
    eyebrow: 'Don sécurisé',
    title: 'Choisissez votre don',
    description:
      'Votre don est traité en toute sécurité par Stripe. Vous pouvez donner une fois ou chaque mois.',
    oneTime: 'Une fois',
    monthly: 'Mensuel',
    frequencyLabel: 'Fréquence',
    amountLabel: 'Montant',
    customLabel: 'Autre montant',
    customPlaceholder: 'Saisissez le montant',
    currencyLabel: 'Devise',
    continueCta: 'Continuer vers le paiement',
    processingCta: 'Préparation du paiement…',
    changeAmount: 'Modifier le montant',
    donateAgain: 'Faire un autre don',
    secureNote:
      'Paiement sécurisé traité par Stripe. Accepte les cartes de crédit et de débit, Apple Pay et Google Pay.',
    monthlyNote:
      'Votre don mensuel est renouvelé automatiquement. Vous pouvez l’annuler à tout moment.',
    error: 'Impossible de démarrer le paiement. Veuillez réessayer.',
    invalidAmount: 'Saisissez un montant valide.',
    configMissing:
      'Les paiements en ligne ne sont pas encore configurés. Ajoutez vos clés Stripe aux variables d’environnement.',
    successTitle: 'Merci pour votre don !',
    successDescription:
      'Votre générosité nous aide à apporter foi, amour et espérance à davantage de communautés.',
    otherWaysEyebrow: 'Vous pouvez aussi aider',
    otherWaysTitle: 'Autres façons de donner',
    otherWaysDescription:
      'Vous pouvez aussi soutenir via WhyDonate ou Zelle depuis les États-Unis.',
  },
  footer: {
    description:
      'La foi en Christ, la vie pour le monde. Nous partageons l’Évangile et servons avec amour ceux qui en ont le plus besoin.',
    indexTitle: 'Index',
    programsTitle: 'Programmes',
    contactTitle: 'Contact',
    programLinks: [
      'Alimentation et aide',
      'Éducation',
      'Réponse aux catastrophes',
      'Bénévolat',
    ],
    volunteer: 'Bénévolat',
  },
  values: ['Foi', 'Espérance', 'Amour', 'Service', 'Compassion', 'Communauté', 'Dignité'],
  stats: [
    { value: '8–14', label: 'Décembre · Brigade à Nayarit' },
    { value: '4', label: 'Domaines de service' },
    { value: '100%', label: 'Engagement et amour' },
  ],
  programs: [
    {
      title: 'Alimentation et aide humanitaire',
      description:
        'Nous distribuons des paniers alimentaires, de l’eau, des produits de première nécessité et des médicaments aux familles qui en ont le plus besoin. À chaque visite, nous cherchons à répondre aux besoins essentiels et à accompagner les personnes avec respect et dignité.',
      icon: 'food',
    },
    {
      title: 'Éducation et accompagnement',
      description:
        'Nous partageons des conférences dans les écoles et les communautés sur les valeurs morales, la prévention et le projet de vie. Nous cherchons à ouvrir des espaces de dialogue et d’accompagnement pour les enfants, les jeunes et les familles.',
      icon: 'education',
    },
    {
      title: 'Réponse aux catastrophes',
      description:
        'Lorsqu’une urgence naturelle survient, nous répondons avec de la nourriture, des médicaments, des produits de base et un soutien à la reconstruction. Nous accompagnons également les familles pendant le processus de rétablissement.',
      icon: 'disaster',
    },
    {
      title: 'Santé et accès à l’eau',
      description:
        'Nous organisons des journées de soins médicaux gratuits et des projets qui améliorent l’accès à l’eau dans les communautés. Nous croyons que prendre soin de la santé est aussi une façon de servir avec amour.',
      icon: 'water',
    },
  ],
  team: [
    {
      name: 'Josué et Yarely Aranda',
      role: 'Fondateurs · Équipe Peniel',
      image: 'jose-yarely.jpg',
    },
    {
      name: 'Oscar et Karina Hernández',
      role: 'Présidence et finances',
      image: 'oscar-karina.jpg',
    },
    {
      name: 'Abraham et Lily Cárdenas',
      role: 'Vice-présidence',
      image: 'abraham-lily.jpg',
    },
    {
      name: 'Équipe Peniel',
      role: 'Bénévoles et collaborateurs',
      image: 'equipo-peniel.jpg',
    },
  ],
  steps: [
    {
      title: 'Nous écoutons',
      description:
        'Nous nous rapprochons des communautés pour connaître leurs besoins réels et comprendre comment nous pouvons aider au mieux.',
    },
    {
      title: 'Nous servons',
      description:
        'Nous organisons des brigades avec des bénévoles, des églises et des collaborateurs pour apporter nourriture, santé, éducation et un soutien concret.',
    },
    {
      title: 'Nous accompagnons',
      description:
        'Nous ne cherchons pas seulement à distribuer de l’aide : nous voulons marcher avec les familles et partager l’espérance qui est en Christ.',
    },
  ],
  waysToHelp: [
    {
      title: 'Priez',
      description: 'Joignez-vous à nous dans la prière pour les familles, les brigades et l’équipe.',
    },
    {
      title: 'Faites un don',
      description:
        'Votre contribution se transforme en nourriture, médicaments, matériaux et espérance.',
    },
    {
      title: 'Devenez bénévole',
      description: 'Partagez votre temps, vos talents et vos connaissances dans nos brigades.',
    },
    {
      title: 'Faites connaître',
      description: 'Partagez nos projets avec votre communauté, votre église ou votre entreprise.',
    },
  ],
  faqs: [
    {
      question: 'Comment puis-je faire un don ?',
      answer:
        'Vous pouvez faire un don en ligne avec WhyDonate ou par Zelle depuis les États-Unis. Nous recevons également des dons en nature et un soutien direct pour une brigade ; écrivez-nous pour coordonner la remise.',
    },
    {
      question: 'Puis-je participer comme bénévole ?',
      answer:
        'Oui. Nous unissons des bénévoles, des églises et des collaborateurs pour chaque brigade. Dites-nous quel temps, quelles connaissances ou quelles ressources vous pouvez partager et nous vous mettrons en contact avec l’équipe.',
    },
    {
      question: 'Quels articles puis-je donner en nature ?',
      answer:
        'Aliments non périssables, médicaments, produits d’hygiène, vêtements en bon état, matériaux de construction et jouets pour les communautés que nous visitons.',
    },
    {
      question: 'Où vont les ressources ?',
      answer:
        'Les ressources deviennent de la nourriture, des soins médicaux gratuits, des médicaments, des matériaux et un soutien direct aux familles des communautés avec lesquelles nous travaillons.',
    },
    {
      question: 'Comment les brigades sont-elles organisées ?',
      answer:
        'Nous préparons chaque brigade avec les communautés, les églises et les bénévoles. Nous définissons les besoins, rassemblons les ressources et organisons la logistique pour servir de manière ordonnée et respectueuse.',
    },
    {
      question: 'Puis-je soutenir depuis une autre ville ou un autre pays ?',
      answer:
        'Oui. Vous pouvez soutenir par un don, en faisant connaître nos projets ou en rejoignant une brigade lorsque cela est possible. Écrivez-nous et nous trouverons la meilleure façon de vous faire participer.',
    },
  ],
  history: {
    eyebrow: 'Notre histoire',
    title: '13 ans de foi, d’amour et de service',
    intro:
      'Notre travail n’a pas commencé avec une fondation, mais avec un appel de Dieu et un cœur disposé à servir.',
    paragraphs: [
      'Pendant plus de 13 ans, nous avons consacré nos efforts à partager l’Évangile de Jésus-Christ et à tendre une main secourable à ceux qui en ont le plus besoin, en accomplissant des actions de service dans plus de 30 pays.',
      'Chaque projet et chaque occasion d’aider ont été possibles grâce à nos propres ressources et aux offrandes volontaires de personnes qui, touchées par l’amour de Dieu, ont décidé de se joindre à cette mission. Pendant tout ce temps, nous avons travaillé sans la structure ni les ressources d’une fondation officiellement établie ; le manque de ressources n’a jamais été un obstacle pour servir.',
      'Pour la première fois, nous pourrons lancer des campagnes de collecte de fonds, présenter de manière organisée les besoins des communautés et unir davantage de personnes, d’églises et d’organisations qui partagent le désir d’aider.',
      'Notre objectif est d’élargir les projets d’alimentation, d’éducation, de santé, d’accès à l’eau potable et d’aide humanitaire, en apportant l’espérance à ceux qui en ont le plus besoin. Car derrière chaque besoin, il y a une histoire, une famille et une vie qui mérite une chance.',
      'Nous n’attendons pas d’avoir de grandes ressources pour commencer à aider. Nous avons commencé avec ce que nous avions, en faisant confiance à Dieu pour pourvoir au nécessaire.',
      'Après des années de prière, d’efforts et de persévérance, en 2026, Dieu nous a permis de faire un pas que nous désirions : constituer officiellement la Fondation Fe y Vida. Cet événement ne représente pas le début de notre travail, mais le début d’une nouvelle étape. Une nouvelle étape, la même mission.',
      'Aujourd’hui, nous voulons vous inviter à faire partie de cette histoire. Ce que nous avons accompli pendant 13 ans avec nos propres ressources et le soutien volontaire de personnes généreuses, nous souhaitons maintenant le multiplier avec la participation de ceux qui croient qu’ensemble, nous pouvons transformer des vies.',
      'Notre mission n’a pas changé. Notre foi reste ferme. Et notre engagement à servir est plus grand que jamais.',
    ],
    milestones: [
      { value: '13+', label: 'années de service' },
      { value: '30+', label: 'pays atteints' },
      { value: '2026', label: 'naissance de la fondation' },
    ],
    together: {
      title: 'Parce qu’ensemble seulement, nous pouvons y arriver',
      subtitle: 'Fondation Fe y Vida · La foi en Christ, la vie pour le monde.',
    },
    closing: '13 ans de service dans la foi. Aujourd’hui, unis pour aller plus loin.',
  },
  upcomingProjects: [
    {
      title: 'Projet Nayarit : Sourires communautaires',
      location: 'Nayarit, Mexique',
      status: 'Bientôt',
      description:
        'Une brigade pour apporter de la nourriture, des soins médicaux, des activités pour les enfants et un accompagnement aux familles des communautés de Nayarit.',
      image: 'project-1.jpg',
      imageFit: 'cover',
      logo: 'sonrisas.png',
      gallery: ['project-2.jpg', 'project-3.jpg', 'project-4.jpg', 'project-5.jpg'],
    },
    {
      title: 'Le Grand Cadeau : Noël solidaire',
      location: 'Communautés de Nayarit',
      status: 'Campagne de Noël',
      description:
        'Une campagne pour partager des jouets, de la nourriture et de l’espérance avec les enfants et les familles pendant la période de Noël.',
      image: 'gran-regalo.png',
      imageFit: 'contain',
      logo: '',
      gallery: [],
    },
  ],
  contactReasons: [
    {
      title: 'Dons',
      description: 'Vous souhaitez soutenir par un don ou connaître les façons de le faire ?',
      subject: 'Je souhaite faire un don',
    },
    {
      title: 'Bénévolat',
      description: 'Partagez votre temps et vos talents dans nos brigades et projets.',
      subject: 'Je souhaite être bénévole',
    },
    {
      title: 'Brigades et partenariats',
      description:
        'Églises, entreprises et organisations qui souhaitent se joindre à la mission.',
      subject: 'Je souhaite collaborer à une brigade',
    },
  ],
} satisfies SiteContent;
