import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical } from 'lucide-react';

export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'GamerGod',
    avatarUrl: 'https://placehold.co/160x160.png',
    coverImageUrl: 'https://placehold.co/1200x300.png?text=GamerGod+Cover',
    dataAiHint: 'gaming avatar space',
    description: 'FPS profesyoneli, retro oyunları sever. Hafta sonları yayın yapıyor!',
    linkedGameAccounts: [
      { platform: 'Steam', accountId: 'gamergod123', url: 'https://steamcommunity.com/id/gamergod123' },
      { platform: 'PSN', accountId: 'GamerGod_PS' }
    ],
    points: 1250,
    badges: [
      { id: 'badge1', name: 'Forum Öncüsü', icon: 'Award', description: 'İlk hafta katıldı!' },
      { id: 'badge2', name: 'En İyi Katkıda Bulunan', icon: 'Star', description: 'Geçen ay en yardımcı gönderiler.' },
    ],
    role: 'admin',
    rank: 'Efsanevi Kahraman', // Updated rank
    createdAt: new Date(2023, 0, 15).toISOString(),
  },
  {
    id: 'user2',
    username: 'PixelPrincess',
    avatarUrl: 'https://placehold.co/160x160.png?text=PP',
    coverImageUrl: 'https://placehold.co/1200x300.png?text=PixelPrincess+Cover',
    dataAiHint: 'female avatar fantasy',
    description: 'Bağımsız oyun meraklısı ve RPG aşığı.',
    linkedGameAccounts: [{ platform: 'Nintendo', accountId: 'PixelP' }],
    points: 800,
    badges: [{ id: 'badge3', name: 'Yardımsever El', icon: 'Handshake', description: '10 çözüm sağladı.' }],
    role: 'moderator',
    rank: 'Bilge Rehber', // Updated rank
    createdAt: new Date(2023, 1, 20).toISOString(),
  },
  {
    id: 'user3',
    username: 'NoobMaster69',
    avatarUrl: 'https://placehold.co/160x160.png?text=NM',
    coverImageUrl: 'https://placehold.co/1200x300.png?text=NoobMaster+Cover',
    dataAiHint: 'anonymous avatar',
    description: 'Sadece öğrenmek için buradayım!',
    points: 50,
    badges: [],
    role: 'user',
    rank: 'Acemi Kaşif', // Updated rank
    createdAt: new Date(2024, 5, 1).toISOString(),
  },
];

export const mockCategories: Category[] = [
  {
    id: 'cat1',
    name: 'Genel Tartışma',
    description: 'Oyunlarla ilgili her şey hakkında konuşun!',
    slug: 'genel-tartisma',
    topicCount: 120,
    postCount: 1500,
    icon: MessageSquare,
  },
  {
    id: 'cat-oyun-turleri',
    name: 'Oyun Türleri',
    description: 'Farklı oyun türlerine özel tartışmalar.',
    slug: 'oyun-turleri',
    topicCount: 0,
    postCount: 0,
    icon: ListTree,
    subCategories: [
      { id: 'tur-strateji', name: 'Strateji Oyunları', slug: 'strateji-oyunlari', description: 'Derinlemesine strateji ve taktikler.', topicCount: 20, postCount: 150, icon: Brain },
      { id: 'tur-fps', name: 'FPS Oyunları', slug: 'fps-oyunlari', description: 'Nişancılık ve aksiyon dolu anlar.', topicCount: 35, postCount: 280, icon: Crosshair },
      { id: 'tur-spor', name: 'Spor Oyunları', slug: 'spor-oyunlari', description: 'Sanal sahalarda rekabet.', topicCount: 15, postCount: 120, icon: Goal },
    ]
  },
  {
    id: 'cat-oyun-platformlari',
    name: 'Oyun Platformları',
    description: 'Farklı oyun platformlarına özel topluluklar.',
    slug: 'oyun-platformlari',
    topicCount: 0,
    postCount: 0,
    icon: Container,
    subCategories: [
      { id: 'platform-pc', name: 'PC Oyuncuları', slug: 'pc-oyunculari', description: 'Masaüstü ve dizüstü bilgisayar oyuncuları için.', topicCount: 50, postCount: 400, icon: Laptop },
      { id: 'platform-konsol', name: 'Konsol Oyuncuları', slug: 'konsol-oyunculari', description: 'PlayStation, Xbox, Nintendo ve diğer konsollar.', topicCount: 40, postCount: 350, icon: Gamepad2 },
      { id: 'platform-mobil', name: 'Mobil Oyuncular', slug: 'mobil-oyuncular', description: 'Akıllı telefon ve tabletlerde oyun keyfi.', topicCount: 25, postCount: 200, icon: Smartphone },
    ]
  },
  {
    id: 'cat2',
    name: 'Popüler Oyunlar ve Seriler',
    description: 'Geniş kitlelere hitap eden oyunlar için özel alanlar.',
    slug: 'populer-oyunlar',
    topicCount: 5,
    postCount: 25,
    icon: Gamepad2,
    subCategories: [
      { id: 'subcat2-1', name: 'CyberRush 2088', slug: 'cyberrush-2088', description: 'CyberRush 2088 hakkında her şey', topicCount: 2, postCount: 10, icon: Target},
      { id: 'subcat2-2', name: 'Mystic Realms RPG', slug: 'mystic-realms-rpg', description: 'Görevler, yapılar ve hikaye', topicCount: 3, postCount: 15, icon: Shield},
    ]
  },
  {
    id: 'cat3',
    name: 'Teknik Destek',
    description: 'Oyun hataları veya donanım sorunları için yardıma mı ihtiyacınız var?',
    slug: 'teknik-destek',
    topicCount: 45,
    postCount: 300,
    icon: HelpCircle,
  },
  {
    id: 'cat4',
    name: 'Rehberler & Çözümler',
    description: 'Oyun rehberleri paylaşın ve bulun.',
    slug: 'rehberler',
    topicCount: 75,
    postCount: 600,
    icon: Brain,
  },
  {
    id: 'cat5',
    name: 'Klan & Takım Alımı',
    description: 'Oyun takımınız için üye bulun veya üye olun.',
    slug: 'klanlar-takimlar',
    topicCount: 30,
    postCount: 200,
    icon: Users,
  },
  {
    id: 'cat6',
    name: 'E-Spor Köşesi',
    description: 'Profesyonel oyunculuk, turnuvalar ve etkinlikler hakkında tartışın.',
    slug: 'espor',
    topicCount: 60,
    postCount: 700,
    icon: Trophy,
  },
  {
    id: 'cat7',
    name: 'Retro Oyunlar',
    description: 'Klasik oyunlar için nostalji şeridi.',
    slug: 'retro-oyunlar',
    topicCount: 25,
    postCount: 150,
    icon: Ghost,
  },
];

