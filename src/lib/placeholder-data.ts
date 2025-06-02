
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical, Code2, HardDrive, Youtube, Mic2, Feather, Building, Settings2, BarChart3, MessageCircleQuestion, LifeBuoy, Users2, GitFork, PenTool, Server, Newspaper, Briefcase, Columns, Zap as ZapIcon, Palette as PaletteIcon, Award as AwardIcon, MessageCircleQuestion as FeedbackIcon, BookOpen as GuideIcon, Users as KlanIcon, ServerCog, History, Tags, SortAsc, SortDesc, UserSearch, Clock, CheckCircle, AlertTriangle, Car as LucideCarIcon, Smile, Wrench, MessageSquare as ChatIcon, UserCheck, FilePlus2, ThumbsUp, Gift, Eye, FolderKanban, TestTube2, FlaskConical, Bug } from 'lucide-react';

const Car = LucideCarIcon || Gamepad2; // Fallback

// BASİTLEŞTİRİLMİŞ KULLANICI LİSTESİ
export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'GamerGod',
    avatarUrl: '/placeholder-images/gamergod-avatar.png',
    coverImageUrl: '/placeholder-images/gamergod-cover.jpg',
    dataAiHint: 'gaming avatar space',
    description: 'FPS profesyoneli, retro oyunları sever. Hafta sonları yayın yapıyor!',
    linkedGameAccounts: [
      { platform: 'Steam', accountId: 'gamergod123', url: 'https://steamcommunity.com/id/gamergod123' },
      { platform: 'Twitch', accountId: 'GamerGodLive', url: 'https://twitch.tv/gamergodlive'}
    ],
    points: 12500,
    badges: [ { id: 'badge1', name: 'Forum Öncüsü', icon: 'Award', description: 'İlk hafta katıldı!' } ],
    role: 'admin',
    rank: 'Panteon Eliti',
    createdAt: new Date(2023, 0, 15).toISOString(),
  },
  {
    id: 'user2',
    username: 'PixelPrincess',
    avatarUrl: '/placeholder-images/pixelprincess-avatar.png',
    coverImageUrl: '/placeholder-images/pixelprincess-cover.jpg',
    dataAiHint: 'female avatar fantasy',
    description: 'Bağımsız oyun meraklısı ve RPG aşığı.',
    points: 8500,
    badges: [ { id: 'badge3', name: 'Yardımsever El', icon: 'Handshake', description: '10 çözüm sağladı.' } ],
    role: 'moderator',
    rank: 'Yıldızların Fatihi',
    createdAt: new Date(2023, 1, 20).toISOString(),
  },
  {
    id: 'user3',
    username: 'NoobMaster69',
    avatarUrl: 'https://placehold.co/160x160.png?text=NM',
    dataAiHint: 'anonymous avatar',
    description: 'Sadece öğrenmek için buradayım!',
    points: 50,
    badges: [ { id: 'badge-welcome', name: 'Hoş Geldin!', icon: 'Smile', description: 'Foruma katıldı.'} ],
    role: 'user',
    rank: 'Acemi Kaşif',
    createdAt: new Date(2024, 5, 1).toISOString(),
  },
  { id: 'user4', username: 'CyberNinja', points: 2300, badges: [], role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2023, 3, 10).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=CN', dataAiHint: 'cyberpunk avatar' },
  {
    id: 'userReviewer',
    username: 'ReviewerPerson',
    avatarUrl: 'https://placehold.co/160x160.png?text=RP',
    dataAiHint: 'reviewer avatar',
    description: 'Tarafsız ve detaylı incelemeler.',
    points: 1200,
    badges: [{ id: 'badge-critic', name: 'Keskin Göz', icon: 'Eye', description: '5 detaylı inceleme yazdı.' }],
    role: 'user',
    rank: 'Kıdemli Analist',
    createdAt: new Date(2023, 4, 5).toISOString(),
  },
  {
    id: 'userDebugger',
    username: 'DebuggerMan',
    avatarUrl: 'https://placehold.co/160x160.png?text=DB',
    dataAiHint: 'code avatar tech',
    description: 'Hataları ayıklar, sorunları çözer.',
    points: 7777,
    badges: [{ id: 'badge-bugfinder', name: 'Bug Kaşifi', icon: 'Bug', description: 'Önemli bir hata buldu.' }],
    role: 'user',
    rank: 'Sistem Analisti',
    createdAt: new Date(2022, 10, 10).toISOString(),
  },
];

