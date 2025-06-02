
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical, Code2, HardDrive, Youtube, Mic2, Feather, Building, Settings2, BarChart3, MessageCircleQuestion, LifeBuoy, Users2, GitFork, PenTool, Server, Newspaper, Briefcase, Columns, Zap as ZapIcon, Palette as PaletteIcon, Award as AwardIcon, MessageCircleQuestion as FeedbackIcon, BookOpen as GuideIcon, Users as KlanIcon, ServerCog, History, Tags, SortAsc, SortDesc, UserSearch, Clock, CheckCircle, AlertTriangle, Car as LucideCarIcon, Smile, Wrench, MessageSquare as ChatIcon, UserCheck, FilePlus2, ThumbsUp, Gift, Eye, FolderKanban, TestTube2, FlaskConical } from 'lucide-react';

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
];

const gamerGodUser = mockUsers.find(u => u.id === 'user1')!;
const pixelPrincessUser = mockUsers.find(u => u.id === 'user2')!;
const noobMasterUser = mockUsers.find(u => u.id === 'user3')!;
const cyberNinjaUser = mockUsers.find(u => u.id === 'user4')!;

// BASİTLEŞTİRİLMİŞ KATEGORİ LİSTESİ
export const mockCategories: Category[] = [
  {
    id: 'cat-genel',
    name: 'Genel Tartışma',
    description: 'Oyunlarla ilgili her şey hakkında konuşun, haberleri paylaşın!',
    slug: 'genel-tartisma',
    topicCount: 0,
    postCount: 0,
    icon: MessageSquare,
  },
  {
    id: 'cat-oyun-haberleri',
    name: 'Oyun Haberleri ve İncelemeleri',
    description: 'En son oyun duyuruları, çıkış tarihleri, yamalar ve detaylı incelemeler.',
    slug: 'oyun-haberleri-incelemeleri',
    topicCount: 0,
    postCount: 0,
    icon: Newspaper,
  },
  {
    id: 'cat-populer-oyunlar',
    name: 'Popüler Oyunlar ve Seriler',
    description: 'Geniş kitlelere hitap eden oyunlar için özel alanlar.',
    slug: 'populer-oyunlar',
    topicCount: 0,
    postCount: 0,
    icon: Gamepad2,
    subCategories: [
      { id: 'oyun-valorant', name: 'Valorant Arena', slug: 'valorant-arena', description: 'Ajanlar, haritalar ve stratejiler.', topicCount: 0, postCount: 0, icon: ShieldCheck },
      { id: 'oyun-minecraft', name: 'Minecraft Dünyaları', slug: 'minecraft-dunyalari', description: 'Yaratıcılığınızı serbest bırakın, maceralara atılın.', topicCount: 0, postCount: 0, icon: Columns },
    ]
  },
  {
    id: 'cat-rehberler',
    name: 'Rehberler, İpuçları & Çözümler',
    description: 'Oyun rehberleri, ipuçları ve stratejiler paylaşın ve bulun.',
    slug: 'rehberler-cozumler',
    topicCount: 0,
    postCount: 0,
    icon: GuideIcon,
  },
];

const now = Date.now();

