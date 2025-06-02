
export interface User {
  id: string;
  username: string;
  avatarUrl?: string;
  coverImageUrl?: string; 
  description?: string;
  linkedGameAccounts?: { platform: string; accountId: string; url?: string; }[]; 
  points: number;
  badges: Badge[];
  role: 'user' | 'moderator' | 'admin';
  rank?: string; 
  createdAt: string;
  dataAiHint?: string; 
  coverDataAiHint?: string; 
  totalPosts?: number; 
  totalTopics?: number; 
  isVip?: boolean; 
}

export interface Badge {
  id: string;
  name: string;
  icon: string; 
  description: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string; 
  topicCount: number;
  postCount: number;
  icon?: React.ElementType; 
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
  isFeatured?: boolean; 
  lastReplyAuthorUsername?: string; 
  lastReplyAuthorAvatarUrl?: string; 
  lastReplyAuthorId?: string; 
  lastReplySnippet?: string; 
  isHidden?: boolean; 
  firstPostSnippet?: string; 
  likeCount?: number; 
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
  quotedPostId?: string; 
}

export interface NavItem {
  href: string;
  label: string;
  icon?: React.ElementType;
  authRequired?: boolean; 
  adminRequired?: boolean; 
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

export interface RankInfo { 
  name: string;
  description?: string;
}

export interface RankSet {
  id: string;
  title: string;
  icon?: React.ElementType;
  ranks: RankInfo[];
}

// Notification System Types
export type NotificationType = 
  | 'generic_primary'   // Purple
  | 'generic_secondary' // Orange
  | 'generic_warning'   // Yellow
  | 'generic_danger'    // Red
  | 'generic_info'      // Blue
  | 'default';          // Gray / Muted

export interface Notification {
  id: string;
  type: NotificationType;
  avatarUrl?: string;
  avatarHint?: string; // data-ai-hint for avatar
  title: string; // Main subject of the notification
  message: string; // Shorter message part
  link?: string;
  timestamp: string; // ISO date string
  isRead: boolean;
  triggerUser?: Pick<User, 'id' | 'username' | 'avatarUrl'>; // User who triggered the notification
}