export const mockTopics: Topic[] = [
  {
    id: 'topic1',
    title: 'Nexus Hub\'a Hoş Geldiniz!',
    categoryId: 'cat1',
    author: mockUsers[0],
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    lastReplyAt: new Date(2023, 0, 16, 12, 30, 0).toISOString(),
    postCount: 5,
    viewCount: 150,
    tags: ['hoşgeldiniz', 'duyuru'],
    isPinned: true,
    isFeatured: true,
  },
  {
    id: 'topic2',
    title: '2024\'ün en iyi oyun anları?',
    categoryId: 'cat1',
    author: mockUsers[1],
    createdAt: new Date(2024, 0, 1, 14, 0, 0).toISOString(),
    lastReplyAt: new Date(2024, 0, 2, 9, 15, 0).toISOString(),
    postCount: 25,
    viewCount: 500,
    tags: ['tartışma', 'öne çıkanlar'],
    isFeatured: true,
  },
  {
    id: 'topic3',
    title: 'CyberRush 2088 - Yama 1.5 Tartışması',
    categoryId: 'subcat2-1',
    author: mockUsers[0],
    createdAt: new Date(2024, 4, 10, 11,0,0).toISOString(),
    lastReplyAt: new Date(2024, 4, 11, 11,0,0).toISOString(),
    postCount: 15,
    viewCount: 220,
    tags: ['cyberrush', 'yama', 'güncelleme'],
  },
  {
    id: 'topic4',
    title: 'Mystic Realms - Gizli Boss Rehberi',
    categoryId: 'subcat2-2',
    author: mockUsers[1],
    createdAt: new Date(2024, 3, 5, 18,0,0).toISOString(),
    lastReplyAt: new Date(2024, 3, 7, 18,0,0).toISOString(),
    postCount: 8,
    viewCount: 310,
    tags: ['mystic-realms', 'rehber', 'boss'],
    isFeatured: true,
  },
  {
    id: 'topic5',
    title: 'PC Toplama Yardımı - RTX 4090 Aşırı Isınıyor',
    categoryId: 'platform-pc',
    author: mockUsers[2],
    createdAt: new Date(2024, 5, 1, 10,0,0).toISOString(),
    lastReplyAt: new Date(2024, 5, 2, 10,0,0).toISOString(),
    postCount: 12,
    viewCount: 90,
    tags: ['pc-toplama', 'donanım', 'rtx4090'],
  },
  {
    id: 'topic6',
    title: 'En İyi Strateji Oyunu Hangisi?',
    categoryId: 'tur-strateji',
    author: mockUsers[0],
    createdAt: new Date(2024, 5, 3, 10,0,0).toISOString(),
    lastReplyAt: new Date(2024, 5, 4, 10,0,0).toISOString(),
    postCount: 18,
    viewCount: 150,
    tags: ['strateji', 'tartışma', 'favoriler'],
  }
];

