
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical, Code2, HardDrive, Youtube, Mic2, Feather, Building, Settings2, BarChart3, MessageCircleQuestion, LifeBuoy, Users2, GitFork, PenTool, Server, Newspaper, Briefcase, Columns, Zap as ZapIcon, Palette as PaletteIcon, Award as AwardIcon, MessageCircleQuestion as FeedbackIcon, BookOpen as GuideIcon, Users as KlanIcon, ServerCog, History, Tags, SortAsc, SortDesc, UserSearch, Clock, CheckCircle, AlertTriangle, Car as LucideCarIcon, Smile, Wrench, MessageSquare as ChatIcon, UserCheck, FilePlus2, ThumbsUp, Gift, Eye, FolderKanban, TestTube2, FlaskConical, Bug } from 'lucide-react';

const Car = LucideCarIcon || Gamepad2; // Fallback

// KULLANICI LİSTESİ - TÜM KULLANICILAR ARTIK VIP
export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'GamerGod',
    avatarUrl: '/placeholder-images/gamergod-avatar.png',
    coverImageUrl: 'https://placehold.co/600x200.png',
    dataAiHint: 'gaming avatar space',
    coverDataAiHint: 'gaming background abstract',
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
    isVip: true, // Artık tüm kullanıcılar VIP
  },
  {
    id: 'user2',
    username: 'PixelPrincess',
    avatarUrl: '/placeholder-images/pixelprincess-avatar.png',
    coverImageUrl: 'https://placehold.co/600x200.png',
    dataAiHint: 'female avatar fantasy',
    coverDataAiHint: 'fantasy landscape magical',
    description: 'Bağımsız oyun meraklısı ve RPG aşığı.',
    points: 8500,
    badges: [ { id: 'badge3', name: 'Yardımsever El', icon: 'Handshake', description: '10 çözüm sağladı.' } ],
    role: 'moderator',
    rank: 'Yıldızların Fatihi',
    createdAt: new Date(2023, 1, 20).toISOString(),
    isVip: true, // Artık tüm kullanıcılar VIP
  },
  {
    id: 'user3',
    username: 'NoobMaster69',
    avatarUrl: 'https://placehold.co/160x160.png?text=NM',
    coverImageUrl: 'https://placehold.co/288x80.png',
    dataAiHint: 'anonymous avatar',
    coverDataAiHint: 'simple pattern geometric',
    description: 'Sadece öğrenmek için buradayım!',
    points: 50,
    badges: [ { id: 'badge-welcome', name: 'Hoş Geldin!', icon: 'Smile', description: 'Foruma katıldı.'} ],
    role: 'user',
    rank: 'Acemi Kaşif',
    createdAt: new Date(2024, 5, 1).toISOString(),
    isVip: true, // Artık tüm kullanıcılar VIP
  },
  { 
    id: 'user4', 
    username: 'CyberNinja', 
    avatarUrl: 'https://placehold.co/160x160.png?text=CN',
    coverImageUrl: 'https://placehold.co/288x80.png',
    dataAiHint: 'cyberpunk avatar',
    coverDataAiHint: 'neon city night',
    points: 2300, 
    badges: [], 
    role: 'user', 
    rank: 'Deneyimli Maceracı', 
    createdAt: new Date(2023, 3, 10).toISOString(), 
    isVip: true, // Artık tüm kullanıcılar VIP
  },
  {
    id: 'userReviewer',
    username: 'ReviewerPerson',
    avatarUrl: 'https://placehold.co/160x160.png?text=RP',
    coverImageUrl: 'https://placehold.co/288x80.png',
    dataAiHint: 'reviewer avatar',
    coverDataAiHint: 'books notes paper',
    description: 'Tarafsız ve detaylı incelemeler.',
    points: 1200,
    badges: [{ id: 'badge-critic', name: 'Keskin Göz', icon: 'Eye', description: '5 detaylı inceleme yazdı.' }],
    role: 'user',
    rank: 'Kıdemli Analist',
    createdAt: new Date(2023, 4, 5).toISOString(),
    isVip: true, // Artık tüm kullanıcılar VIP
  },
  {
    id: 'userDebugger',
    username: 'DebuggerMan',
    avatarUrl: 'https://placehold.co/160x160.png?text=DB',
    coverImageUrl: 'https://placehold.co/288x80.png',
    dataAiHint: 'code avatar tech',
    coverDataAiHint: 'circuit board matrix',
    description: 'Hataları ayıklar, sorunları çözer.',
    points: 7777,
    badges: [{ id: 'badge-bugfinder', name: 'Bug Kaşifi', icon: 'Bug', description: 'Önemli bir hata buldu.' }],
    role: 'user',
    rank: 'Sistem Analisti',
    createdAt: new Date(2022, 10, 10).toISOString(),
    isVip: true, // Artık tüm kullanıcılar VIP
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
    id: 'topic-kral-test',
    title: "Süper Basit Test Konusu - Bu Çalışmalı!",
    categoryId: 'cat-genel',
    author: gamerGodUser,
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 2, // Manuel olarak ayarlandı
    viewCount: 5,
    tags: ['debug', 'test', 'basit'],
    isFeatured: true,
  },
  {
    id: 'topic-genel-1',
    title: "PixiumGame'e Hoş Geldiniz ve Tanışma Alanı",
    categoryId: 'cat-genel',
    author: gamerGodUser,
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 3, // Manuel olarak ayarlandı
    viewCount: 150,
    tags: ['topluluk', 'tanışma', 'hoşgeldiniz'],
    isPinned: true,
  },
  {
    id: 'topic-genel-2',
    title: "Bu Hafta Hangi Oyunları Oynuyorsunuz?",
    categoryId: 'cat-genel',
    author: pixelPrincessUser,
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
    postCount: 2, // Manuel olarak ayarlandı
    viewCount: 75,
    tags: ['oyunlar', 'haftalık', 'sohbet'],
  },
  {
    id: 'topic-valorant-1',
    title: "Valorant: Yeni Ajan 'Eclipse' Hakkında Ne Düşünüyorsunuz?",
    categoryId: 'oyun-valorant',
    author: cyberNinjaUser,
    createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
    postCount: 3, // Manuel olarak ayarlandı
    viewCount: 220,
    tags: ['valorant', 'yeni ajan', 'eclipse', 'tartışma'],
  },
  {
    id: 'topic-rehber-pc',
    title: "Başlangıç Seviyesi İçin En İyi PC Toplama Rehberi",
    categoryId: 'cat-rehberler',
    author: gamerGodUser,
    createdAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 2, // Manuel olarak ayarlandı
    viewCount: 310,
    tags: ['pc toplama', 'rehber', 'donanım', 'başlangıç'],
    isFeatured: true,
  }
];

