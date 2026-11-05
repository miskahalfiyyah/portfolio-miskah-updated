// Semua konten website ada di file ini.
// Edit teks di sini saja — komponen akan otomatis mengikuti.
// Bagian yang ditandai "TODO" adalah placeholder yang perlu diisi dengan data asli.
//
// Panduan UX writing yang dipakai:
// - Tulis dari sudut pandang pembaca: apa yang mereka dapat, bukan sekadar apa yang kamu lakukan.
// - Kalimat pendek, kata kerja aktif, hindari jargon yang tidak perlu.
// - Label tombol menjelaskan hasil klik-nya ("View CV", bukan "Click here").

export const profile = {
  name: 'Miskah Alfiyyah Kulsum',
  shortName: 'Miskah',
  role: 'System Analyst · Technical Writer',
  currentCompany: 'PT Perta Life Insurance',
  location: 'Tangerang, Indonesia',
  photo: '/assets/myprofile.png',
  availability: 'Open to new opportunities',
  email: 'miskahalfiyyah12@gmail.com',
  cv: '/assets/CV_Miskah_Alfiyyah_Kulsum_System_Analyst.pdf',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/miskahalfiyyah/' },
    { label: 'GitHub', url: 'https://github.com/miskahalfiyyah' },
    { label: 'Dribbble', url: 'https://dribbble.com/miskalfyyh' },
    { label: 'Instagram', url: 'https://www.instagram.com/miskalfyyh/' },
  ],
}

export const hero = {
  headline: 'Hi, I’m Miskah Alfiyyah Kulsum.',
  subheadline:
    'I’m a System Analyst and Technical Writer with a developer’s background, working in life insurance. I turn business needs into specs that teams can build, test and sign off on.',
  primaryCta: { label: 'See my work', href: '#projects' },
  secondaryCta: { label: 'View CV', href: profile.cv },
  scrollHint: 'Scroll to explore',
}

// TODO: angka-angka ini placeholder — ganti dengan data asli atau hapus item yang tidak relevan
export const stats = [
  { value: '4+', label: 'Years in tech' },
  { value: '10+', label: 'Specs & SOPs written' },
  { value: '8+', label: 'Projects delivered' },
]

export const services = [
  {
    icon: 'workflow',
    title: 'System Analysis',
    description:
      'I sit with business and operations teams, map how work really happens, and pin down what the system needs to do — before any code is written.',
  },
  {
    icon: 'book',
    title: 'Technical Writing',
    description:
      'FSDs, SOPs, process flows and user guides written in plain language, so developers, testers and users all read the same thing the same way.',
  },
  {
    icon: 'code',
    title: 'A Developer’s Background',
    description:
      'I’ve written SQL and built websites myself, so my specs are realistic, my questions are the right ones, and hand-off to developers is smooth.',
  },
]

// Urutkan dari yang terbaru. `current: true` menampilkan badge "Current".
export const experience = [
  {
    // Jabatan dan periode mengikuti CV; fokus analisis ditulis di summary.
    company: 'PT Perta Life Insurance',
    role: 'Fullstack Developer, Acting as System Analyst',
    scope: 'System Analysis, UI/UX & Frontend, Documentation, ISO 27001',
    period: 'Mar 2022 — Present',
    current: true,
    location: 'Jakarta, Indonesia',
    summary:
      'I analyse and document the internal systems behind life insurance and pension fund (DPLK) operations — the bridge between the business teams who use them and the developers who build them.',
    highlightGroups: [
      {
        title: 'System Analysis & Requirements',
        items: [
          'Delivered 9 business systems end-to-end as the sole analyst, including SLA, Portal Intranet, Risk Register, Procurement System, Siperdana, Dashboard Management, PLife Apps, and the PLife & DPLK landing pages, from requirement gathering to go-live.',
          'Authored Functional (FSD) and Technical Specification Documents (TSD) that served as the single reference for developers, testers, and auditors; translated business needs into process flows, use cases, data requirements, and acceptance criteria.',
          'Ran requirement sessions with business users and developers to resolve conflicting needs early, keeping scope and timeline under control from analysis to implementation.',
          'Prepared test scenarios and testing documentation and supported User Acceptance Testing (UAT) with business users, closing defects before go-live.',
        ],
      },
      {
        title: 'UI/UX Design & Frontend Development',
        items: [
          'Designed wireframes and interactive prototypes in Figma and validated them with users before development, reducing rework during the build phase.',
          'Built responsive Vue.js frontends integrated with REST APIs for all 9 systems above, so delivered screens matched the approved design and specification.',
        ],
      },
      {
        title: 'Documentation, ISO 27001 Compliance & Operations',
        items: [
          'Prepared application-control evidence for ISO 27001 audit cycles for three consecutive years (2024–2026), acting as the go-to person for auditors on application controls.',
          'Maintained audit-ready SDLC documentation (system design, development, testing, implementation) across all systems delivered.',
          'Administered application access for 185 users across internal systems and acted as first-line application support, resolving production issues to keep business operations running.',
        ],
      },
    ],
    tags: ['Requirements', 'FSD', 'UML', 'SOP', 'SQL Server'],
  },
  {
    company: 'Mercu Buana University',
    role: 'Part-Time Laboratory Assistant',
    period: 'Feb 2019 — Dec 2021',
    location: 'Jakarta, Indonesia',
    summary: 'A part-time role alongside my degree, supporting students and lecturers in the university lab.',
    highlights: [
      'Maintained laboratory hardware and software, and resolved technical issues for students and lecturers.',
      'Assisted lecturers in teaching activities and coordinated laboratory and faculty events.',
    ],
    tags: ['Technical Support', 'Teaching Support', 'Event Coordination'],
  },
]

