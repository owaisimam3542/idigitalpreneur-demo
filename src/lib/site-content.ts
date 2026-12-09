export const navLinks = [
  { label: "Packs", href: "#packs" },
  { label: "Creator Program", href: "#creator" },
  { label: "How it works", href: "#how" },
  { label: "Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
] as const;

export const heroStats = [
  { value: "60+", label: "Courses rolling" },
  { value: "100+", label: "Experienced trainers" },
  { value: "300k+", label: "Students trained" },
] as const;

export const languages = ["English", "Hindi", "Tamil", "Telugu", "Kannada"] as const;

export const pressLogos = [
  { image: "press-11.webp", name: "Outlook" },
  { image: "press-12.webp", name: "Dainik Bhaskar" },
  { image: "press-13.webp", name: "Time Bulletin" },
  { image: "press-14.webp", name: "Devdiscourse" },
  { image: "press-1.webp", name: "News Track" },
  { image: "press-2.webp", name: "mid-day" },
] as const;

export const digitalCourses = [
  {
    name: "Pro",
    track: "Freelance Courses",
    image: "pack-pro.webp",
    text: "Learn digital skills and build your successful freelancing career online.",
  },
  {
    name: "Supreme",
    track: "Wealth Creation",
    image: "pack-supreme.webp",
    text: "Build digital wealth, create multiple income streams, and master financial systems.",
  },
  {
    name: "Premium",
    track: "E-Commerce",
    image: "pack-premium.webp",
    text: "Learn to build and scale your own profitable e-commerce business.",
  },
  {
    name: "Premium Plus",
    track: "Content Creation",
    image: "pack-premiumplus.webp",
    text: "Create content, build your personal brand and grow digital influence.",
  },
] as const;

export const businessPackages: readonly { name: string; image: string; text?: string }[] = [
  {
    name: "Print on Demand Business",
    image: "biz-pod.webp",
    text: "Create and sell custom products online, zero inventory needed.",
  },
  { name: "Hair Accessories Business", image: "biz-hair.webp" },
  {
    name: "Jewellery Business System",
    image: "biz-jewel.webp",
    text: "Design, market, and sell your own jewellery brand.",
  },
  { name: "Resin Art Business System", image: "biz-resin.webp" },
  { name: "Astrology Mastery System", image: "biz-astro.webp" },
  {
    name: "Home Business Starter Kit",
    image: "biz-homekit.webp",
    text: "Turn small home ideas into profitable businesses quickly.",
  },
];

export const skills = [
  "Digital Marketing",
  "Copywriting",
  "Facebook Ads",
  "Content Creation",
  "SEO",
  "Google Ads",
  "Public Speaking",
  "Stock Market",
  "Print on Demand",
  "Python",
  "VFX",
  "Premiere Pro",
  "Finance",
  "Dropshipping",
  "Fitness",
  "Freelancing",
  "Automation",
] as const;

export const creatorPoints = [
  "Get expert reviews on your work.",
  "Learn why projects get selected or rejected.",
  "Monthly project-based challenges.",
  "Work on real client projects.",
  "Transparent selection process.",
  "Get access to paid opportunities.",
] as const;

export const steps = [
  {
    title: "Choose your package",
    text: "Select the package that aligns with your career goals and unlock a complete roadmap of industry-focused skills designed for real-world success.",
  },
  {
    title: "Learn & build skills",
    text: "Master practical skills through structured courses, hands-on projects, and guided learning designed to prepare you for professional opportunities.",
  },
  {
    title: "Join Creator Program",
    text: "Showcase your talent by joining the Creator Program, access exclusive resources, collaborate on real projects, and connect with industry creators.",
  },
  {
    title: "Start earning",
    text: "Turn your skills into income by working on freelance projects, building your portfolio, earning through clients, and unlocking exclusive rewards and scholarships.",
  },
] as const;

export const stories = [
  {
    image: "story-1.webp",
    title: "Selling his only bike bought his family a future",
    text: "Upendra Yadav ran a medical store in Uttar Pradesh until business dried up after COVID…",
  },
  {
    image: "story-2.webp",
    title: "She was only a visitor in her baby’s life, until she changed it",
    text: "Ridhi Rabari worked 100 km away from her 7-month-old daughter to keep her home running…",
  },
  {
    image: "story-3.webp",
    title: "“What use is my Master's degree if I have to ask for even ₹10?”",
    text: "Mrudula Surve, a Master's graduate, had to ask her husband for ₹10 after her job…",
  },
  {
    image: "story-4.webp",
    title: "How a student in ₹3 lakh debt bought his first car in just 6 months",
    text: "Tapas Kumar Mohanty, an engineering student from Odisha, started his B.Tech with ₹3 lakh…",
  },
] as const;

export const guests = [
  {
    image: "guest-1.webp",
    name: "Ravi Kumar (Franklin)",
    text: "A visual strategist and YouTube thumbnail designer with 13+ years of experience. He blends design, storytelling, and audience psychology to create visuals that help creators stand out.",
  },
  {
    image: "guest-2.webp",
    name: "Pari Jain",
    text: "A personal branding expert and entrepreneur who helps founders build their online presence through content, storytelling, and strategy.",
  },
  {
    image: "guest-3.webp",
    name: "Kashish Gaur",
    text: "A personal branding entrepreneur and founder of The Social Squads. She helps founders and business leaders build authority, generate leads, and grow online.",
  },
  {
    image: "guest-4.webp",
    name: "Harshit Beri",
    text: "An e-commerce expert with over a decade of marketplace experience. He has built and scaled online businesses and now helps brands grow across major marketplaces.",
  },
] as const;

export const careerPaths = [
  {
    emoji: "🎬",
    title: "Video Editor",
    text: "Master industry-leading editing tools like Premiere Pro, Filmora, and After Effects to create cinematic videos, engaging reels, YouTube content, and professional brand campaigns that stand out.",
  },
  {
    emoji: "🤖",
    title: "AI Specialist",
    text: "Learn AI tools, automation systems, and prompt engineering to build smarter workflows, boost productivity, and create the next generation of AI-powered solutions.",
  },
  {
    emoji: "📱",
    title: "Social Media Expert",
    text: "Master Instagram growth, YouTube strategy, and content marketing to build personal brands, grow businesses, and create high-performing social media campaigns.",
  },
  {
    emoji: "🎨",
    title: "Graphic Designer",
    text: "Develop creative design skills using Canva, Adobe Creative Suite, and Blender to produce stunning visuals, branding assets, social media creatives, and marketing materials.",
  },
  {
    emoji: "💼",
    title: "Digital Agency Owner",
    text: "Learn Meta Ads, Google Ads, sales systems, and client acquisition strategies to launch, manage, and scale a profitable digital marketing agency from scratch.",
  },
  {
    emoji: "💸",
    title: "Financial Literacy",
    text: "Understand stocks, cryptocurrency, and mutual funds to build long-term wealth, make informed investment decisions, and achieve financial literacy with confidence.",
  },
] as const;

export const whyStats = [
  { value: "2M+", label: "On social media" },
  { value: "100+", label: "Experienced trainers" },
  { value: "300k+", label: "Students trained" },
] as const;

export const testimonials = [
  {
    quote:
      "First year of B.Tech, family struggling financially. I didn't want to wait. Facebook Ads changed that faster than I expected.",
    name: "Sharadhnand Kr. Modi",
  },
  {
    quote:
      "I didn't want to show my face online. But when the skills started working — that fear stopped mattering.",
    name: "Mantasha Ahmed",
  },
  {
    quote:
      "I've taken courses before. This one was different. You could feel from day one that someone actually cared about the content.",
    name: "Mohd. Sarjil Salim Mugal",
  },
  {
    quote:
      "I came for the courses. I stayed because of the people. Never expected to find a community this genuine.",
    name: "Paridhi Agarwal",
  },
  {
    quote:
      "Public speaking terrified me. Finance confused me. I tackled both here — and I genuinely don't recognise my old self anymore.",
    name: "Oashin",
  },
] as const;

export const experts = [
  {
    image: "expert-1.webp",
    name: "Ashutosh Pratihast",
    text: "Founder & CEO, IDIGITALPRENEUR.",
  },
  { image: "expert-2.webp", name: "Paras Goel", text: "Has a deep passion for finance." },
  {
    image: "expert-3.webp",
    name: "Paarushma Sharma",
    text: "A professional English teacher.",
  },
  { image: "expert-4.webp", name: "Sahil Gujral", text: "A certified digital marketer." },
] as const;

export const faqs = [
  {
    q: "What happens after I buy?",
    a: "You get instant access to your dashboard with lifetime access to your courses, live training invites, and community groups — no waiting, no friction.",
  },
  {
    q: "Can I actually learn and earn with this, or is it just theory?",
    a: "Every course is built with real-world application in mind — live tasks, mentorship, and market-ready skills. We don’t just teach; we train you to implement.",
  },
  {
    q: "What makes this different from a YouTube tutorial or another random course?",
    a: "Our ecosystem blends structured certification, expert mentorship, community, and execution plans — not just videos. You don’t just watch — you build.",
  },
  {
    q: "I’m already working/studying. Can I still manage this?",
    a: "Yes. All training sessions are self-paced and modular, designed for people with busy schedules — you can grow without burning out.",
  },
  {
    q: "Is there a way to upgrade if I want more later?",
    a: "You can upgrade your package anytime within 7 days by just paying the difference. After that, full pricing applies — so act fast if you’re planning ahead.",
  },
] as const;

export const tools = [
  { icon: 10, name: "ChatGPT" },
  { icon: 5, name: "Illustrator" },
  { icon: 4, name: "Premiere Pro" },
  { icon: 3, name: "Photoshop" },
  { icon: 2, name: "After Effects" },
  { icon: 6, name: "Instagram" },
  { icon: 8, name: "Canva" },
  { icon: 1, name: "VN Editor" },
  { icon: 9, name: "Unreal Engine" },
  { icon: 7, name: "FL Studio" },
] as const;
