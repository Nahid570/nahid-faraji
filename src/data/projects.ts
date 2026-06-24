export type Project = {
  slug: string;
  title: string;
  summary: string;
  client: string;
  role: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  outcomes: string[];
  stack: string[];
  links: {
    appStore?: string;
    playStore?: string;
    website?: string;
    github?: string;
  };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "insumama",
    title: "InsuMama",
    summary:
      "Production insurance app for Green Delta Insurance — instant quotes, NID verification, policy purchase, and one-tap renewal. 10K+ downloads on Google Play.",
    client: "Green Delta Insurance Company Limited",
    role: "Mobile Full Stack Engineer",
    problem:
      "Insurance in Bangladesh was still largely offline — customers had to visit branches, fill paper forms, and wait days for quotations. Green Delta needed a mobile-first platform to digitize the full insurance lifecycle: from quote to purchase, payment, renewal, and ongoing policy management.",
    solution:
      "InsuMama is an AI-based mobile application — the first of its kind in Bangladesh's non-life insurance segment — that gives customers access to motor, health, travel, personal accident, and women's insurance products from a single app. Users can sign up, verify identity, get instant quotations, pay premiums online, and manage all policies without visiting a branch.",
    features: [
      "Free instant insurance quotations across multiple product lines",
      "NID verification and secure user onboarding",
      "Scan Vehicle Digital Registration Certificate for motor quotes (exclusive feature)",
      "One-tap policy renewal with automated reminders",
      "Policy dashboard — monitor active policies, billing, and payment status",
      "Push notifications for expiring, expired, and pending-payment policies",
      "In-app notification preferences and campaign updates",
      "Online premium payment via card, mobile wallet, and MFS",
      "In-app customer support contact",
    ],
    challenges: [
      "Integrated camera-based OCR flow to scan vehicle registration certificates and auto-fill quotation forms",
      "Built secure NID verification and KYC onboarding aligned with insurance compliance requirements",
      "Implemented multi-product insurance flows (motor, health, overseas mediclaim, PPA) with dynamic form logic",
      "Designed push notification system for policy lifecycle events — expiry, renewal, and payment reminders",
      "Handled Schengen vs non-Schengen travel insurance product logic for overseas mediclaim policies",
      "Ensured end-to-end encrypted data transmission for sensitive policyholder information",
    ],
    outcomes: [
      "10K+ downloads on Google Play with active production users",
      "Live on both Android and iOS app stores",
      "First AI-based non-life insurance app in Bangladesh (Green Delta Insurance)",
      "Covers motor, health, overseas mediclaim, personal accident, and Nibedita (women's insurance) products",
      "Ongoing production maintenance with regular feature updates and bug fixes",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Push Notifications",
      "Camera / OCR",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.quanticdynamics.gdic",
      appStore: "https://apps.apple.com/app/insumama/id1523418684",
    },
    featured: true,
  },
  {
    slug: "golive-streamers",
    title: "GoLive Streamers",
    summary:
      "Social live streaming platform with real-time video, PK battles, and a virtual gifting economy. 4.6★ rating on Google Play — I owned the Agora streaming layer, gifting, and in-app purchases.",
    client: "GoLive Streamers LLC",
    role: "Mobile Engineer — Live Streaming & Monetization",
    problem:
      "GoLive needed a mobile-first live streaming product that could compete with established social platforms — low-latency broadcast, real-time viewer interaction, head-to-head streamer battles, and a monetization layer where creators earn from fan gifts and coin purchases.",
    solution:
      "GoLive Streamers is a social streaming app where creators broadcast live, battle other streamers, receive animated gifts from viewers, and earn rewards. I led the core real-time video and monetization features — integrating Agora for live streaming, building the gifting flow with animated overlays, and wiring up in-app purchases for the coin economy.",
    features: [
      "Live streaming with real-time viewer interaction and ultra-low latency",
      "PK battles — head-to-head streams where viewers send gifts to pick a winner",
      "Multi-guest live rooms with multi-tile video layout",
      "Animated virtual gifts (Roses, Crowns, Rockets, Diamonds) sent during streams",
      "In-app coin purchases to fund gifting and rewards",
      "Daily raffle wheel and referral coin rewards",
      "Real-time chat, DMs, and group messaging",
      "Leaderboard rankings by region and worldwide",
      "Discover nearby and trending live streams",
    ],
    challenges: [
      "Integrated Agora RTC SDK for broadcaster and audience flows — channel join/leave, role switching, and stream quality tuning",
      "Built PK battle mode with dual-streamer channels, synchronized viewer counts, and real-time gift scoring to determine winners",
      "Implemented multi-guest live rooms (box parties) with dynamic multi-tile video layout for up to 4 participants",
      "Developed the real-time gifting system — gift selection, coin deduction, animated overlays rendered on top of live video, and creator reward sync",
      "Integrated in-app purchases for coin packages on both iOS and Android, including purchase validation and balance updates",
      "Handled stream lifecycle edge cases — reconnect on network drop, background/foreground transitions, and clean teardown on battle end",
    ],
    outcomes: [
      "4.6★ average rating with 40+ reviews on Google Play",
      "1K+ downloads with live production streamers and daily active users",
      "Shipped on both Google Play and App Store",
      "Active gifting economy with animated gifts driving creator monetization",
      "Ongoing feature delivery — bonus gifts, streaming contests, and gift UI improvements",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Agora RTC",
      "In-App Purchases",
      "Node.js",
      "Express",
      "WebSockets",
      "MongoDB",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.golivesocial.app&hl=en",
      appStore: "https://apps.apple.com/us/app/golive-streamers/id6760149099",
    },
    featured: true,
  },
  {
    slug: "we-are-togetherly",
    title: "We Are Togetherly",
    summary:
      "Relationship and household app for couples — meal planning, expense tracking, grocery lists, trip planning, and in-app messaging. 500+ downloads on Google Play, live on iOS & Android.",
    client: "JAE BRE LLC",
    role: "Mobile Full Stack Engineer",
    problem:
      "Couples and families juggle shared plans across multiple apps — calendars, shopping lists, budgets, and chat all live in different places. We Are Togetherly needed a single mobile product where partners could stay organized, track household finances, and stay emotionally connected day to day.",
    solution:
      "We Are Togetherly (WAT) is an all-in-one relationship and household management app. Partners plan meals, manage grocery lists, track expenses, coordinate trips, chat in-app, and get timely reminders — all synced between two people in one secure app, with premium features via subscription.",
    features: [
      "Meal planning with linked grocery lists",
      "Grocery lists with move-items-between-lists support",
      "Household expense tracking with receipt photo attachments",
      "Recurring income entries with auto-generated records",
      "Bill and task reminders at user-set times",
      "Trip planner for shared travel coordination",
      "Exercise routine creation and tracking",
      "In-app messaging for plans and coordination",
      "Events, bucket lists, and memory vault for shared moments",
      "Premium subscription via in-app purchase",
    ],
    challenges: [
      "Built shared partner sync so meal plans, grocery lists, and expenses stay aligned between two users in real time",
      "Implemented household expense module — recurring income, bill reminders, and receipt image uploads on grocery runs",
      "Designed grocery list flows with multi-list support and the ability to move items when a store doesn't carry them",
      "Built scheduled notification system for bill due dates, events, and date-only task reminders",
      "Integrated in-app messaging so couples can coordinate plans without leaving the app",
      "Wired up premium subscription with in-app purchases on iOS and Android",
      "Shipped trip planner and exercise routine modules with a consistent shared-household data model",
    ],
    outcomes: [
      "500+ downloads on Google Play with active production users",
      "5.0★ rating on the App Store",
      "Live on both Google Play and App Store",
      "Premium subscription model with in-app purchases",
      "Ongoing releases — recurring income, bill reminders, grocery improvements, and UI polish",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Reanimated",
      "Node.js",
      "Express",
      "MongoDB",
      "In-App Purchases",
      "Push Notifications",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.wearetogetherly.app&hl=en",
      appStore: "https://apps.apple.com/app/id6759725039",
    },
    featured: true,
  },
  {
    slug: "tlc-exam-pro-360",
    title: "TLC Exam Pro 360",
    summary:
      "TLC license exam prep app for NYC taxi and limousine drivers — practice quizzes, progress tracking, multi-language support, and premium subscriptions. Live on the App Store.",
    client: "Ahoinsou Djogbessi",
    role: "Mobile Full Stack Engineer",
    problem:
      "Aspiring NYC taxi, limousine, and ride-share drivers need a reliable way to prepare for the Taxi & Limousine Commission (TLC) licensing exam — with realistic practice questions, performance tracking, and study tools available in their preferred language.",
    solution:
      "TLC Exam Pro 360 is a complete TLC exam study app. Users take unlimited practice quizzes aligned to TLC rules, track scores and pass rates on a dashboard, review answers with explanations, and study in six languages — with premium access via monthly or quarterly subscriptions.",
    features: [
      "Unlimited practice exams with TLC-aligned questions",
      "Progress dashboard — average score, pass rate, quizzes taken, study time",
      "Instant results with correct/incorrect answer review and explanations",
      "Quick practice mode for short on-the-go study sessions",
      "Quiz history to identify weak areas over time",
      "Multi-language support — English, Spanish, French, Arabic, Urdu, and Bengali",
      "User accounts with email verification and profile management",
      "Premium subscriptions via in-app purchase",
    ],
    challenges: [
      "Built quiz engine with exam-style question flows, scoring, and instant feedback with explanations",
      "Implemented progress dashboard aggregating average score, pass rate, quiz count, and total study time",
      "Designed quiz history and review screens so users can revisit weak topics",
      "Integrated multi-language content switching across six locales",
      "Wired up premium subscription tiers (monthly and quarterly) with in-app purchases on iOS",
      "Built auth flow with account creation, email verification, and secure profile management",
    ],
    outcomes: [
      "Shipped on the App Store for iPhone",
      "Covers taxi, limousine, and ride-share TLC license exam preparation",
      "Premium subscription model with monthly and quarterly plans",
      "Multi-language reach including Bengali, Arabic, Urdu, and Spanish",
      "Ongoing updates with subscription improvements and app refinements",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "In-App Purchases",
      "i18n",
      "REST APIs",
    ],
    links: {
      appStore: "https://apps.apple.com/app/tlc-exam-pro-360/id6759470276",
    },
    featured: false,
  },
  {
    slug: "mygdassist",
    title: "MyGDASSIST",
    summary:
      "Health insurance companion for corporate employees — digital health card, claim submission, document management, and real-time OPD/IPD tracking. 500+ downloads on Google Play.",
    client: "GD Assist Limited",
    role: "Mobile Full Stack Engineer",
    problem:
      "Corporate employees managing health insurance through GD Assist had to deal with paper claims, phone calls, and no easy way to track OPD/IPD limits or claim status. GD Assist needed a mobile app that puts health coverage, claim filing, and document storage in one secure place.",
    solution:
      "MyGDASSIST is a health insurance management app for corporate policyholders. Users carry a digital health card, check real-time OPD and IPD limits, submit cashless or reimbursement claims with document uploads, track claim timelines, and find network healthcare providers — all from their phone.",
    features: [
      "Digital health card with instant access to policy details",
      "Real-time OPD and IPD coverage limit tracking",
      "Cashless and reimbursement claim submission from mobile",
      "Document upload — prescriptions, receipts, and medical records",
      "Claim status tracking with detailed timelines and notifications",
      "Claim resubmit flow with document replacement support",
      "Beneficiary management for covered family members",
      "Network healthcare provider lookup",
      "Secure storage for sensitive medical information",
    ],
    challenges: [
      "Built end-to-end claim submission flows for cashless and reimbursement with multi-document upload",
      "Implemented real-time OPD/IPD limit tracking across multiple beneficiaries under one policy",
      "Designed claim status timeline with push notifications for progress updates",
      "Built claim resubmit flow with file replacement handling and validation",
      "Integrated secure document storage for prescriptions, receipts, and medical records",
      "Implemented forced password update flow for account security compliance",
      "Shipped digital health card and beneficiary switching with per-member coverage views",
    ],
    outcomes: [
      "500+ downloads on Google Play with active corporate users",
      "Live on both Google Play and App Store",
      "Streamlined health claim management for GD Assist policyholders",
      "Ongoing maintenance — security updates, resubmit flow fixes, and UI improvements",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Push Notifications",
      "REST APIs",
      "Secure File Upload",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.himc.tpa&hl=en",
      appStore: "https://apps.apple.com/app/mygdassist/id6759312120",
    },
    featured: false,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getAllProjects() {
  return projects;
}
