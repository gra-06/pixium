import type { User, Category, Topic, Post, Badge } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost } from 'lucide-react';

export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'GamerGod',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'gaming avatar',
    description: 'FPS pro, loves retro games. Streaming on weekends!',
    linkedGameAccounts: [{ platform: 'Steam', accountId: 'gamergod123' }, { platform: 'PSN', accountId: 'GamerGod_PS' }],
    points: 1250,
    badges: [
      { id: 'badge1', name: 'Forum Pioneer', icon: 'Award', description: 'Joined in the first week!' },
      { id: 'badge2', name: 'Top Contributor', icon: 'Star', description: 'Most helpful posts last month.' },
    ],
    role: 'admin',
    createdAt: new Date(2023, 0, 15).toISOString(),
  },
  {
    id: 'user2',
    username: 'PixelPrincess',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'female avatar',
    description: 'Indie game enthusiast and RPG lover.',
    points: 800,
    badges: [{ id: 'badge3', name: 'Helpful Hand', icon: 'Handshake', description: 'Provided 10 solutions.' }],
    role: 'moderator',
    createdAt: new Date(2023, 1, 20).toISOString(),
  },
  {
    id: 'user3',
    username: 'NoobMaster69',
    description: 'Just here to learn!',
    points: 50,
    badges: [],
    role: 'user',
    createdAt: new Date(2024, 5, 1).toISOString(),
  },
];

export const mockCategories: Category[] = [
  {
    id: 'cat1',
    name: 'General Discussion',
    description: 'Talk about anything gaming related!',
    slug: 'general-discussion',
    topicCount: 120,
    postCount: 1500,
    icon: MessageSquare,
  },
  {
    id: 'cat2',
    name: 'Game Specific Hubs',
    description: 'Discussions for specific games.',
    slug: 'game-hubs',
    topicCount: 5,
    postCount: 25,
    icon: Gamepad2,
    subCategories: [
      { id: 'subcat2-1', name: 'CyberRush 2088', slug: 'cyberrush-2088', description: 'All about CyberRush 2088', topicCount: 2, postCount: 10, icon: Target},
      { id: 'subcat2-2', name: 'Mystic Realms RPG', slug: 'mystic-realms-rpg', description: 'Quests, builds, and lore', topicCount: 3, postCount: 15, icon: Shield},
    ]
  },
  {
    id: 'cat3',
    name: 'Technical Support',
    description: 'Need help with game bugs or hardware issues?',
    slug: 'tech-support',
    topicCount: 45,
    postCount: 300,
    icon: HelpCircle,
  },
  {
    id: 'cat4',
    name: 'Guides & Walkthroughs',
    description: 'Share and find game guides.',
    slug: 'guides',
    topicCount: 75,
    postCount: 600,
    icon: Brain,
  },
  {
    id: 'cat5',
    name: 'Clan & Team Recruitment',
    description: 'Find or recruit members for your gaming squad.',
    slug: 'clans-teams',
    topicCount: 30,
    postCount: 200,
    icon: Users,
  },
  {
    id: 'cat6',
    name: 'E-Sports Corner',
    description: 'Discuss pro gaming, tournaments, and events.',
    slug: 'esports',
    topicCount: 60,
    postCount: 700,
    icon: Trophy,
  },
  {
    id: 'cat7',
    name: 'Retro Gaming',
    description: 'Nostalgia lane for classic games.',
    slug: 'retro-gaming',
    topicCount: 25,
    postCount: 150,
    icon: Ghost,
  },
];

