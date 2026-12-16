export const projectsData = [
  {
    id: 'serveasehub',
    title: 'ServEaseHub — Home Services Marketplace',
    category: 'mobile',
    categoryLabel: 'Full-Stack App (React Native, Node.js & MongoDB)',
    description: 'ServEaseHub is an on-demand marketplace for home services: plumbers, electricians, cleaners, AC technicians, movers and more. Customers browse by category, filter by price, rating and distance, book a vendor, chat in real time, track the job and pay, all in one app. Vendors get their own flow to manage listings, bookings, earnings and conversations. It ships as four connected pieces: a React Native app for customers and vendors, a Node.js and MongoDB API, a React admin dashboard, and a Next.js marketing website. An Emergency SOS flow finds 24/7 vendors near the customer\'s live location, and payments are held in escrow until the job is confirmed complete. This is my own personal product — I designed and developed it end to end. Coming soon on the Play Store and App Store.',
    image: '/assets/ServiceApp/ServEaseHub/feature.jpg',
    screenPresentation: 'promotional',
    screens: [
      {
        title: 'Emergency SOS Dispatch',
        image: '/assets/ServiceApp/ServEaseHub/feature.jpg',
        desc: 'Finds the nearest 24/7 vendors by live location when a customer needs urgent help.'
      }
    ],
    tags: ['React Native', 'Node.js', 'MongoDB', 'Emergency SOS Dispatch', 'Escrow Payments (Stripe)', 'Real-Time Chat', 'Admin Dashboard', 'Bilingual (English/Urdu, RTL)', 'Coming Soon'],
    featured: true,
  },
  {
    id: 'bonzer',
    title: 'Bonzer',
    category: 'mobile',
    categoryLabel: 'Mobile App (iOS & Android)',
    description: 'Bonzer matches homebuyers and sellers with real estate agents based on how they communicate, make decisions, and prefer to work. Clients can browse ranked profiles, request a match, and chat once an agent accepts. Agents can manage requests and track engagement from their dashboard. I worked on both the frontend and backend for this app.',
    image: '/assets/ServiceApp/Bonzer/feature.webp',
    screenPresentation: 'promotional',
    screens: [
      {
        title: 'Find a Compatible Agent',
        image: '/assets/ServiceApp/Bonzer/1.webp',
        desc: 'After a short compatibility quiz, clients can swipe through ranked agent profiles, see match scores, and save profiles to revisit.'
      },
      {
        title: 'Agent Dashboard',
        image: '/assets/ServiceApp/Bonzer/2.webp',
        desc: 'Agents can track leads, match requests, accepted matches, profile views, and video plays in one place.'
      },
      {
        title: 'Membership & Priority Listing',
        image: '/assets/ServiceApp/Bonzer/3.webp',
        desc: 'Agents can manage their subscriptions and explore benefits such as priority placement in search results and advanced analytics.'
      },
      {
        title: 'In-App Messaging',
        image: '/assets/ServiceApp/Bonzer/4.webp',
        desc: 'Clients and agents can message each other once a match is accepted and find past conversations in a searchable inbox.'
      }
    ],
    tags: ['Compatibility Matching', 'In-App Messaging', 'Agent Analytics', 'Push Notifications'],
    storeLinks: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/bonzer/id6812918291' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.realtor_matching' }
    ],
    featured: true,
  },
  {
    id: 'belinee',
    title: 'Belinee',
    category: 'mobile',
    categoryLabel: 'Mobile App (iOS & Android)',
    description: 'Belinee is a ride-hailing app that connects passengers with verified drivers. Riders can choose their pickup and destination, compare fare estimates before booking, track their driver in real time, and review past trips. I built the backend for this app, including user and driver management, real-time ride tracking, booking workflows and payment integration.',
    image: '/assets/ServiceApp/Beline/feature.webp',
    screenPresentation: 'promotional',
    screens: [
      {
        title: 'Passenger or Driver',
        image: '/assets/ServiceApp/Beline/1.webp',
        desc: 'Choose whether to book rides as a passenger or accept ride requests as a driver.'
      },
      {
        title: 'Sign In or Create an Account',
        image: '/assets/ServiceApp/Beline/2.webp',
        desc: 'Sign in to an existing account or create one to get started.'
      },
      {
        title: 'Ride Options & Fare Estimates',
        image: '/assets/ServiceApp/Beline/3.webp',
        desc: 'Set a pickup and destination, preview the route, and compare ride options and estimated fares before booking.'
      },
      {
        title: 'Live Driver Tracking',
        image: '/assets/ServiceApp/Beline/4.webp',
        desc: 'Follow the driver on the map and check their arrival time, vehicle details, and contact options.'
      }
    ],
    tags: ['Ride Booking', 'Fare Estimates', 'GPS Tracking', 'In-App Payments'],
    storeLinks: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/belinee/id6756457545' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.beline' }
    ],
    featured: true,
  },
  {
    id: 'the-mom-app-inc',
    title: 'The MOM App Inc™',
    category: 'mobile',
    categoryLabel: 'Mobile App (iOS & Android)',
    description: 'The MOM App brings family schedules, meal planning, habit tracking, budgeting, and household records into one place. It also gives moms space for guided audio breaks, private journaling, and conversations with other members. I worked on both the frontend and backend for this app.',
    image: '/assets/ServiceApp/The%20moms%20app/feature.webp',
    screenPresentation: 'promotional',
    screens: [
      {
        title: 'Account Sign-In',
        image: '/assets/ServiceApp/The%20moms%20app/1.webp',
        desc: 'Sign in with email and password, Google, or Apple, or create a new account.'
      },
      {
        title: 'Daily Schedule & Meal Planning',
        image: '/assets/ServiceApp/The%20moms%20app/2.webp',
        desc: 'See the day’s time blocks and dinner plans together on the home dashboard.'
      },
      {
        title: 'Monthly Budget Overview',
        image: '/assets/ServiceApp/The%20moms%20app/3.webp',
        desc: 'Set up a monthly budget and see income, expenses, and savings together.'
      },
      {
        title: 'Membership Plans',
        image: '/assets/ServiceApp/The%20moms%20app/4.webp',
        desc: 'Preview the daily planning tools and compare monthly and annual membership options.'
      }
    ],
    tags: ['Family Scheduling', 'Habit Tracking', 'Meal Planning', 'Budgeting', 'Private Journal'],
    storeLinks: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/the-mom-app-inc/id6757891853' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.themomsapp&hl=en' }
    ],
    featured: true,
  },
  {
    id: 'moose-calling-101',
    title: 'Moose Calling 101',
    category: 'mobile',
    categoryLabel: 'Mobile App (Android)',
    description: 'Moose Calling 101 is built for hunters who want to call better and keep track of the season. Hunters can play back real moose calls with a full waveform, practice against a professional reference call, log hunts and sightings on a map, and share with their hunting group or the community. I built the backend for this app.',
    image: '/assets/ServiceApp/Moose%20Callin%20101/feature.webp',
    screenPresentation: 'promotional',
    screens: [
      {
        title: 'Welcome',
        image: '/assets/ServiceApp/Moose%20Callin%20101/1.webp',
        desc: 'The opening screen of the app, where hunters get started.'
      },
      {
        title: 'Hunter Dashboard',
        image: '/assets/ServiceApp/Moose%20Callin%20101/2.webp',
        desc: 'A personal home screen with quick actions for the calls, practice and hunt log.'
      },
      {
        title: 'Hear It, Rate It, Learn It',
        image: '/assets/ServiceApp/Moose%20Callin%20101/3.webp',
        desc: 'Play back a real moose call with its waveform, see the community rating and read reviews.'
      },
      {
        title: 'Log Every Sighting',
        image: '/assets/ServiceApp/Moose%20Callin%20101/4.webp',
        desc: 'Save a hunt with a photo, GPS spot, weather, moon phase and rut activity in one entry.'
      }
    ],
    tags: ['Call Library', 'Practice Mode', 'Hunt Logging', 'GPS Maps', 'Hunting Groups'],
    storeLinks: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.moose_calling_app' }
    ],
    featured: true,
  },
];

export const projectCategories = [
  { key: 'all', label: 'All Projects' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'web', label: 'Web Apps (React.js)' }
];
