// Mock data for the My Daily Assistant app

export const mockTasks = [
  {
    id: 1,
    title: "Complete project proposal",
    description: "Finish the Q4 project proposal for the new client",
    category: "work",
    priority: "high",
    dueDate: new Date(2025, 8, 18),
    completed: false,
    tags: ["important", "deadline"]
  },
  {
    id: 2,
    title: "Grocery shopping",
    description: "Buy vegetables, fruits, and pantry essentials",
    category: "personal",
    priority: "medium",
    dueDate: new Date(2025, 8, 17),
    completed: false,
    tags: ["weekly", "essential"]
  },
  {
    id: 3,
    title: "Gym workout",
    description: "Upper body strength training session",
    category: "health",
    priority: "medium",
    dueDate: new Date(2025, 8, 17),
    completed: true,
    tags: ["fitness", "routine"]
  },
  {
    id: 4,
    title: "Book dentist appointment",
    description: "Schedule routine dental cleaning",
    category: "health",
    priority: "low",
    dueDate: new Date(2025, 8, 20),
    completed: false,
    tags: ["health", "appointment"]
  },
  {
    id: 5,
    title: "Plan weekend trip",
    description: "Research and book accommodation for weekend getaway",
    category: "personal",
    priority: "low",
    dueDate: new Date(2025, 8, 22),
    completed: false,
    tags: ["fun", "planning"]
  }
];

export const mockSuggestions = [
  {
    id: 1,
    type: "wellness",
    title: "Book a massage this weekend",
    description: "You've been working hard! Treat yourself to a relaxing massage.",
    action: "Book now",
    priority: "medium",
    location: "Serenity Spa, Downtown",
    estimatedCost: "$80",
    rating: 4.8
  },
  {
    id: 2,
    type: "food",
    title: "Try the new Italian restaurant",
    description: "Bella Vista just opened nearby with amazing reviews.",
    action: "Make reservation",
    priority: "low",
    location: "Bella Vista, 5th Street",
    estimatedCost: "$45 per person",
    rating: 4.9
  },
  {
    id: 3,
    type: "productivity",
    title: "Review your email drafts",
    description: "You have 3 unsent drafts that might need attention.",
    action: "Review drafts",
    priority: "medium",
    location: "Email app",
    estimatedCost: "Free",
    rating: null
  },
  {
    id: 4,
    type: "finance",
    title: "Review monthly subscriptions",
    description: "Check for unused subscriptions to save money.",
    action: "Review subscriptions",
    priority: "high",
    location: "Subscription manager",
    estimatedCost: "Potential savings: $25/month",
    rating: null
  },
  {
    id: 5,
    type: "wellness",
    title: "Take a walk in Central Park",
    description: "Perfect weather for a refreshing outdoor walk.",
    action: "Plan route",
    priority: "low",
    location: "Central Park",
    estimatedCost: "Free",
    rating: 4.7
  }
];

export const mockSubscriptions = [
  {
    id: 1,
    name: "Netflix",
    category: "Entertainment",
    cost: 15.99,
    billingCycle: "monthly",
    nextBilling: new Date(2025, 8, 25),
    status: "active",
    description: "Video streaming service"
  },
  {
    id: 2,
    name: "Spotify Premium",
    category: "Entertainment",
    cost: 9.99,
    billingCycle: "monthly",
    nextBilling: new Date(2025, 8, 20),
    status: "active",
    description: "Music streaming service"
  },
  {
    id: 3,
    name: "Fitness Plus Gym",
    category: "Health & Fitness",
    cost: 49.99,
    billingCycle: "monthly",
    nextBilling: new Date(2025, 8, 18),
    status: "active",
    description: "Premium gym membership"
  },
  {
    id: 4,
    name: "Adobe Creative Cloud",
    category: "Software",
    cost: 52.99,
    billingCycle: "monthly",
    nextBilling: new Date(2025, 8, 30),
    status: "active",
    description: "Creative software suite"
  },
  {
    id: 5,
    name: "Amazon Prime",
    category: "Shopping",
    cost: 119.00,
    billingCycle: "yearly",
    nextBilling: new Date(2025, 11, 15),
    status: "active",
    description: "Shopping and streaming benefits"
  },
  {
    id: 6,
    name: "LinkedIn Premium",
    category: "Professional",
    cost: 29.99,
    billingCycle: "monthly",
    nextBilling: new Date(2025, 8, 22),
    status: "trial",
    description: "Professional networking features"
  }
];