// YENİ, ÇALIŞAN PROTOTİP KONULAR
export const mockTopics: Topic[] = [
  {
    id: 'topic-welcome',
    title: 'PixiumGame Topluluğuna Hoş Geldiniz!',
    categoryId: 'cat-genel',
    author: gamerGodUser,
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    lastReplyAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    postCount: 0,
    viewCount: 1150,
    tags: ['hoşgeldiniz', 'duyuru', 'kurallar'],
    isPinned: true,
    isFeatured: true,
  },
  {
    id: 'topic-best-moments-2024',
    title: '2024 Yılının En Unutulmaz Oyun Anları Nelerdi?',
    categoryId: 'cat-genel',
    author: pixelPrincessUser,
    createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    lastReplyAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    postCount: 0,
    viewCount: 250,
    tags: ['tartışma', '2024', 'oyun anları'],
    isFeatured: true,
  },
  {
    id: 'topic-valorant-new-agent',
    title: 'Valorant\'a Gelecek Yeni Ajan Hakkında Sızıntılar!',
    categoryId: 'oyun-valorant',
    author: cyberNinjaUser,
    createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    lastReplyAt: new Date(now - 10 * 60 * 1000).toISOString(), // 10 mins ago
    postCount: 0,
    viewCount: 310,
    tags: ['valorant', 'yeni ajan', 'sızıntı'],
  },
  {
    id: 'topic-minecraft-survival-guide',
    title: 'Minecraft Hayatta Kalma Modu İçin İpuçları',
    categoryId: 'oyun-minecraft', // Bu slug'a sahip bir kategori mockCategories'de olmalı
    author: noobMasterUser,
    createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    lastReplyAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    postCount: 0,
    viewCount: 150,
    tags: ['minecraft', 'hayatta kalma', 'rehber'],
  },
  {
    id: 'topic-elden-ring-boss-guide',
    title: 'Elden Ring: En Zor Boss İçin Detaylı Rehber',
    categoryId: 'cat-rehberler',
    author: gamerGodUser,
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
    lastReplyAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    postCount: 0,
    viewCount: 550,
    tags: ['elden ring', 'boss', 'rehber', 'zor oyun'],
    isFeatured: true,
  },
];

