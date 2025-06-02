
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
    username: 'DebugMaster',
    avatarUrl: 'https://placehold.co/160x160.png?text=DM',
    dataAiHint: 'code avatar',
    description: 'Hataları bulur, sorunları çözer.',
    points: 9999,
    badges: [{ id: 'badge-bugfix', name: 'Hata Avcısı', icon: 'Bug', description: 'Kritik bir hata bildirdi.' }],
    role: 'user',
    rank: 'Sistem Mimarı',
    createdAt: new Date(2022, 11, 1).toISOString(),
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
      { id: 'oyun-lol', name: 'League of Legends (LoL)', slug: 'league-of-legends', description: 'Şampiyonlar, rünler, e-spor ve taktikler.', topicCount: 0, postCount: 0, icon: Target },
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

const now = new Date();

export let mockTopics: Topic[] = [
  {
    id: 'topic-genel-1',
    title: "PixiumGame'e Hoş Geldiniz ve Tanışma Alanı",
    categoryId: 'cat-genel',
    author: gamerGodUser,
    createdAt: new Date(now.setDate(now.getDate() - 5)).toISOString(),
    lastReplyAt: new Date(now.setDate(now.getDate() - 4)).toISOString(),
    postCount: 0, // Otomatik hesaplanacak
    viewCount: 150,
    tags: ['tanışma', 'topluluk', 'yeni üyeler'],
    isFeatured: true,
  },
  {
    id: 'topic-genel-2',
    title: 'Bu Hafta Hangi Oyunları Oynuyorsunuz?',
    categoryId: 'cat-genel',
    author: pixelPrincessUser,
    createdAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
    lastReplyAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    postCount: 0, // Otomatik hesaplanacak
    viewCount: 250,
    tags: ['oyun önerileri', 'haftalık', 'sohbet'],
  },
  {
    id: 'topic-valorant-1',
    title: "Valorant: Yeni Ajan 'Eclipse' Hakkında Ne Düşünüyorsunuz?",
    categoryId: 'oyun-valorant',
    author: cyberNinjaUser,
    createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    lastReplyAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
    postCount: 0, // Otomatik hesaplanacak
    viewCount: 300,
    tags: ['valorant', 'yeni ajan', 'eclipse', 'tartışma'],
    isPinned: true,
  },
  {
    id: 'topic-rehber-pc',
    title: 'Başlangıç Seviyesi İçin En İyi PC Toplama Rehberi',
    categoryId: 'cat-rehberler',
    author: gamerGodUser,
    createdAt: new Date(now.setDate(now.getDate() - 7)).toISOString(),
    lastReplyAt: new Date(now.setDate(now.getDate() - 6)).toISOString(),
    postCount: 0, // Otomatik hesaplanacak
    viewCount: 500,
    tags: ['pc toplama', 'rehber', 'donanım', 'başlangıç'],
  },
];

