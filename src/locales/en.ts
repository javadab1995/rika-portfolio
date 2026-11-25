import {
  Building2,
  Briefcase,
  LayoutDashboard,
  ClipboardCheck,
  Home,
  Phone,
  Info,
 
  HardHat,
  IdCard,
} from "lucide-react";

export const en = {
  fullName: "Reza Zaearkabeh",
  nav: [
    {
      title: "Home",
      href: "",
      icon: Home,
    },
    {
      title: "Contact",
      href: "/contact",
      icon: Phone,
    },
    {
      title: "About",
      href: "/about",
      icon: Info,
    },

    {
      title: "Services",
      href: "/services",
      icon: HardHat,
    },
    {
      title: "Credentials",
      href: "/credentials",
      icon: IdCard,
    },
  ],
  hero: {
    eyebrow: "Civil Engineer",
    title: "Building the Future Through Precise Engineering",
    description:
      "Designing, executing, and managing construction projects with a focus on quality, precision, and professional vision.",
    primaryCta: "View Services",
    secondaryCta: "Get in Touch",
  },

  projectsSection: {
    title: "projects",
    cta: "View All Projects",
    projects: [
      {
        year: "2024",
        title: "Crown Business Center",
        description:
          "Modern commercial development designed for efficiency, durability and long-term performance.",
        category: "Commercial",
        location: "London, UK",
        image: "/images/projects/project-1.jpg",
      },
      {
        year: "2023",
        title: "Harbor Bridge",
        description:
          "Advanced infrastructure project combining structural precision with resilient engineering.",
        category: "Infrastructure",
        location: "Sydney, Australia",
        image: "/images/projects/project-2.jpg",
      },
      {
        year: "2024",
        title: "Nordic Office Tower",
        description:
          "Contemporary office tower engineered with a focus on performance, safety and sustainability.",
        category: "Commercial",
        location: "Stockholm, Sweden",
        image: "/images/projects/project-3.jpg",
      },
    ],
  },

  servicesSection: {
    title: "Our Services",
    cta: "View All Services",

    services: [
      {
        title: "Structural Engineering",
        description:
          "Innovative structural designs that stand the test of time.",
        icon: Building2,
      },
      {
        title: "Consulting",
        description: "Expert advice for complex engineering challenges.",
        icon: Briefcase,
      },
      {
        title: "Project Management",
        description: "End-to-end management ensuring smooth project delivery.",
        icon: LayoutDashboard,
      },
      {
        title: "Assessment & Audit",
        description:
          "Ensure safety, compliance, and performance at every stage.",
        icon: ClipboardCheck,
      },
    ],
  },

  contact: {
    title: "Let's Work Together",
    description:
      "Get in touch for collaboration or to learn more about my work.",
    button: "Contact Me",
  },

  stats: [
    {
      value: "M.Sc. in Civil Engineering",
      label: "Structural Engineering",
      image:
        "/images/hero/Registration-and-Unlisted-Subjects-of-Sahand-University-of-Technology-e1584363103231.png",
    },
    {
      value: "Official Judiciary Expert",
      label: "Professional Qualification",
      image: "/images/hero/dad.jpg",
    },
    {
      value: "Member of Construction Engineering Organization",
      label: "Professional Membership",
      image: "/images/hero/nezam.webp",
    },
    {
      value:
        "Official Employee of the Ministry of Interior – Expert in Development and Construction Affairs",
      label: "Administrative Position",
      image: "/images/hero/vezarat.jpg",
    },
    {
      value: "National Housing Project Supervisor",
      label: "Marand County",
      image: "/images/hero/nezam.webp",
    },
  ],

  home: {
    about: {
      eyebrow: "About Structura",

      title: "Engineering a Better Future",

      description:
        "With over 18 years of experience, we've partnered with global clients to design structures that inspire and endure.",

      learnMore: "Learn More",

      stats: {
        experience: {
          value: "18+",
          label: "Years Experience",
        },

        projects: {
          value: "25+",
          label: "Projects Completed",
        },

        engineers: {
          value: "35",
          label: "Expert Engineers",
        },
      },
    },

    process: {
      eyebrow: "Our Engineering Process",

      title: "A Streamlined Approach",

      viewFullProcess: "View Full Process",

      steps: [
        {
          number: "01",
          title: "Discover",
          description: "Understanding your vision and project goals.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "Creating innovative, safe, and efficient structural solutions.",
        },
        {
          number: "03",
          title: "Develop",
          description: "Detailed planning and collaboration at every stage.",
        },
        {
          number: "04",
          title: "Deliver",
          description: "On-time delivery with precision and quality.",
        },
      ],
    },

    credentials: {
      eyebrow: "Credentials & Achievements",

      title: "Expertise Built on\nExperience & Recognition",

      description:
        "A collection of professional qualifications, certifications and achievements that reflect our commitment to excellence in engineering.",

      viewAll: "View All Credentials",

      items: [
        {
          year: "2025",
          type: "License",
          title:
            "Official Expert Licence of the Judiciary — Roads and Buildings",
          issuer:
            "Judiciary of Iran — Centre for Lawyers, Official Experts and Family Advisors",
          description:
            "Licence to act as an official expert of the judiciary in the roads and buildings field, East Azerbaijan.",
          image: "/images/credentials/judiciary-expert-license.jpg",
        },
        {
          year: "2019",
          type: "Degree",
          title:
            "Master’s Degree in Civil Engineering — Structural Engineering",
          issuer: "Sahand University of Technology",
          description:
            "Studies completed in September 2019; degree issued in December 2021.",
          image: "/images/credentials/masters-degree-en.jpg",
        },
        {
          year: "2020–21",
          type: "Publication",
          title:
            "Experimental Study of Scour Control Downstream of Stepped Spillways Using Micro-Silica and Nanomaterials",
          issuer: "Amirkabir Journal of Civil Engineering",
          description:
            "Journal article, Vol. 52, No. 4, pp. 827–840, co-authored with Amir Ghaderi, Rasoul Daneshfaraz and Forough Ashkan.",
          image: "/images/credentials/amirkabir-journal-paper.jpg",
        },
        {
          year: "2016",
          type: "Degree",
          title: "Bachelor’s Degree in Civil Engineering",
          issuer: "University of Maragheh",
          description:
            "Studies completed in September 2016; degree issued in November 2021.",
          image: "/images/credentials/bachelors-degree-en.jpg",
        },
      ],
    },

    testimonials: {
      eyebrow: "Client Testimonials",

      title: "Trusted by Leaders",

      items: [
        {
          quote:
            "Structura's expertise and commitment to excellence made our complex project a tremendous success.",
          name: "James Peterson",
          role: "CEO, BuildCore",
          image: "/images/testimonials/client-1.jpg",
        },
      ],
    },

    // insights: {
    //   eyebrow: "Latest Insights",

    //   title: "From the Blog",

    //   viewAll: "View All Articles",

    //   readMore: "Read More",

    //   items: [
    //     {
    //       date: "May 12, 2024",
    //       title: "The Future of Sustainable Design",
    //       image: "/images/blog/blog-1.jpg",
    //     },
    //     {
    //       date: "April 26, 2024",
    //       title: "Innovations in Structural Engineering",
    //       image: "/images/blog/blog-2.jpg",
    //     },
    //     {
    //       date: "April 15, 2024",
    //       title: "Building Resilient Communities",
    //       image: "/images/blog/blog-3.jpg",
    //     },
    //   ],
    // },

    cta: {
      title: "Let's Build Something Great",

      projectQuestion: "Have a project in mind?",

      description: "Let's create something extraordinary together.",

      form: {
        name: "Your Name",
        email: "Email Address",
        projectType: "Project Type",
        submit: "Start a Conversation",

        projectTypes: {
          commercial: "Commercial",
          infrastructure: "Infrastructure",
          residential: "Residential",
        },
      },
    },

    footer: {
      brand: {
        name: "STRUCTURA",
        subtitle: "Consulting Civil Engineers",

        description:
          "We are passionate about engineering a better future through innovation, safety, and collaboration.",
      },

      company: {
        title: "Company",

        links: [
          {
            label: "About Us",
            href: "/about",
          },
          {
            label: "Contact Us",
            href: "/contact",
          },
        ],
      },

      services: {
        title: "Services",

        links: [
          {
            label: "Structural Engineering",
          },
          {
            label: "Consulting",
          },
          {
            label: "Project Management",
          },
          {
            label: "Assessment & Audit",
          },
        ],
      },

      resources: {
        title: "Resources",

        links: [
          {
            label: "Blog",
            href: "/blog",
          },

          {
            label: "FAQs",
            href: "/faq",
          },
        ],
      },

      contact: {
        title: "Contact",

        email: "rezazaearkabeh@gmail.com",
        phone: "+989144914796",

        address: [" Emamm Street", "َAZ, Marand"],
      },

      copyright: "© 2024 Structura Consulting Engineers. All rights reserved.",

      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },

  contactPage: {
    eyebrow: "Get In Touch",
    title: "Let's Work Together",
    description:
      "Have a project in mind or need professional engineering expertise? Get in touch and let's discuss how we can work together.",

    contactInfo: {
      title: "Contact Information",
      email: {
        label: "Email",
        value: "Reza.zaerkabeh@gmail.com",
        href: "mailto:Reza.zaerkabeh@gmail.com",
      },
      phone: {
        label: "Phone",
        value: "+98 914 491 4796",
        href: "tel:+989144914796",
      },
      location: {
        label: "Location",
        value: "Marand, East Azerbaijan, Iran",
      },
    },

    social: {
      title: "Connect With Me",
      description: "Follow my work or get in touch through social media.",
      instagram: {
        label: "Instagram",
        username: "@reza.zaerkabeh",
        href: "https://instagram.com/reza.zaerkabeh",
      },
      telegram: {
        label: "Telegram",
        username: "@rezazaearkabeh",
        href: "https://t.me/rezazaearkabeh",
      },
      whatsapp: {
        label: "WhatsApp",
        username: "WhatsApp",
        href: "https://wa.me/+989144914796",
      },
    },

    emailCta: {
      title: "Have a project in mind?",
      description:
        "Send me an email and tell me a little about your project, goals, and requirements.",
      button: "Send an Email",
    },

    availability: {
      label: "Available for",
      value: "New Projects & Collaborations",
    },
  },

  about: {
    eyebrow: "About Me",
    number: "01",
    title: "Engineering with purpose.",
    description:
      "I approach civil engineering with a focus on precision, practical problem-solving, and creating structures that stand the test of time.",
    imageAlt: "Reza Zaearkabeh, Civil Engineer",
    roleLabel: "Profession",
    role: "Civil Engineer",
    locationLabel: "Based In",
    location: "Marand, Iran",
    link: "More About Me",
  },

  // projectsPage: {
  //   eyebrow: "Selected Work",

  //   title: "Projects",

  //   description:
  //     "A selection of engineering projects developed with a focus on precision, efficiency, practical execution, and long-term performance.",

  //   allProjects: "All Projects",
  //   projectDetails: "Project Details",
  //   overview: "Project Overview",
  //   gallery: "Project Gallery",
  //   backToProjects: "Back to Projects",
  //   nextProject: "Next Project",

  //   filters: {
  //     all: "All Projects",
  //     ministryOfInterior: "Ministry of Interior",
  //     judiciaryExperts: "Judicial Experts Center",
  //     postgraduate: "Postgraduate Studies",
  //     engineeringOrganization: "Engineering Organization",
  //   },

  //   labels: {
  //     year: "Year",
  //     category: "Category",
  //     location: "Location",
  //     client: "Client",
  //     scope: "Scope",
  //     status: "Status",
  //     area: "Area",
  //   },

  //   projects: [
  //     {
  //       slug: "crown-business-center",

  //       year: "2024",

  //       title: "Crown Business Center",

  //       category: "Commercial",

  //       location: "London, UK",

  //       client: "Private Client",

  //       scope: "Structural Engineering & Design",

  //       status: "Completed",

  //       area: "4,200 m²",

  //       description:
  //         "A modern commercial development designed with a strong focus on structural efficiency, flexibility, durability, and long-term performance.",

  //       overview:
  //         "The Crown Business Center was developed as a contemporary commercial project requiring a balanced approach between architectural flexibility and structural performance. The engineering strategy focused on creating an efficient structural system capable of supporting open and adaptable interior spaces while maintaining safety, constructability, and long-term durability.",

  //       image: "/images/projects/project-1.jpg",

  //       gallery: [
  //         "/images/projects/project-1.jpg",
  //         "/images/projects/project-1-2.jpg",
  //         "/images/projects/project-1-3.jpg",
  //         "/images/projects/project-1-4.jpg",
  //       ],
  //     },

  //     {
  //       slug: "harbor-bridge",

  //       year: "2023",

  //       title: "Harbor Bridge",

  //       category: "Infrastructure",

  //       location: "Sydney, Australia",

  //       client: "Infrastructure Development",

  //       scope: "Structural Design & Engineering",

  //       status: "Completed",

  //       area: "680 m",

  //       description:
  //         "An infrastructure project combining structural precision with resilient engineering solutions for demanding environmental conditions.",

  //       overview:
  //         "Harbor Bridge was developed with particular attention to structural reliability, environmental resistance, and long-term performance. The engineering process involved careful coordination between structural requirements, material selection, and practical construction considerations.",

  //       image: "/images/projects/project-2.jpg",

  //       gallery: [
  //         "/images/projects/project-2.jpg",
  //         "/images/projects/project-2-2.jpg",
  //         "/images/projects/project-2-3.jpg",
  //         "/images/projects/project-2-4.jpg",
  //       ],
  //     },

  //     {
  //       slug: "nordic-office-tower",

  //       year: "2024",

  //       title: "Nordic Office Tower",

  //       category: "Commercial",

  //       location: "Stockholm, Sweden",

  //       client: "Private Developer",

  //       scope: "Structural Engineering",

  //       status: "Completed",

  //       area: "12,500 m²",

  //       description:
  //         "A contemporary office tower engineered with a focus on structural performance, safety, sustainability, and efficient construction.",

  //       overview:
  //         "The Nordic Office Tower required a structural strategy capable of supporting a multi-storey commercial building while preserving architectural flexibility. The final approach focused on efficient load distribution, construction feasibility, and long-term building performance.",

  //       image: "/images/projects/project-3.jpg",

  //       gallery: [
  //         "/images/projects/project-3.jpg",
  //         "/images/projects/project-3-2.jpg",
  //         "/images/projects/project-3-3.jpg",
  //         "/images/projects/project-3-4.jpg",
  //       ],
  //     },
  //   ],
  // },

  servicesPage: {
    eyebrow: "What I Do",

    title: "Engineering Services",

    description:
      "Professional engineering services focused on structural integrity, practical solutions, efficient execution, and long-term project performance.",

    services: [
      {
        number: "01",

        title: "Structural Engineering",

        shortDescription:
          "Innovative structural designs built for safety, efficiency, and long-term performance.",

        description:
          "Providing structural engineering solutions for residential, commercial, and infrastructure projects, with careful attention to safety, functionality, constructability, and durability.",

        features: [
          "Structural analysis and design",
          "Concrete and steel structures",
          "Foundation design",
          "Seismic considerations",
        ],

        icon: Building2,
      },

      {
        number: "02",

        title: "Engineering Consulting",

        shortDescription:
          "Expert guidance for complex engineering and construction challenges.",

        description:
          "Professional consulting services to support informed decision-making throughout planning, design, construction, and project development stages.",

        features: [
          "Technical consulting",
          "Feasibility studies",
          "Engineering evaluation",
          "Problem-solving strategies",
        ],

        icon: Briefcase,
      },

      {
        number: "03",

        title: "Project Management",

        shortDescription:
          "Coordinated project management from planning to successful delivery.",

        description:
          "Managing engineering and construction projects with a focus on coordination, scheduling, quality control, communication, and efficient project execution.",

        features: [
          "Project planning",
          "Schedule coordination",
          "Team management",
          "Quality supervision",
        ],

        icon: LayoutDashboard,
      },

      {
        number: "04",

        title: "Assessment & Audit",

        shortDescription:
          "Evaluating structural performance, safety, and project compliance.",

        description:
          "Comprehensive assessment and technical review services to identify potential issues, evaluate existing conditions, and support reliable engineering decisions.",

        features: [
          "Structural inspection",
          "Technical assessment",
          "Safety evaluation",
          "Engineering reports",
        ],

        icon: ClipboardCheck,
      },
    ],

    process: {
      eyebrow: "How I Work",

      title: "A Clear Engineering Process",

      steps: [
        {
          number: "01",
          title: "Understand",
          description:
            "Understanding the project requirements, challenges, objectives, and technical conditions.",
        },

        {
          number: "02",
          title: "Analyze",
          description:
            "Evaluating technical requirements and developing the most appropriate engineering approach.",
        },

        {
          number: "03",
          title: "Develop",
          description:
            "Creating detailed and practical solutions with attention to performance and execution.",
        },

        {
          number: "04",
          title: "Deliver",
          description:
            "Supporting successful implementation with precision, coordination, and professional oversight.",
        },
      ],
    },

    cta: {
      title: "Have a Project in Mind?",

      description:
        "Let's discuss your project requirements and find the right engineering solution.",

      button: "Get in Touch",
    },
  },

  credentialsPage: {
    eyebrow: "Credentials & Achievements",

    title: "Experience Backed by Expertise",

    description:
      "Professional qualifications, certifications and achievements that reflect years of engineering experience and continuous professional development.",

    filters: {
      all: "All",
      certification: "Certifications",
      qualification: "Qualifications",
      achievement: "Achievements",
      recognition: "Recognition",
    },

    items: [
      {
        id: "judiciary-expert-license",

        year: "2025",

        type: "License",

        title: "Official Expert Licence of the Judiciary — Roads and Buildings",

        issuer:
          "Judiciary of Iran — Centre for Lawyers, Official Experts and Family Advisors",

        description:
          "Licence to act as an official expert of the judiciary in the roads and buildings field, East Azerbaijan.",

        fullDescription:
          "Issued on 3 February 2025 (15 Bahman 1403). The licence authorises expert work within the competence limits stated in it.",

        image: "/images/credentials/judiciary-expert-license.jpg",
      },

      {
        id: "work-experience-letter",

        year: "2022",

        type: "Experience",

        title: "Work Experience Certificate",

        issuer: "Saghf Gostar Consulting Engineers",

        description:
          "Worked from July 2016 to February 2022 as supervising engineer, execution engineer, design engineer and technical office manager in civil–structural engineering.",

        fullDescription:
          "The letter, dated 1 February 2022 (12 Bahman 1400), covers 2 July 2016 to 1 February 2022. Listed projects include design and supervision of Camp Article 16 of the State Welfare Organization, supervision of compressor foundations at the Sahand Bonab power plant, design of the machine parking for the Marand gas transmission station, and design and surveying of the 1,000-hectare Besat Industrial Town in Tabriz.",

        image: "/images/credentials/work-experience-letter.jpg",
      },

      {
        id: "nezam-training-courses",

        year: "2022",

        type: "Certification",

        title: "Professional Training Courses",

        issuer: "Building Engineering System Organization of East Azerbaijan",

        description:
          "Completed execution-competency training (76 h), HSE fundamentals (8 h) and a webinar on the ethical and legal framework of design, supervision and execution duties (3 h).",

        fullDescription:
          "Certificate dated 1 February 2022 (12 Bahman 1400). The execution-competency training ran from January to February 2021, the HSE course from December 2020 to January 2021, and the webinar took place on 13 January 2022.",

        image: "/images/credentials/nezam-training-courses.jpg",
      },

      {
        id: "safe-etabs-training",

        year: "2021",

        type: "Certification",

        title: "Project-Based Training in SAFE and ETABS",

        issuer: "Management and Planning Organization of East Azerbaijan",

        description: "A 25-hour course completed with a score of 90%.",

        fullDescription:
          "Course completed on 5 December 2021 (14 Azar 1400); the certificate was issued on 7 December 2021 (16 Azar 1400).",

        image: "/images/credentials/safe-etabs-training.jpg",
      },

      {
        id: "amirkabir-journal-paper",

        year: "2020–21",

        type: "Publication",

        title:
          "Experimental Study of Scour Control Downstream of Stepped Spillways Using Micro-Silica and Nanomaterials",

        issuer: "Amirkabir Journal of Civil Engineering",

        description:
          "Journal article, Vol. 52, No. 4, pp. 827–840, co-authored with Amir Ghaderi, Rasoul Daneshfaraz and Forough Ashkan.",

        fullDescription:
          "The study examines how adding clay, nanomaterials and micro-silica to the bed material downstream of stepped spillways affects scour control.",

        image: "/images/credentials/amirkabir-journal-paper.jpg",
      },

      {
        id: "abaqus-segment-paper",

        year: "",

        type: "Publication",

        title:
          "Determining the Behavioural Model of Steel-Fibre-Reinforced Concrete Segments in Abaqus",

        issuer: "Research paper",

        description:
          "Numerical study of steel fibres used instead of rebar in precast tunnel lining segments.",

        fullDescription:
          "The paper simulates tunnel segments under three-point bending in Abaqus, using the Toronto metro line project as the case study and a concrete damage model that captures tensile and compressive behaviour.",

        image: "/images/credentials/abaqus-segment-paper.jpg",
      },

      {
        id: "masters-degree",

        year: "2019",

        type: "Degree",

        title: "Master’s Degree in Civil Engineering — Structural Engineering",

        issuer: "Sahand University of Technology",

        description:
          "Studies completed in September 2019; degree issued in December 2021.",

        fullDescription:
          "Master’s degree in Civil Engineering — Structural Engineering from the Faculty of Civil Engineering. The degree was issued on 4 December 2021 and is accompanied by an official English translation.",

        image: "/images/credentials/masters-degree-en.jpg",
      },

      {
        id: "civil-congress-presentation",

        year: "2019",

        type: "Achievement",

        title:
          "Paper Presentation — 11th National Congress on Civil Engineering",

        issuer: "Shiraz University",

        description:
          "Presented a paper on self-healing concrete containing microorganisms on 30 April – 1 May 2019.",

        fullDescription:
          "Certificate of paper presentation for ‘Investigation of Some Mechanical Properties of Self-Healing Concretes Containing Microorganisms’, prepared by Reza Zaerkabeh, Alireza Mohammadjafari Sadeghi, Hassan Afshin and Raheleh Majdani.",

        image: "/images/credentials/civil-congress-presentation.jpg",
      },

      {
        id: "civil-congress-paper",

        year: "2019",

        type: "Publication",

        title:
          "Investigation of Some Mechanical Properties of Self-Healing Concretes Containing Microorganisms",

        issuer:
          "11th National Congress on Civil Engineering, Shiraz University",

        description:
          "Conference paper co-authored with Alireza Mohammadjafari Sadeghi, Hassan Afshin and Raheleh Majdani.",

        fullDescription:
          "The paper studies how the bacterium Sporosarcina pasteurii affects the compressive strength, flexural strength and energy absorption of cement mortars.",

        image: "/images/credentials/civil-congress-paper.jpg",
      },

      {
        id: "bachelors-degree",

        year: "2016",

        type: "Degree",

        title: "Bachelor’s Degree in Civil Engineering",

        issuer: "University of Maragheh",

        description:
          "Studies completed in September 2016; degree issued in November 2021.",

        fullDescription:
          "Bachelor’s degree in Civil Engineering, completed on 17 September 2016 (27 Shahrivar 1395). The degree was issued on 14 November 2021 and is accompanied by an official English translation.",

        image: "/images/credentials/bachelors-degree-en.jpg",
      },

      {
        id: "smaw-welding-certificate",

        year: "2016",

        type: "Certification",

        title: "Skill Certificate — Steel Structure Welding (SMAW)",

        issuer:
          "Technical and Vocational Training Organization, East Azerbaijan",

        description:
          "A 496-hour programme completed with a score of 77/100 (Good).",

        fullDescription:
          "Skill assessment dated 17 Shahrivar 1395 and certificate issued on 5 October 2016 (14 Mehr 1395), valid for five years under the Technical and Vocational Training standard.",

        image: "/images/credentials/smaw-welding-certificate.jpg",
      },

      {
        id: "lab-safety-workshop",

        year: "2016",

        type: "Certification",

        title: "Workshop — Work Safety in Civil Engineering Laboratories",

        issuer: "Sahand University of Technology",

        description: "A 4-hour training workshop held on 14 November 2016.",

        fullDescription:
          "Workshop held at Sahand University of Technology; the certificate was issued on 27 Aban 1395 and signed by the laboratory safety officer and the workshop instructor.",

        image: "/images/credentials/lab-safety-workshop.jpg",
      },

      {
        id: "welding-inspection-certificate",

        year: "2015",

        type: "Certification",

        title: "Skill Certificate — Visual Inspection of Welded Parts",

        issuer:
          "Technical and Vocational Training Organization, East Azerbaijan",

        description:
          "A 210-hour programme completed with a score of 73/100 (Good).",

        fullDescription:
          "Skill assessment dated 13 Shahrivar 1394 and certificate issued on 17 October 2015 (25 Mehr 1394), valid for five years under the Technical and Vocational Training standard.",

        image: "/images/credentials/welding-inspection-certificate.jpg",
      },

      {
        id: "concrete-conference-plaque",

        year: "2015",

        type: "Recognition",

        title: "Plaque of Appreciation — Concrete and Earthquake Competitions",

        issuer: "Civil Engineering Department, University of Maragheh",

        description:
          "Recognition for second place in the CUBE competition and third place in the EPD competition.",

        fullDescription:
          "Plaque issued in February–March 2015 (Esfand 1393) and signed by Dr Babak Alinejad, head of the Civil Engineering Department, for results at the 17th annual Concrete and Earthquake conference.",

        image: "/images/credentials/concrete-conference-plaque.jpg",
      },

      {
        id: "autocad-certificate",

        year: "2015",

        type: "Certification",

        title: "AutoCAD I Course Certificate",

        issuer: "Tehran Institute of Technology",

        description: "A 60-hour course completed with a score of 82/100.",

        fullDescription:
          "Course completed on 7 May 2014 (17 Ordibehesht 1393); the certificate was issued on 10 February 2015 (21 Bahman 1393).",

        image: "/images/credentials/autocad-certificate.jpg",
      },

      {
        id: "concrete-cube-second-place",

        year: "2014",

        type: "Achievement",

        title: "Second Place — CUBE Competition",

        issuer:
          "ACI Iran Chapter — Concrete Research & Education Center (CONREC)",

        description:
          "Second place in the targeted concrete cube competition for the University of Maragheh student team.",

        fullDescription:
          "Awarded at the 17th annual Concrete and Earthquake conference, 15–16 December 2014 (24–25 Azar 1393), to the University of Maragheh team of which Reza Zaerkabeh was a member, advised by Dr Babak Alinejad and Eng. Aminollah Hesami.",

        image: "/images/credentials/concrete-cube-second-place.jpg",
      },

      {
        id: "concrete-epd-third-place",

        year: "2014",

        type: "Achievement",

        title: "Third Place — Egg Protection Device (EPD) Competition",

        issuer:
          "ACI Iran Chapter — Concrete Research & Education Center (CONREC)",

        description:
          "Third place in the concrete egg-protection frame competition for the University of Maragheh student team.",

        fullDescription:
          "Awarded at the 17th annual Concrete and Earthquake conference, 15–16 December 2014 (24–25 Azar 1393), to the University of Maragheh team of which Reza Zaerkabeh was a member.",

        image: "/images/credentials/concrete-epd-third-place.jpg",
      },

      {
        id: "movement-festival-4-certificate",

        year: "2014",

        type: "Participation",

        title:
          "Certificate of Participation — 4th University Movement Festival",

        issuer: "University of Maragheh",

        description:
          "Took part as a member of the Civil Engineering Student Scientific Association in the festival’s exhibition section.",

        fullDescription:
          "The festival for student scientific associations ran for three days, 18–20 October 2014 (26–28 Mehr 1393); the certificate is dated 22 October 2014.",

        image: "/images/credentials/movement-festival-4-certificate.jpg",
      },

      {
        id: "movement-festival-4-letter",

        year: "2014",

        type: "Recognition",

        title: "Letter of Appreciation — 4th University Movement Festival",

        issuer: "University of Maragheh",

        description:
          "Letter to the Civil Engineering Scientific Association honouring its selection in the festival’s booth section.",

        fullDescription:
          "Dated 22 October 2014 (30 Mehr 1393) and signed by Dr Saleh Shahabivand, acting head of the University of Maragheh, with the deputy for cultural and social affairs.",

        image: "/images/credentials/movement-festival-4-letter.jpg",
      },

      {
        id: "movement-festival-3-certificate",

        year: "2013",

        type: "Participation",

        title:
          "Certificate of Participation — 3rd University Movement Festival",

        issuer: "University of Maragheh",

        description:
          "Took part as a member of the Civil Engineering Student Scientific Association in the festival’s exhibition section.",

        fullDescription:
          "The three-day festival ran from 2 to 4 November 2013 (11–13 Aban 1392); the certificate is dated 4 November 2013.",

        image: "/images/credentials/movement-festival-3-certificate.jpg",
      },

      {
        id: "icdl-certificate",

        year: "2012",

        type: "Certification",

        title: "Skill Certificate — ICDL Computer Skills (Level 2)",

        issuer:
          "Technical and Vocational Training Organization, East Azerbaijan",

        description:
          "A 32-hour programme completed with a score of 83/100 (Very Good).",

        fullDescription:
          "Skill assessment dated 17 Shahrivar 1391 and certificate issued on 31 December 2012 (11 Dey 1391), valid for five years under the Technical and Vocational Training standard.",

        image: "/images/credentials/icdl-certificate.jpg",
      },
    ],
  },
} as const;