// YENİ, ÇALIŞAN PROTOTİP GÖNDERİLER
export const mockPosts: Post[] = [
  // topic-welcome gönderileri
  {
    id: 'post-welcome-1',
    topicId: 'topic-welcome',
    author: gamerGodUser,
    content: 'Herkese PixiumGame\'e hoş geldiniz! Burası tüm oyuncuların buluşma noktası. Lütfen forum kurallarımızı okuyun ve keyifli tartışmalara katılın!',
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 120,
  },
  {
    id: 'post-welcome-2',
    topicId: 'topic-welcome',
    author: pixelPrincessUser,
    content: 'Harika bir platform olmuş, emeği geçen herkese teşekkürler! Kuralları okudum, sabırsızlıkla tartışmalara katılmayı bekliyorum.',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 75,
    quotedPostId: 'post-welcome-1'
  },
  {
    id: 'post-welcome-3',
    topicId: 'topic-welcome',
    author: noobMasterUser,
    content: 'Selamlar! Yeni üye oldum, umarım burada çok şey öğrenirim.',
    createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
  },

  // topic-best-moments-2024 gönderileri
  {
    id: 'post-moments-1',
    topicId: 'topic-best-moments-2024',
    author: pixelPrincessUser,
    content: 'Sizce 2024 yılında yaşadığınız en unutulmaz oyun anı neydi? Benim için kesinlikle **Baldur\'s Gate 3**\'te yaptığım bir seçim ve sonuçlarıydı!',
    createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 55,
  },
  {
    id: 'post-moments-2',
    topicId: 'topic-best-moments-2024',
    author: gamerGodUser,
    content: '> **PixelPrincess yazdı:**\n> Benim için kesinlikle **Baldur\'s Gate 3**\'te yaptığım bir seçim ve sonuçlarıydı!\n\nBG3 gerçekten efsaneydi! Benim için de **Cyberpunk 2077: Phantom Liberty** finali çok etkileyiciydi.',
    createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 40,
    quotedPostId: 'post-moments-1'
  },
  {
    id: 'post-moments-3',
    topicId: 'topic-best-moments-2024',
    author: cyberNinjaUser,
    content: 'Ben de **Alan Wake 2** oynarken yaşadığım gerilim dolu anları unutamıyorum.',
    createdAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
    likes: 30,
  },

  // topic-valorant-new-agent gönderileri
  {
    id: 'post-valorant-1',
    topicId: 'topic-valorant-new-agent',
    author: cyberNinjaUser,
    content: 'Valorant\'a gelecek yeni ajanla ilgili sızıntıları duydunuz mu? Yetenekleri çok ilginç görünüyor. Sizce meta_yı nasıl etkiler?',
    createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 65,
  },
  {
    id: 'post-valorant-2',
    topicId: 'topic-valorant-new-agent',
    author: gamerGodUser,
    content: 'Evet, sızıntıları gördüm. Eğer yetenekleri doğruysa, özellikle **savunma tarafında** çok güçlü olabilir. Bakalım resmi duyuru ne zaman gelecek.',
    createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 42,
  },
   {
    id: 'post-valorant-3',
    topicId: 'topic-valorant-new-agent',
    author: pixelPrincessUser,
    content: '> **CyberNinja yazdı:**\n> Valorant\'a gelecek yeni ajanla ilgili sızıntıları duydunuz mu?\n\nYeni bir düellocu mu yoksa kontrol uzmanı mı olacak acaba? Merakla bekliyorum!',
    createdAt: new Date(now - 10 * 60 * 1000).toISOString(),
    likes: 18,
    quotedPostId: 'post-valorant-1'
  },

  // topic-minecraft-survival-guide gönderileri
  {
    id: 'post-minecraft-1',
    topicId: 'topic-minecraft-survival-guide',
    author: noobMasterUser,
    content: 'Minecraft hayatta kalma moduna yeni başladım. İlk geceyi atlatmak için ne gibi ipuçları verebilirsiniz? Sürekli ölüyorum :(',
    createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 10,
  },
  {
    id: 'post-minecraft-2',
    topicId: 'topic-minecraft-survival-guide',
    author: pixelPrincessUser,
    content: 'Hoş geldin! İlk olarak hemen bir sığınak yapmalısın. Biraz odun topla, çalışma masası yap ve kendine basit bir kazma/balta üret. Gece olmadan önce etrafı biraz aydınlatmak için meşale yapmayı da unutma!',
    createdAt: new Date(now - 23 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-minecraft-3',
    topicId: 'topic-minecraft-survival-guide',
    author: gamerGodUser,
    content: '> **NoobMaster69 yazdı:**\n> Minecraft hayatta kalma moduna yeni başladım.\n\nİlk sığınağın için en güvenli yerlerden biri bir dağın yamacını kazmak olabilir. Yatak yapmak için de koyun bulup yün toplaman gerekecek.',
    createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    likes: 18,
    quotedPostId: 'post-minecraft-1'
  },

  // topic-elden-ring-boss-guide gönderileri
  {
    id: 'post-eldenring-1',
    topicId: 'topic-elden-ring-boss-guide',
    author: gamerGodUser,
    content: 'Elden Ring\'deki Malenia, Blade of Miquella boss\'u için kapsamlı bir rehber hazırladım. Taktikler, build önerileri ve saldırı paternleri burada!\n\n```\n**Temel Taktikler:**\n1. Waterfowl Dance saldırısından kaçınmak için zamanlamaya dikkat edin.\n2. Kanama (Bleed) veya Donma (Frostbite) etkili silahlar kullanın.\n3. Mimic Tear ruhunu +10 yapmak işinizi çok kolaylaştırır.\n```',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 90,
  },
  {
    id: 'post-eldenring-2',
    topicId: 'topic-elden-ring-boss-guide',
    author: pixelPrincessUser,
    content: 'Harika bir rehber olmuş, teşekkürler! Ben de bu boss\'ta çok zorlanmıştım. Black Knife Tiche ruhu da oldukça işe yarıyor ikinci fazda.',
    createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 33,
  },
  {
    id: 'post-eldenring-3',
    topicId: 'topic-elden-ring-boss-guide',
    author: noobMasterUser,
    content: '> **GamerGod yazdı:**\n> Kanama (Bleed) veya Donma (Frostbite) etkili silahlar kullanın.\n\nHangi silahları önerirsin kanama için? Rivers of Blood hala güçlü mü?',
    createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 12,
    quotedPostId: 'post-eldenring-1'
  },
];

// MEVCUT DİĞER VERİLER (Contest, RankSets) - Bunlara dokunmadım
export const mockContests: Contest[] = [
  { id: 'contest1', title: 'En İyi Oyun İncelemesi Yarışması', description: 'En sevdiğiniz oyun hakkında derinlemesine bir inceleme yazın ve harika ödüller kazanın!', startDate: new Date(2024, 6, 1).toISOString(), endDate: new Date(2024, 7, 31).toISOString(), prize: '1000 Puan + "Usta Eleştirmen" Rozeti', status: 'active', icon: AwardIcon },
  { id: 'contest2', title: 'Pixel Art Tasarım Yarışması: "Retro Gelecek"', description: 'Retro ve fütüristik temaları birleştiren bir pixel art oluşturun. Yaratıcılığınızı sergileyin!', startDate: new Date(2024, 7, 15).toISOString(), endDate: new Date(2024, 8, 15).toISOString(), prize: 'Özel "Pixel Büyücüsü" Rozeti + Forumda Öne Çıkarma', status: 'upcoming', icon: PaletteIcon },
];

export const rankSets: RankSet[] = [
  { id: 'general-epic', title: 'Genel Epik Oyun Temalı Rütbeler', icon: Shield, ranks: [ { name: 'Acemi Kaşif' }, { name: 'Yolcu' }, { name: 'Çırak Savaşçı' }, { name: 'Lonca Yoldaşı' }, { name: 'Deneyimli Maceracı' }, { name: 'Bilge Rehber' }, { name: 'Arena Şampiyonu' }, { name: 'Krallık Muhafızı' }, { name: 'Efsanevi Kahraman' }, { name: 'Diyar Lordu/Leydisi' }, { name: 'Yıldızların Fatihi' }, { name: 'Panteon Eliti' } ] },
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
  return new Promise(resolve => setTimeout(() => resolve(categoriesWithCounts), 50));
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
  const categoriesWithCounts = await getCategories(); // Sayımları güncel kategorileri al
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
  return new Promise(resolve => setTimeout(() => resolve(findInCategory(categoriesWithCounts)), 50));
};

export const getTopicsByCategoryId = async (categoryId: string): Promise<Topic[]> => {
  const filteredTopics = mockTopics.filter(topic => topic.categoryId === categoryId)
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime();
    });
  return new Promise(resolve => setTimeout(() => resolve(filteredTopics), 50));
};

