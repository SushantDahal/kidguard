export interface Feature {
  id: number;
  title: string;
  description: string;
  iconKey: string;
  color: string;
  bgColor: string; // Must be a CSS var or plain color, NOT a Tailwind dark: class
}

export const features: Feature[] = [
  {
    id: 1,
    title: "Live CCTV Streaming",
    description:
      "Watch classroom cameras live from your phone. Coverage includes classrooms, playgrounds, sleeping rooms, and school gates — so you always know your child is safe.",
    iconKey: "cctv",
    color: "text-blue-600",
    bgColor: "#dbeafe",
  },
  {
    id: 2,
    title: "Parent Mobile App",
    description:
      "One dedicated app for live CCTV, notifications, attendance, transport tracking, school notices, and teacher communication — everything you need in one place.",
    iconKey: "app",
    color: "text-indigo-600",
    bgColor: "#eef2ff",
  },
  {
    id: 3,
    title: "Child Attendance Notifications",
    description:
      "Instant push notifications when your child enters or leaves school. Know exactly when they arrived safely and on time.",
    iconKey: "attendance",
    color: "text-green-600",
    bgColor: "#f0fdf4",
  },
  {
    id: 4,
    title: "Entry & Exit Alerts",
    description:
      "Real-time alerts when your child enters or exits classrooms, school gates, or buses. Extra security for extra peace of mind.",
    iconKey: "alert",
    color: "text-amber-600",
    bgColor: "#fffbeb",
  },
  {
    id: 5,
    title: "Parent-Teacher Chat",
    description:
      "Built-in messaging with text and voice messages. Discuss progress, behavior, or updates directly with your child's teacher.",
    iconKey: "chat",
    color: "text-purple-600",
    bgColor: "#faf5ff",
  },
  {
    id: 6,
    title: "Daily Activity Updates",
    description:
      "Teachers share daily updates about drawing, reading, dancing, games, and outdoor activities. Stay connected to your child's learning journey.",
    iconKey: "activity",
    color: "text-pink-600",
    bgColor: "#fdf2f8",
  },
  {
    id: 7,
    title: "Photo & Video Sharing",
    description:
      "Receive photos and short videos of your child participating in activities, celebrations, and events. Build trust through daily visual updates.",
    iconKey: "photo",
    color: "text-rose-600",
    bgColor: "#fff1f2",
  },
  {
    id: 8,
    title: "Meal Tracking Updates",
    description:
      "Know if your child ate lunch properly, partially, or skipped meals. Essential for younger Montessori children and picky eaters.",
    iconKey: "meal",
    color: "text-orange-600",
    bgColor: "#fff7ed",
  },
  {
    id: 9,
    title: "Sleep/Nap Tracking",
    description:
      "For daycare and lower Montessori levels — teachers record nap duration and sleeping behavior so you know your child rested well.",
    iconKey: "sleep",
    color: "text-violet-600",
    bgColor: "#f5f3ff",
  },
  {
    id: 10,
    title: "School Bus GPS Tracking",
    description:
      "Track the live location of your child's school bus or van in real time. See estimated arrival times for pickup and drop-off.",
    iconKey: "gps",
    color: "text-cyan-600",
    bgColor: "#ecfeff",
  },
  {
    id: 11,
    title: "Bus Arrival Notifications",
    description:
      "Get alerts when the school vehicle is near your location. Reduce waiting time and improve child transport safety.",
    iconKey: "bus",
    color: "text-teal-600",
    bgColor: "#f0fdfa",
  },
  {
    id: 12,
    title: "Child Health Monitoring",
    description:
      "Teachers record health updates — fever, injuries, allergies, medicine intake, or unusual behavior. Always stay informed about your child's wellbeing.",
    iconKey: "health",
    color: "text-red-600",
    bgColor: "#fef2f2",
  },
  {
    id: 13,
    title: "School Announcements & Notices",
    description:
      "Schools send instant notices about holidays, events, meetings, fees, or emergencies directly to all parents through the app.",
    iconKey: "notice",
    color: "text-sky-600",
    bgColor: "#f0f9ff",
  },
  {
    id: 14,
    title: "Multi-Language Support",
    description:
      "Full support for English & Nepali (नेपाली). Every parent and staff member can use the system in their preferred language.",
    iconKey: "language",
    color: "text-emerald-600",
    bgColor: "#ecfdf5",
  },
  {
    id: 15,
    title: "Camera Offline Alerts",
    description:
      "Administrators receive instant alerts if any CCTV camera disconnects, loses power, or stops recording — ensuring continuous monitoring.",
    iconKey: "offline",
    color: "text-gray-600",
    bgColor: "#f9fafb",
  },
];

export const stats = [
  { number: "50+", label: "Schools Trust Us" },
  { number: "10,000+", label: "Children Protected" },
  { number: "500+", label: "Cameras Monitored" },
  { number: "99.9%", label: "Uptime Guarantee" },
];

export const steps = [
  {
    step: "01",
    title: "Install Cameras",
    description:
      "Set up our compact cameras in classrooms, playgrounds, and entrances. Wireless and easy to mount — works with your existing setup.",
    color: "from-blue-500 to-blue-600",
  },
  {
    step: "02",
    title: "Connect & Configure",
    description:
      "Our team helps you connect cameras, set up bus GPS tracking, and configure notifications. Typically takes less than a day.",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    step: "03",
    title: "Parents Go Live",
    description:
      "Parents download the app, get instant access to live CCTV, receive real-time alerts, and start communicating with teachers.",
    color: "from-teal-500 to-teal-600",
  },
];

export const testimonials = [
  {
    quote:
      "KidGuard has completely changed how we communicate with parents. The live CCTV and daily updates have built incredible trust with our community.",
    name: "Sarita Sharma",
    role: "Principal, Sunshine Montessori",
    rating: 5,
  },
  {
    quote:
      "As a working parent, knowing I can check the live feed and get instant notifications about my daughter's day gives me true peace of mind.",
    name: "Rajesh Adhikari",
    role: "Parent of 2 Montessori Kids",
    rating: 5,
  },
  {
    quote:
      "The bus GPS tracking and meal updates are game-changers. Our parents love the transparency, and our teachers love how easy the system is to use.",
    name: "Anita Gurung",
    role: "Director, Little Steps Academy",
    rating: 5,
  },
];
