export interface Translation {
  nav: {
    features: string;
    howItWorks: string;
    contact: string;
    getStarted: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trial: string;
    noHardware: string;
    support: string;
  };
  stats: {
    schools: string;
    children: string;
    cameras: string;
    uptime: string;
  };
  features: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  cta: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    noCredit: string;
    freeTrial: string;
    cancel: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    t1: string;
    t2: string;
    t3: string;
    role1: string;
    role2: string;
    role3: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    callUs: string;
    emailUs: string;
    visitUs: string;
    formTitle: string;
    firstName: string;
    lastName: string;
    schoolEmail: string;
    phone: string;
    schoolName: string;
    send: string;
    phoneValue: string;
    emailValue: string;
    visitValue: string;
  };
  footer: {
    description: string;
    product: string;
    company: string;
    legal: string;
    features: string;
    pricing: string;
    demo: string;
    faq: string;
    about: string;
    blog: string;
    careers: string;
    contact: string;
    privacy: string;
    terms: string;
    security: string;
    copyright: string;
  };
  featureCards: string[];
}

export type LanguageCode = "en" | "ne";

export const translations: Record<LanguageCode, Translation> = {
  en: {
    nav: {
      features: "Features",
      howItWorks: "How It Works",
      contact: "Contact",
      getStarted: "Get Started",
    },
    hero: {
      badge: "Trusted by 50+ Schools in Nepal",
      title: "Complete",
      titleHighlight: "Child Monitoring",
      subtitle:
        "From live CCTV streaming to GPS bus tracking, meal updates to parent-teacher chat — KidGuard gives you everything you need to know your child is safe, happy, and thriving at school.",
      ctaPrimary: "Schedule a Demo",
      ctaSecondary: "Watch Overview",
      trial: "Free 14-day trial",
      noHardware: "No hardware needed",
      support: "24/7 Support",
    },
    stats: {
      schools: "Schools Trust Us",
      children: "Children Protected",
      cameras: "Cameras Monitored",
      uptime: "Uptime Guarantee",
    },
    features: {
      badge: "Everything You Need",
      title: "15 Powerful Features for",
      titleHighlight: "Complete Peace of Mind",
      subtitle:
        "From the moment your child leaves home to the time they return — stay connected, informed, and reassured with KidGuard.",
    },
    howItWorks: {
      badge: "Simple Setup",
      title: "Get Started in",
      titleHighlight: "3 Easy Steps",
      subtitle:
        "No complicated installations. No expensive hardware upgrades. Just simple, effective child monitoring.",
      step1Title: "Install Cameras",
      step1Desc:
        "Set up our compact cameras in classrooms, playgrounds, and entrances. Wireless and easy to mount — works with your existing setup.",
      step2Title: "Connect & Configure",
      step2Desc:
        "Our team helps you connect cameras, set up bus GPS tracking, and configure notifications. Typically takes less than a day.",
      step3Title: "Parents Go Live",
      step3Desc:
        "Parents download the app, get instant access to live CCTV, receive real-time alerts, and start communicating with teachers.",
    },
    cta: {
      title: "Ready to Transform Your School's",
      titleHighlight: "Safety & Communication",
      subtitle:
        "Join 50+ schools in Nepal already using KidGuard to keep children safe, parents informed, and teachers connected.",
      ctaPrimary: "Start Free Trial",
      ctaSecondary: "Talk to Sales",
      noCredit: "No credit card required",
      freeTrial: "14-day free trial",
      cancel: "Cancel anytime",
    },
    testimonials: {
      badge: "Testimonials",
      title: "Trusted by School Leaders",
      subtitle:
        "Hear from principals and parents who have transformed their school experience with KidGuard.",
      t1: "KidGuard has completely changed how we communicate with parents. The live CCTV and daily updates have built incredible trust with our community.",
      t2: "As a working parent, knowing I can check the live feed and get instant notifications about my daughter's day gives me true peace of mind.",
      t3: "The bus GPS tracking and meal updates are game-changers. Our parents love the transparency, and our teachers love how easy the system is to use.",
      role1: "Principal, Sunshine Montessori",
      role2: "Parent of 2 Montessori Kids",
      role3: "Director, Little Steps Academy",
    },
    contact: {
      badge: "Get In Touch",
      title: "Ready to See KidGuard in Action?",
      subtitle:
        "Schedule a free demo and discover how KidGuard can transform safety and communication at your school.",
      callUs: "Call Us",
      emailUs: "Email Us",
      visitUs: "Visit Us",
      formTitle: "Request a Demo",
      firstName: "First Name",
      lastName: "Last Name",
      schoolEmail: "School Email",
      phone: "Phone Number",
      schoolName: "School Name",
      send: "Send Request",
      phoneValue: "+977-1-4XXXXXX",
      emailValue: "hello@kidguard.com.np",
      visitValue: "Kathmandu, Nepal",
    },
    footer: {
      description:
        "Nepal's most trusted child monitoring and school safety platform. Keeping children safe, parents informed, and schools connected.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      features: "Features",
      pricing: "Pricing",
      demo: "Demo",
      faq: "FAQ",
      about: "About Us",
      blog: "Blog",
      careers: "Careers",
      contact: "Contact",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      security: "Data Security",
      copyright: "KidGuard. All rights reserved.",
    },
    featureCards: [
      "Watch classroom cameras live from your phone. Coverage includes classrooms, playgrounds, sleeping rooms, and school gates — so you always know your child is safe.",
      "One dedicated app for live CCTV, notifications, attendance, transport tracking, school notices, and teacher communication — everything you need in one place.",
      "Instant push notifications when your child enters or leaves school. Know exactly when they arrived safely and on time.",
      "Real-time alerts when your child enters or exits classrooms, school gates, or buses. Extra security for extra peace of mind.",
      "Built-in messaging with text and voice messages. Discuss progress, behavior, or updates directly with your child's teacher.",
      "Teachers share daily updates about drawing, reading, dancing, games, and outdoor activities. Stay connected to your child's learning journey.",
      "Receive photos and short videos of your child participating in activities, celebrations, and events. Build trust through daily visual updates.",
      "Know if your child ate lunch properly, partially, or skipped meals. Essential for younger Montessori children and picky eaters.",
      "For daycare and lower Montessori levels — teachers record nap duration and sleeping behavior so you know your child rested well.",
      "Track the live location of your child's school bus or van in real time. See estimated arrival times for pickup and drop-off.",
      "Get alerts when the school vehicle is near your location. Reduce waiting time and improve child transport safety.",
      "Teachers record health updates — fever, injuries, allergies, medicine intake, or unusual behavior. Always stay informed about your child's wellbeing.",
      "Schools send instant notices about holidays, events, meetings, fees, or emergencies directly to all parents through the app.",
      "Full support for English & Nepali (नेपाली). Every parent and staff member can use the system in their preferred language.",
      "Administrators receive instant alerts if any CCTV camera disconnects, loses power, or stops recording — ensuring continuous monitoring.",
    ],
  },
  ne: {
    nav: {
      features: "सुविधाहरू",
      howItWorks: "यसले कसरी काम गर्छ",
      contact: "सम्पर्क",
      getStarted: "सुरु गर्नुहोस्",
    },
    hero: {
      badge: "नेपालका ५०+ विद्यालयहरूद्वारा विश्वस्त",
      title: "पूर्ण",
      titleHighlight: "बाल अनुगमन",
      subtitle:
        "लाइभ CCTV स्ट्रिमिङदेखि GPS बस ट्र्याकिङ, खाना अपडेटदेखि अभिभावक-शिक्षक च्याटसम्म — KidGuard ले तपाईंलाई आफ्नो बच्चा विद्यालयमा सुरक्षित, खुसी र राम्रोसँग रहेको जान्न आवश्यक सबै कुरा दिन्छ।",
      ctaPrimary: "डेमोको लागि समय तय गर्नुहोस्",
      ctaSecondary: "सिंहावलोकन हेर्नुहोस्",
      trial: "१४-दिनको नि:शुल्क परीक्षण",
      noHardware: "हार्डवेयर आवश्यक छैन",
      support: "२४/७ सहायता",
    },
    stats: {
      schools: "विद्यालयहरूले विश्वास गरेका",
      children: "बालबालिका सुरक्षित",
      cameras: "क्यामरा निगरानी",
      uptime: "अपटाइम ग्यारेन्टी",
    },
    features: {
      badge: "तपाईंलाई आवश्यक सबै कुरा",
      title: "१५ शक्तिशाली सुविधाहरू",
      titleHighlight: "पूर्ण मानसिक शान्तिको लागि",
      subtitle:
        "तपाईंको बच्चा घरबाट निस्कने क्षणदेखि फर्किने समयसम्म — KidGuard सँग जोडिएर, जानकारी र आश्वस्त रहनुहोस्।",
    },
    howItWorks: {
      badge: "सरल सेटअप",
      title: "सुरु गर्नुहोस्",
      titleHighlight: "३ सजिलो चरणहरूमा",
      subtitle:
        "कुनै जटिल स्थापना छैन। कुनै महँगो हार्डवेयर अपग्रेड छैन। केवल सरल, प्रभावकारी बाल अनुगमन।",
      step1Title: "क्यामराहरू स्थापना गर्नुहोस्",
      step1Desc:
        "कक्षाकोठा, खेल मैदान र प्रवेशद्वारहरूमा हाम्रा कम्प्याक्ट क्यामराहरू राख्नुहोस्। वायरलेस र सजिलै माउन्ट गर्न मिल्ने — तपाईंको अवस्थित सेटअपसँग काम गर्छ।",
      step2Title: "जडान र कन्फिगर गर्नुहोस्",
      step2Desc:
        "हाम्रो टोलीले क्यामराहरू जडान गर्न, बस GPS ट्र्याकिङ सेट अप गर्न र सूचनाहरू कन्फिगर गर्न मद्दत गर्छ। सामान्यतया एक दिनभन्दा कम समय लाग्छ।",
      step3Title: "अभिभावकहरू लाइभ हुन्छन्",
      step3Desc:
        "अभिभावकहरूले एप डाउनलोड गर्छन्, लाइभ CCTV मा तत्काल पहुँच पाउँछन्, वास्तविक-समय सतर्कताहरू प्राप्त गर्छन् र शिक्षकहरूसँग कुराकानी सुरु गर्छन्।",
    },
    cta: {
      title: "तपाईंको विद्यालयको",
      titleHighlight: "सुरक्षा र सञ्चार",
      subtitle:
        "बालबालिकालाई सुरक्षित, अभिभावकलाई जानकार र शिक्षकलाई जोड्न KidGuard प्रयोग गरिरहेका नेपालका ५०+ विद्यालयहरूमा सामेल हुनुहोस्।",
      ctaPrimary: "नि:शुल्क परीक्षण सुरु गर्नुहोस्",
      ctaSecondary: "बिक्रीसँग कुरा गर्नुहोस्",
      noCredit: "क्रेडिट कार्ड आवश्यक छैन",
      freeTrial: "१४-दिनको नि:शुल्क परीक्षण",
      cancel: "जुनसुकै समयमा रद्द गर्नुहोस्",
    },
    testimonials: {
      badge: "प्रशंसापत्र",
      title: "विद्यालय नेताहरूद्वारा विश्वस्त",
      subtitle:
        "KidGuard सँग आफ्नो विद्यालयको अनुभव परिवर्तन गरेका प्रधानाध्यापक र अभिभावकहरूबाट सुन्नुहोस्।",
      t1: "KidGuard ले अभिभावकहरूसँग हाम्रो सञ्चार पूर्ण रूपमा परिवर्तन गरेको छ। लाइभ CCTV र दैनिक अपडेटहरूले हाम्रो समुदायसँग अविश्वसनीय विश्वास स्थापित गरेको छ।",
      t2: "काम गर्ने अभिभावकको रूपमा, म मेरी छोरीको दिनको बारेमा लाइभ फिड जाँच गर्न र तत्काल सूचनाहरू प्राप्त गर्न सक्छु भन्ने थाहा पाउँदा साँचो मानसिक शान्ति मिल्छ।",
      t3: "बस GPS ट्र्याकिङ र खाना अपडेटहरू खेल-परिवर्तक हुन्। हाम्रा अभिभावकहरूले पारदर्शिता मन पराउँछन्, र हाम्रा शिक्षकहरूले प्रणाली प्रयोग गर्न कति सजिलो छ भनेर मन पराउँछन्।",
      role1: "प्रिन्सिपल, सनशाइन मन्टेसरी",
      role2: "२ मन्टेसरी बच्चाका अभिभावक",
      role3: "निर्देशक, लिटल स्टेप्स एकेडेमी",
    },
    contact: {
      badge: "सम्पर्क गर्नुहोस्",
      title: "KidGuard लाई कार्यमा हेर्न तयार हुनुहुन्छ?",
      subtitle:
        "नि:शुल्क डेमोको लागि समय तय गर्नुहोस् र कसरी KidGuard ले तपाईंको विद्यालयमा सुरक्षा र सञ्चार परिवर्तन गर्न सक्छ पत्ता लगाउनुहोस्।",
      callUs: "फोन गर्नुहोस्",
      emailUs: "इमेल गर्नुहोस्",
      visitUs: "भेट्नुहोस्",
      formTitle: "डेमो अनुरोध गर्नुहोस्",
      firstName: "पहिलो नाम",
      lastName: "थर",
      schoolEmail: "विद्यालय इमेल",
      phone: "फोन नम्बर",
      schoolName: "विद्यालयको नाम",
      send: "अनुरोध पठाउनुहोस्",
      phoneValue: "+९७७-१-४XXXXXX",
      emailValue: "hello@kidguard.com.np",
      visitValue: "काठमाडौं, नेपाल",
    },
    footer: {
      description:
        "नेपालको सबैभन्दा विश्वसनीय बाल अनुगमन र विद्यालय सुरक्षा प्लेटफर्म। बालबालिकालाई सुरक्षित, अभिभावकलाई जानकार र विद्यालयलाई जोडिराख्ने।",
      product: "उत्पादन",
      company: "कम्पनी",
      legal: "कानुनी",
      features: "सुविधाहरू",
      pricing: "मूल्य निर्धारण",
      demo: "डेमो",
      faq: "सोधिने प्रश्नहरू",
      about: "हाम्रो बारेमा",
      blog: "ब्लग",
      careers: "करियर",
      contact: "सम्पर्क",
      privacy: "गोपनीयता नीति",
      terms: "सेवाका सर्तहरू",
      security: "डेटा सुरक्षा",
      copyright: "KidGuard। सर्वाधिकार सुरक्षित।",
    },
    featureCards: [
      "कक्षाकोठा, खेल मैदान, सुत्ने कोठा र विद्यालय गेटहरूको लाइभ CCTV तपाईंको फोनबाट हेर्नुहोस्।",
      "लाइभ CCTV, सूचनाहरू, उपस्थिति, यातायात ट्र्याकिङ, विद्यालय सूचना र शिक्षक सञ्चारको लागि एक समर्पित एप — सबै एकै ठाउँमा।",
      "तपाईंको बच्चा विद्यालय प्रवेश वा बाहिर निस्कँदा तत्काल पुश सूचनाहरू।",
      "तपाईंको बच्चा कक्षाकोठा, विद्यालय गेट वा बसमा प्रवेश वा बाहिर निस्कँदा वास्तविक-समय सतर्कताहरू।",
      "पाठ र भ्वाइस सन्देशहरूसहित निर्मित सन्देश प्रणाली। आफ्नो बच्चाको शिक्षकसँग प्रत्यक्ष कुराकानी गर्नुहोस्।",
      "शिक्षकहरूले चित्रकला, पढाइ, नाच, खेल र बाहिरी गतिविधिहरूको बारेमा दैनिक अपडेटहरू साझा गर्छन्।",
      "गतिविधिहरू, उत्सवहरू र कार्यक्रमहरूमा भाग लिइरहेको तपाईंको बच्चाको फोटो र छोटो भिडियोहरू प्राप्त गर्नुहोस्।",
      "तपाईंको बच्चाले मध्याह्नको खाना राम्रोसँग खायो, आंशिक खायो वा छोड्यो भनेर जान्नुहोस्।",
      "डेकेयर र तल्लो मन्टेसरी स्तरहरूको लागि — शिक्षकहरूले झ्यापको अवधि र सुत्ने व्यवहार रेकर्ड गर्छन्।",
      "तपाईंको बच्चाको स्कूल बस वा भ्यानको लाइभ स्थान वास्तविक समयमा ट्र्याक गर्नुहोस्।",
      "विद्यालय सवारी तपाईंको स्थान नजिक हुँदा सतर्कताहरू प्राप्त गर्नुहोस्।",
      "शिक्षकहरूले ज्वरो, चोटपटक, एलर्जी, औषधि सेवन वा असामान्य व्यवहारको स्वास्थ्य अपडेटहरू रेकर्ड गर्छन्।",
      "विद्यालयहरूले बिदा, कार्यक्रम, बैठक, शुल्क वा आपतकालिन बारेमा तत्काल सूचनाहरू पठाउँछन्।",
      "अंग्रेजी र नेपाली (नेपाली) को लागि पूर्ण समर्थन। प्रत्येक अभिभावक र कर्मचारीले आफ्नो मनपर्ने भाषामा प्रणाली प्रयोग गर्न सक्छन्।",
      "प्रशासकहरूले कुनै पनि CCTV क्यामरा विच्छेद, पावर गुमाए वा रेकर्डिङ बन्द गरेमा तत्काल सतर्कताहरू प्राप्त गर्छन्।",
    ],
  },
};