export let mockPosts: Post[] = [
  // Konu: topic-genel-1
  {
    id: 'post-genel-1-1',
    topicId: 'topic-genel-1',
    author: gamerGodUser,
    content: "Herkese merhaba! PixiumGame forumlarına hoş geldiniz! Burası tüm oyun severlerin buluşma noktası. Lütfen kendinizi tanıtın, hangi oyunları sevdiğinizi ve forumdan beklentilerinizi bizimle paylaşın. İyi eğlenceler!",
    createdAt: new Date(now.setDate(now.getDate() - 5)).toISOString(),
    likes: 25,
  },
  {
    id: 'post-genel-1-2',
    topicId: 'topic-genel-1',
    author: pixelPrincessUser,
    content: "Selamlar! Ben PixelPrincess. Genellikle bağımsız yapımları ve RPG'leri oynamayı seviyorum. Bu topluluğun bir parçası olmaktan heyecan duyuyorum!",
    createdAt: new Date(now.setDate(now.getDate() - 5, now.getHours() + 1)).toISOString(), // 1 saat sonra
    likes: 18,
    quotedPostId: 'post-genel-1-1',
  },
  {
    id: 'post-genel-1-3',
    topicId: 'topic-genel-1',
    author: noobMasterUser,
    content: "Merhaba, ben de aranıza yeni katıldım. FPS oyunlarına yeni başladım, özellikle Valorant hakkında taktikler öğrenmek istiyorum. Yardımcı olabilecek var mı?",
    createdAt: new Date(now.setDate(now.getDate() - 4)).toISOString(),
    likes: 10,
  },

  // Konu: topic-genel-2
  {
    id: 'post-genel-2-1',
    topicId: 'topic-genel-2',
    author: pixelPrincessUser,
    content: "Selam millet! Bu hafta ben 'Stardew Valley'e geri döndüm, biraz çiftçilik ve madencilik yapıyorum. Bir de 'Hades'te yeni bir kaçış denemesi yapacağım. Siz neler oynuyorsunuz?",
    createdAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
    likes: 22,
  },
  {
    id: 'post-genel-2-2',
    topicId: 'topic-genel-2',
    author: cyberNinjaUser,
    content: "Ben bu aralar 'Cyberpunk 2077'nin yeni güncellemesini deniyorum. Phantom Liberty efsane olmuş. Arada da rekabetçi 'Apex Legends' maçları atıyorum.",
    createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    likes: 15,
  },

  // Konu: topic-valorant-1
  {
    id: 'post-valorant-1-1',
    topicId: 'topic-valorant-1',
    author: cyberNinjaUser,
    content: "Valorant'a gelen yeni ajan Eclipse'i deneyen var mı? Duman yetenekleri ve ultisi bana biraz karışık geldi ama potansiyeli yüksek gibi. Sizce metayı nasıl etkiler?",
    createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
    likes: 30,
  },
  {
    id: 'post-valorant-1-2',
    topicId: 'topic-valorant-1',
    author: gamerGodUser,
    content: "Eclipse kesinlikle profesyonel arenada çokça tercih edilecek bir ajan olacak gibi duruyor. Özellikle ultisi, alan kontrolü açısından çok güçlü. Dumanlarını doğru kullanmak ustalık isteyecek.",
    createdAt: new Date(now.setDate(now.getDate() - 2, now.getHours() + 2)).toISOString(), // 2 saat sonra
    likes: 20,
  },
  {
    id: 'post-valorant-1-3',
    topicId: 'topic-valorant-1',
    author: pixelPrincessUser,
    content: "Bence Eclipse'in tasarımı harika olmuş! Yetenekleri de hem defansif hem de ofansif oyuna uygun. Ama evet, @GamerGod'un dediği gibi, ustalaşması zaman alabilir.",
    createdAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
    likes: 12,
    quotedPostId: 'post-valorant-1-2',
  },

  // Konu: topic-rehber-pc
  {
    id: 'post-rehber-pc-1',
    topicId: 'topic-rehber-pc',
    author: gamerGodUser,
    content: `Merhaba arkadaşlar,
PC toplamaya yeni başlayacaklar için kapsamlı bir rehber hazırladım. Bütçenize göre işlemci, ekran kartı, RAM ve diğer bileşenleri seçerken nelere dikkat etmeniz gerektiğini anlatıyorum.

**1. Bütçe Belirleme:**
Ne kadar harcayabileceğinizi belirleyin. Bu, tüm seçimlerinizi etkileyecek en önemli faktör.

**2. İşlemci (CPU):**
Oyun için Intel Core i5 veya AMD Ryzen 5 serisi genellikle iyi bir başlangıçtır.

**3. Ekran Kartı (GPU):**
Oyun performansını en çok etkileyen bileşendir. NVIDIA GeForce RTX veya AMD Radeon RX serilerine göz atabilirsiniz.

**4. RAM:**
Günümüz oyunları için en az 16GB RAM önerilir (3200MHz veya üstü).

**5. Depolama (SSD/HDD):**
Hızlı yükleme süreleri için kesinlikle NVMe SSD tercih edin. Oyun ve işletim sistemi için en az 500GB - 1TB.

**6. Anakart:**
Seçtiğiniz işlemciyle uyumlu bir soket tipine (örn: LGA1700, AM5) ve yonga setine sahip olmalı.

**7. Güç Kaynağı (PSU):**
Sisteminizin toplam güç tüketiminden biraz daha yüksek watt değerine sahip, 80+ Bronze veya üstü sertifikalı bir PSU seçin.

**8. Kasa:**
İyi hava akışına sahip ve bileşenlerinizle uyumlu bir kasa seçin.

Umarım bu rehber işinize yarar! Sorularınız olursa çekinmeyin.`,
    createdAt: new Date(now.setDate(now.getDate() - 7)).toISOString(),
    likes: 45,
  },
  {
    id: 'post-rehber-pc-2',
    topicId: 'topic-rehber-pc',
    author: noobMasterUser,
    content: "Çok teşekkürler @GamerGod! Bu rehber tam da aradığım şeydi. Acaba 15.000 TL bütçeyle nasıl bir sistem toplanabilir, bir fikrin var mı?",
    createdAt: new Date(now.setDate(now.getDate() - 6)).toISOString(),
    likes: 8,
    quotedPostId: 'post-rehber-pc-1',
  },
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
  // console.log(`[getTopicById] Çağrıldı. Aranan topicId: "${topicId}"`);
  // console.log(`[getTopicById] mockTopics içindeki mevcut ID'ler: `, mockTopics.map(t => t.id));
  const topic = mockTopics.find(t => t.id === topicId);
  // if (!topic) {
  // console.warn(`[getTopicById] KONU BULUNAMADI! ID: "${topicId}" mockTopics içinde yok.`);
  // } else {
  // console.log(`[getTopicById] Konu bulundu: ID: "${topic.id}", Başlık: "${topic.title}"`);
  // }
  return new Promise(resolve => setTimeout(() => resolve(topic), 20)); // Simüle edilmiş ağ gecikmesi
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

  switch (sortBy) {
    case 'tarih_yeni': results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
    case 'tarih_eski': results.sort((a, b) => new Date(a.lastReplyAt).getTime() - new Date(b.lastReplyAt).getTime()); break;
    case 'baslik_az': results.sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'baslik_za': results.sort((a, b) => b.title.localeCompare(a.title)); break;
    case 'cevap_sayisi_cok': results.sort((a, b) => (b.postCount || 0) - (a.postCount || 0)); break;
    case 'cevap_sayisi_az': results.sort((a, b) => (a.postCount || 0) - (b.postCount || 0)); break;
    default: results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime()); break;
  }
  return new Promise(resolve => setTimeout(() => resolve(results), 50));
};