const gamerGodUser = mockUsers.find(u => u.id === 'user1')!;
const pixelPrincessUser = mockUsers.find(u => u.id === 'user2')!;
const noobMasterUser = mockUsers.find(u => u.id === 'user3')!;
const cyberNinjaUser = mockUsers.find(u => u.id === 'user4')!;
const reviewerUser = mockUsers.find(u => u.id === 'userReviewer')!;
const debuggerUser = mockUsers.find(u => u.id === 'userDebugger')!;


export const mockCategories: Category[] = [
  {
    id: 'cat-genel',
    name: 'Genel Tartışma',
    description: 'Oyunlarla ilgili her şey hakkında konuşun, haberleri paylaşın!',
    slug: 'genel-tartisma',
    topicCount: 0, // Otomatik hesaplanacak
    postCount: 0, // Otomatik hesaplanacak
    icon: MessageSquare,
  },
  {
    id: 'cat-oyun-haberleri',
    name: 'Oyun Haberleri ve İncelemeleri',
    description: 'En son oyun duyuruları, çıkış tarihleri, yamalar ve detaylı incelemeler.',
    slug: 'oyun-haberleri-incelemeleri',
    topicCount: 0, // Otomatik hesaplanacak
    postCount: 0, // Otomatik hesaplanacak
    icon: Newspaper,
  },
  {
    id: 'cat-populer-oyunlar',
    name: 'Popüler Oyunlar ve Seriler',
    description: 'Geniş kitlelere hitap eden oyunlar için özel alanlar.',
    slug: 'populer-oyunlar',
    topicCount: 0, // Otomatik hesaplanacak
    postCount: 0, // Otomatik hesaplanacak
    icon: Gamepad2,
    subCategories: [
      { id: 'oyun-valorant', name: 'Valorant Arena', slug: 'valorant-arena', description: 'Ajanlar, haritalar ve stratejiler.', topicCount: 0, postCount: 0, icon: ShieldCheck },
    ]
  },
  {
    id: 'cat-rehberler',
    name: 'Rehberler, İpuçları & Çözümler',
    description: 'Oyun rehberleri, ipuçları ve stratejiler paylaşın ve bulun.',
    slug: 'rehberler-cozumler',
    topicCount: 0, // Otomatik hesaplanacak
    postCount: 0, // Otomatik hesaplanacak
    icon: GuideIcon,
  },
];

const now = new Date();

// MAKSİMUM BASİTLEŞTİRİLMİŞ KONU VE GÖNDERİLER
export let mockTopics: Topic[] = [
  {
    id: 'topic-kral-test', // Tekil ve basit test ID'si
    title: "Süper Basit Test Konusu - Bu Çalışmalı!",
    categoryId: 'cat-genel', // En basit kategori
    author: gamerGodUser, // En güvenilir kullanıcı
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 gün önce
    lastReplyAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 gün önce (bir sonraki gönderi ile güncellenecek)
    postCount: 0, // Otomatik hesaplanacak
    viewCount: 5,
    tags: ['debug', 'test', 'basit'],
    isFeatured: true, // Ana sayfada kolay bulmak için
  }
];

export let mockPosts: Post[] = [
  {
    id: 'post-kral-test-1',
    topicId: 'topic-kral-test', // Yukarıdaki test konusuna bağlı
    author: gamerGodUser,
    content: "Bu, süper basit test konusunun ilk ve ana gönderisidir. Eğer bunu görüyorsanız, konu ve ilk gönderi yüklemesi temel düzeyde çalışıyor demektir.",
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), // Konu ile aynı anda
    likes: 2,
  },
  {
    id: 'post-kral-test-2',
    topicId: 'topic-kral-test',
    author: pixelPrincessUser,
    content: "Harika! Test konusunu görebiliyorum. Umarım bu sefer çalışır.",
    createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 gün sonra
    likes: 1,
    quotedPostId: 'post-kral-test-1'
  }
];


// --- API Benzeri Fonksiyonlar ---