export const featureTitles: Record<LanguageCode, string[]> = {
  en: [
    "Live CCTV Streaming",
    "Parent Mobile App",
    "Child Attendance Notifications",
    "Entry & Exit Alerts",
    "Parent-Teacher Chat",
    "Daily Activity Updates",
    "Photo & Video Sharing",
    "Meal Tracking Updates",
    "Sleep/Nap Tracking",
    "School Bus GPS Tracking",
    "Bus Arrival Notifications",
    "Child Health Monitoring",
    "School Announcements & Notices",
    "Multi-Language Support",
    "Camera Offline Alerts",
  ],
  ne: [
    "लाइभ CCTV स्ट्रिमिङ",
    "अभिभावक मोबाइल एप",
    "बाल उपस्थिति सूचनाहरू",
    "प्रवेश र बहिर्गमन सतर्कताहरू",
    "अभिभावक-शिक्षक च्याट",
    "दैनिक गतिविधि अपडेटहरू",
    "फोटो र भिडियो साझेदारी",
    "खाना ट्र्याकिङ अपडेटहरू",
    "निद्रा/झ्याप ट्र्याकिङ",
    "स्कूल बस GPS ट्र्याकिङ",
    "बस आगमन सूचनाहरू",
    "बाल स्वास्थ्य निगरानी",
    "विद्यालय घोषणा र सूचनाहरू",
    "बहु-भाषा समर्थन",
    "क्यामरा अफलाइन सतर्कताहरू",
  ],
};

export const names: Record<LanguageCode, string[]> = {
  en: ["Sarita Sharma", "Rajesh Adhikari", "Anita Gurung"],
  ne: ["सरिता शर्मा", "राजेश अधिकारी", "अनिता गुरुङ"],
};
