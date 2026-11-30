export type Lang = 'id' | 'en';

/**
 * English translations for every visible text key on the portfolio.
 * Indonesian defaults are rendered directly in the Astro HTML for instant SSR.
 */
export const enTranslations: Record<string, string> = {
  // Document & Skip Link
  'seo.title': 'Portfolio - Alif Fikri',
  'skip.link': 'Skip to main content',

  // Navigation & Dock
  'nav.work': 'Work',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.home': 'Home',

  // Hero
  'hero.greeting': "Hi, I'm Alif Fikri.",
  'hero.word.0': 'Designing',
  'hero.word.2': '&',
  'hero.word.3': 'digital',
  'hero.word.4': 'products',
  'hero.word.5': 'built on',
  'hero.annotation.left': 'click to switch',
  'hero.annotation.right': 'click this too',
  'hero.annotation.mobile': 'click the colored pills above to switch',
  'hero.annotation.me': 'this is me',
  'hero.copy':
    'Applied Bachelor student in Multimedia Engineering Technology at Politeknik Dewantara. I enjoy turning simple ideas into functional digital experiences through design and web development.',
  'hero.cta.primary': 'View work',
  'hero.cta.secondary': 'Contact me',
  'hero.card.edu.label': 'Education',
  'hero.card.edu.program': 'D4 Multimedia Engineering Technology',
  'hero.card.interest.label': 'Areas of Interest',
  'hero.card.work.title': 'Selected Work',
  'hero.card.work.sub': 'Web & Design',

  // Project Showcase
  'projects.eyebrow': 'Web Projects',
  'projects.title.prefix': 'Selected',
  'projects.title.pill': 'work',
  'projects.intro':
    'A selection of web projects reflecting my focus on web development, user interfaces, and digital experiences.',
  'projects.caption.live': 'Live website preview',
  'projects.caption.wip': 'Development preview',
  'projects.fullscreen': 'View fullscreen',
  'projects.code': 'View Code',
  'projects.ruangtemu.summary':
    'Official website for RUANGTEMU PHOTOBOOTH featuring service information alongside an online virtual photobooth and event experience.',
  'projects.ruangtemu.cta': 'Visit RUANGTEMU',
  'projects.himpunan-trm.eyebrow': 'Organization & Web Platform',
  'projects.himpunan-trm.summary':
    'Web platform development for the Multimedia Engineering Technology Student Association, currently under active development.',
  'projects.himpunan-trm.cta': 'View preview',
  'projects.undangan-digital.title': 'Digital Invitation',
  'projects.undangan-digital.summary':
    'A responsive digital wedding invitation website designed to present event details, venue location, and effortless link-based sharing.',
  'projects.undangan-digital.cta': 'Visit Digital Invitation',

  // Design Gallery
  'designs.eyebrow': 'Visual Exploration',
  'designs.title': 'Graphic Design Works',
  'designs.annotation': 'my works',
  'designs.filter.all': 'All',
  'designs.cat.Lainnya': 'Other',
  'designs.jahim-1.title': 'Organization Jacket Design (Jahim)',
  'designs.poster-1.title': 'Poster Design #1',
  'designs.poster-2.title': 'Poster Design #2',
  'designs.logo-1.title': 'Logo Design',
  'designs.desainkemasan-1.title': 'Packaging Design',
  'designs.uiux-1.title': 'UI/UX Exploration',
  'designs.twibbon-1.title': 'Twibbon Design',

  // About & Skills
  'about.eyebrow': 'About',
  'about.heading': 'Clean design, grounded code.',
  'about.p.0':
    "I'm Alif Fikri, the oldest of three siblings with two younger sisters, born in Palopo, South Sulawesi on January 21, 2004 (22 years old). I'm currently pursuing an Applied Bachelor (D4) in Multimedia Engineering Technology at Politeknik Dewantara while building web and multimedia projects.",
  'about.p.1':
    "My curiosity about computers started early, back when I was five years old in kindergarten. I've always loved figuring out how things work, growing up tinkering with laptop settings and tracking down fixes for whatever I broke along the way.",
  'about.p.2':
    'That same curiosity now guides my work at the intersection of web development, interface design, and multimedia to create practical digital products that feel clean, clear, and comfortable to use. In my day-to-day workflow, I regularly work with tools like Figma, Adobe Photoshop, CapCut, Visual Studio Code, Cisco Packet Tracer, and similar supporting software.',
  'about.edu.label': 'Education',
  'about.edu.program': 'D4 Multimedia Engineering Technology',
  'about.skills.cat.2': 'Database & Systems',
  'about.skills.cat.3': 'Multimedia Project Experience',

  // Experience
  'exp.eyebrow': 'Work & Organization Experience',
  'exp.heading': 'Work, internship, and organizational journey.',
  'exp.count': '5 Experiences',

  'exp.0.meta': 'Internship · Palopo · 15 Dec 2025 – 16 Mar 2026',
  'exp.0.h.0':
    'Managed and supervised all branch assets (buildings, operational vehicles, office equipment, and inventory) to keep records accurate and controlled.',
  'exp.0.h.1':
    'Conducted periodic asset data collection, monitoring, and reconciliation between physical records and company administration systems.',
  'exp.0.h.2':
    'Coordinated procurement, distribution, mutation, asset disposal, branch facility maintenance, and external vendor coordination.',

  'exp.1.role': 'Photobooth Crew',
  'exp.1.meta': 'Freelance · Palopo · Dec 2023 – Present',
  'exp.1.h.0':
    'Prepared, configured, and operated photobooth equipment (camera, lighting, printer, and props) during weddings, birthdays, seminars, and corporate events.',
  'exp.1.h.1':
    'Interacted with guests to guide poses and deliver a fun, comfortable photo session experience.',
  'exp.1.h.2':
    'Monitored photo and print quality and performed on-site technical troubleshooting whenever needed.',

  'exp.2.role': 'Chairperson',
  'exp.2.org': 'Multimedia Student Association - Politeknik Dewantara',
  'exp.2.meta': 'Organization · Palopo · 2023 – 2024',
  'exp.2.h.0':
    'Successfully organized an outdoor committee recruitment program that had previously been difficult to hold on campus.',
  'exp.2.h.1':
    'Led a team that successfully managed 5+ annual events within a single term of leadership.',
  'exp.2.h.2':
    'Acted as a mediator to resolve interpersonal issues among members within the association.',

  'exp.3.meta': 'Full Time · Palopo · Oct 2022 – Jan 2024',
  'exp.3.h.0':
    'Created and managed digital archives for efficient photo storage and distribution.',
  'exp.3.h.1':
    'Communicated directly with clients to understand their needs and deliver satisfying results.',

  'exp.4.meta': 'Internship · Makassar · Oct 2021 – Jan 2022',
  'exp.4.h.0':
    'Technician for Fiber Optic (FO) cable installation and Local Area Network (LAN) setup across several hotel areas.',
  'exp.4.h.1':
    'Installed Dahua CCTV units, configured IP CCTV, and performed routine maintenance on indoor and outdoor Access Points.',
  'exp.4.h.2':
    'Repaired hotel staff PCs remotely, assembled a workstation for the Head of Graphic Design, and joined the 2022 New Year documentation team.',

  // Contact
  'contact.eyebrow': 'Contact',
  'contact.heading': "Let's talk or collaborate.",
  'contact.description':
    'Open to web project discussions, interface design collaborations, and digital product development.',
  'contact.copy': 'Copy email',
  'contact.copied': 'Email copied!',
};