export const mockPosts: Post[] = [
  {
    id: 'post1',
    topicId: 'topic1',
    author: mockUsers[0],
    content: 'Herkese Nexus Hub\'a hoş geldiniz! Burada olduğunuz için heyecanlıyız. Kendinizi tanıtmaktan ve forumları keşfetmekten çekinmeyin.',
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    likes: 15,
  },
  {
    id: 'post2',
    topicId: 'topic1',
    author: mockUsers[1],
    content: 'Bu topluluğun bir parçası olmaktan heyecan duyuyorum! Harika görünüyor.',
    createdAt: new Date(2023, 0, 15, 11, 30, 0).toISOString(),
    likes: 8,
    quotedPostId: 'post1'
  },
  {
    id: 'post3',
    topicId: 'topic2',
    author: mockUsers[1],
    content: "Bu yılki mutlak favori oyun anlarınız nelerdi? Benim için Elden Ring'deki o boss'u sonunda yenmekti!",
    createdAt: new Date(2024, 0, 1, 14, 5, 0).toISOString(),
    likes: 22,
  },
  {
    id: 'post4',
    topicId: 'topic2',
    author: mockUsers[2],
    content: "Kesinlikle Baldur's Gate 3'ün ana hikayesini bitirmek. Ne epik bir yolculuktu!",
    createdAt: new Date(2024, 0, 1, 16, 20, 0).toISOString(),
    likes: 18,
  },
  {
    id: 'post5',
    topicId: 'topic3',
    author: mockUsers[0],
    content: "CyberRush 2088 için yeni yama yayında! Yeni özellikler ve hata düzeltmeleri hakkındaki düşünceleriniz neler?",
    createdAt: new Date(2024, 4, 10, 11, 5, 0).toISOString(),
    likes: 10,
  },
  {
    id: 'post6',
    topicId: 'topic5',
    author: mockUsers[2],
    content: "Yeni RTX 4090'ım çok ısınıyor, yük altında 90C gibi. Bu normal mi? Kasanın hava akışı iyi sanırım. Tavsiyesi olan var mı?",
    createdAt: new Date(2024, 5, 1, 10, 2, 0).toISOString(),
    likes: 2,
  },
  {
    id: 'post7',
    topicId: 'topic5',
    author: mockUsers[0],
    content: "90C, tam yük altında bile bir 4090 için kesinlikle yüksek bir değer. Hangi kasa ve fan düzenini kullanıyorsunuz? Undervolting denediniz mi? Ayrıca soğutucunun doğru takılıp takılmadığını kontrol edin.",
    createdAt: new Date(2024, 5, 1, 12, 15, 0).toISOString(),
    likes: 5,
    isSolution: true,
  },
  {
    id: 'post8',
    topicId: 'topic6',
    author: mockUsers[1],
    content: "Bence Age of Empires II hala en iyisi! Ama Civilization VI da saatlerimi aldı.",
    createdAt: new Date(2024, 5, 3, 14, 0, 0).toISOString(),
    likes: 7,
  }
];

export const mockContests: Contest[] = [
  {
    id: 'contest1',
    title: 'En İyi Oyun İncelemesi Yarışması',
    description: 'En sevdiğiniz oyun hakkında derinlemesine bir inceleme yazın ve harika ödüller kazanın!',
    startDate: new Date(2024, 6, 1).toISOString(),
    endDate: new Date(2024, 6, 31).toISOString(),
    prize: '1000 Puan + "Usta Eleştirmen" Rozeti',
    status: 'active',
    icon: Award,
  },
  {
    id: 'contest2',
    title: 'Pixel Art Tasarım Yarışması',
    description: 'Oyun temalı bir pixel art oluşturun. Yaratıcılığınızı sergileyin!',
    startDate: new Date(2024, 5, 15).toISOString(),
    endDate: new Date(2024, 6, 15).toISOString(),
    prize: 'Özel "Pixel Büyücüsü" Rozeti + Forumda Öne Çıkarma',
    status: 'upcoming',
    icon: Palette,
  },
  {
    id: 'contest3',
    title: 'Hızlı Koşu (Speedrun) Gösterisi',
    description: 'Favori oyununuzda bir speedrun videosu paylaşın.',
    startDate: new Date(2024, 4, 1).toISOString(),
    endDate: new Date(2024, 4, 30).toISOString(),
    prize: '500 Puan',
    status: 'past',
    icon: Zap,
  }
];