export const getCategories = async (): Promise<Category[]> => {
  const calculateCounts = (category: Category): Category => {
    let directTopicCount = mockTopics.filter(t => t.categoryId === category.id).length;
    let directPostCount = mockTopics
      .filter(t => t.categoryId === category.id)
      .reduce((sum, topic) => sum + (mockPosts.filter(p => p.topicId === topic.id).length || 0), 0);

    if (category.subCategories && category.subCategories.length > 0) {
      const processedSubCategories = category.subCategories.map(sub => {
        const processedSub = calculateCounts(sub);
        directTopicCount += processedSub.topicCount;
        directPostCount += processedSub.postCount;
        return processedSub;
      });
      return { ...category, topicCount: directTopicCount, postCount: directPostCount, subCategories: processedSubCategories };
    }
    return { ...category, topicCount: directTopicCount, postCount: directPostCount };
  };
  const categoriesWithCounts = mockCategories.map(calculateCounts);
  return new Promise(resolve => setTimeout(() => resolve(categoriesWithCounts), 10));
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
  const categoriesWithCounts = await getCategories();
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
  return new Promise(resolve => setTimeout(() => resolve(findInCategory(categoriesWithCounts)), 10));
};

export const getTopicsByCategoryId = async (categoryId: string): Promise<Topic[]> => {
  const filteredTopics = mockTopics.filter(topic => topic.categoryId === categoryId)
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime();
    });
  return new Promise(resolve => setTimeout(() => resolve(filteredTopics), 10));
};

export const getFeaturedTopics = async (): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => topic.isFeatured)
      .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime())
  ), 10));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  console.log(`[DEBUG getTopicById] Çağrıldı. Aranan topicId: "${topicId}"`);
  // console.log(`[DEBUG getTopicById] mockTopics içeriği (çağrı anında): `, JSON.stringify(mockTopics.map(t => ({id: t.id, title: t.title})), null, 2));
  const topic = mockTopics.find(t => t.id === topicId);
  if (!topic) {
    console.warn(`[DEBUG getTopicById] KONU BULUNAMADI! ID: "${topicId}" mockTopics içinde yok.`);
    // console.log(`[DEBUG getTopicById] mockTopics'teki tüm ID'ler: `, mockTopics.map(t => t.id));
  } else {
    console.log(`[DEBUG getTopicById] Konu bulundu: ID: "${topic.id}", Başlık: "${topic.title}"`);
  }
  return new Promise(resolve => setTimeout(() => resolve(topic), 10));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  console.log(`[DEBUG getPostsByTopicId] Çağrıldı. Aranan topicId: "${topicId}"`);
  const posts = mockPosts.filter(post => post.topicId === topicId)
      .sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() );
  console.log(`[DEBUG getPostsByTopicId] "${topicId}" için bulunan gönderi sayısı: ${posts.length}`);
  return new Promise(resolve => setTimeout(() => resolve(posts), 10));
};

export const getUserById = async (userId: string): Promise<User | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(mockUsers.find(user => user.id === userId)), 10));
};

export const searchTopics = async (
  query: string,
  categoryFilter?: string,
  tagFilter?: string,
  authorUsername?: string,
  sortBy: string = 'alaka_duzeyi'
): Promise<Topic[]> => {
  const lowerQuery = query.toLowerCase().trim();
  let results = mockTopics.filter(topic => {
    let matchesQuery = true;
    if (lowerQuery) {
      const titleMatch = topic.title.toLowerCase().includes(lowerQuery);
      const tagQueryMatch = topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
      const authorQueryMatch = topic.author.username.toLowerCase().includes(lowerQuery);
      const contentQueryMatch = mockPosts.filter(p => p.topicId === topic.id).some(p => p.content.toLowerCase().includes(lowerQuery));
      matchesQuery = titleMatch || tagQueryMatch || authorQueryMatch || contentQueryMatch;
    }
    if (categoryFilter && categoryFilter !== '_ALL_') matchesQuery = matchesQuery && topic.categoryId === categoryFilter;
    if (tagFilter && tagFilter !== '_ALL_') matchesQuery = matchesQuery && !!topic.tags?.includes(tagFilter);
    if (authorUsername && authorUsername.trim()) matchesQuery = matchesQuery && topic.author.username.toLowerCase() === authorUsername.toLowerCase().trim();
    return matchesQuery;
  });

  switch (sortBy) {
    case 'tarih_yeni': results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
    case 'tarih_eski': results.sort((a, b) => new Date(a.lastReplyAt).getTime() - new Date(b.lastReplyAt).getTime()); break;
    case 'baslik_az': results.sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'baslik_za': results.sort((a, b) => b.title.localeCompare(a.title)); break;
    case 'cevap_sayisi_cok': results.sort((a, b) => (b.postCount || 0) - (a.postCount || 0)); break;
    case 'cevap_sayisi_az': results.sort((a, b) => (a.postCount || 0) - (b.postCount || 0)); break;
    default: results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
  }
  return new Promise(resolve => setTimeout(() => resolve(results), 10));
};

