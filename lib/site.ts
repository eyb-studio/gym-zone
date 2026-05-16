export const site = {
  name: "Gym Zone Fitness",
  tagline: "Train hard. Stay humble.",
  phone: "+971 50 000 0000",
  whatsapp: "971500000000",
  instagram: "https://www.instagram.com/gymzoneshj/",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=Gym+Zone+Fitness+Al+Sajaa+Sharjah",
  location: {
    line1: "Al Sajaa Industrial Area",
    line2: "Sharjah, United Arab Emirates",
    landmark: "Opposite Big Bazaar, next to Sharjah Cement Factory",
  },
  rating: { score: 4.5, count: 87 },
  tour360:
    "https://www.google.com/local/place/fid/0x3ef5f34b1b4782a5:0x3e86122b6ea097a/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3Dx5whz36OC0i4M5CNwF3oEg%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D345.66193%26pitch%3D0%26thumbfov%3D100&ik=CAISFng1d2h6MzZPQzBpNE01Q053RjNvRWc%3D",
}

export type Service = {
  title: string
  blurb: string
  bullets: string[]
  icon: "dumbbell" | "salad" | "user" | "bike" | "flame"
  image: string
}

export const services: Service[] = [
  {
    title: "Personal Training",
    blurb:
      "One-on-one programming built around your body, goals, and schedule. Strength, fat loss, mobility — your coach owns the plan.",
    bullets: ["Custom programs", "Form coaching", "Weekly progress reviews"],
    icon: "dumbbell",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Nutrition Consulting",
    blurb:
      "Stop guessing. Get a meal plan that fits your calories, your macros, and the food you actually like to eat.",
    bullets: ["Macro-based plans", "Grocery lists", "Habit coaching"],
    icon: "salad",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Private Lessons",
    blurb:
      "Closed-door sessions for first-timers, returning athletes, or anyone who wants the floor to themselves.",
    bullets: ["Beginner friendly", "Private studio time", "Flexible booking"],
    icon: "user",
    image:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cycling",
    blurb:
      "High-cadence indoor cycling sessions that torch calories and build the engine — set to a playlist you'll actually move to.",
    bullets: ["45-min sessions", "All fitness levels", "Heart-rate tracked"],
    icon: "bike",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kickboxing",
    blurb:
      "Pad work, footwork, and conditioning. Walk in flat, walk out sharper, faster, and a hell of a lot stronger.",
    bullets: ["Pad & bag work", "Conditioning circuits", "Beginner to advanced"],
    icon: "flame",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
  },
]

export type Coach = {
  name: string
  role: string
  bio: string
  specialties: string[]
  image: string
}

export const coaches: Coach[] = [
  {
    name: "Shaiju P.",
    role: "Head Coach · Strength & Conditioning",
    bio: "12+ years on the gym floor. Known across Sajaa for friendly, no-nonsense coaching — the kind that gets beginners hooked and lifters PR-ing.",
    specialties: ["Strength", "Hypertrophy", "Beginners"],
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ahmed K.",
    role: "Kickboxing Coach",
    bio: "Ex-amateur fighter turned coach. Teaches footwork first, power second — perfect for first-timers and seasoned fighters alike.",
    specialties: ["Kickboxing", "Conditioning", "Sparring"],
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Maya R.",
    role: "Nutrition Coach",
    bio: "Registered dietitian. Builds meal plans around real life — your work hours, your family table, your cravings.",
    specialties: ["Fat loss", "Muscle gain", "Sustainable habits"],
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sara M.",
    role: "Cycling & Group Fitness",
    bio: "Brings the energy. Sara's cycling classes are the reason the 6 PM slot fills up first every week.",
    specialties: ["Indoor cycling", "HIIT", "Group classes"],
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de933d2?auto=format&fit=crop&w=900&q=80",
  },
]

export type Plan = {
  name: string
  monthly: number
  yearly: number
  description: string
  features: string[]
  highlighted?: boolean
  cta?: string
}

export const plans: Plan[] = [
  {
    name: "Starter",
    monthly: 199,
    yearly: 1990,
    description: "Open-gym access. Perfect if you train solo and just need a great room.",
    features: [
      "Full gym access (all hours)",
      "Locker & shower use",
      "Free wifi & water",
      "Friendly floor staff",
    ],
  },
  {
    name: "Performance",
    monthly: 349,
    yearly: 3490,
    description: "Add classes & coaching. The sweet spot for most members.",
    features: [
      "Everything in Starter",
      "Unlimited classes (cycling, kickboxing)",
      "Monthly coach check-in",
      "Body composition tracking",
    ],
    highlighted: true,
    cta: "Most popular",
  },
  {
    name: "Elite",
    monthly: 599,
    yearly: 5990,
    description: "1-on-1 coaching + nutrition. Your fastest path to results.",
    features: [
      "Everything in Performance",
      "8 personal training sessions / month",
      "Custom nutrition plan",
      "Priority class booking",
    ],
  },
]

export type Testimonial = {
  name: string
  text: string
  rating: number
  when: string
  reviews?: number
}

export const testimonials: Testimonial[] = [
  {
    name: "Tanveer Yusuf",
    text: "The best gym in Sajaa with latest equipment. Trainers are very supportive and even offer advice on diet for optimum results. Good fitness programs at very affordable fees.",
    rating: 5,
    when: "Google review",
    reviews: 86,
  },
  {
    name: "Abdulla Faisal",
    text: "Excellent gym with a great atmosphere! The facility is always clean, and they have all the modern equipment you need for a solid workout. The trainers are professional and helpful.",
    rating: 5,
    when: "Google review",
  },
  {
    name: "Sharfas Muhammed",
    text: "The gym is always clean and well maintained. Machines and equipment are great, and the trainers are excellent. I joined to improve my strength and overall fitness — this gym has exceeded my expectations.",
    rating: 5,
    when: "Google review",
  },
  {
    name: "Sarbas Thadathil",
    text: "I recently joined Gym Zone Fitness and it has been an excellent experience. Especially for beginners — the trainers are so helpful.",
    rating: 5,
    when: "Google review",
  },
  {
    name: "Aamir Mumtaz",
    text: "Good atmosphere, well equipped, very polite training staff — especially Mr. Shaiju.",
    rating: 5,
    when: "Google review",
    reviews: 82,
  },
  {
    name: "Eslam Asaad",
    text: "High-performance coaches. Perfect gym.",
    rating: 5,
    when: "Google review",
  },
]

export type ScheduleRow = {
  day: string
  morning: string
  evening: string
}

export const schedule: ScheduleRow[] = [
  { day: "Saturday",  morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Sunday",    morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Monday",    morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Tuesday",   morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Wednesday", morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Thursday",  morning: "5:30 – 9:30 AM", evening: "2:30 PM – 12:00 AM" },
  { day: "Friday",    morning: "—",              evening: "4:00 – 10:00 PM" },
]