export const rankSets: RankSet[] = [
  {
    id: 'general-epic',
    title: 'Genel Epik Oyun Temalı Rütbeler',
    icon: Shield,
    ranks: [
      { name: 'Acemi Kaşif', description: 'Foruma yeni adım atmış, keşfetmeye başlıyor' },
      { name: 'Yolcu', description: 'Forumda gezinmeye ve temel bilgilere ulaşmaya başlamış' },
      { name: 'Çırak Savaşçı', description: 'İlk mesajlarını atmış, tartışmalara katılmaya istekli' },
      { name: 'Lonca Yoldaşı', description: 'Topluluğun bir parçası olmaya başlamış, düzenli katkıda bulunuyor' },
      { name: 'Deneyimli Maceracı', description: 'Forumda aktif, çeşitli konularda bilgi sahibi' },
      { name: 'Bilge Rehber', description: 'Başkalarına yardım eden, yol gösteren, faydalı içerikler üreten' },
      { name: 'Arena Şampiyonu', description: 'Tartışmalarda öne çıkan, bilgisiyle saygı uyandıran' },
      { name: 'Krallık Muhafızı', description: 'Topluluğun değerlerini koruyan, örnek üye' },
      { name: 'Efsanevi Kahraman', description: 'Forumda iz bırakmış, unutulmaz katkıları olan' },
      { name: 'Diyar Lordu/Leydisi', description: 'Forumun gidişatında söz sahibi, derinlemesine bilgiye sahip' },
      { name: 'Yıldızların Fatihi', description: 'Ulaşılması zor bir seviye, forumun en saygınlarından' },
      { name: 'Panteon Eliti', description: 'Forumun zirvesi, adeta ölümsüzleşmiş bir üye' },
    ],
  },
  {
    id: 'fantasy-rpg',
    title: 'Fantastik / RPG Temalı Rütbeler',
    icon: BookOpen,
    ranks: [
      { name: 'Tılsımlı Çırak' },
      { name: 'Büyücü Kalfası' },
      { name: 'Kudretli Savaşçı' },
      { name: 'Kadim Büyücü' },
      { name: 'Ejderha Süvarisi' },
      { name: 'Mitolojik Varlık' },
    ],
  },
  {
    id: 'modern-esports',
    title: 'Modern / E-Spor Temalı Rütbeler',
    icon: Trophy,
    ranks: [
      { name: 'Bronz Stratejist' },
      { name: 'Gümüş Nişancı' },
      { name: 'Altın Takım Lideri' },
      { name: 'Platin Analist' },
      { name: 'Elmas Elit Oyuncu' },
      { name: 'Efsaneler Ligi Üyesi' },
    ],
  },
  {
    id: 'space-scifi',
    title: 'Uzay / Bilim Kurgu Temalı Rütbeler',
    icon: Rocket,
    ranks: [
      { name: 'Yıldız Tozu Yolcusu' },
      { name: 'Kozmik Pilot' },
      { name: 'Filo Amirali' },
      { name: 'Galaktik İmparator' },
      { name: 'Nebula Kaşifi' },
      { name: 'Evrenin Mimarı' },
    ],
  },
  {
    id: 'community-contribution',
    title: 'Topluluk Katkısı Odaklı Rütbeler',
    icon: Users,
    ranks: [
      { name: 'Sessiz Gözlemci (Lurker)' },
      { name: 'Fikir Paylaşan' },
      { name: 'Aktif Katılımcı' },
      { name: 'Yardımsever Üye' },
      { name: 'İçerik Üreticisi' },
      { name: 'Topluluk Elçisi' },
    ],
  },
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

export const getFeaturedTopics = async (): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockTopics.filter(topic => topic.isFeatured)), 300));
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

export const getContests = async (): Promise<Contest[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockContests), 300));
};

export const getAllRankSets = async (): Promise<RankSet[]> => {
  return new Promise(resolve => setTimeout(() => resolve(rankSets), 100));
};


// Helper function for hierarchical category select in TopicPage (move topic)
export const flattenCategoriesForSelect = (categories: Category[], depth = 0): { id: string; name: string; depth: number }[] => {
  const flattened: { id: string; name: string; depth: number }[] = [];
  for (const cat of categories) {
    flattened.push({ id: cat.id, name: cat.name, depth });
    if (cat.subCategories) {
      flattened.push(...flattenCategoriesForSelect(cat.subCategories, depth + 1));
    }
  }
  return flattened;
};