export let mockPosts: Post[] = [
  // topic-kral-test gönderileri
  {
    id: 'post-kral-test-1',
    topicId: 'topic-kral-test',
    author: gamerGodUser,
    content: "Bu, süper basit test konusunun ilk ve ana gönderisidir. Eğer bunu görüyorsanız, konu ve ilk gönderi yüklemesi temel düzeyde çalışıyor demektir. Bu konunun öne çıkan olarak işaretlenmiş olması gerekiyor.",
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 2,
  },
  {
    id: 'post-kral-test-2',
    topicId: 'topic-kral-test',
    author: pixelPrincessUser,
    content: "Harika! Test konusunu görebiliyorum. Umarım bu sefer sorunsuz çalışır. Herkese selam!",
    createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 1,
    quotedPostId: 'post-kral-test-1'
  },
  // topic-genel-1 gönderileri
  {
    id: 'post-genel-1-1',
    topicId: 'topic-genel-1',
    author: gamerGodUser,
    content: "Herkese merhaba! PixiumGame forumlarına hoş geldiniz.\n\nBu alan, yeni üyelerimizin kendilerini tanıtabileceği, topluluğumuzla ilk adımlarını atabileceği bir yerdir. Lütfen çekinmeyin, bize biraz kendinizden, hangi oyunları sevdiğinizden veya forumda neler bulmayı umduğunuzdan bahsedin!\n\nAmacımız, herkes için sıcak, samimi ve eğlenceli bir ortam yaratmak. İyi eğlenceler!\n\n---\n*Not: Lütfen forum kurallarına göz atmayı unutmayın.*",
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-genel-1-2',
    topicId: 'topic-genel-1',
    author: pixelPrincessUser,
    content: "Selamlar! Ben PixelPrincess. Bağımsız oyunlara ve özellikle de derin hikayeli RPG'lere bayılırım. Burada yeni oyunlar keşfetmeyi ve oyunlar hakkında sohbet etmeyi umuyorum. Herkese iyi forumlar!",
    createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
  },
  {
    id: 'post-genel-1-3',
    topicId: 'topic-genel-1',
    author: noobMasterUser,
    content: "Merhaba, ben yeniyim. Oyunlar hakkında pek bilgim yok ama öğrenmek istiyorum. Özellikle online FPS oyunlarına nasıl başlanır, tavsiyeniz var mı?",
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 5,
  },
  // topic-genel-2 gönderileri
  {
    id: 'post-genel-2-1',
    topicId: 'topic-genel-2',
    author: pixelPrincessUser,
    content: "Selam millet! Bu hafta sonu için planlarınız neler? Ben biraz 'Stardew Valley'de çiftliğime döneceğim, bir de yeni çıkan 'Indie Gem X' oyununa göz atmayı düşünüyorum. Siz neler oynuyorsunuz veya oynamayı planlıyorsunuz?",
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 18,
  },
  {
    id: 'post-genel-2-2',
    topicId: 'topic-genel-2',
    author: cyberNinjaUser,
    content: "Ben bu hafta 'Cyberpunk 2077'nin yeni güncellemesine dalmış durumdayım. Ayrıca arkadaşlarla biraz 'Apex Legends' atacağız gibi duruyor. 'Indie Gem X' hakkında yorumlarını bekliyorum @PixelPrincess!",
    createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
    likes: 12,
    quotedPostId: 'post-genel-2-1',
  },
  // topic-valorant-1 gönderileri
  {
    id: 'post-valorant-1-1',
    topicId: 'topic-valorant-1',
    author: cyberNinjaUser,
    content: "Valorant'ın yeni ajanı 'Eclipse' sonunda geldi! İlk izlenimleriniz neler? Ben yetenek kitini oldukça ilginç buldum, özellikle de sis yeteneği haritalarda dengeleri değiştirebilir gibi duruyor. Sizce metayı nasıl etkiler?",
    createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 30,
  },
  {
    id: 'post-valorant-1-2',
    topicId: 'topic-valorant-1',
    author: gamerGodUser,
    content: "Eclipse'in ultisi doğru kullanılırsa round kazandırır. Özellikle 'Bind' gibi dar koridorları olan haritalarda çok etkili olacağını düşünüyorum. Ama öğrenme eğrisi biraz yüksek gibi, pro maçlarda neler yapacak merak konusu.",
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 22,
  },
  {
    id: 'post-valorant-1-3',
    topicId: 'topic-valorant-1',
    author: pixelPrincessUser,
    content: "> **CyberNinja yazdı:**\n> Valorant'ın yeni ajanı 'Eclipse' sonunda geldi! İlk izlenimleriniz neler?\n\nBen de çok heyecanlıyım! Tasarımı ve hikayesi de hoşuma gitti. Yetenekleri agresif oynamayı sevenler için ideal gibi. Bakalım rekabetçi modda ne kadar tercih edilecek.",
    createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
    likes: 19,
    quotedPostId: 'post-valorant-1-1',
  },
  // topic-rehber-pc gönderileri
  {
    id: 'post-rehber-pc-1-1',
    topicId: 'topic-rehber-pc',
    author: gamerGodUser,
    content: "### Başlangıç Seviyesi PC Toplama Rehberi\n\nMerhaba oyun severler! Kendi oyun bilgisayarınızı toplamak istiyor ama nereden başlayacağınızı bilmiyor musunuz? Bu rehber tam size göre!\n\n**1. Bütçenizi Belirleyin:**\nNe kadar harcayabileceğinizi bilmek, parça seçiminde en önemli adımdır.\n\n**2. İşlemci (CPU):**\nOyun için Intel Core i5 veya AMD Ryzen 5 serisi genellikle iyi bir başlangıçtır.\n   - *Örnek:* Intel Core i5-12400F, AMD Ryzen 5 5600X\n\n**3. Ekran Kartı (GPU):**\nOyun performansını en çok etkileyen parçadır. Bütçenizin önemli bir kısmını buraya ayırın.\n   - *Örnek:* NVIDIA GeForce RTX 3060, AMD Radeon RX 6600 XT\n\n**4. Anakart (Motherboard):**\nSeçtiğiniz CPU ile uyumlu bir chipset'e sahip olmalı (örn: Intel için B660, AMD için B550).\n\n**5. RAM (Bellek):**\nOyunlar için genellikle 16GB (2x8GB) DDR4 3200MHz veya 3600MHz RAM yeterlidir.\n\n**6. Depolama (SSD/HDD):**\nİşletim sistemi ve sık oynadığınız oyunlar için hızlı bir NVMe SSD (en az 500GB) önerilir. Ek depolama için HDD kullanabilirsiniz.\n   - *Örnek:* 1TB NVMe M.2 SSD\n\n**7. Güç Kaynağı (PSU):**\nSisteminizin toplam güç tüketiminden biraz daha yüksek (en az %20-30 fazla) ve kaliteli (80+ Bronze veya üstü) bir PSU seçin.\n   - *Örnek:* 650W 80+ Bronze PSU\n\n**8. Kasa (Case):**\nParçalarınızın sığacağı ve iyi hava akışına sahip bir kasa seçin.\n\n**Montaj İpuçları:**\n*   Antistatik bileklik kullanın.\n*   Youtube'da montaj videoları izleyin.\n*   Sabırlı olun!\n\nUmarım bu rehber işinize yarar. Sorularınız olursa çekinmeyin!",
    createdAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 45,
  },
  {
    id: 'post-rehber-pc-1-2',
    topicId: 'topic-rehber-pc',
    author: noobMasterUser,
    content: "Abi çok teşekkürler bu harika rehber için! Tam da böyle bir şeye ihtiyacım vardı. Bir sorum olacak: İşlemci soğutucusu olarak stok soğutucu yeterli olur mu yoksa ayrıca bir soğutucu almalı mıyım?",
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 10,
  },
];


