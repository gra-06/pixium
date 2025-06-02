
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo, Notification, Conversation, DirectMessage } from '@/types';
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
    isVip: true,
    email: 'admin@pixiumgame.com',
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
    isVip: true,
    email: 'mod@pixiumgame.com',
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
    isVip: true,
    email: 'user@pixiumgame.com',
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
    isVip: true,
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
    isVip: true,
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
    isVip: true,
  },
];

const gamerGodUser = mockUsers.find(u => u.id === 'user1')!;
const pixelPrincessUser = mockUsers.find(u => u.id === 'user2')!;
const noobMasterUser = mockUsers.find(u => u.id === 'user3')!;
const cyberNinjaUser = mockUsers.find(u => u.id === 'user4')!;
// const reviewerUser = mockUsers.find(u => u.id === 'userReviewer')!; // unused
// const debuggerUser = mockUsers.find(u => u.id === 'userDebugger')!; // unused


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
    postCount: 2,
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
    postCount: 3,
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
    postCount: 2,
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
    postCount: 3,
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
    postCount: 2,
    viewCount: 310,
    tags: ['pc toplama', 'rehber', 'donanım', 'başlangıç'],
    isFeatured: true,
  }
];

export let mockPosts: Post[] = [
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

export const mockNotifications: Notification[] = [
  {
    id: 'notif1',
    type: 'generic_primary', // Purple
    avatarUrl: pixelPrincessUser.avatarUrl,
    avatarHint: pixelPrincessUser.dataAiHint,
    title: `${pixelPrincessUser.username} konunuza cevap verdi!`,
    message: "'Bu Hafta Hangi Oyunları Oynuyorsunuz?'",
    link: `/topic/topic-genel-2#post-genel-2-2`,
    timestamp: new Date(now.getTime() - 30 * 60 * 1000).toISOString(), // 30 mins ago
    isRead: false,
    triggerUser: pixelPrincessUser,
  },
  {
    id: 'notif2',
    type: 'generic_secondary', // Orange
    avatarUrl: gamerGodUser.avatarUrl,
    avatarHint: gamerGodUser.dataAiHint,
    title: `${gamerGodUser.username} gönderinizi beğendi.`,
    message: "Süper Basit Test Konusu'ndaki yorumunuz.",
    link: `/topic/topic-kral-test#post-kral-test-2`,
    timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    isRead: false,
    triggerUser: gamerGodUser,
  },
  {
    id: 'notif3',
    type: 'generic_warning', // Yellow
    title: 'Yeni Başarım Kazandınız!',
    message: "Forum Kaşifi - 10 farklı konuya göz attınız.",
    link: `/profile/${cyberNinjaUser.id}/achievements`, // Assuming current user is cyberNinja
    timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    isRead: true,
  },
  {
    id: 'notif4',
    type: 'generic_danger', // Red
    title: 'Uyarı: Mesajınız Silindi',
    message: "Forum kurallarını ihlal ettiğiniz için bir mesajınız silindi.",
    link: `/rules`,
    timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    isRead: false,
  },
  {
    id: 'notif5',
    type: 'generic_info', // Blue
    avatarUrl: gamerGodUser.avatarUrl,
    avatarHint: gamerGodUser.dataAiHint,
    title: 'PixiumGame Sistem Güncellemesi',
    message: "Platformumuzda yeni özellikler ve iyileştirmeler yapıldı!",
    link: `/articles/platform-updates-june-2024`,
    timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    isRead: true,
  },
  {
    id: 'notif6',
    type: 'default', // Gray
    title: 'Hoş Geldiniz NoobMaster69!',
    message: "PixiumGame topluluğuna katıldığınız için teşekkürler.",
    timestamp: new Date(noobMasterUser.createdAt).toISOString(),
    isRead: true,
  }
];

// --- DIRECT MESSAGING MOCK DATA ---
const createConversationId = (userId1: string, userId2: string): string => {
  return [userId1, userId2].sort().join('_');
};

export let mockDirectMessages: DirectMessage[] = [
  {
    id: 'dm1',
    conversationId: createConversationId(gamerGodUser.id, pixelPrincessUser.id),
    senderId: gamerGodUser.id,
    receiverId: pixelPrincessUser.id,
    content: "Selam PixelPrincess, yeni indie oyun rehberin harikaydı! Özellikle o gizli geçit kısmını çok beğendim.",
    timestamp: new Date(now.getTime() - 26 * 60 * 60 * 1000).toISOString(), // 26 hours ago
    isRead: false,
  },
  {
    id: 'dm2',
    conversationId: createConversationId(gamerGodUser.id, pixelPrincessUser.id),
    senderId: pixelPrincessUser.id,
    receiverId: gamerGodUser.id,
    content: "Teşekkürler GamerGod! Beğenmene sevindim. Sen de o speedrun taktiğini denedin mi?",
    timestamp: new Date(now.getTime() - 25 * 60 * 60 * 1000).toISOString(), // 25 hours ago
    isRead: false,
  },
  {
    id: 'dm3',
    conversationId: createConversationId(gamerGodUser.id, pixelPrincessUser.id),
    senderId: gamerGodUser.id,
    receiverId: pixelPrincessUser.id,
    content: "Henüz değil, ama bu akşam deneyeceğim. Sonuçları yazarım!",
    timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(), // 24 hours ago
    isRead: false,
  },
  {
    id: 'dm4',
    conversationId: createConversationId(cyberNinjaUser.id, noobMasterUser.id),
    senderId: cyberNinjaUser.id,
    receiverId: noobMasterUser.id,
    content: "NoobMaster, forumda sormuşsun, Valorant'a başlamak için istersen birkaç temel taktik verebilirim.",
    timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    isRead: true,
  },
  {
    id: 'dm5',
    conversationId: createConversationId(cyberNinjaUser.id, noobMasterUser.id),
    senderId: noobMasterUser.id,
    receiverId: cyberNinjaUser.id,
    content: "Oo süper olur CyberNinja! Çok sevinirim.",
    timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    isRead: false,
  },
  {
    id: 'dm6',
    conversationId: createConversationId(gamerGodUser.id, noobMasterUser.id),
    senderId: gamerGodUser.id,
    receiverId: noobMasterUser.id,
    content: `NoobMaster, PC toplama rehberimdeki sorunla ilgili olarak: Stok soğutucu başlangıç için yeterli olabilir, ama işlemcin Ryzen 5 5600X veya üzeri gibi daha güçlü bir modelse veya overclock yapmayı düşünüyorsan, kule tipi iyi bir hava soğutucu (örneğin Cooler Master Hyper 212, Noctua NH-U12S) veya 240mm bir sıvı soğutucu daha iyi performans ve daha düşük sıcaklıklar sağlar. Uzun vadede yatırım yapmaya değer.`,
    timestamp: new Date(now.getTime() - 30 * 60 * 1000).toISOString(), // 30 mins ago
    isRead: false,
  },
];

export const mockConversations: Conversation[] = [];

// Populate mockConversations based on mockDirectMessages
const conversationMap = new Map<string, Conversation>();
mockDirectMessages.forEach(dm => {
  const p1 = mockUsers.find(u => u.id === dm.senderId);
  const p2 = mockUsers.find(u => u.id === dm.receiverId);
  if (!p1 || !p2) return;

  // Ensure participants are always in the same order for ID generation
  const participantsForId = [dm.senderId, dm.receiverId].sort();
  const conversationId = createConversationId(participantsForId[0], participantsForId[1]);


  const participantsData = [
    { id: p1.id, username: p1.username, avatarUrl: p1.avatarUrl, dataAiHint: p1.dataAiHint },
    { id: p2.id, username: p2.username, avatarUrl: p2.avatarUrl, dataAiHint: p2.dataAiHint },
  ].sort((a,b) => a.id.localeCompare(b.id)); // Ensure participant data order is consistent too


  if (!conversationMap.has(conversationId)) {
    conversationMap.set(conversationId, {
      id: conversationId,
      participantIds: participantsData.map(p => p.id),
      participants: participantsData,
      lastMessage: {
        content: dm.content,
        timestamp: dm.timestamp,
        senderId: dm.senderId,
      },
      // Unread count will be calculated per user viewing the conversation
    });
  } else {
    const conv = conversationMap.get(conversationId)!;
    if (new Date(dm.timestamp) > new Date(conv.lastMessage!.timestamp)) {
      conv.lastMessage = {
        content: dm.content,
        timestamp: dm.timestamp,
        senderId: dm.senderId,
      };
    }
  }
});
mockConversations.push(...Array.from(conversationMap.values()));


// --- API Benzeri Fonksiyonlar ---

export const getNotifications = async (): Promise<Notification[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    [...mockNotifications].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  ), 10));
};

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
  const foundCategory = findInCategory(categoriesWithCounts);
  return new Promise(resolve => setTimeout(() => resolve(foundCategory), 10));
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
  const topic = mockTopics.find(t => t.id === topicId);
  return new Promise(resolve => setTimeout(() => resolve(topic), 10));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  const posts = mockPosts.filter(post => post.topicId === topicId)
      .sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() );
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


