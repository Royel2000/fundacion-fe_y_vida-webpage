import type { SiteContent } from './types';

export const en = {
  site: {
    name: 'Fe y Vida',
    legalName: 'Fe y Vida Foundation',
    tagline: 'Faith in Christ, life for the world',
    description:
      'We share the gospel of Jesus Christ and express his love through actions that bring hope and help to those who need it most.',
    email: 'info@feyvidafundacion.com',
    phone: '',
    location: 'Nayarit, Mexico',
    donationUrl: 'https://whydonate.com/fundraising/nayarit?v=1f1y6if',
    donationProvider: 'WhyDonate',
    zelleUrl:
      'https://enroll.zellepay.com/qr-codes?data=ewogICJ0b2tlbiIgOiAiaW5mb0BmZXl2aWRhZnVuZGFjaW9uLmNvbSIsCiAgIm5hbWUiIDogIkZFIFkgVklEQSBGVU5EQUNJT04iLAogICJhY3Rpb24iIDogInBheW1lbnQiCn0=',
    donationEmail: 'info@feyvidafundacion.com',
    brandSubtitle: 'Foundation',
    social: {
      facebook: '',
      instagram: '',
      youtube: '',
    },
    navigation: [
      { label: 'Home', page: 'home' },
      { label: 'About us', page: 'about' },
      { label: 'Programs', page: 'programs' },
      { label: 'Projects', page: 'projects' },
      { label: 'Team', page: 'team' },
      { label: 'Notes', page: 'notes' },
    ],
  },
  meta: {
    home: {
      title: 'Fe y Vida Foundation | Faith in Christ, life for the world',
      description:
        'Fe y Vida Foundation: we share the gospel, provide humanitarian aid, education and hope to vulnerable communities.',
    },
    about: {
      title: 'About us | Fe y Vida Foundation',
      description:
        'Learn the story of Fe y Vida Foundation: more than 13 years sharing the gospel and serving vulnerable communities.',
    },
    programs: {
      title: 'Programs | Fe y Vida Foundation',
      description:
        'Discover the programs of Fe y Vida Foundation: food, education, disaster response, health and access to water.',
    },
    projects: {
      title: 'Projects | Fe y Vida Foundation',
      description:
        'Discover the brigades and upcoming projects of Fe y Vida Foundation in Nayarit and other communities.',
    },
    team: {
      title: 'Team | Fe y Vida Foundation',
      description:
        'Meet the board, volunteers and collaborators of Fe y Vida Foundation.',
    },
    contact: {
      title: 'Contact | Fe y Vida Foundation',
      description:
        'Write to us to learn more about our programs, donations, volunteering and brigades.',
    },
    donate: {
      title: 'Donate | Fe y Vida Foundation',
      description:
        'Donate online by card (Stripe), PayPal, WhyDonate or Zelle from the United States. Your generosity brings faith, love and hope.',
    },
    notes: {
      title: 'Notes | Fe y Vida Foundation',
      description:
        'Stories, news and updates from Fe y Vida Foundation in the communities we serve.',
    },
    privacy: {
      title: 'Privacy notice | Fe y Vida Foundation',
      description:
        'How Fe y Vida Foundation collects, uses and protects your personal data, including online donations.',
    },
    terms: {
      title: 'Terms of use | Fe y Vida Foundation',
      description:
        'Terms for using the Fe y Vida Foundation website and making online donations.',
    },
    refunds: {
      title: 'Refund policy | Fe y Vida Foundation',
      description:
        'How to request a review or refund of a donation made to Fe y Vida Foundation.',
    },
    gallery: {
      title: 'Gallery | Fe y Vida Foundation',
      description: 'Photos from Fe y Vida Foundation brigades and projects in the communities.',
    },
  },
  common: {
    home: 'Home',
    contact: 'Contact',
    donate: 'Donate',
    menuOpen: 'Open menu',
    primaryNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    wantSupport: 'I want to help',
    seeProjects: 'See projects',
    supportProgram: 'Support this program',
    waysToDonate: 'See ways to donate',
    donateNow: 'Donate now',
    openZelle: 'Open Zelle',
    moreInfo: 'More information',
    volunteer: 'Volunteering',
    learnMore: 'Learn about the project',
    email: 'Email',
    location: 'Location',
    beneficiary: 'Beneficiary',
    language: 'Language',
    joinUs: 'Join us',
  },
  home: {
    hero: {
      titleTop: 'Faith in Christ,',
      titleBottom: 'life for the world.',
      description:
        'We bring hope, share the gospel and serve with love the families and communities that need it most.',
      primaryCta: 'I want to help',
      secondaryCta: 'See projects',
      backgroundVideo: {
        source: 'image',
        localUrl: '/videos/hero.mp4',
        youtubeUrl: '',
      },
    },
    video: {
      youtubeUrl: 'https://youtu.be/B0g00XDjXHc',
    },
    about: {
      eyebrow: 'About us',
      index: '01',
      title: 'Our reason to serve',
      description:
        'We share the gospel of Jesus Christ and express his love through actions that bring hope and help to those who need it most.',
      paragraph:
        'Fe y Vida was born from the desire to share what God has placed in our hands: time, knowledge, resources and a calling. We work hand in hand with volunteers, churches and collaborators so that every contribution becomes an opportunity to serve our neighbor with love, respect and compassion.',
      missionTitle: 'Mission',
      mission:
        'To share the gospel of Jesus Christ and express his love through actions that bring hope to vulnerable people, families and communities, caring for their spiritual and physical needs.',
      visionTitle: 'Vision',
      vision:
        'To go as far as God allows, bringing the gospel and help to every child, young person, adult and older adult, recognizing that all have dignity and deserve a helping hand.',
      imageAlt: 'Fe y Vida volunteers serving the community',
      imageCaption: 'Faith that becomes action',
      focus: ['Food', 'Health', 'Education', 'Water', 'Construction'],
      processTitle: 'How we work',
      processDescription:
        'A simple, close and transparent process to serve each community.',
    },
    programs: {
      eyebrow: 'What we do',
      index: '02',
      title: 'Faith becomes action',
      description:
        'We address real needs with concrete projects, joining efforts with volunteers, churches and collaborators.',
      cardCta: 'Support this program',
      imageAltPrefix: 'Image of the program',
    },
    project: {
      eyebrow: 'Projects',
      index: '03',
      title: 'Where we are serving',
      description:
        'Each brigade is an opportunity to bring concrete help and hope to a community.',
      cta: 'Join the project',
      badge: 'Next brigade',
      date: 'December 8–14',
      projectTitle: 'Huicahola Communities of Nayarit',
      projectDescription:
        'With your support we can bring food, free medical care, medicines, basic supplies, construction materials and toys to the families of the region.',
      needs: [
        'Food',
        'Free medical care',
        'Medicines',
        'Basic supplies',
        'Construction materials',
        'Toys',
      ],
      donateCta: 'I want to help',
      imageAlt: 'Community gathered during a Fe y Vida brigade',
    },
    team: {
      eyebrow: 'Team',
      index: '04',
      title: 'United to serve',
      description:
        'A team of volunteers, churches and collaborators committed to bringing hope to those who need it most.',
      imageAltPrefix: 'Portrait of',
    },
    faq: {
      eyebrow: 'Questions',
      index: '05',
      title: 'What you should know',
      description: 'If you have another question, write to us and we will be glad to help.',
    },
    donate: {
      eyebrow: 'Donate · 06',
      title: 'Your support can make a difference.',
      description:
        'Every contribution becomes food, health, education and hope. You can donate your time, knowledge, resources or join as a volunteer.',
      primaryCta: 'Donate now',
      secondaryCta: 'Learn about the project',
      secureBefore: 'Secure donation processed by',
      secureAfter: 'We will redirect you to their platform to complete your contribution.',
      inKindTitle: 'In-kind donations',
      inKind:
        'Non-perishable food, medicines, clothing in good condition, hygiene items and construction materials.',
      volunteerTitle: 'Volunteering',
      volunteer:
        'Join the brigades and share your time and talent with the communities.',
      waysTitle: 'Ways to participate',
      waysDescription: 'No matter where you are, there is always a way to join.',
    },
    upcoming: {
      eyebrow: 'Upcoming projects',
      title: 'What is coming',
      cta: 'See ways to donate',
    },
  },
  pages: {
    about: {
      eyebrow: 'About us',
      index: '01',
      headerTitle: 'A story that began with a call from God',
      headerDescription:
        'Our work did not begin with a foundation, but with a call from God and a heart willing to serve.',
      ctaTitle: 'Be part of this new stage',
      ctaDescription:
        'After 13 years serving with faith, today we want to multiply our impact with more people, churches and organizations.',
    },
    programs: {
      eyebrow: 'Programs',
      index: '02',
      headerTitle: 'Faith becomes action',
      headerDescription:
        'We address real needs with concrete projects, joining efforts with volunteers, churches and collaborators.',
      ctaTitle: 'Support a program',
      ctaDescription:
        'Your contribution allows us to bring food, education, health and hope to more communities.',
    },
    projects: {
      eyebrow: 'Projects',
      index: '03',
      headerTitle: 'Upcoming projects',
      headerDescription:
        'Discover the campaigns and brigades we are preparing to bring help and hope to more communities.',
      ctaTitle: 'Help us go further',
      ctaDescription:
        'With your support we can prepare the next brigade and bring food, health and hope to more families.',
    },
    team: {
      eyebrow: 'Team',
      index: '04',
      headerTitle: 'United to serve',
      headerDescription:
        'A team of volunteers, churches and collaborators committed to bringing hope to those who need it most.',
      ctaTitle: 'Join the team',
      ctaDescription:
        'There is always a way to participate: as a volunteer, with a donation or by sharing our mission.',
    },
    contact: {
      eyebrow: 'Contact',
      index: '07',
      headerTitle: 'We are here to serve you',
      headerDescription:
        'Do you have questions or want to join? Write to us and we will gladly share more information.',
      sectionTitle: 'Let us talk',
      sectionDescription:
        'Do you have questions, want to donate or wish to join a brigade? Write to us and we will gladly share more information.',
      emailLabel: 'Email',
      locationLabel: 'Location',
      donateCta: 'Donate now',
    },
    donate: {
      eyebrow: 'Donate',
      index: '06',
      headerTitle: 'Donations from the USA and the world',
      headerDescription:
        'Your generosity brings faith, love and hope to the families and communities that need it most.',
      onlineEyebrow: 'Online donation',
      onlineTitle: 'Donate with WhyDonate',
      onlineDescription:
        'Make your contribution by card from Mexico or anywhere in the world. You will be redirected to WhyDonate’s secure platform to complete your donation.',
      onlineCta: 'Donate online',
      secureBefore: 'Secure donation processed by',
      zelleEyebrow: 'From the United States',
      zelleTitle: 'Donate with Zelle',
      zelleDescription:
        'Send your donation directly from your bank’s app.',
      beneficiaryLabel: 'Beneficiary',
      beneficiary: 'FE Y VIDA FUNDACION',
      emailLabel: 'Email',
      zelleCta: 'Open Zelle',
      zelleNote:
        'Zelle is a direct bank transfer. Always verify the beneficiary name before sending.',
      paypalEyebrow: 'Also with PayPal',
      paypalTitle: 'Donate with PayPal',
      paypalDescription:
        'Use your PayPal balance or account for a one-time or monthly gift. PayPal will show its own amounts and currencies.',
      paypalCta: 'Continue with PayPal',
      paypalNote:
        'PayPal’s secure page will open. When you finish, you can return to this site.',
      helpBefore:
        'Every contribution becomes food, health, education and hope. If you have questions about your donation, write to us at',
      helpAfter: '.',
    },
    notes: {
      eyebrow: 'Notes',
      index: '08',
      headerTitle: 'Notes and publications',
      headerDescription:
        'Stories, updates and news about what God is doing through the foundation.',
      ctaTitle: 'Join the mission',
      ctaDescription:
        'Your prayer, time and support make it possible to go further.',
    },
  },
  donationForm: {
    eyebrow: 'Secure donation',
    title: 'Choose your gift',
    description:
      'Your donation is processed securely by Stripe. Give once or every month.',
    oneTime: 'One-time',
    monthly: 'Monthly',
    frequencyLabel: 'Frequency',
    amountLabel: 'Amount',
    customLabel: 'Other amount',
    customPlaceholder: 'Enter amount',
    currencyLabel: 'Currency',
    continueCta: 'Continue to payment',
    processingCta: 'Preparing payment…',
    changeAmount: 'Change amount',
    donateAgain: 'Make another donation',
    secureNote:
      'Secure payment processed by Stripe. Supports credit and debit cards, Apple Pay, and Google Pay.',
    monthlyNote:
      'Your monthly gift renews automatically. You can cancel anytime.',
    error: 'We could not start the payment. Please try again.',
    invalidAmount: 'Enter a valid amount.',
    configMissing:
      'Online payments are not configured yet. Add your Stripe keys to the environment variables.',
    successTitle: 'Thank you for your gift!',
    successDescription:
      'Your generosity helps us bring faith, love, and hope to more communities.',
    otherWaysEyebrow: 'You can also help',
    otherWaysTitle: 'Other ways to give',
    otherWaysDescription:
      'You can also support us through WhyDonate or Zelle from the United States.',
  },
  footer: {
    description:
      'Faith in Christ, life for the world. We share the gospel and serve with love those who need it most.',
    indexTitle: 'Index',
    programsTitle: 'Programs',
    contactTitle: 'Contact',
    programLinks: [
      'Food and aid',
      'Education',
      'Disaster response',
      'Volunteering',
    ],
    volunteer: 'Volunteering',
  },
  values: ['Faith', 'Hope', 'Love', 'Service', 'Compassion', 'Community', 'Dignity'],
  stats: [
    { value: '8–14', label: 'December · Brigade in Nayarit' },
    { value: '4', label: 'Areas of service' },
    { value: '100%', label: 'Commitment and love' },
  ],
  programs: [
    {
      title: 'Food and humanitarian aid',
      description:
        'We deliver food baskets, water, basic necessities and medicines to the families who need them most. On every visit we seek to meet basic needs and accompany people with respect and dignity.',
      icon: 'food',
    },
    {
      title: 'Education and accompaniment',
      description:
        'We share talks in schools and communities about moral values, prevention and life purpose. We seek to open spaces for dialogue and support for children, young people and families.',
      icon: 'education',
    },
    {
      title: 'Disaster response',
      description:
        'When a natural emergency occurs, we respond with food, medicines, basic supplies and support for rebuilding. We also accompany families during the recovery process.',
      icon: 'disaster',
    },
    {
      title: 'Health and access to water',
      description:
        'We promote free medical care days and projects that improve access to water in communities. We believe that caring for health is also a way to serve with love.',
      icon: 'water',
    },
  ],
  team: [
    {
      name: 'Josué and Yarely Aranda',
      role: 'Founders · Peniel Team',
      image: 'jose-yarely.jpg',
    },
    {
      name: 'Oscar and Karina Hernández',
      role: 'Presidency and Finance',
      image: 'oscar-karina.jpg',
    },
    {
      name: 'Abraham and Lily Cárdenas',
      role: 'Vice Presidency',
      image: 'abraham-lily.jpg',
    },
    {
      name: 'Peniel Team',
      role: 'Volunteers and collaborators',
      image: 'equipo-peniel.jpg',
    },
  ],
  steps: [
    {
      title: 'We listen',
      description:
        'We approach communities to learn their real needs and understand how we can help in the best way.',
    },
    {
      title: 'We serve',
      description:
        'We organize brigades with volunteers, churches and collaborators to bring food, health, education and concrete support.',
    },
    {
      title: 'We accompany',
      description:
        'We do not seek only to deliver aid: we want to walk with families and share the hope found in Christ.',
    },
  ],
  waysToHelp: [
    {
      title: 'Pray',
      description: 'Join us in prayer for the families, the brigades and the team.',
    },
    {
      title: 'Donate',
      description:
        'Your contribution becomes food, medicines, materials and hope.',
    },
    {
      title: 'Volunteer',
      description: 'Share your time, talent and knowledge in our brigades.',
    },
    {
      title: 'Spread the word',
      description: 'Share our projects with your community, church or company.',
    },
  ],
  faqs: [
    {
      question: 'How can I donate?',
      answer:
        'You can donate online with WhyDonate or through Zelle from the United States. We also receive in-kind donations and direct support for a brigade; write to us to coordinate the delivery.',
    },
    {
      question: 'Can I participate as a volunteer?',
      answer:
        'Yes. We join volunteers, churches and collaborators for each brigade. Tell us what time, knowledge or resources you can share and we will contact you with the team.',
    },
    {
      question: 'What items can I donate in kind?',
      answer:
        'Non-perishable food, medicines, hygiene items, clothing in good condition, construction materials and toys for the communities we visit.',
    },
    {
      question: 'Where do the resources go?',
      answer:
        'Resources become food, free medical care, medicines, materials and direct support for families in the communities where we work.',
    },
    {
      question: 'How are the brigades organized?',
      answer:
        'We prepare each brigade together with communities, churches and volunteers. We define the needs, gather resources and organize logistics to serve in an orderly and respectful way.',
    },
    {
      question: 'Can I support from another city or country?',
      answer:
        'Yes. You can support with a donation, by sharing our projects or by joining a brigade when possible. Write to us and we will find the best way for you to participate.',
    },
  ],
  history: {
    eyebrow: 'Our story',
    title: '13 years of faith, love and service',
    intro:
      'Our work did not begin with a foundation, but with a call from God and a heart willing to serve.',
    paragraphs: [
      'For more than 13 years we have dedicated our efforts to sharing the gospel of Jesus Christ and extending a helping hand to those who need it most, carrying out service work in more than 30 countries.',
      'Every project and every opportunity to help has been possible thanks to our own resources and the voluntary offerings of people who, moved by the love of God, decided to join this mission. Throughout this time we worked without the structure or resources of a formally established foundation; the lack of resources was never an obstacle to serving.',
      'For the first time we can launch fundraising campaigns, present the needs of communities in an organized way and unite more people, churches and organizations that share the desire to help.',
      'Our purpose is to expand projects for food, education, health, access to clean water and humanitarian aid, bringing hope to those who need it most. Because behind every need there is a story, a family and a life that deserves an opportunity.',
      'We do not wait to have great resources to begin helping. We started with what we had, trusting that God would provide what was needed.',
      'After years of prayer, effort and perseverance, in 2026 God allowed us to take a step we had longed for: officially establishing the Fe y Vida Foundation. This event does not represent the beginning of our work, but the beginning of a new stage. A new stage, the same mission.',
      'Today we want to invite you to be part of this story. What we have achieved over 13 years with our own resources and the voluntary support of generous people, we now want to multiply with the participation of those who believe that together we can transform lives.',
      'Our mission has not changed. Our faith remains firm. And our commitment to serve is greater than ever.',
    ],
    milestones: [
      { value: '13+', label: 'years serving' },
      { value: '30+', label: 'countries reached' },
      { value: '2026', label: 'the foundation is born' },
    ],
    together: {
      title: 'Because only together can we achieve it',
      subtitle: 'Fe y Vida Foundation · Faith in Christ, life for the world.',
    },
    closing: '13 years serving with faith. Today, united to go further.',
  },
  upcomingProjects: [
    {
      title: 'Nayarit Project: Community Smiles',
      location: 'Nayarit, Mexico',
      status: 'Coming soon',
      description:
        'A brigade to bring food, medical care, activities for children and support to families in the communities of Nayarit.',
      image: 'project-1.jpg',
      imageFit: 'cover',
      logo: 'sonrisas.png',
      gallery: ['project-2.jpg', 'project-3.jpg', 'project-4.jpg', 'project-5.jpg'],
    },
    {
      title: 'The Great Gift: Christmas Solidarity',
      location: 'Communities of Nayarit',
      status: 'Christmas campaign',
      description:
        'A campaign to share toys, food and hope with children and families during the Christmas season.',
      image: 'gran-regalo.png',
      imageFit: 'contain',
      logo: '',
      gallery: [],
    },
  ],
  contactReasons: [
    {
      title: 'Donations',
      description: 'Do you want to support with a donation or learn the ways to do it?',
      subject: 'I want to make a donation',
    },
    {
      title: 'Volunteering',
      description: 'Share your time and talent in our brigades and projects.',
      subject: 'I want to volunteer',
    },
    {
      title: 'Brigades and partnerships',
      description:
        'Churches, companies and organizations that want to join the mission.',
      subject: 'I want to collaborate in a brigade',
    },
  ],
} satisfies SiteContent;