export const mockContests: Contest[] = [
  { id: 'contest1', title: 'En İyi Oyun İncelemesi Yarışması', description: 'En sevdiğiniz oyun hakkında derinlemesine bir inceleme yazın ve harika ödüller kazanın!', startDate: new Date(2024, 6, 1).toISOString(), endDate: new Date(2024, 7, 31).toISOString(), prize: '1000 Puan + "Usta Eleştirmen" Rozeti', status: 'active', icon: AwardIcon },
  { id: 'contest2', title: 'Pixel Art Tasarım Yarışması: "Retro Gelecek"', description: 'Retro ve fütüristik temaları birleştiren bir pixel art oluşturun. Yaratıcılığınızı sergileyin!', startDate: new Date(2024, 7, 15).toISOString(), endDate: new Date(2024, 8, 15).toISOString(), prize: 'Özel "Pixel Büyücüsü" Rozeti + Forumda Öne Çıkarma', status: 'upcoming', icon: PaletteIcon },
];

export const rankSets: RankSet[] = [
  { id: 'general-epic', title: 'Genel Epik Oyun Temalı Rütbeler', icon: Shield, ranks: [ { name: 'Acemi Kaşif' }, { name: 'Yolcu' }, { name: 'Çırak Savaşçı' }, { name: 'Lonca Yoldaşı' }, { name: 'Deneyimli Maceracı' }, { name: 'Bilge Rehber' }, { name: 'Arena Şampiyonu' }, { name: 'Krallık Muhafızı' }, { name: 'Efsanevi Kahraman' }, { name: 'Diyar Lordu/Leydisi' }, { name: 'Yıldızların Fatihi' }, { name: 'Panteon Eliti' } ] },
];


export const getContests = async (): Promise<Contest[]> => new Promise(resolve => setTimeout(() => resolve(mockContests), 10));
export const getAllRankSets = async (): Promise<RankSet[]> => new Promise(resolve => setTimeout(() => resolve(rankSets), 10));

export const flattenCategoriesForSelect = (categories: Category[], depth = 0): { id: string; name: string; depth: number }[] => {
  const flattened: { id: string; name: string; depth: number }[] = [];
  for (const cat of categories) {
    flattened.push({ id: cat.id, name: cat.name, depth });
    if (cat.subCategories) flattened.push(...flattenCategoriesForSelect(cat.subCategories, depth + 1));
  }
  return flattened;
};

export const getFlattenedCategoriesForMoveDialog = async (): Promise<{ id: string; name: string; depth: number }[]> => {
  const allCategories = await getCategories();
  return flattenCategoriesForSelect(allCategories);
};

// --- OTOMATİK HESAPLAMALAR ---
mockUsers.forEach(user => {
  user.totalPosts = mockPosts.filter(p => p.author.id === user.id).length;
  user.totalTopics = mockTopics.filter(t => t.author.id === user.id).length;
});

mockTopics.forEach(topic => {
  const relevantPosts = mockPosts
    .filter(post => post.topicId === topic.id)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  topic.postCount = relevantPosts.length;

  if (relevantPosts.length > 0) {
    const firstPost = relevantPosts[0];
    if (firstPost && firstPost.content) {
        topic.firstPostSnippet = firstPost.content.replace(/<[^>]*>?/gm, '').replace(/\n/g, ' ').substring(0, 150) + (firstPost.content.length > 150 ? '...' : '');
    } else {
        topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : '');
    }
    topic.likeCount = firstPost?.likes || 0;

    const lastReply = relevantPosts[relevantPosts.length - 1];
    topic.lastReplyAt = lastReply.createdAt;
    topic.lastReplyAuthorUsername = lastReply.author.username;
    topic.lastReplyAuthorAvatarUrl = lastReply.author.avatarUrl;
    topic.lastReplyAuthorId = lastReply.author.id;
    if (lastReply && lastReply.content) {
        topic.lastReplySnippet = lastReply.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + (lastReply.content.length > 120 ? '...' : '');
    } else {
        topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
    }

  } else {
    topic.postCount = 0;
    topic.lastReplyAt = topic.createdAt;
    topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : '');
    topic.likeCount = 0;
    topic.lastReplyAuthorUsername = undefined;
    topic.lastReplyAuthorAvatarUrl = undefined;
    topic.lastReplyAuthorId = undefined;
    topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
  }
});
