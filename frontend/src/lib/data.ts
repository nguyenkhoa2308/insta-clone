import type { Post, User } from "./types";

export const users: User[] = [
  {
    id: "u1",
    username: "jane",
    name: "Jane Cooper",
    avatarUrl: "https://i.pravatar.cc/150?img=1",
    bio: "✈️ Travel photographer\n☕ Coffee enthusiast\n💻 Frontend developer\n📍 San Francisco, CA",
  },
  {
    id: "u2",
    username: "alex",
    name: "Alex Kim",
    avatarUrl: "https://i.pravatar.cc/150?img=8",
    bio: "🎨 Product designer @TechCorp\n🌱 Sustainable living advocate\n📚 Always learning\n🏃‍♂️ Marathon runner",
  },
  {
    id: "u3",
    username: "marco",
    name: "Marco Rossi",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    bio: "📸 Professional photographer\n🌍 Capturing moments worldwide\n🎥 Film & digital\nContact: marco@studio.com",
  },
];

function u(username: string) {
  const found = users.find((x) => x.username === username);
  if (!found) throw new Error(`User ${username} not found`);
  return found;
}

const now = new Date();
function isoShift(minutesAgo: number) {
  return new Date(now.getTime() - minutesAgo * 60000).toISOString();
}

export const posts: Post[] = [
  {
    id: "p1",
    author: u("jane"),
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    caption: "Golden hour hits different 🌅",
    likes: 124,
    isLiked: false,
    comments: [
      { id: "c1", user: u("alex"), text: "So pretty!", createdAt: isoShift(45) },
      { id: "c2", user: u("marco"), text: "Great shot", createdAt: isoShift(44) },
    ],
    createdAt: isoShift(120),
  },
  {
    id: "p2",
    author: u("alex"),
    imageUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop",
    caption: "Mood.",
    likes: 89,
    isLiked: true,
    comments: [{ id: "c3", user: u("jane"), text: "Vibes ✨", createdAt: isoShift(180) }],
    createdAt: isoShift(240),
  },
  {
    id: "p3",
    author: u("marco"),
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    caption: "Weekend escape",
    likes: 312,
    isLiked: false,
    comments: [],
    createdAt: isoShift(600),
  },
  {
    id: "p4",
    author: u("alex"),
    imageUrl:
      "https://images.unsplash.com/photo-1495562569060-2eec283d3391?q=80&w=1200&auto=format&fit=crop",
    caption: "Cafe run ☕",
    likes: 40,
    isLiked: false,
    comments: [],
    createdAt: isoShift(800),
  },
  {
    id: "p5",
    author: u("jane"),
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
    caption: "Focus.",
    likes: 201,
    isLiked: true,
    comments: [],
    createdAt: isoShift(1200),
  },
  {
    id: "p6",
    author: u("marco"),
    imageUrl:
      "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?q=80&w=400&h=700&auto=format&fit=crop",
    caption: "City lights at night 🌃",
    likes: 156,
    isLiked: false,
    comments: [
      { id: "c4", user: u("jane"), text: "Love this angle!", createdAt: isoShift(60) },
      { id: "c5", user: u("alex"), text: "Amazing shot 📸", createdAt: isoShift(58) },
    ],
    createdAt: isoShift(300),
  },
  {
    id: "p7",
    author: u("alex"),
    imageUrl:
      "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=400&h=700&auto=format&fit=crop",
    caption: "Morning coffee ritual ☕✨",
    likes: 92,
    isLiked: true,
    comments: [
      { id: "c6", user: u("marco"), text: "Perfect setup!", createdAt: isoShift(90) },
    ],
    createdAt: isoShift(480),
  },
  {
    id: "p8",
    author: u("jane"),
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&h=700&auto=format&fit=crop",
    caption: "Mountain views 🏔️",
    likes: 278,
    isLiked: false,
    comments: [
      { id: "c7", user: u("alex"), text: "Breathtaking!", createdAt: isoShift(120) },
      { id: "c8", user: u("marco"), text: "Where is this?", createdAt: isoShift(115) },
      { id: "c9", user: u("jane"), text: "@marco Swiss Alps!", createdAt: isoShift(110) },
    ],
    createdAt: isoShift(720),
  },
  {
    id: "p9",
    author: u("marco"),
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&h=700&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Street art inspiration 🎨",
    likes: 134,
    isLiked: true,
    comments: [
      { id: "c10", user: u("jane"), text: "Colors are amazing!", createdAt: isoShift(75) },
    ],
    createdAt: isoShift(960),
  },
  {
    id: "p10",
    author: u("alex"),
    imageUrl:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=400&h=700&auto=format&fit=crop",
    caption: "Sunset vibes 🌅",
    likes: 198,
    isLiked: false,
    comments: [],
    createdAt: isoShift(1440),
  },
  {
    id: "p11",
    author: u("marco"),
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop",
    imageUrls: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=1200&auto=format&fit=crop"
    ],
    caption: "Travel memories from last month 📸✈️ Each place had its own magic ✨",
    likes: 456,
    isLiked: true,
    comments: [
      { id: "c11", user: u("jane"), text: "Incredible collection! 😍", createdAt: isoShift(30) },
      { id: "c12", user: u("alex"), text: "The second one is my favorite!", createdAt: isoShift(25) },
      { id: "c13", user: u("marco"), text: "@alex That sunset was unreal!", createdAt: isoShift(20) },
    ],
    createdAt: isoShift(180),
  },
];

export const currentUser = users[0];