export const mockContests: Contest[] = [
  { id: 'contest1', title: 'En İyi Oyun İncelemesi Yarışması', description: 'En sevdiğiniz oyun hakkında derinlemesine bir inceleme yazın ve harika ödüller kazanın!', startDate: new Date(2024, 6, 1).toISOString(), endDate: new Date(2024, 7, 31).toISOString(), prize: '1000 Puan + "Usta Eleştirmen" Rozeti', status: 'active', icon: AwardIcon },
  { id: 'contest2', title: 'Pixel Art Tasarım Yarışması: "Retro Gelecek"', description: 'Retro ve fütüristik temaları birleştiren bir pixel art oluşturun. Yaratıcılığınızı sergileyin!', startDate: new Date(2024, 7, 15).toISOString(), endDate: new Date(2024, 8, 15).toISOString(), prize: 'Özel "Pixel Büyücüsü" Rozeti + Forumda Öne Çıkarma', status: 'upcoming', icon: PaletteIcon },
];

export const rankSets: RankSet[] = [
  { id: 'general-epic', title: 'Genel Epik Oyun Temalı Rütbeler', icon: Shield, ranks: [ { name: 'Acemi Kaşif' }, { name: 'Yolcu' }, { name: 'Çırak Savaşçı' }, { name: 'Lonca Yoldaşı' }, { name: 'Deneyimli Maceracı' }, { name: 'Bilge Rehber' }, { name: 'Arena Şampiyonu' }, { name: 'Krallık Muhafızı' }, { name: 'Efsanevi Kahraman' }, { name: 'Diyar Lordu/Leydisi' }, { name: 'Yıldızların Fatihi' }, { name: 'Panteon Eliti' } ] },
];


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
        topic.lastReplySnippet = "Bu konuda henüz cevap yok."; // Bu durum pek olası değil, çünkü en az bir post (ilk post) var.
    }

  } else { // Eğer bir konunun hiç gönderisi yoksa (bu durum, gönderi eklemeden önce olabilir veya bir hata sonucu olabilir)
    topic.postCount = 0;
    topic.lastReplyAt = topic.createdAt; // Son cevap zamanı, konu oluşturulma zamanı olsun
    topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : ''); // Başlığı özet olarak kullan
    topic.likeCount = 0;
    topic.lastReplyAuthorUsername = undefined; // Son cevap veren yok
    topic.lastReplyAuthorAvatarUrl = undefined;
    topic.lastReplyAuthorId = undefined;
    topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
  }
});