export const mockTopics: Topic[] = [
  {
    id: 'topic1',
    title: 'Welcome to Nexus Hub!',
    categoryId: 'cat1',
    author: mockUsers[0],
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    lastReplyAt: new Date(2023, 0, 16, 12, 30, 0).toISOString(),
    postCount: 5,
    viewCount: 150,
    tags: ['welcome', 'announcement'],
    isPinned: true,
  },
  {
    id: 'topic2',
    title: 'Best gaming moments of 2024?',
    categoryId: 'cat1',
    author: mockUsers[1],
    createdAt: new Date(2024, 0, 1, 14, 0, 0).toISOString(),
    lastReplyAt: new Date(2024, 0, 2, 9, 15, 0).toISOString(),
    postCount: 25,
    viewCount: 500,
    tags: ['discussion', 'highlights'],
  },
  {
    id: 'topic3',
    title: 'CyberRush 2088 - Patch 1.5 Discussion',
    categoryId: 'subcat2-1',
    author: mockUsers[0],
    createdAt: new Date(2024, 4, 10, 11,0,0).toISOString(),
    lastReplyAt: new Date(2024, 4, 11, 11,0,0).toISOString(),
    postCount: 15,
    viewCount: 220,
    tags: ['cyberrush', 'patch', 'update'],
  },
  {
    id: 'topic4',
    title: 'Mystic Realms - Secret Boss Guide',
    categoryId: 'subcat2-2',
    author: mockUsers[1],
    createdAt: new Date(2024, 3, 5, 18,0,0).toISOString(),
    lastReplyAt: new Date(2024, 3, 7, 18,0,0).toISOString(),
    postCount: 8,
    viewCount: 310,
    tags: ['mystic-realms', 'guide', 'boss'],
  },
  {
    id: 'topic5',
    title: 'PC Build Help - RTX 4090 Overheating',
    categoryId: 'cat3',
    author: mockUsers[2],
    createdAt: new Date(2024, 5, 1, 10,0,0).toISOString(),
    lastReplyAt: new Date(2024, 5, 2, 10,0,0).toISOString(),
    postCount: 12,
    viewCount: 90,
    tags: ['pc-build', 'hardware', 'rtx4090'],
  }
];

export const mockPosts: Post[] = [
  {
    id: 'post1',
    topicId: 'topic1',
    author: mockUsers[0],
    content: 'Welcome everyone to Nexus Hub! We are excited to have you here. Feel free to introduce yourselves and explore the forums.',
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    likes: 15,
  },
  {
    id: 'post2',
    topicId: 'topic1',
    author: mockUsers[1],
    content: 'Excited to be part of this community! Looks great.',
    createdAt: new Date(2023, 0, 15, 11, 30, 0).toISOString(),
    likes: 8,
    quotedPostId: 'post1'
  },
  {
    id: 'post3',
    topicId: 'topic2',
    author: mockUsers[1],
    content: "What were your absolute favorite gaming moments from this year? For me, it was finally beating that one boss in Elden Ring!",
    createdAt: new Date(2024, 0, 1, 14, 5, 0).toISOString(),
    likes: 22,
  },
  {
    id: 'post4',
    topicId: 'topic2',
    author: mockUsers[2],
    content: "Definitely finishing the main story of Baldur's Gate 3. What an epic journey!",
    createdAt: new Date(2024, 0, 1, 16, 20, 0).toISOString(),
    likes: 18,
  },
  {
    id: 'post5',
    topicId: 'topic3',
    author: mockUsers[0],
    content: "The new patch for CyberRush 2088 is live! What are your thoughts on the new features and bug fixes?",
    createdAt: new Date(2024, 4, 10, 11, 5, 0).toISOString(),
    likes: 10,
  },
  {
    id: 'post6',
    topicId: 'topic5',
    author: mockUsers[2],
    content: "My new RTX 4090 is running super hot, like 90C under load. Is this normal? Case has good airflow I think. Any advice?",
    createdAt: new Date(2024, 5, 1, 10, 2, 0).toISOString(),
    likes: 2,
  },
  {
    id: 'post7',
    topicId: 'topic5',
    author: mockUsers[0],
    content: "90C is definitely on the high side for a 4090, even under full load. What case and fan setup are you using? Have you tried undervolting? Also, check if the cooler is mounted correctly.",
    createdAt: new Date(2024, 5, 1, 12, 15, 0).toISOString(),
    likes: 5,
    isSolution: true,
  }
];

// API-like functions
export const getCategories = async (): Promise<Category[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockCategories), 500));
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
  const findInCategory = (categories: Category[]): Category | undefined => {
    for (const cat of categories) {
      if (cat.slug === slug) return cat;
      if (cat.subCategories) {
        const foundInSub = findInCategory(cat.subCategories);
        if (foundInSub) return foundInSub;
      }
    }
    return undefined;
  }
  return new Promise(resolve => setTimeout(() => resolve(findInCategory(mockCategories)), 300));
};


export const getTopicsByCategoryId = async (categoryId: string): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockTopics.filter(topic => topic.categoryId === categoryId)), 500));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(mockTopics.find(topic => topic.id === topicId)), 300));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockPosts.filter(post => post.topicId === topicId).sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() )), 500));
};

export const getUserById = async (userId: string): Promise<User | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(mockUsers.find(user => user.id === userId)), 200));
};

export const searchTopics = async (query: string): Promise<Topic[]> => {
  const lowerQuery = query.toLowerCase();
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => 
      topic.title.toLowerCase().includes(lowerQuery) || 
      (topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
    )
  ), 400));
};
