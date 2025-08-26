export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  followers: number;
  following: number;
}

export interface Post {
  id: string;
  user: User;
  videoUrl: string;
  description: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
}

export interface Story {
  id: string;
  user: User;
  thumbnail: string;
  viewed: boolean;
}

export interface Message {
  id: string;
  user: User;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export const currentUser: User = {
  id: "user-001",
  name: "Thomas Dubois",
  username: "@thomas_dbs",
  avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600",
  followers: 2458,
  following: 584,
};

export const suggestedUsers: User[] = [
  {
    id: "user-002",
    name: "Julie Moreau",
    username: "@julie_creative",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
    followers: 12500,
    following: 350,
  },
  {
    id: "user-003",
    name: "Marc Lambert",
    username: "@marc_l",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
    followers: 8750,
    following: 420,
  },
  {
    id: "user-004",
    name: "Sophie Girard",
    username: "@sophie_g",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
    followers: 22300,
    following: 645,
  },
  {
    id: "user-005",
    name: "Antoine Renaud",
    username: "@a_renaud",
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600",
    followers: 5890,
    following: 732,
  }
];

export const stories: Story[] = [
  {
    id: "story-001",
    user: currentUser,
    thumbnail: "https://images.pexels.com/photos/7955168/pexels-photo-7955168.jpeg?auto=compress&cs=tinysrgb&w=600",
    viewed: false
  },
  {
    id: "story-002",
    user: suggestedUsers[0],
    thumbnail: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
    viewed: false
  },
  {
    id: "story-003",
    user: suggestedUsers[1],
    thumbnail: "https://images.pexels.com/photos/4009409/pexels-photo-4009409.jpeg?auto=compress&cs=tinysrgb&w=600",
    viewed: true
  },
  {
    id: "story-004",
    user: suggestedUsers[2],
    thumbnail: "https://images.pexels.com/photos/6146929/pexels-photo-6146929.jpeg?auto=compress&cs=tinysrgb&w=600",
    viewed: false
  },
  {
    id: "story-005",
    user: suggestedUsers[3],
    thumbnail: "https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=600",
    viewed: true
  }
];

export const posts: Post[] = [
  {
    id: "post-001",
    user: suggestedUsers[0],
    videoUrl: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Découvrez ma nouvelle création ! #aureo #création #digital",
    likes: 1245,
    comments: 89,
    shares: 45,
    timestamp: "Il y a 2 heures"
  },
  {
    id: "post-002",
    user: suggestedUsers[2],
    videoUrl: "https://images.pexels.com/photos/3059398/pexels-photo-3059398.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Moment de détente au bord de la mer #vacances #relax",
    likes: 3782,
    comments: 164,
    shares: 98,
    timestamp: "Il y a 4 heures"
  },
  {
    id: "post-003",
    user: suggestedUsers[1],
    videoUrl: "https://images.pexels.com/photos/5053740/pexels-photo-5053740.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Nouvelle technologie, nouveau monde ! #tech #innovation",
    likes: 2147,
    comments: 93,
    shares: 76,
    timestamp: "Il y a 6 heures"
  },
  {
    id: "post-004",
    user: suggestedUsers[3],
    videoUrl: "https://images.pexels.com/photos/8090147/pexels-photo-8090147.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Partage d'idées créatives pour notre communauté #aureo #communauté",
    likes: 987,
    comments: 45,
    shares: 23,
    timestamp: "Il y a 1 jour"
  }
];

export const messages: Message[] = [
  {
    id: "message-001",
    user: suggestedUsers[0],
    content: "Salut ! J'adore ta dernière publication !",
    timestamp: "14:30",
    isRead: true
  },
  {
    id: "message-002",
    user: suggestedUsers[2],
    content: "Est-ce qu'on pourrait collaborer sur un projet ?",
    timestamp: "12:15",
    isRead: false
  },
  {
    id: "message-003",
    user: suggestedUsers[1],
    content: "Je t'ai envoyé les détails pour l'événement de demain.",
    timestamp: "Hier",
    isRead: true
  },
  {
    id: "message-004",
    user: suggestedUsers[3],
    content: "Merci pour tes conseils ! Ça m'a beaucoup aidé.",
    timestamp: "Hier",
    isRead: false
  }
];

export const notifications = [
  {
    id: "notif-001",
    type: "like",
    user: suggestedUsers[0],
    content: "a aimé votre publication",
    time: "Il y a 5 min"
  },
  {
    id: "notif-002",
    type: "comment",
    user: suggestedUsers[1],
    content: "a commenté : \"Super contenu !\"",
    time: "Il y a 20 min"
  },
  {
    id: "notif-003",
    type: "follow",
    user: suggestedUsers[2],
    content: "a commencé à vous suivre",
    time: "Il y a 1 heure"
  }
];

export const trends = [
  { id: 1, tag: "#AureoCreation", posts: "24.5K" },
  { id: 2, tag: "#InnovationDigitale", posts: "18.3K" },
  { id: 3, tag: "#CommunautéAureo", posts: "12.1K" },
  { id: 4, tag: "#TechEtCréativité", posts: "8.7K" },
];

export const statsData = [
  { id: 1, month: 'Jan', engagement: 65 },
  { id: 2, month: 'Fév', engagement: 59 },
  { id: 3, month: 'Mar', engagement: 80 },
  { id: 4, month: 'Avr', engagement: 81 },
  { id: 5, month: 'Mai', engagement: 56 },
  { id: 6, month: 'Jun', engagement: 85 },
  { id: 7, month: 'Jul', engagement: 90 },
  { id: 8, month: 'Aou', engagement: 95 },
];