export const education = [
  {
    school: 'Mercu Buana University',
    degree: 'Bachelor of Information Systems',
    period: 'Aug 2018 — Feb 2022',
    note: 'GPA 3.86 / 4.00. Laboratory Assistant and Lecturer Project Assistant.',
  },
  {
    school: 'BuildWith Angga',
    degree: 'Online course — UI/UX Design & Front-end Development',
    period: '2020 — 2021',
    note: 'Completed the Monochrome and Tech Solution projects during the program.',
  },
]

export const skills = [
  {
    group: 'System Analysis',
    items: ['Requirements Analysis', 'FSD', 'TSD', 'UML', 'SDLC', 'Scrum', 'Waterfall'],
  },
  {
    group: 'Documentation & Compliance',
    items: ['Technical Documentation', 'Testing Documentation', 'ISO 27001 Audit Evidence', 'User Access Management'],
  },
  {
    group: 'UI/UX Design',
    items: ['Wireframing', 'Prototyping', 'User Interface', 'Figma'],
  },
  {
    group: 'Technical',
    items: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'REST API', 'SQL Server', 'Postman'],
  },
  {
    group: 'Tools',
    items: ['Microsoft Word', 'Draw.io', 'Figma', 'Jira'],
  },
]

// category: 'dev' (didesain & dibangun), 'design' (desain UI/UX saja) atau 'docs' (dokumen, mis. FSD)
export const projectFilters = [
  { id: 'all', label: 'All work' },
  { id: 'docs', label: 'Specs & documentation' },
  { id: 'dev', label: 'Design & development' },
  { id: 'design', label: 'UI/UX design' },
]