// --- API Benzeri Fonksiyonlar ---

export const getCategories = async (): Promise<Category[]> => {
  // console.log("[DEBUG getCategories] Çağrıldı.");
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
  // console.log(`[DEBUG getCategoryBySlug] Çağrıldı. Aranan slug: "${slug}"`);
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
  const foundCategory = findInCategory(categoriesWithCounts);
  // console.log(`[DEBUG getCategoryBySlug] Slug "${slug}" için bulunan kategori: `, foundCategory ? foundCategory.name : 'Bulunamadı');
  return new Promise(resolve => setTimeout(() => resolve(foundCategory), 10));
};

export const getTopicsByCategoryId = async (categoryId: string): Promise<Topic[]> => {
  // console.log(`[DEBUG getTopicsByCategoryId] Çağrıldı. Aranan categoryId: "${categoryId}"`);
  const filteredTopics = mockTopics.filter(topic => topic.categoryId === categoryId)
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime();
    });
  // console.log(`[DEBUG getTopicsByCategoryId] Category ID "${categoryId}" için bulunan konu sayısı: ${filteredTopics.length}`);
  return new Promise(resolve => setTimeout(() => resolve(filteredTopics), 10));
};

export const getFeaturedTopics = async (): Promise<Topic[]> => {
  // console.log("[DEBUG getFeaturedTopics] Çağrıldı.");
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => topic.isFeatured)
      .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime())
  ), 10));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  // console.log(`[DEBUG getTopicById] Çağrıldı. Aranan topicId: "${topicId}"`);
  // console.log(`[DEBUG getTopicById] Mevcut mockTopics ID'leri: ${mockTopics.map(t => t.id).join(', ')}`);
  const topic = mockTopics.find(t => t.id === topicId);
  // if (!topic) {
  //   console.warn(`[DEBUG getTopicById] KONU BULUNAMADI! ID: "${topicId}" mockTopics içinde yok.`);
  // } else {
  //   console.log(`[DEBUG getTopicById] Konu bulundu: ID: "${topic.id}", Başlık: "${topic.title}"`);
  // }
  return new Promise(resolve => setTimeout(() => resolve(topic), 10));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  // console.log(`[DEBUG getPostsByTopicId] Çağrıldı. Aranan topicId: "${topicId}"`);
  const posts = mockPosts.filter(post => post.topicId === topicId)
      .sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() );
  // console.log(`[DEBUG getPostsByTopicId] "${topicId}" için bulunan gönderi sayısı: ${posts.length}`);
  return new Promise(resolve => setTimeout(() => resolve(posts), 10));
};

