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

export const fa = {
  fullName: "رضا زائرکعبه",
  nav: [
    {
      title: "خانه",
      href: "",
      icon: Home,
    },
    {
      title: "تماس با من",
      href: "/contact",
      icon: Phone,
    },
    {
      title: "درباره من",
      href: "/about",
      icon: Info,
    },

    {
      title: "خدمات",
      href: "/services",
      icon: HardHat,
    },
    {
      title: "مدارک و افتخارات",
      href: "/credentials",
      icon: IdCard,
    },
  ],

  hero: {
    eyebrow: "مهندس عمران",
    title: "ساختن آینده، با مهندسی دقیق",
    description:
      "طراحی، اجرا و مدیریت پروژه‌های عمرانی \nبا تمرکز بر کیفیت،\n دقت و نگاه حرفه‌ای.",
    primaryCta: "مشاهده خدمات",
    secondaryCta: "تماس با من",
  },

  projectsSection: {
    title: "پروژه‌ها",
    cta: "مشاهده همه",

    projects: [
      {
        year: "۱۴۰۳",
        title: "مرکز تجاری کراون",
        description:
          "توسعه تجاری مدرن طراحی شده برای کارایی، دوام و عملکرد بلندمدت.",
        category: "تجاری",
        location: "لندن، انگلستان",
        image: "/images/projects/project-1.jpg",
      },
      {
        year: "۱۴۰۲",
        title: "پل بندرگاه",
        description:
          "پروژه زیرساختی پیشرفته که دقت سازه‌ای را با مهندسی تاب‌آور ترکیب می‌کند.",
        category: "زیرساخت",
        location: "سیدنی، استرالیا",
        image: "/images/projects/project-2.jpg",
      },
      {
        year: "۱۴۰۳",
        title: "برج اداری نوردیک",
        description:
          "برج اداری معاصر که با تمرکز بر عملکرد، ایمنی و پایداری مهندسی شده است.",
        category: "تجاری",
        location: "استکهلم، سوئد",
        image: "/images/projects/project-3.jpg",
      },
    ],
  },

  servicesSection: {
    title: "سرویس ها",
    cta: "مشاهده همه",

    services: [
      {
        title: "مهندسی سازه",
        description:
          "طراحی‌های سازه‌ای نوآورانه که در برابر گذر زمان ایستادگی می‌کنند.",
        icon: Building2,
      },
      {
        title: "مشاوره",
        description: "مشاوره‌های تخصصی برای چالش‌های پیچیده مهندسی.",
        icon: Briefcase,
      },
      {
        title: "مدیریت پروژه",
        description: "مدیریت صفر تا صد برای تضمین تحویل روان پروژه.",
        icon: LayoutDashboard,
      },
      {
        title: "ارزیابی و بازرسی",
        description: "تضمین ایمنی، انطباق و عملکرد در هر مرحله.",
        icon: ClipboardCheck,
      },
    ],
  },

  contact: {
    title: "در تماس باشیم",
    description: "برای همکاری یا دریافت اطلاعات بیشتر با من در ارتباط باشید.",
    button: "تماس با من",
  },

  stats: [
    {
      value: "کارشناسی ارشد مهندسی عمران",
      label: "گرایش سازه",
      image:
        "/images/hero/Registration-and-Unlisted-Subjects-of-Sahand-University-of-Technology-e1584363103231.png",
    },
    {
      value: "کارشناس رسمی دادگستری",
      label: "صلاحیت کارشناسی رسمی",
      image: "/images/hero/dad.jpg",
    },
    {
      value: "عضو سازمان نظام مهندسی ساختمان",

      label: "عضویت حرفه‌ای",
      image: "/images/hero/nezam.webp",
    },
    {
      value: "کارمند رسمی وزارت کشور - کارشناس امور توسعه و عمران  ",
      label: "مسئولیت اداری",
      image: "/images/hero/vezarat.jpg",
    },
    {
      value: "کارشناس دفتر فنی نهضت ملی مسکن",

      label: "شهرستان مرند",
      image: "/images/hero/nezam.webp",
    },
  ],

  home: {
    about: {
      eyebrow: "درباره استراکچرا",

      title: "مهندسی برای ساختن آینده‌ای بهتر",

      description:
        "با بیش از ۱۸ سال تجربه، در کنار کارفرمایان و مجموعه‌های مختلف، سازه‌هایی طراحی کرده‌ایم که برای ماندگاری و عملکرد بلندمدت ساخته شده‌اند.",

      learnMore: "بیشتر بدانید",

      stats: {
        experience: {
          value: "+۱۸",
          label: "سال تجربه",
        },

        projects: {
          value: "+۲۵۰",
          label: "پروژه اجراشده",
        },

        engineers: {
          value: "۳۵",
          label: "مهندس متخصص",
        },
      },
    },

    process: {
      eyebrow: "فرآیند مهندسی ما",

      title: "رویکردی منسجم و هدفمند",

      viewFullProcess: "مشاهده فرآیند کامل",

      steps: [
        {
          number: "۰۱",
          title: "شناخت",
          description: "درک دقیق چشم‌انداز، نیازها و اهداف پروژه شما.",
        },
        {
          number: "۰۲",
          title: "طراحی",
          description: "ارائه راهکارهای نوآورانه، ایمن و کارآمد مهندسی.",
        },
        {
          number: "۰۳",
          title: "توسعه",
          description: "برنامه‌ریزی دقیق و همکاری مستمر در تمام مراحل پروژه.",
        },
        {
          number: "۰۴",
          title: "تحویل",
          description: "تحویل به‌موقع پروژه با بالاترین دقت و کیفیت.",
        },
      ],
    },

    credentials: {
      eyebrow: "مدارک و افتخارات",

      title: "تخصصی ساخته‌شده بر پایه\nتجربه و اعتبار",

      description:
        "مجموعه‌ای از مدارک حرفه‌ای، گواهینامه‌ها و افتخارات که تعهد ما به کیفیت و تعالی در مهندسی را نشان می‌دهد.",

      viewAll: "مشاهده همه مدارک",

      items: [
        {
          year: "۱۴۰۳",
          type: "پروانه",
          title: "پروانه کارشناس رسمی دادگستری — راه و ساختمان",
          issuer:
            "قوه قضاییه — مرکز وکلا، کارشناسان رسمی و مشاوران خانواده قوه قضاییه",
          description:
            "پروانه کارشناسی رسمی دادگستری در رشته راه و ساختمان، استان آذربایجان شرقی.",
          image: "/images/credentials/judiciary-expert-license.jpg",
        },
        {
          year: "۱۳۹۸",
          type: "مدرک تحصیلی",
          title: "کارشناسی ارشد مهندسی عمران — سازه",
          issuer: "دانشگاه صنعتی سهند",
          description:
            "پایان تحصیلات در شهریور ۱۳۹۸؛ دانشنامه در آذر ۱۴۰۰ صادر شد.",
          image: "/images/credentials/masters-degree-fa.jpg",
        },
        {
          year: "۱۳۹۹",
          type: "مقاله",
          title:
            "بررسی آزمایشگاهی کنترل فرسایش در پایین‌دست سرریزهای پلکانی با استفاده از ساختار میکروسیلیس و نانو مواد",
          issuer: "نشریه مهندسی عمران امیرکبیر",
          description:
            "مقاله‌ی نشریه، دوره ۵۲، شماره ۴، صفحات ۸۲۷ تا ۸۴۰، با همکاری امیر قادری، رسول دانشفراز و فروغ اشکان.",
          image: "/images/credentials/amirkabir-journal-paper.jpg",
        },
        {
          year: "۱۳۹۵",
          type: "مدرک تحصیلی",
          title: "کارشناسی مهندسی عمران",
          issuer: "دانشگاه مراغه",
          description:
            "پایان تحصیلات در شهریور ۱۳۹۵؛ دانشنامه در آبان ۱۴۰۰ صادر شد.",
          image: "/images/credentials/bachelors-degree-fa.jpg",
        },
      ],
    },

    testimonials: {
      eyebrow: "دیدگاه کارفرمایان",

      title: "اعتماد رهبران",

      items: [
        {
          quote:
            "تخصص و تعهد تیم استراکچرا به کیفیت، نقش مهمی در موفقیت پروژه پیچیده ما داشت.",

          name: "جیمز پیترسون",

          role: "مدیرعامل، BuildCore",

          image: "/images/testimonials/client-1.jpg",
        },
      ],
    },

    // insights: {
    //   eyebrow: "آخرین مطالب",

    //   title: "از مجله مهندسی",

    //   viewAll: "مشاهده همه مطالب",

    //   readMore: "مطالعه مطلب",

    //   items: [
    //     {
    //       date: "۲۲ اردیبهشت ۱۴۰۳",

    //       title: "آینده طراحی پایدار",

    //       image: "/images/blog/blog-1.jpg",
    //     },
    //     {
    //       date: "۷ اردیبهشت ۱۴۰۳",

    //       title: "نوآوری‌ها در مهندسی سازه",

    //       image: "/images/blog/blog-2.jpg",
    //     },
    //     {
    //       date: "۲۶ فروردین ۱۴۰۳",

    //       title: "ساخت جوامعی مقاوم برای آینده",

    //       image: "/images/blog/blog-3.jpg",
    //     },
    //   ],
    // },

    cta: {
      title: "بیایید چیزی بزرگ بسازیم",

      projectQuestion: "پروژه‌ای در ذهن دارید؟",

      description: "بیایید با هم چیزی فراتر از انتظار خلق کنیم.",

      form: {
        name: "نام شما",

        email: "آدرس ایمیل",

        projectType: "نوع پروژه",

        submit: "شروع گفتگو",

        projectTypes: {
          commercial: "تجاری",

          infrastructure: "زیرساخت",

          residential: "مسکونی",
        },
      },
    },

    footer: {
      brand: {
        name: "مهندسی عمران",

        subtitle: "مشاور مهندسی عمران",

        description:
          "ما برای ساختن آینده‌ای بهتر از طریق نوآوری، ایمنی و همکاری تلاش می‌کنیم.",
      },

      company: {
        title: "شرکت",

        links: [
          {
            label: "درباره ما",
            href: "/about",
          },
          {
            label: "تماس با ما",
            href: "/contact",
          },
        ],
      },

      services: {
        title: "خدمات",

        links: [
          {
            label: "مهندسی سازه",
          },
          {
            label: "مشاوره مهندسی",
          },
          {
            label: "مدیریت پروژه",
          },
          {
            label: "ارزیابی و ممیزی",
          },
        ],
      },

      resources: {
        title: "منابع",
        links: [
          {
            label: "مقالات",
            href: "/blog",
          },

          {
            label: "سؤالات متداول",
            href: "/faq",
          },
        ],
      },

      contact: {
        title: "ارتباط با ما",

        email: "Reza.zaerkabeh@gmail.com",

        phone: "+989144914796",

        address: [" خیابان امام خمینی ", "مرند، آذربایجان شرقی"],
      },

      copyright:
        "© ۲۰۲۴ استراکچرا، مهندسی و مشاوره عمران. تمامی حقوق محفوظ است.",

      privacy: "حریم خصوصی",

      terms: "شرایط استفاده",
    },
  },

  contactPage: {
    eyebrow: "ارتباط با من",
    title: "بیایید با هم همکاری کنیم",
    description:
      "اگر پروژه‌ای در ذهن دارید یا به خدمات تخصصی مهندسی عمران نیاز دارید، خوشحال می‌شوم درباره پروژه و نیازهایتان گفتگو کنیم.",

    contactInfo: {
      title: "اطلاعات تماس",
      email: {
        label: "ایمیل",
        value: "Reza.zaerkabeh@gmail.com",
        href: "mailto:Reza.zaerkabeh@gmail.com",
      },
      phone: {
        label: "شماره تماس",
        value: "+98 914 491 4796",
        href: "tel:+989144914796",
      },
      location: {
        label: "موقعیت",
        value: "مرند، آذربایجان شرقی، ایران",
      },
    },

    social: {
      title: "شبکه‌های اجتماعی",
      description:
        "برای دنبال کردن فعالیت‌ها و ارتباط مستقیم، می‌توانید از شبکه‌های اجتماعی با من در ارتباط باشید.",
      instagram: {
        label: "اینستاگرام",
        username: "@reza.zaerkabeh",
        href: "https://instagram.com/reza.zaerkabeh",
      },
      telegram: {
        label: "تلگرام",
        username: "@rezazaearkabeh",
        href: "https://t.me/rezazaearkabeh",
      },
      whatsapp: {
        label: "واتساپ",
        username: "WhatsApp",
        href: "https://wa.me/+989144914796",
      },
    },

    emailCta: {
      title: "پروژه‌ای در ذهن دارید؟",
      description:
        "از طریق ایمیل درباره پروژه، اهداف و نیازهایتان برایم بنویسید تا بتوانیم درباره همکاری صحبت کنیم.",
      button: "ارسال ایمیل",
    },

    availability: {
      label: "آماده برای",
      value: "پروژه‌های جدید و همکاری",
    },
  },

  about: {
    eyebrow: "درباره من",
    number: "01",
    title: "مهندسی با هدف.",
    description:
      "رویکرد من به مهندسی عمران بر پایه دقت، حل مسائل به‌صورت کاربردی و خلق سازه‌هایی است که برای ماندگاری طراحی شده‌اند.",
    imageAlt: "رضا زعفرکاهی، مهندس عمران",
    roleLabel: "حرفه",
    role: "مهندس عمران",
    locationLabel: "موقعیت",
    location: "مرند، ایران",
    link: "درباره من بیشتر بدانید",
  },

  // projectsPage: {
  //   eyebrow: "پروژه‌های منتخب",

  //   title: "پروژه‌ها",

  //   description:
  //     "مجموعه‌ای از پروژه‌های مهندسی با تمرکز بر دقت، کارایی، اجرای عملی و عملکرد بلندمدت.",

  //   allProjects: "همه پروژه‌ها",
  //   projectDetails: "جزئیات پروژه",
  //   overview: "معرفی پروژه",
  //   gallery: "گالری پروژه",
  //   backToProjects: "بازگشت به پروژه‌ها",
  //   nextProject: "پروژه بعدی",

  //   filters: {
  //     all: "همه پروژه‌ها",
  //     ministryOfInterior: "وزارت کشور",
  //     judiciaryExperts: "مرکز کارشناسان رسمی قوه قضائیه",
  //     postgraduate: "تحصیلات تکمیلی",
  //     engineeringOrganization: "سازمان نظام مهندسی",
  //   },

  //   labels: {
  //     year: "سال",
  //     category: "دسته‌بندی",
  //     location: "موقعیت",
  //     client: "کارفرما",
  //     scope: "حوزه فعالیت",
  //     status: "وضعیت",
  //     area: "مساحت",
  //   },

  //   projects: [
  //     {
  //       slug: "maskan-melli",

  //       year: "۱۴۰۳",

  //       title: "مسکن ملی",

  //       category: "تجاری",

  //       location: "آذربایجان شرقی، مرند",

  //       client: "کارفرمای خصوصی",

  //       scope: "طراحی و مهندسی سازه",

  //       status: "تکمیل شده",

  //       area: "۴٬۲۰۰ متر مربع",

  //       description:
  //         "یک مجموعه تجاری مدرن که با تمرکز بر کارایی سازه، انعطاف‌پذیری، دوام و عملکرد بلندمدت طراحی شده است.",

  //       overview:
  //         "مرکز تجاری کرون به‌عنوان یک پروژه تجاری معاصر توسعه یافت که نیازمند ایجاد تعادل میان انعطاف‌پذیری معماری و عملکرد سازه‌ای بود. رویکرد مهندسی پروژه بر طراحی سیستمی کارآمد متمرکز بود که بتواند فضاهای داخلی باز و قابل تغییر را پشتیبانی کرده و در عین حال ایمنی، قابلیت اجرا و دوام بلندمدت سازه را تضمین کند.",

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

  //       year: "۱۴۰۲",

  //       title: "پل هاربر",

  //       category: "زیرساخت",

  //       location: "سیدنی، استرالیا",

  //       client: "مجموعه توسعه زیرساخت",

  //       scope: "طراحی و مهندسی سازه",

  //       status: "تکمیل شده",

  //       area: "۶۸۰ متر",

  //       description:
  //         "یک پروژه زیرساختی با ترکیبی از دقت سازه‌ای و راهکارهای مهندسی مقاوم برای شرایط محیطی پیچیده.",

  //       overview:
  //         "پل هاربر با توجه ویژه به قابلیت اطمینان سازه، مقاومت در برابر شرایط محیطی و عملکرد بلندمدت طراحی شد. فرایند مهندسی پروژه شامل هماهنگی دقیق میان نیازهای سازه‌ای، انتخاب مصالح و ملاحظات اجرایی بود.",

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

  //       year: "۱۴۰۳",

  //       title: "برج اداری نوردیک",

  //       category: "تجاری",

  //       location: "استکهلم، سوئد",

  //       client: "سرمایه‌گذار خصوصی",

  //       scope: "مهندسی سازه",

  //       status: "تکمیل شده",

  //       area: "۱۲٬۵۰۰ متر مربع",

  //       description:
  //         "یک برج اداری معاصر که با تمرکز بر عملکرد سازه، ایمنی، پایداری و اجرای بهینه طراحی شده است.",

  //       overview:
  //         "برج اداری نوردیک نیازمند رویکردی سازه‌ای بود که بتواند یک ساختمان تجاری چندطبقه را پشتیبانی کرده و در عین حال انعطاف‌پذیری معماری را حفظ کند. راهکار نهایی بر توزیع بهینه بار، امکان‌پذیری اجرا و عملکرد بلندمدت ساختمان متمرکز بود.",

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
    eyebrow: "حوزه فعالیت",

    title: "خدمات مهندسی",

    description:
      "ارائه خدمات مهندسی حرفه‌ای با تمرکز بر ایمنی سازه، راهکارهای عملی، اجرای بهینه و عملکرد بلندمدت پروژه.",

    services: [
      {
        number: "۰۱",

        title: "مهندسی سازه",

        shortDescription:
          "طراحی سازه‌های ایمن، کارآمد و پایدار با نگاه بلندمدت.",

        description:
          "ارائه راهکارهای مهندسی سازه برای پروژه‌های مسکونی، تجاری و زیرساختی با توجه به ایمنی، عملکرد، قابلیت اجرا و دوام سازه.",

        features: [
          "تحلیل و طراحی سازه",
          "سازه‌های بتنی و فولادی",
          "طراحی فونداسیون",
          "بررسی ملاحظات لرزه‌ای",
        ],

        icon: Building2,
      },

      {
        number: "۰۲",

        title: "مشاوره مهندسی",

        shortDescription:
          "ارائه راهکار و مشاوره تخصصی برای چالش‌های مهندسی و اجرایی.",

        description:
          "ارائه خدمات مشاوره مهندسی برای کمک به تصمیم‌گیری صحیح در مراحل برنامه‌ریزی، طراحی، اجرا و توسعه پروژه.",

        features: [
          "مشاوره فنی",
          "مطالعات امکان‌سنجی",
          "ارزیابی مهندسی",
          "ارائه راهکارهای اجرایی",
        ],

        icon: Briefcase,
      },

      {
        number: "۰۳",

        title: "مدیریت پروژه",

        shortDescription:
          "مدیریت و هماهنگی پروژه از برنامه‌ریزی تا تحویل نهایی.",

        description:
          "مدیریت پروژه‌های عمرانی و مهندسی با تمرکز بر هماهنگی، زمان‌بندی، کنترل کیفیت، ارتباطات و اجرای مؤثر پروژه.",

        features: [
          "برنامه‌ریزی پروژه",
          "هماهنگی زمان‌بندی",
          "مدیریت تیم",
          "نظارت بر کیفیت",
        ],

        icon: LayoutDashboard,
      },

      {
        number: "۰۴",

        title: "ارزیابی و بررسی فنی",

        shortDescription: "بررسی عملکرد، ایمنی و وضعیت فنی سازه‌ها و پروژه‌ها.",

        description:
          "ارائه خدمات ارزیابی و بررسی فنی برای شناسایی مشکلات احتمالی، تحلیل وضعیت موجود و کمک به اتخاذ تصمیم‌های مهندسی مطمئن.",

        features: [
          "بازرسی سازه",
          "ارزیابی فنی",
          "بررسی ایمنی",
          "تهیه گزارش مهندسی",
        ],

        icon: ClipboardCheck,
      },
    ],

    process: {
      eyebrow: "نحوه همکاری",

      title: "یک فرایند مهندسی شفاف",

      steps: [
        {
          number: "۰۱",

          title: "شناخت",

          description: "بررسی نیازها، اهداف، چالش‌ها و شرایط فنی پروژه.",
        },

        {
          number: "۰۲",

          title: "تحلیل",

          description: "ارزیابی نیازهای فنی و انتخاب مناسب‌ترین رویکرد مهندسی.",
        },

        {
          number: "۰۳",

          title: "توسعه راهکار",

          description:
            "طراحی راهکارهای دقیق و عملی با توجه به عملکرد و قابلیت اجرا.",
        },

        {
          number: "۰۴",

          title: "اجرا و تحویل",

          description:
            "پشتیبانی از اجرای موفق پروژه با دقت، هماهنگی و نظارت حرفه‌ای.",
        },
      ],
    },

    cta: {
      title: "پروژه‌ای در ذهن دارید؟",

      description:
        "بیایید درباره نیازهای پروژه شما صحبت کنیم و بهترین راهکار مهندسی را پیدا کنیم.",

      button: "تماس با من",
    },
  },

  credentialsPage: {
    eyebrow: "مدارک و افتخارات",

    title: "تجربه‌ای مبتنی بر دانش و تخصص",

    description:
      "مجموعه‌ای از مدارک حرفه‌ای، گواهینامه‌ها، صلاحیت‌ها و افتخاراتی که نشان‌دهنده تجربه مهندسی و مسیر توسعه حرفه‌ای هستند.",

    filters: {
      all: "همه",
      certification: "گواهینامه‌ها",
      qualification: "صلاحیت‌ها",
      achievement: "دستاوردها",
      recognition: "تقدیرها",
    },

    stats: [
      {
        value: "+۱۰",
        label: "سال تجربه",
      },
      {
        value: "۱۲",
        label: "گواهینامه حرفه‌ای",
      },
      {
        value: "+۵۰",
        label: "پروژه",
      },
      {
        value: "۸",
        label: "افتخار و تقدیر",
      },
    ],

    items: [
      {
        id: "judiciary-expert-license",

        year: "۱۴۰۳",

        type: "پروانه",

        title: "پروانه کارشناس رسمی دادگستری — راه و ساختمان",

        issuer:
          "قوه قضاییه — مرکز وکلا، کارشناسان رسمی و مشاوران خانواده قوه قضاییه",

        description:
          "پروانه کارشناسی رسمی دادگستری در رشته راه و ساختمان، استان آذربایجان شرقی.",

        fullDescription:
          "این پروانه در ۱۵ بهمن ۱۴۰۳ صادر شده است و انجام کارشناسی را در چارچوب حدود صلاحیت مندرج در آن مجاز می‌کند.",

        image: "/images/credentials/judiciary-expert-license.jpg",
      },

      {
        id: "work-experience-letter",

        year: "۱۴۰۰",

        type: "سابقه کار",

        title: "گواهی سابقه کار",

        issuer: "شرکت مهندسین مشاور سقف‌گستر",

        description:
          "همکاری از تیر ۱۳۹۵ تا بهمن ۱۴۰۰ در سمت‌های مهندس ناظر، مهندس مجری، مهندس طراح و مسئول دفتر فنی در رشته مهندسی عمران–سازه.",

        fullDescription:
          "این گواهی در ۱۲ بهمن ۱۴۰۰ صادر شده و بازه‌ی ۱۲ تیر ۱۳۹۵ تا ۱۲ بهمن ۱۴۰۰ را پوشش می‌دهد. از پروژه‌های ذکرشده: طراحی و نظارت بر کمپ ماده ۱۶ سازمان بهزیستی کشور، نظارت بر فونداسیون کمپرسورهای نیروگاه سهند بناب، طراحی پارکینگ ماشین ایستگاه انتقال گاز مرند، و طراحی و نقشه‌برداری ۱۰۰۰ هکتاری شهرک صنعتی بعثت تبریز.",

        image: "/images/credentials/work-experience-letter.jpg",
      },

      {
        id: "nezam-training-courses",

        year: "۱۴۰۰",

        type: "گواهینامه",

        title: "دوره‌های آموزشی حرفه‌ای",

        issuer: "سازمان نظام مهندسی ساختمان استان آذربایجان شرقی",

        description:
          "گذراندن دوره‌های کارآموزی صلاحیت اجرا (۷۶ ساعت)، مبانی سلامت و ایمنی محیط زیست HSE (۸ ساعت) و وبینار نگاه حقوقی اخلاقی به وظایف طراحی، نظارت و اجرا (۳ ساعت).",

        fullDescription:
          "گواهی در ۱۲ بهمن ۱۴۰۰ صادر شده است. کارآموزی صلاحیت اجرا از ۱۴ دی تا ۴ اسفند ۱۳۹۹، دوره HSE از ۷ تا ۲۴ دی ۱۳۹۹ و وبینار در ۲۳ دی ۱۴۰۰ برگزار شده است.",

        image: "/images/credentials/nezam-training-courses.jpg",
      },

      {
        id: "safe-etabs-training",

        year: "۱۴۰۰",

        type: "گواهینامه",

        title: "آموزش پروژه‌محور نرم‌افزارهای SAFE و ETABS",

        issuer: "سازمان مدیریت و برنامه‌ریزی استان آذربایجان شرقی",

        description: "دوره‌ی ۲۵ ساعته با کسب امتیاز ۹۰ درصد.",

        fullDescription:
          "دوره در ۱۴ آذر ۱۴۰۰ به پایان رسید و گواهینامه در ۱۶ آذر ۱۴۰۰ صادر شد.",

        image: "/images/credentials/safe-etabs-training.jpg",
      },

      {
        id: "amirkabir-journal-paper",

        year: "۱۳۹۹",

        type: "مقاله",

        title:
          "بررسی آزمایشگاهی کنترل فرسایش در پایین‌دست سرریزهای پلکانی با استفاده از ساختار میکروسیلیس و نانو مواد",

        issuer: "نشریه مهندسی عمران امیرکبیر",

        description:
          "مقاله‌ی نشریه، دوره ۵۲، شماره ۴، صفحات ۸۲۷ تا ۸۴۰، با همکاری امیر قادری، رسول دانشفراز و فروغ اشکان.",

        fullDescription:
          "این پژوهش اثر افزودن رس، نانو مواد و میکروسیلیس به بستر پایین‌دست سرریزهای پلکانی را بر کنترل فرسایش بررسی می‌کند.",

        image: "/images/credentials/amirkabir-journal-paper.jpg",
      },

      {
        id: "abaqus-segment-paper",

        year: "",

        type: "مقاله",

        title:
          "تعیین مدل رفتاری سگمنت بتن مسلح با الیاف فولادی در نرم‌افزار المان محدود آباکوس",

        issuer: "مقاله پژوهشی",

        description:
          "مطالعه‌ی عددی استفاده از الیاف فولادی به‌جای آرماتور در سگمنت‌های بتنی پیش‌ساخته‌ی تونل.",

        fullDescription:
          "این مقاله سگمنت‌های تونل را تحت بار خمش سه‌نقطه‌ای در آباکوس شبیه‌سازی می‌کند. پروژه‌ی خط مترو شهر تورنتو مطالعه‌ی موردی است و از مدل خرابی بتن برای نمایش رفتار کششی و فشاری استفاده شده است.",

        image: "/images/credentials/abaqus-segment-paper.jpg",
      },

      {
        id: "masters-degree",

        year: "۱۳۹۸",

        type: "مدرک تحصیلی",

        title: "کارشناسی ارشد مهندسی عمران — سازه",

        issuer: "دانشگاه صنعتی سهند",

        description:
          "پایان تحصیلات در شهریور ۱۳۹۸؛ دانشنامه در آذر ۱۴۰۰ صادر شد.",

        fullDescription:
          "دانشنامه‌ی کارشناسی ارشد مهندسی عمران–سازه از دانشکده‌ی مهندسی عمران، صادرشده در ۱۳ آذر ۱۴۰۰. ترجمه‌ی رسمی انگلیسی آن نیز موجود است.",

        image: "/images/credentials/masters-degree-fa.jpg",
      },

      {
        id: "civil-congress-presentation",

        year: "۱۳۹۸",

        type: "دستاورد",

        title: "ارائه‌ی مقاله — یازدهمین کنگره‌ی ملی مهندسی عمران",

        issuer: "دانشگاه شیراز",

        description:
          "ارائه‌ی مقاله‌ای درباره‌ی بتن خودترمیم‌شونده‌ی حاوی میکروارگانیسم در ۱۰ و ۱۱ اردیبهشت ۱۳۹۸.",

        fullDescription:
          "گواهی ارائه‌ی مقاله‌ی «بررسی برخی از خواص مکانیکی بتن‌های خودترمیم‌شونده حاوی میکروارگانیسم» که توسط رضا زایرکعبه، علیرضا محمدجعفری صادقی، حسن افشین و راحله مجدانی تهیه شده است.",

        image: "/images/credentials/civil-congress-presentation.jpg",
      },

      {
        id: "civil-congress-paper",

        year: "۱۳۹۸",

        type: "مقاله",

        title:
          "بررسی برخی از خواص مکانیکی بتن‌های خودترمیم‌شونده حاوی میکروارگانیسم",

        issuer: "یازدهمین کنگره‌ی ملی مهندسی عمران، دانشگاه شیراز",

        description:
          "مقاله‌ی کنگره، با همکاری علیرضا محمدجعفری صادقی، حسن افشین و راحله مجدانی.",

        fullDescription:
          "این مقاله اثر باکتری Sporosarcina pasteurii را بر مقاومت فشاری، مقاومت خمشی و جذب انرژی ملات‌های سیمانی بررسی می‌کند.",

        image: "/images/credentials/civil-congress-paper.jpg",
      },

      {
        id: "bachelors-degree",

        year: "۱۳۹۵",

        type: "مدرک تحصیلی",

        title: "کارشناسی مهندسی عمران",

        issuer: "دانشگاه مراغه",

        description:
          "پایان تحصیلات در شهریور ۱۳۹۵؛ دانشنامه در آبان ۱۴۰۰ صادر شد.",

        fullDescription:
          "دانشنامه‌ی کارشناسی مهندسی عمران، با پایان تحصیلات در ۲۷ شهریور ۱۳۹۵ و صدور در ۲۳ آبان ۱۴۰۰. ترجمه‌ی رسمی انگلیسی آن نیز موجود است.",

        image: "/images/credentials/bachelors-degree-fa.jpg",
      },

      {
        id: "smaw-welding-certificate",

        year: "۱۳۹۵",

        type: "گواهینامه",

        title: "گواهینامه مهارت — جوشکار سازه‌های فولادی با فرایند SMAW",

        issuer: "سازمان آموزش فنی و حرفه‌ای استان آذربایجان شرقی",

        description: "دوره‌ی ۴۹۶ ساعته با نمره‌ی ۷۷ از ۱۰۰ (خوب).",

        fullDescription:
          "ارزشیابی مهارت در ۲۶ شهریور ۱۳۹۵ و صدور گواهینامه در ۱۴ مهر ۱۳۹۵ انجام شده است؛ اعتبار گواهینامه طبق استاندارد سازمان آموزش فنی و حرفه‌ای ۵ سال است.",

        image: "/images/credentials/smaw-welding-certificate.jpg",
      },

      {
        id: "lab-safety-workshop",

        year: "۱۳۹۵",

        type: "گواهینامه",

        title: "کارگاه آموزشی — ایمنی کار در آزمایشگاه‌های مهندسی عمران",

        issuer: "دانشگاه صنعتی سهند",

        description: "کارگاه آموزشی ۴ ساعته در ۲۴ آبان ۱۳۹۵.",

        fullDescription:
          "کارگاه در دانشگاه صنعتی سهند برگزار شد و گواهی آن در ۲۷ آبان ۱۳۹۵ با امضای مسئول ایمنی آزمایشگاه‌ها و مدرس کارگاه صادر شد.",

        image: "/images/credentials/lab-safety-workshop.jpg",
      },

      {
        id: "welding-inspection-certificate",

        year: "۱۳۹۴",

        type: "گواهینامه",

        title: "گواهینامه مهارت — بازرس چشمی قطعات جوشکاری‌شده",

        issuer: "سازمان آموزش فنی و حرفه‌ای استان آذربایجان شرقی",

        description: "دوره‌ی ۲۱۰ ساعته با نمره‌ی ۷۳ از ۱۰۰ (خوب).",

        fullDescription:
          "ارزشیابی مهارت در ۱۳ شهریور ۱۳۹۴ و صدور گواهینامه در ۲۵ مهر ۱۳۹۴ انجام شده است؛ اعتبار گواهینامه طبق استاندارد سازمان آموزش فنی و حرفه‌ای ۵ سال است.",

        image: "/images/credentials/welding-inspection-certificate.jpg",
      },

      {
        id: "concrete-conference-plaque",

        year: "۱۳۹۳",

        type: "تقدیر",

        title: "لوح سپاس و تقدیر — مسابقات همایش بتن و زلزله",

        issuer: "گروه مهندسی عمران، دانشگاه مراغه",

        description:
          "تقدیر از کسب مقام دوم مسابقه‌ی CUBE و مقام سوم مسابقه‌ی EPD.",

        fullDescription:
          "لوح در اسفند ۱۳۹۳ با امضای دکتر بابک علی‌نژاد، مدیر گروه مهندسی عمران، برای دستاوردهای هفدهمین همایش سالیانه‌ی بتن و زلزله صادر شده است.",

        image: "/images/credentials/concrete-conference-plaque.jpg",
      },

      {
        id: "autocad-certificate",

        year: "۱۳۹۳",

        type: "گواهینامه",

        title: "گواهینامه پایان دوره‌ی AutoCAD I",

        issuer: "Tehran Institute of Technology",

        description: "دوره‌ی ۶۰ ساعته با نمره‌ی ۸۲ از ۱۰۰.",

        fullDescription:
          "دوره در ۱۷ اردیبهشت ۱۳۹۳ به پایان رسید و گواهینامه در ۲۱ بهمن ۱۳۹۳ صادر شد.",

        image: "/images/credentials/autocad-certificate.jpg",
      },

      {
        id: "concrete-cube-second-place",

        year: "۱۳۹۳",

        type: "دستاورد",

        title: "مقام دوم — مسابقه‌ی CUBE",

        issuer: "شاخه‌ی ایران موسسه‌ی بین‌المللی بتن (ACI) — مرکز تحقیقات بتن",

        description:
          "کسب مقام دوم مسابقه‌ی مکعب بتنی هدفمند (CUBE) توسط تیم دانشجویی دانشگاه مراغه.",

        fullDescription:
          "اعطاشده در هفدهمین همایش سالیانه‌ی بتن و زلزله، ۲۴ و ۲۵ آذر ۱۳۹۳، به تیم دانشگاه مراغه که رضا زایرکعبه از اعضای آن بود. اساتید راهنما: دکتر بابک علی‌نژاد و مهندس امین‌اله حسامی.",

        image: "/images/credentials/concrete-cube-second-place.jpg",
      },

      {
        id: "concrete-epd-third-place",

        year: "۱۳۹۳",

        type: "دستاورد",

        title: "مقام سوم — مسابقه‌ی قاب محافظ تخم‌مرغ (EPD)",

        issuer: "شاخه‌ی ایران موسسه‌ی بین‌المللی بتن (ACI) — مرکز تحقیقات بتن",

        description:
          "کسب مقام سوم مسابقه‌ی قاب محافظ تخم‌مرغ (EPD) توسط تیم دانشجویی دانشگاه مراغه.",

        fullDescription:
          "اعطاشده در هفدهمین همایش سالیانه‌ی بتن و زلزله، ۲۴ و ۲۵ آذر ۱۳۹۳، به تیم دانشگاه مراغه که رضا زایرکعبه از اعضای آن بود.",

        image: "/images/credentials/concrete-epd-third-place.jpg",
      },

      {
        id: "movement-festival-4-certificate",

        year: "۱۳۹۳",

        type: "شرکت",

        title: "گواهی شرکت در چهارمین جشنواره‌ی دانشگاهی حرکت",

        issuer: "دانشگاه مراغه",

        description:
          "شرکت به‌عنوان عضو انجمن علمی دانشجویی مهندسی عمران در بخش نمایشگاهی جشنواره.",

        fullDescription:
          "جشنواره‌ی ویژه‌ی انجمن‌های علمی دانشجویی سه روز، از ۲۶ تا ۲۸ مهر ۱۳۹۳، برگزار شد و گواهی در ۳۰ مهر ۱۳۹۳ صادر شده است.",

        image: "/images/credentials/movement-festival-4-certificate.jpg",
      },

      {
        id: "movement-festival-4-letter",

        year: "۱۳۹۳",

        type: "تقدیر",

        title: " تقدیر نامه — چهارمین جشنواره‌ی دانشگاهی حرکت",

        issuer: "دانشگاه مراغه",

        description:
          "نامه‌ای خطاب به انجمن علمی مهندسی عمران برای تجلیل از برگزیده‌شدن در بخش غرفه‌ی جشنواره.",

        fullDescription:
          "به تاریخ ۳۰ مهر ۱۳۹۳ و با امضای دکتر صالح شهابی‌وند، سرپرست دانشگاه مراغه، و معاون فرهنگی و اجتماعی.",

        image: "/images/credentials/movement-festival-4-letter.jpg",
      },

      {
        id: "movement-festival-3-certificate",

        year: "۱۳۹۲",

        type: "شرکت",

        title: "گواهی شرکت در سومین جشنواره‌ی دانشگاهی حرکت",

        issuer: "دانشگاه مراغه",

        description:
          "شرکت به‌عنوان عضو انجمن علمی دانشجویی مهندسی عمران در بخش نمایشگاهی جشنواره.",

        fullDescription:
          "جشنواره‌ی سه‌روزه از ۱۱ تا ۱۳ آبان ۱۳۹۲ برگزار شد و گواهی در ۱۳ آبان ۱۳۹۲ صادر شده است.",

        image: "/images/credentials/movement-festival-3-certificate.jpg",
      },

      {
        id: "icdl-certificate",

        year: "۱۳۹۱",

        type: "گواهینامه",

        title: "گواهینامه مهارت — رایانه‌کار ICDL درجه ۲",

        issuer: "سازمان آموزش فنی و حرفه‌ای استان آذربایجان شرقی",

        description: "دوره‌ی ۳۲ ساعته با نمره‌ی ۸۳ از ۱۰۰ (خیلی خوب).",

        fullDescription:
          "ارزشیابی مهارت در ۱۷ شهریور ۱۳۹۱ و صدور گواهینامه در ۱۱ دی ۱۳۹۱ انجام شده است؛ اعتبار گواهینامه طبق استاندارد سازمان آموزش فنی و حرفه‌ای ۵ سال است.",

        image: "/images/credentials/icdl-certificate.jpg",
      },
    ],
  },
} as const;