export const getFeaturedTopics = async (): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => topic.isFeatured)
      .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime())
  ), 50));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  const topic = mockTopics.find(t => t.id === topicId);
  return new Promise(resolve => setTimeout(() => resolve(topic), 50));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockPosts.filter(post => post.topicId === topicId)
      .sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() )
  ), 50));
};

export const getUserById = async (userId: string): Promise<User | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(mockUsers.find(user => user.id === userId)), 50));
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

  // Sıralama mantığı... (kısaltıldı)
  switch (sortBy) {
    case 'tarih_yeni': results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
    case 'tarih_eski': results.sort((a, b) => new Date(a.lastReplyAt).getTime() - new Date(b.lastReplyAt).getTime()); break;
    // Diğer sıralama ölçütleri eklenebilir
    default: results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
  }
  return new Promise(resolve => setTimeout(() => resolve(results), 50));
};

export const getContests = async (): Promise<Contest[]> => new Promise(resolve => setTimeout(() => resolve(mockContests), 50));
export const getAllRankSets = async (): Promise<RankSet[]> => new Promise(resolve => setTimeout(() => resolve(rankSets), 50));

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
    topic.firstPostSnippet = firstPost.content.replace(/<[^>]*>?/gm, '').replace(/\n/g, ' ').substring(0, 150) + (firstPost.content.length > 150 ? '...' : '');
    topic.likeCount = firstPost.likes || 0;

    const lastReply = relevantPosts[relevantPosts.length - 1];
    topic.lastReplyAt = lastReply.createdAt;
    topic.lastReplyAuthorUsername = lastReply.author.username;
    topic.lastReplyAuthorAvatarUrl = lastReply.author.avatarUrl;
    topic.lastReplyAuthorId = lastReply.author.id;
    topic.lastReplySnippet = lastReply.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + (lastReply.content.length > 120 ? '...' : '');
  } else {
    // Gönderisi olmayan konular için varsayılan değerler
    topic.postCount = 0;
    topic.lastReplyAt = topic.createdAt; // Son cevap zamanı, konu oluşturma zamanı olsun
    topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : ''); // Başlıktan özet
    topic.likeCount = 0;
    topic.lastReplyAuthorUsername = undefined;
    topic.lastReplyAuthorAvatarUrl = undefined;
    topic.lastReplyAuthorId = undefined;
    topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
  }
});