// --- DIRECT MESSAGING MOCK FUNCTIONS ---
export const getConversationsForUser = async (userId: string): Promise<Conversation[]> => {
  return new Promise(resolve => setTimeout(() => {
    const userConversations = mockConversations
      .filter(conv => conv.participantIds.includes(userId))
      .map(conv => {
        // Calculate unread count for the current user
        const unreadMessages = mockDirectMessages.filter(
          dm => dm.conversationId === conv.id && dm.receiverId === userId && !dm.isRead
        );
        return { ...conv, unreadCount: unreadMessages.length };
      })
      .sort((a, b) => {
        const dateA = a.lastMessage ? new Date(a.lastMessage.timestamp).getTime() : 0;
        const dateB = b.lastMessage ? new Date(b.lastMessage.timestamp).getTime() : 0;
        return dateB - dateA;
      });
    resolve(userConversations);
  }, 10));
};

export const getConversationById = async (conversationId: string, currentUserId: string): Promise<Conversation | undefined> => {
  return new Promise(resolve => setTimeout(() => {
    const conversation = mockConversations.find(conv => conv.id === conversationId);
    if (conversation) {
      const unreadMessages = mockDirectMessages.filter(
        dm => dm.conversationId === conversation.id && dm.receiverId === currentUserId && !dm.isRead
      );
      resolve({ ...conversation, unreadCount: unreadMessages.length });
    } else {
      resolve(undefined);
    }
  }, 10));
};

export const getMessagesForConversation = async (conversationId: string): Promise<DirectMessage[]> => {
  return new Promise(resolve => setTimeout(() => {
    const messages = mockDirectMessages
      .filter(dm => dm.conversationId === conversationId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    resolve(messages);
  }, 10));
};

export const markConversationAsRead = async (conversationId: string, currentUserId: string): Promise<void> => {
    return new Promise(resolve => setTimeout(() => {
        mockDirectMessages = mockDirectMessages.map(dm => {
            if (dm.conversationId === conversationId && dm.receiverId === currentUserId && !dm.isRead) {
                return { ...dm, isRead: true };
            }
            return dm;
        });
        // In a real app, you might also update the conversation's unreadCount on the server/client state
        // For mock, this happens when getConversationsForUser is called again.
        resolve();
    }, 5));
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

    