export const getUserById = async (userId: string): Promise<User | undefined> => {
  // console.log(`[DEBUG getUserById] Çağrıldı. Aranan userId: "${userId}"`);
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
const updateTopicCounts = () => {
  mockUsers.forEach(user => {
    user.totalPosts = mockPosts.filter(p => p.author.id === user.id).length;
    user.totalTopics = mockTopics.filter(t => t.author.id === user.id).length;
  });

  mockTopics.forEach(topic => {
    const relevantPosts = mockPosts
      .filter(post => post.topicId === topic.id)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

    // topic.postCount burada doğrudan mockTopics içinde manuel ayarlandığı için bu satırı kaldırıyoruz
    // topic.postCount = relevantPosts.length;

    if (relevantPosts.length > 0) {
      const firstPost = relevantPosts[0];
      if (firstPost && firstPost.content) {
          topic.firstPostSnippet = firstPost.content.replace(/<[^>]*>?/gm, '').replace(/\\n/g, ' ').substring(0, 150) + (firstPost.content.length > 150 ? '...' : '');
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
          topic.lastReplySnippet = lastReply.content.replace(/<[^>]*>?/gm, '').replace(/\\n/g, ' ').substring(0, 120) + (lastReply.content.length > 120 ? '...' : '');
      } else {
          topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
      }

    } else { 
      // topic.postCount = 0; // Eğer konu manuel olarak 0 ayarlanmışsa bu kalabilir
      topic.lastReplyAt = topic.createdAt; 
      topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : ''); 
      topic.likeCount = 0;
      topic.lastReplyAuthorUsername = undefined;
      topic.lastReplyAuthorAvatarUrl = undefined;
      topic.lastReplyAuthorId = undefined;
      topic.lastReplySnippet = "Bu konuda henüz cevap yok.";
    }
  });
};

updateTopicCounts(); 

// Log to verify mockTopics structure after manual postCount setting and updates
// console.log("[DEBUG placeholder-data.ts] Final mockTopics structure:", JSON.stringify(mockTopics, null, 2));

// Example of how to ensure a specific topic exists for testing getTopicById
// if (!mockTopics.find(t => t.id === 'topic-kral-test')) {
//   console.error("[CRITICAL ERROR] topic-kral-test is MISSING from mockTopics before export!");
// } else {
//   console.log("[INFO] topic-kral-test IS PRESENT in mockTopics before export.");
// }
// console.log("[DEBUG placeholder-data.ts] Exporting mockTopics with IDs:", mockTopics.map(t=>t.id));
// console.log("[DEBUG placeholder-data.ts] Exporting mockPosts for topic-kral-test:", mockPosts.filter(p=>p.topicId === 'topic-kral-test').map(p=>p.id));
