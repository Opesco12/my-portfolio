import type { Project } from "./types/project";

export const myProjects: Project[] = [
  {
    slug: "pathway-asset-management-web-app",
    title: "Pathway Asset Management Web & App",
    subtitle: "A digital asset management platform for web and mobile.",
    description:
      "Pathway Asset Management is a digital platform for investors to access and manage their asset portfolio online. It opens with a login flow into investment services from a Securities and Exchange Commission–regulated firm in Nigeria, and includes embedded chat guidance and compliance notices to help users sign in with confidence. In addition to the web portal, the project includes a companion mobile app built with Expo, launched on both the Google Play Store and Apple App Store.",
    cardCover: "/projects/pathway-mobile.webp",
    images: [
      "/projects/pathway-mobile.webp",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/Screenshot%202026-09-27%20at%2017.38.36.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/Screenshot%202026-09-27%20at%2000.01.37.png",
    ],
    technologies: ["typescript", "react", "react-native", "expo"],
    stores: ["app-store", "google-play"],
    featured: true,
  },
  {
    slug: "utlam-mobile",
    title: "UTLAM Mobile",
    subtitle: "An investment and wallet app for UTL Asset Management.",
    description:
      "UTLAM Mobile lets investors with UTL Asset Management invest, fund a wallet, track their portfolio and review transaction history from their phone, on iOS and Android. The app is built with React Native and Expo, backed by a Node.js and Express service that adds QoreID identity verification to customer onboarding. It also has OneSignal push notifications and an accompanying web application, and ships through Expo EAS builds, App Store releases and over-the-air updates.",
    cardCover: "/projects/utlam-mobile.webp",
    images: [
      "/projects/utlam-mobile.webp",
      "/projects/utlam-mobile-invest-profile.webp",
      "/projects/utlam-mobile-login.webp",
    ],
    technologies: [
      "typescript",
      "react-native",
      "expo",
      "react",
      "node",
      "express",
      "onesignal",
    ],
    stores: ["app-store", "google-play"],
    mobileApp: true,
    featured: true,
    caseStudy: {
      category: "Mobile and web application",
      role: "Mobile development, KYC integration and release management",
      overview:
        "UTL Asset Management needed its investment products on investors’ phones. UTLAM Mobile brings investing, wallet funding, portfolio tracking and transaction history into one iOS and Android app, with a web application alongside it.",
      outcome:
        "Investors can sign up, verify their identity and manage their investments from their phone, while new releases reach them through the app stores and over-the-air updates.",
      features: [
        "Investment products and portfolio tracking",
        "Wallet funding and transaction history",
        "QoreID identity verification during onboarding, through a Node.js and Express service",
        "Push notifications with OneSignal",
        "Builds, App Store releases and over-the-air updates with Expo EAS",
      ],
    },
  },
  {
    slug: "orchard",
    title: "Orchard",
    subtitle: "A wallet and investment app from Plethora Technologies.",
    description:
      "Orchard is a mobile app for iOS and Android, built at Plethora Technologies, that brings a wallet and investing together. Users fund their wallet from a dedicated account number, send money, invest, track their portfolio and browse featured opportunities such as commercial papers. It is built with React Native and Expo, with push notifications through OneSignal.",
    status: "Coming soon",
    cardImage: "/projects/orchard-phone.webp",
    images: ["/projects/orchard.webp"],
    technologies: ["typescript", "react-native", "expo", "onesignal"],
    mobileApp: true,
    featured: true,
    caseStudy: {
      category: "Mobile application",
      role: "Mobile development with React Native and Expo",
      overview:
        "Orchard puts a wallet and investments in one place. From the home screen, users can add or send money, move into investments, check their portfolio and transactions, and pick from featured opportunities.",
      outcome:
        "Orchard is in development and will launch on the App Store and Google Play.",
      features: [
        "Wallet funding from a dedicated account number, and sending money",
        "Investment products and portfolio tracking",
        "Featured opportunities, such as commercial papers from partner firms",
        "Referral invites and story-style updates on the home screen",
        "Transaction history",
        "Push notifications with OneSignal",
      ],
    },
  },
  {
    slug: "yonmis-gloss",
    title: "Yonmi’s Gloss",
    subtitle: "An e-commerce platform for beauty products.",
    description:
      "An e-commerce platform built for a lip gloss brand, letting customers browse product listings, read descriptions and customer reviews, and purchase products. It also includes an in-built admin dashboard that serves as a content management system so the client can manage products, orders, and customers.",
    images: [
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/yonmi_1.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/yonmi_2.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/yonmi.png",
    ],
    technologies: ["typescript", "react", "tailwind", "firebase"],
    featured: true,
    caseStudy: {
      category: "E-commerce web application",
      role: "Frontend development and Firebase integration",
      overview:
        "Yonmi’s Gloss is an e-commerce storefront built for a lip gloss brand. It brings product discovery, detailed product information, customer reviews, and purchasing into one site, while giving the business a private dashboard for day-to-day management.",
      outcome:
        "A single system that supports both sides of the business: a direct shopping flow for customers and a straightforward management workflow for the brand.",
      features: [
        "Browsable product catalogue",
        "Detailed product pages and customer reviews",
        "Customer purchasing flow",
        "Private administration dashboard",
        "Product, order, and customer management",
      ],
    },
  },
  {
    slug: "cissa-app",
    title: "CISSA App",
    subtitle:
      "A digital handbook built for the Faculty of Communication and Information Sciences, University of Ilorin.",
    description:
      "Built with React Native using the Expo managed workflow, this app serves as a digital handbook for freshmen in the Faculty of Communication and Information Sciences at the University of Ilorin, Ilorin, Kwara State. It also features a map that students can use to navigate around campus.",
    images: [
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/cissa_1.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/cissa.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/cissa_2.png",
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/cissa_3.png",
    ],
    technologies: ["typescript", "react native", "expo", "google-maps"],
    expoUrl:
      "https://expo.dev/preview/update?message=add+unilorin+logo&updateRuntimeVersion=1.0.0&createdAt=2025-08-06T15%3A14%3A06.016Z&slug=CISSA&projectId=78caa94b-cbe4-4587-ae49-e9854764d342&group=b32bceef-b51a-434a-b046-ce68539d6fdf",
    url: "https://expo.dev/preview/update?message=add+unilorin+logo&updateRuntimeVersion=1.0.0&createdAt=2025-08-06T15%3A14%3A06.016Z&slug=CISSA&projectId=78caa94b-cbe4-4587-ae49-e9854764d342&group=b32bceef-b51a-434a-b046-ce68539d6fdf",
    mobileApp: true,
  },
  {
    slug: "ethikavest-investment-dashboard",
    title: "Ethikavest Investment Dashboard",
    subtitle: "A halal investment dashboard.",
    description:
      "Ethikavest is a Sharia-compliant investment dashboard for managing ethical savings, investments, and charitable giving. It opens with a sign-in flow built for Muslim investors and provides direct access to account tools and compliant investment options to support ethical wealth growth.",
    images: [
      "https://cdn.byteship.cloud/f/p_BsXtyz2w/Screenshot%202026-09-27%20at%2000.07.53.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/ethikavest_2.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/ethikavest_3.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/ethikavest_1.png",
    ],
    technologies: ["typescript", "react native", "expo", "postman"],
  },
  {
    slug: "swifty-ng-landing-page",
    title: "Swifty.ng Landing Page",
    subtitle: "A landing page for a fintech startup.",
    description:
      "A landing page for a fintech startup called Swifty.ng. It presents information about the company and its services and guides visitors to sign up for the platform.",
    images: [
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/swifty.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/swifty_1.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/swifty_2.png",
    ],
    technologies: ["typescript", "react", "tailwind"],
  },
  {
    slug: "reliance-asset-management-web-app",
    title: "Reliance Asset Management Web & App",
    subtitle:
      "An investor portal and companion mobile app for Reliance Asset Management.",
    description:
      "Reliance Asset Management is a digital platform for investors to access and manage their asset portfolio online. It provides a login gateway into investment services from a Securities and Exchange Commission–regulated firm in Nigeria, with embedded chat guidance and compliance notices to help users sign in with confidence. The project also includes a companion mobile app built with Expo, delivering both web and mobile access for investors.",
    images: ["https://cdn.byteship.cloud/f/p_BsXtyz2w/reliance.png"],
    technologies: ["typescript", "react", "react-native", "expo", "postman"],
  },
  {
    slug: "campus-buddy",
    title: "Campus Buddy",
    subtitle: "A personal finance management app.",
    description:
      "Built with React Native using the Expo managed workflow, this personal finance management app helps users, especially students, manage their expenses and income. It includes budgeting, savings, income tracking, and expense tracking.",
    images: [
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/campus.png",
      "https://bgupucqvtivewmygbhum.supabase.co/storage/v1/object/public/images/campus_2.png",
    ],
    technologies: ["typescript", "react-native", "expo", "reanimated"],
    expoUrl:
      "https://expo.dev/preview/update?message=used+asyncstorage+instead+of+firebase&updateRuntimeVersion=1.0.0&createdAt=2025-08-08T17%3A15%3A36.021Z&slug=exp&projectId=9ce01154-0b66-4486-bbc2-58150a87043b&group=e6382dc4-0f13-4754-8bab-62fec49daa64",
    url: "https://expo.dev/preview/update?message=used+asyncstorage+instead+of+firebase&updateRuntimeVersion=1.0.0&createdAt=2025-08-08T17%3A15%3A36.021Z&slug=exp&projectId=9ce01154-0b66-4486-bbc2-58150a87043b&group=e6382dc4-0f13-4754-8bab-62fec49daa64",
    mobileApp: true,
  },
];