export const mockEmailTemplates = [
  {
    id: 1,
    name: "Follow-up Email",
    category: "Professional",
    tone: "formal",
    template: `Subject: Following up on our conversation

Dear [Name],

I hope this email finds you well. I wanted to follow up on our conversation regarding [topic] that we discussed on [date].

[Your message here]

I look forward to hearing from you soon.

Best regards,
[Your name]`
  },
  {
    id: 2,
    name: "Thank You Note",
    category: "Personal",
    tone: "friendly",
    template: `Subject: Thank you!

Hi [Name],

I wanted to take a moment to thank you for [reason]. Your [help/support/kindness] meant a lot to me.

[Personal message]

Thanks again!

Warm regards,
[Your name]`
  },
  {
    id: 3,
    name: "Event Invitation",
    category: "Social",
    tone: "friendly",
    template: `Subject: You're invited to [Event Name]

Hi [Name],

I'm excited to invite you to [event name] on [date] at [time].

Event Details:
- When: [Date and time]
- Where: [Location]
- What: [Brief description]

Please let me know if you can make it by [RSVP date].

Looking forward to seeing you there!

Best,
[Your name]`
  },
  {
    id: 4,
    name: "Meeting Request",
    category: "Professional",
    tone: "formal",
    template: `Subject: Meeting Request - [Topic]

Dear [Name],

I would like to schedule a meeting to discuss [topic]. 

Proposed time slots:
- [Option 1]
- [Option 2]
- [Option 3]

The meeting should take approximately [duration] and can be held [in-person/remotely].

Please let me know which time works best for you.

Best regards,
[Your name]`
  }
];

export const mockActivities = [
  {
    id: 1,
    title: "Visit the Art Museum",
    category: "Culture",
    type: "indoor",
    location: "Metropolitan Museum of Art",
    duration: "2-3 hours",
    cost: "$25",
    rating: 4.8,
    description: "Explore world-class art collections and special exhibitions.",
    suitable: ["solo", "couple", "family"],
    image: "🎨"
  },
  {
    id: 2,
    title: "Hiking at Bear Mountain",
    category: "Outdoor",
    type: "outdoor",
    location: "Bear Mountain State Park",
    duration: "4-6 hours",
    cost: "$10 parking",
    rating: 4.6,
    description: "Scenic hiking trails with beautiful mountain views.",
    suitable: ["solo", "couple", "friends"],
    image: "⛰️"
  },
  {
    id: 3,
    title: "Cooking Class",
    category: "Learning",
    type: "indoor",
    location: "Culinary Institute Downtown",
    duration: "3 hours",
    cost: "$85",
    rating: 4.9,
    description: "Learn to cook authentic Italian cuisine with a professional chef.",
    suitable: ["solo", "couple", "friends"],
    image: "👨‍🍳"
  },
  {
    id: 4,
    title: "Farmers Market Visit",
    category: "Shopping",
    type: "outdoor",
    location: "Union Square Market",
    duration: "1-2 hours",
    cost: "$20-50",
    rating: 4.5,
    description: "Fresh local produce, artisanal foods, and handmade crafts.",
    suitable: ["solo", "couple", "family"],
    image: "🥕"
  },
  {
    id: 5,
    title: "Movie Marathon",
    category: "Entertainment",
    type: "indoor",
    location: "At home or cinema",
    duration: "6+ hours",
    cost: "$0-30",
    rating: 4.3,
    description: "Catch up on your favorite movie series or discover new films.",
    suitable: ["solo", "couple", "friends", "family"],
    image: "🎬"
  },
  {
    id: 6,
    title: "Wine Tasting",
    category: "Food & Drink",
    type: "indoor",
    location: "Vineyard Hills Winery",
    duration: "2-3 hours",
    cost: "$45",
    rating: 4.7,
    description: "Sample premium wines and learn about winemaking process.",
    suitable: ["couple", "friends"],
    image: "🍷"
  }
];

export const mockUserProfile = {
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  avatar: "👤",
  preferences: {
    interests: ["fitness", "technology", "travel", "cooking"],
    goals: ["health", "productivity", "learning"],
    workLifeBalance: true,
    notifications: {
      email: true,
      push: true,
      sms: false
    },
    theme: "light",
    language: "en"
  },
  stats: {
    tasksCompleted: 45,
    suggestionsFollowed: 12,
    subscriptionsManaged: 6,
    emailsGenerated: 8
  }
};

export const mockCalendarEvents = [
  {
    id: 1,
    title: "Team Meeting",
    start: new Date(2025, 8, 17, 10, 0),
    end: new Date(2025, 8, 17, 11, 0),
    type: "work"
  },
  {
    id: 2,
    title: "Dentist Appointment",
    start: new Date(2025, 8, 18, 14, 30),
    end: new Date(2025, 8, 18, 15, 30),
    type: "personal"
  },
  {
    id: 3,
    title: "Gym Session",
    start: new Date(2025, 8, 19, 7, 0),
    end: new Date(2025, 8, 19, 8, 30),
    type: "health"
  },
  {
    id: 4,
    title: "Weekend Trip",
    start: new Date(2025, 8, 21, 9, 0),
    end: new Date(2025, 8, 22, 18, 0),
    type: "personal"
  }
];

export const mockMoodData = [
  { date: "2025-09-10", mood: "happy", rating: 8 },
  { date: "2025-09-11", mood: "good", rating: 7 },
  { date: "2025-09-12", mood: "neutral", rating: 5 },
  { date: "2025-09-13", mood: "good", rating: 7 },
  { date: "2025-09-14", mood: "great", rating: 9 },
  { date: "2025-09-15", mood: "good", rating: 6 },
  { date: "2025-09-16", mood: "happy", rating: 8 }
];

export const mockSpendingData = [
  { month: "May", amount: 245.50 },
  { month: "Jun", amount: 289.75 },
  { month: "Jul", amount: 267.30 },
  { month: "Aug", amount: 298.15 },
  { month: "Sep", amount: 276.80 }
];