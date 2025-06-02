
export interface User {
  id: string;
  username: string;
  avatarUrl?: string;
  coverImageUrl?: string; // Added for profile cover image
  description?: string;
  linkedGameAccounts?: { platform: string; accountId: string; url?: string; }[]; // Added URL for direct linking
  points: number;
  badges: Badge[];
  role: 'user' | 'moderator' | 'admin';
  rank?: string; // Existing rank field, will use names from Genel Epik set
  createdAt: string;
  dataAiHint?: string; // For avatar
  coverDataAiHint?: string; // For cover image
  totalPosts?: number; // Added for user stats
  totalTopics?: number; // Added for user stats
  isVip?: boolean; // Added for VIP status
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // Could be a Lucide icon name or URL
  description: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string; // For URL generation
  topicCount: number;
  postCount: number;
  icon?: React.ElementType; // Lucide icon component
  subCategories?: Category[];
}

export interface Topic {
  id: string;
  title: string;
  categoryId: string;
  author: User;
  createdAt: string;
  lastReplyAt: string;
  postCount: number;
  viewCount: number;
  tags?: string[];
  isLocked?: boolean;
  isPinned?: boolean;
  isFeatured?: boolean; // Added for featured content
  lastReplyAuthorUsername?: string; 
  lastReplyAuthorAvatarUrl?: string; 
  lastReplyAuthorId?: string; // Added for direct linking to last reply author's profile
  lastReplySnippet?: string; 
  isHidden?: boolean; // Added for moderation
  firstPostSnippet?: string; // Snippet of the first post
  likeCount?: number; // Likes for the topic/first post
}

export interface Post {
  id: string;
  topicId: string;
  author: User;
  content: string;
  createdAt: string;
  updatedAt?: string;
  likes: number;
  isSolution?: boolean;
  quotedPostId?: string; // ID of the post being quoted
}

export interface NavItem {
  href: string;
  label: string;
  icon?: React.ElementType;
  authRequired?: boolean; // Does this link require authentication?
  adminRequired?: boolean; // Does this link require admin role?
}

export interface Contest {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  prize: string;
  status: 'active' | 'past' | 'upcoming';
  icon?: React.ElementType;
}

export interface RankInfo { // Changed from Rank to RankInfo to avoid conflict
  name: string;
  description?: string;
}

export interface RankSet {
  id: string;
  title: string;
  icon?: React.ElementType;
  ranks: RankInfo[];
}