// Dokumen (category: 'docs'):
// - `image` opsional — kalau kosong, kartu menampilkan "sampul dokumen" berisi daftar `contents`.
// - Simpan PDF di public/docs/ lalu link ke '/docs/nama-file.pdf', atau pakai link Google Drive (akses: anyone with the link).
// - PENTING: dokumen kantor biasanya rahasia. Pakai versi yang sudah disensor (nama nasabah, angka, nama server/tabel internal)
//   dan pastikan sudah dapat izin perusahaan sebelum dipublikasikan.
export const projects = [
  {
    // Case study ringkas dari FSD asli — sengaja TANPA data nasabah, nama orang, screenshot sistem,
    // nama aplikasi internal, atau detail keamanan spesifik. File PDF aslinya tidak dipublikasikan.
    title: 'PLI Core System',
    type: 'FSD · Perta Life Insurance · 2025',
    category: 'docs',
    description:
      'The functional specification for a new core system that merges six standalone insurance applications into one platform — from new policies and claims to billing and policy changes.',
    contents: ['Modules & BRD traceability', 'Use case scenarios', 'Activity diagrams', 'Screen mockups', 'Field & validation rules', 'Security requirements'],
    tags: ['FSD', 'Use Cases', 'UML', 'Requirements'],
    links: [],
    featured: true,
    caseStudy: {
      intro:
        'A life insurance company was running its core operations on six separate applications. Each team worked in its own system, and the same data lived in several places. The plan was to replace them with one integrated core system — and before anyone could build it, every process had to be specified.',
      meta: [
        { label: 'My role', value: 'Author' },
        { label: 'Written', value: 'March 2025' },
        { label: 'Based on', value: 'Business Requirement Document' },
        { label: 'Status', value: 'Approved by IT leadership' },
      ],
      stats: [
        { value: '4', label: 'business modules' },
        { value: '50', label: 'use cases' },
        { value: '5', label: 'user roles' },
        { value: '430+', label: 'field rules' },
      ],
      modules: [
        { name: 'New Business', text: 'Register companies and members, build quotations, and route them through underwriting approval to policy issuance.' },
        { name: 'Claim', text: 'Submit benefit claims, attach supporting documents and track each claim’s status.' },
        { name: 'Billing & Collection', text: 'Issue premium invoices and credit notes, merge or split billing, and record collections.' },
        { name: 'Policy Owner Service', text: 'Handle financial, non-financial and company data changes — each with its own approval step.' },
      ],
      approach: [
        { title: 'Traced Every Module to the BRD', text: 'Each module and feature points back to the business requirement it fulfils, so nothing is built without a reason.' },
        { title: 'Wrote 50 Use Cases, Step by Step', text: 'Every use case names its actor and pairs each user action with the exact system response.' },
        { title: 'Drew an Activity Diagram for Each Flow', text: 'Swimlane diagrams show who does what — including what happens when validation fails.' },
        { title: 'Specified Every Field', text: 'Data type and rule (required, optional or auto-filled) for 430+ fields across all forms.' },
        { title: 'Set Security Requirements per Module', text: 'Single sign-on, role-based access, session timeout, audit logging, upload limits, and encryption and masking for personal data.' },
      ],
      // Contoh di bawah ditulis ulang dengan data generik untuk menunjukkan format penulisan.
      sampleUseCase: {
        name: 'Add a New Company',
        actor: 'Marketing Support',
        steps: [
          ['Open the “Company” menu', 'Shows the company list'],
          ['Click “Add”', 'Opens an empty company form'],
          ['Fill in all mandatory fields', 'Shows the filled form'],
          ['Click “Save”', 'Validates the data — saves it, or shows what’s missing'],
          ['Return to the list', 'Shows the new company in the list'],
        ],
      },
      sampleFields: [
        ['Company name', 'Text', 'Required'],
        ['Tax ID number', 'Number', 'Required'],
        ['Date of establishment', 'Date', 'Optional'],
        ['Company type', 'Dropdown', 'Optional'],
        ['Supporting documents', 'File (.jpg .png .pdf)', 'Optional'],
      ],
      outcome:
        'The FSD was reviewed and signed off by IT leadership, and became the shared reference developers built from and testers checked against.',
      note: 'The original document is confidential. This summary leaves out customer data, internal system details and screenshots; the samples use generic data to show the format.',
    },
  },
  {
    // Case study ringkas dari FSD asli — sengaja TANPA nomor dokumen, nama orang, screenshot mockup,
    // target SLA, matriks persetujuan, skor risiko, nama sistem internal, atau detail kontrol keamanan.
    title: 'TanyaIT',
    type: 'FSD · Perta Life Insurance · 2026',
    category: 'docs',
    description:
      'The functional specification for an IT helpdesk that replaces requests by email, phone, WhatsApp and walk-ins with one ticketing system — so every request is logged, owned and tracked against its SLA.',
    contents: ['Modules & BRD traceability', 'Process flows & business rules', 'System messages', 'Screen mockups', 'Field & validation rules', 'Security requirements'],
    tags: ['FSD', 'ITSM', 'SLA', 'Business Rules'],
    links: [],
    featured: true,
    caseStudy: {
      intro:
        'IT requests were arriving by email, phone, WhatsApp and in person. Nothing tied them together, so it was hard to see who owned a request or whether it was on time. TanyaIT brings them into one helpdesk, where every request becomes a ticket with an owner and a deadline.',
      meta: [
        { label: 'My role', value: 'Author' },
        { label: 'Written', value: 'August 2026' },
        { label: 'Based on', value: 'Business Requirement Document' },
        { label: 'Status', value: 'Approved by IT leadership' },
      ],
      stats: [
        { value: '9', label: 'modules' },
        { value: '72', label: 'services in 13 categories' },
        { value: '151', label: 'field rules' },
        { value: '33', label: 'security controls' },
      ],
      modules: [
        { name: 'Service Catalog & Tickets', text: 'Pick a service, submit a request, and follow it through approval, assignment, work and closure.' },
        { name: 'SLA Tracking', text: 'Counts working hours automatically, pauses while waiting on the requester, and warns before a deadline is missed.' },
        { name: 'Shared Knowledge', text: 'Reviewed articles that help people solve common problems on their own, without raising a ticket.' },
        { name: 'Dashboards & Reports', text: 'Role-based views of tickets, team performance and SLA compliance, ready to export.' },
      ],
      approach: [
        { title: 'Traced All 9 Modules to the BRD', text: 'Each module points back to the requirements it fulfils, so scope stays clear for everyone.' },
        { title: 'Designed One Flow for Every Category', text: 'All 13 categories share the same path: submit, approve, work, monitor, close. New services are added in the catalog settings, without building a new module.' },
        { title: 'Turned Policy into Business Rules', text: 'Numbered rules cover priorities, approvals, SLA calculation and escalation, so the system behaves the same way every time.' },
        { title: 'Wrote the System Messages', text: 'Each function lists its own success, error, warning and info messages, so users always know what happened and what to do next.' },
        { title: 'Specified Every Field and Screen', text: 'Field-by-field data types, rules and examples, plus mockups for each role.' },
        { title: 'Set the Security Requirements', text: '33 controls across login, sessions, access rights, approvals, attachments, audit trails and integrations.' },
      ],
      // Contoh di bawah ditulis ulang dengan data generik untuk menunjukkan format penulisan.
      sampleUseCase: {
        name: 'Submit a Service Request',
        actor: 'Requester',
        steps: [
          ['Pick a service from the catalog', 'Opens that service’s request form'],
          ['Fill in the required fields', 'Shows the filled form'],
          ['Click “Submit”', 'Checks the form — issues a ticket number, or shows what’s missing'],
          ['Wait for approval', 'Routes the request to the right approver automatically'],
          ['Open the notification', 'Shows the assigned team, or the reason for rejection'],
        ],
      },
      sampleFieldsTitle: 'Field Rules: Device Request Form',
      sampleFields: [
        ['Device type', 'Select', 'Required'],
        ['Reason for request', 'Text area', 'Required'],
        ['Needed by', 'Date', 'Required'],
        ['Notes', 'Text area', 'Optional'],
        ['Attachment', 'File', 'Optional'],
      ],
      outcome:
        'The FSD was signed off by three IT department heads and acknowledged by the VP of IT, giving every team one agreed reference for how the helpdesk should work.',
      note: 'The original document is confidential. This summary leaves out internal rules and targets, system details, names and screenshots; the samples use generic data to show the format.',
    },
  },
  {
    // TODO: ganti dengan SOP asli (judul, deskripsi, isi, dan link file) — atau hapus jika tidak ada
    title: 'SOP — Development & Innovation Program',
    hidden: true, // disembunyikan dari website; hapus baris ini untuk menampilkannya lagi
    type: 'SOP · Perta Life Insurance',
    category: 'docs',
    description:
      'A step-by-step procedure for how ideas move from request to release — who does what, when it needs approval, and what gets handed over at each step.',
    contents: ['Purpose & scope', 'Roles & responsibilities', 'Step-by-step procedure', 'Approval flow', 'Forms & templates'],
    tags: ['SOP', 'Process', 'Documentation'],
    links: [{ label: 'Read the document', url: '/docs/sop-sample.pdf' }],
  },
  {
    title: 'PLife',
    type: 'Insurance product website · Perta Life Insurance',
    category: 'dev',
    image: '/assets/plife.png',
    description:
      'The public website for PLife, Perta Life’s digital insurance app. Visitors can explore products, see how claims and policies work in the app, look up insurance terms and download it. Designed and developed by me in Vue.js.',
    tags: ['UI/UX', 'Vue.js', 'Insurance'],
    links: [{ label: 'Visit live site', url: 'https://plife.pertalife.com/' }],
    featured: true,
    // Fakta (halaman, fitur, soft launching, link store) diambil dari situs publiknya.
    // TODO: bagian `approach` langkah 1-5 adalah draft — sesuaikan dengan proses yang benar-benar kamu jalani.
    caseStudy: {
      intro:
        'PLife is Perta Life’s digital insurance app: customers can browse products, see their policies, and submit and track claims from their phone. It needed a public home — one place to explain the products in plain language and bring people to the app.',
      meta: [
        { label: 'My role', value: 'Analysis, design & development' },
        { label: 'Type', value: 'Public website' },
        { label: 'Built with', value: 'Vue.js' },
        { label: 'Status', value: 'Live' },
      ],
      stats: [
        { value: '8', label: 'public pages' },
        { value: '4', label: 'product pages' },
        { value: '4', label: 'app features explained' },
        { value: '1', label: 'partner program page' },
      ],
      modulesTitle: 'What the Website Covers',
      modules: [
        { name: 'Products', text: 'A page for each of the four insurance products, with benefits and its own FAQ.' },
        { name: 'App Features', text: 'A walkthrough of the app: home, My Insurance, submitting a claim and tracking it.' },
        { name: 'Insurance Glossary', text: 'Plain-language definitions of insurance terms, so visitors don’t need a background in insurance.' },
        { name: 'PLife x Grab', text: 'A dedicated page for the partner program, with its own benefits and FAQ.' },
      ],
      approachTitle: 'From Analysis to Go-Live',
      approach: [
        { title: 'Analysis', text: 'Worked out what visitors need before they buy: which product fits, what it covers and how claims work. That became the list of pages and content.' },
        { title: 'Structure', text: 'Mapped one clear path — home, product, FAQ, download — and gave each product its own page.' },
        { title: 'Design', text: 'Designed an illustration-led interface with plain language, so insurance feels approachable rather than intimidating.' },
        { title: 'Development', text: 'Built it as a Vue.js single-page app from reusable sections, so every product page shares one layout.' },
        { title: 'Testing', text: 'Checked every page, link and FAQ before release.' },
        { title: 'Go-live', text: 'Soft-launched to directors and employees, then published at plife.pertalife.com with links to the App Store and Google Play.' },
      ],
      gallery: [
        { src: '/assets/plife-product.png', alt: 'PLife product page with benefits and FAQ', caption: 'Product Page' },
        { src: '/assets/plife-glossary.png', alt: 'PLife insurance glossary page', caption: 'Insurance Glossary' },
      ],
      outcome:
        'PLife’s website is live and remains the public front door to the app, taking visitors from learning about a product to downloading it.',
      link: { label: 'Visit plife.pertalife.com', url: 'https://plife.pertalife.com/' },
    },
  },
  {
    title: 'Monochrome',
    type: 'E-commerce web app',
    category: 'dev',
    image: '/assets/monochrome.png',
    description:
      'An online fashion store built around one insight from user research: shoppers want discreet, private purchases. Designed in Adobe XD and developed by me in about a month.',
    tags: ['UI/UX', 'Vue.js', 'Adobe XD'],
    links: [{ label: 'Visit live site', url: 'https://monochrome-store.netlify.app' }],
    featured: true,
    caseStudy: {
      intro:
        'Customer research for this online fashion store showed two needs: shoppers want purchases, especially intimate items, kept private, and some want to know who designed what they buy. I took the project from research to a live site, designing every page and developing it myself.',
      meta: [
        { label: 'My role', value: 'Design & development' },
        { label: 'Design tools', value: 'Adobe XD, Figma' },
        { label: 'Built with', value: 'Vue.js' },
        { label: 'Program', value: 'BuildWith Angga' },
      ],
      stats: [
        { value: '5', label: 'research methods' },
        { value: '3', label: 'project goals' },
        { value: '8', label: 'wireframes' },
        { value: '~1', label: 'month of development' },
      ],
      modulesTitle: 'The Problem and the Goals',
      modules: [
        { name: 'Private Purchases', text: 'Shoppers want what they buy to stay confidential, especially intimate items.' },
        { name: 'Designers Up Front', text: 'Some customers want to know who designed the products they’re buying.' },
        { name: 'Stand Out and Earn Trust', text: 'Differentiate from competitors through innovation, and build credibility through excellent service.' },
        { name: 'Complement the Store', text: 'Use technology to support the in-store experience, not replace it.' },
      ],
      approachTitle: 'From Research to Launch',
      approach: [
        { title: 'Researched the Customer', text: 'Competitive research, a UX survey, customer personas, user flows and journeys, and prototype testing.' },
        { title: 'Mapped the Sitemap', text: 'Set out every page and what it contains, which showed the true scope and guided the design.' },
        { title: 'Wireframed Every Page', text: 'Worked in Adobe XD to focus on content first. The content and base layout came from the BuildWith Angga program, and I redesigned parts of them.' },
        { title: 'Designed the Mockups', text: 'Added images, colors and design elements, and refined the layout. Product photos came from ZARA, icons from Flaticon and Font Awesome, and a few I drew myself.' },
        { title: 'Developed and Deployed', text: 'After a few rounds of revisions, I built the site myself in about a month and deployed it.' },
      ],
      gallery: [
        { src: '/assets/mono-sitemap.png', alt: 'Sitemap of the Monochrome store, from the home page to product and cart pages', caption: 'Sitemap', wide: true },
        { src: '/assets/mono-wireframe.png', alt: 'Grayscale wireframes of the home, product, cart, checkout, login and sign-up pages', caption: 'Wireframes', wide: true },
        { src: '/assets/mono-mockup.png', alt: 'Full-color mockups of the Monochrome store pages', caption: 'Mockups', wide: true },
        { src: '/assets/mono-style.png', alt: 'Style guide showing typefaces, colors, icons and tools', caption: 'Style Guide', wide: true },
      ],
      outcome:
        'The design was finalized after a few revisions, and the store is now live. It showed me the full path from customer research to a working website.',
      link: { label: 'Visit live site', url: 'https://monochrome-store.netlify.app' },
    },
  },
  {
    title: 'NIQ Interior',
    type: 'Furniture web app · Thesis project',
    category: 'dev',
    image: '/assets/niqinterior.png',
    description:
      'A furniture store web app that powered my thesis — I analysed its user activity logs with the Alpha and Alpha++ process mining algorithms.',
    tags: ['Process Mining', 'Research', 'Web App'],
    links: [{ label: 'Visit live site', url: 'http://niq-interior.my.id/' }],
    featured: true,
  },
  {
    title: 'Tech Solution',
    type: 'Company profile website',
    category: 'dev',
    image: '/assets/tech-solution.png',
    description:
      'A company profile for an IT solutions firm with home, about and services pages. Went from wireframe to final visual design in four days.',
    tags: ['UI/UX', 'Figma', 'Front-end'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/wZQvYH9ydBfmCtGqTiikdX/Company-Profile-(Final)?node-id=0%3A1' }],
  },
  {
    title: 'MYN Interior',
    type: 'Interior design service website',
    category: 'design',
    image: '/assets/myninterior.png',
    description:
      'A service website for an interior design studio. I led the design in Figma, then my partner built it and launched it in about three weeks.',
    tags: ['UI/UX', 'Figma', 'Collaboration'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/IXkGqNZvvyRHAxc6bctbuh/MYN-interior?node-id=0%3A1' }],
  },
  {
    title: 'FindaJob',
    type: 'Job portal for fresh graduates',
    category: 'design',
    image: '/assets/company-profile.png',
    description: 'A job search web app that helps fresh graduates find their first role without the overwhelm.',
    tags: ['UI/UX', 'Figma'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/0hXIEs28fetRg30RAfDxUu/FindAJob' }],
  },
  {
    title: 'Self Reporting Covid-19',
    type: 'Mobile app',
    category: 'design',
    image: '/assets/selfreport.png',
    description: 'A mobile app that lets people report Covid-19 symptoms and health status in just a few taps.',
    tags: ['Mobile', 'UI/UX', 'Figma'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/HgeLqVyjMTT6dCs8BqmItm/Ui-Self-reporting?node-id=0%3A1' }],
  },
  {
    title: 'Studie',
    type: 'Online course platform',
    category: 'design',
    image: '/assets/studie.png',
    description: 'A friendly learning platform where students can browse, enrol in and follow online courses.',
    tags: ['UI/UX', 'Figma'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/yIPcLQFX4mmYhGvzP622RC/studie' }],
  },
  {
    title: 'Tanya Pateron',
    type: 'Online course platform',
    category: 'design',
    image: '/assets/pateron.png',
    description: 'A course and Q&A platform that connects learners with mentors who can answer their questions.',
    tags: ['UI/UX', 'Figma'],
    links: [{ label: 'View in Figma', url: 'https://www.figma.com/file/n2CdsNB8QDPYMuuahK9YwV/Tanya-Pateron?node-id=2%3A4' }],
  },
]
