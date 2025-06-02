
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical, Code2, HardDrive, Youtube, Mic2, Feather, Building, Settings2, BarChart3, MessageCircleQuestion, LifeBuoy, Users2, GitFork, PenTool, Server, Newspaper, Briefcase, Columns, Zap as ZapIcon, Palette as PaletteIcon, Award as AwardIcon, MessageCircleQuestion as FeedbackIcon, BookOpen as GuideIcon, Users as KlanIcon, ServerCog, History, Tags, SortAsc, SortDesc, UserSearch, Clock, CheckCircle, AlertTriangle, Car as LucideCarIcon, Smile, Wrench, MessageSquare as ChatIcon, UserCheck, FilePlus2, ThumbsUp, Gift, Eye, FolderKanban, TestTube2, FlaskConical } from 'lucide-react';

const Car = LucideCarIcon || Gamepad2;

export const mockUsers: User[] = [
  {
    id: 'userDebugger', 
    username: 'DebuggerUser',
    avatarUrl: 'https://placehold.co/160x160.png?text=DB',
    dataAiHint: 'debugger avatar',
    points: 10,
    badges: [],
    role: 'user',
    rank: 'Acemi Kaşif',
    createdAt: new Date().toISOString(),
    totalPosts: 0, // Will be recalculated
    totalTopics: 0, // Will be recalculated
  },
  {
    id: 'userReviewer',
    username: 'ReviewerPerson',
    avatarUrl: 'https://placehold.co/160x160.png?text=RP',
    coverImageUrl: 'https://placehold.co/1200x300.png?text=Reviewer+Cover',
    dataAiHint: 'reviewer avatar',
    description: 'Zaman akışı özelliğini inceliyor.',
    points: 100,
    badges: [],
    role: 'user',
    rank: 'Acemi Kaşif',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    totalPosts: 0, // Will be recalculated
    totalTopics: 0, // Will be recalculated
  },
  {
    id: 'user1',
    username: 'GamerGod',
    avatarUrl: '/placeholder-images/gamergod-avatar.png',
    coverImageUrl: '/placeholder-images/gamergod-cover.jpg',
    dataAiHint: 'gaming avatar space',
    description: 'FPS profesyoneli, retro oyunları sever. Hafta sonları yayın yapıyor!',
    linkedGameAccounts: [
      { platform: 'Steam', accountId: 'gamergod123', url: 'https://steamcommunity.com/id/gamergod123' },
      { platform: 'PSN', accountId: 'GamerGod_PS' },
      { platform: 'Twitch', accountId: 'GamerGodLive', url: 'https://twitch.tv/gamergodlive'},
      { platform: 'Discord', accountId: 'GamerGod#0001', url: 'https://discord.gg/gamergod'}
    ],
    points: 12500,
    badges: [
      { id: 'badge1', name: 'Forum Öncüsü', icon: 'Award', description: 'İlk hafta katıldı!' },
      { id: 'badge2', name: 'En İyi Katkıda Bulunan', icon: 'Star', description: 'Geçen ay en yardımcı gönderiler.' },
      { id: 'badge-problem-solver', name: 'Problem Çözücü', icon: 'CheckCircle', description: '5 kabul edilmiş çözümü var.'},
      { id: 'badge-arena-fatihi', name: 'Arena Fatihi', icon: 'Trophy', description: 'Bir forum turnuvası kazandı.' },
      { id: 'badge-gozcu', name: 'Gözcü', icon: 'Eye', description: '5 onaylanmış rapor gönderdi.' },
    ],
    role: 'admin',
    rank: 'Panteon Eliti',
    createdAt: new Date(2023, 0, 15).toISOString(),
    totalPosts: 150,
    totalTopics: 20,
  },
  {
    id: 'user2',
    username: 'PixelPrincess',
    avatarUrl: '/placeholder-images/pixelprincess-avatar.png',
    coverImageUrl: '/placeholder-images/pixelprincess-cover.jpg',
    dataAiHint: 'female avatar fantasy',
    description: 'Bağımsız oyun meraklısı ve RPG aşığı.',
    linkedGameAccounts: [
        { platform: 'Nintendo', accountId: 'PixelP' },
        { platform: 'Discord', accountId: 'PixelPrincess#1234', url: 'https://discord.gg/pixelprincess'}
    ],
    points: 8500,
    badges: [
        { id: 'badge3', name: 'Yardımsever El', icon: 'Handshake', description: '10 çözüm sağladı.' },
        { id: 'badge-librarian', name: 'Kütüphaneci', icon: 'BookOpen', description: '3+ onaylanmış rehber yazdı.'},
        { id: 'badge-etkinlik-gediklisi', name: 'Etkinlik Gediklisi', icon: 'CalendarDays', description: '3+ forum etkinliğine katıldı.' },
        { id: 'badge-soz-ustasi', name: 'Söz Ustası', icon: 'PenTool', description: 'İlk 10 mesajını gönderdi.'}
    ],
    role: 'moderator',
    rank: 'Yıldızların Fatihi',
    createdAt: new Date(2023, 1, 20).toISOString(),
    totalPosts: 120,
    totalTopics: 15,
  },
  {
    id: 'user3',
    username: 'NoobMaster69',
    avatarUrl: 'https://placehold.co/160x160.png?text=NM',
    coverImageUrl: 'https://placehold.co/1200x300.png?text=NoobMaster+Cover',
    dataAiHint: 'anonymous avatar',
    description: 'Sadece öğrenmek için buradayım!',
    linkedGameAccounts: [
        { platform: 'Twitch', accountId: 'NoobMasterStreams', url: 'https://twitch.tv/noobmasterstreams'}
    ],
    points: 50,
    badges: [ 
        { id: 'badge-welcome', name: 'Hoş Geldin!', icon: 'Smile', description: 'Foruma katıldı.'},
        { id: 'badge-tam-donanimli', name: 'Tam Donanımlı', icon: 'UserCheck', description: 'Profilini %100 tamamladı.'}
    ],
    role: 'user',
    rank: 'Acemi Kaşif',
    createdAt: new Date(2024, 5, 1).toISOString(),
    totalPosts: 5,
    totalTopics: 1,
  },
  { id: 'user4', username: 'CyberNinja', points: 2300, 
    badges: [
        {id: 'badge-active', name: 'Aktif Katılımcı', icon: 'MessageSquare', description: 'Düzenli olarak katkıda bulunuyor.'},
        {id: 'badge-konu-kasifi', name: 'Konu Kaşifi', icon: 'FilePlus2', description: 'İlk 5 konusunu başlattı.'}
    ], 
    role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2023, 3, 10).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=CN', dataAiHint: 'cyberpunk avatar', totalPosts: 60, totalTopics: 8 },
  { id: 'user5', username: 'RetroGamer', points: 1800, 
    badges: [
        { id: 'badge-tartismaci', name: 'Tartışmacı', icon: 'MessageCircle', description: '50+ yanıt gönderdi.'}
    ], 
    role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2023, 2, 5).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=RG', dataAiHint: 'retro pixel', totalPosts: 40, totalTopics: 5 },
  { id: 'user6', username: 'StrategyKing', points: 3500, 
    linkedGameAccounts: [
        { platform: 'Steam', accountId: 'StratKing' },
        { platform: 'Discord', accountId: 'StratKing#5678' }
    ],
    badges: [
        {id: 'badge-strategist', name: 'Baş Stratejist', icon: 'Brain', description: 'Derin analizler paylaşıyor.'},
        {id: 'badge-populer-icerik', name: 'Popüler İçerik', icon: 'ThumbsUp', description: 'Bir gönderisi 20+ beğeni aldı.'}
    ], 
    role: 'user', rank: 'Bilge Rehber', createdAt: new Date(2023, 4, 15).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=SK', dataAiHint: 'chess king', totalPosts: 70, totalTopics: 10 },
  { id: 'user7', username: 'RPGQueen', points: 4200, 
    badges: [
        {id: 'badge-comert-oy-veren', name: 'Cömert Oy Veren', icon: 'Gift', description: '100+ beğeni verdi.'}
    ], 
    role: 'user', rank: 'Arena Şampiyonu', createdAt: new Date(2023, 5, 20).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=RQ', dataAiHint: 'fantasy queen', totalPosts: 80, totalTopics: 12 },
  { id: 'user8', username: 'SpeedRunnerX', points: 2900, badges: [], role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2023, 6, 25).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=SRX', dataAiHint: 'fast motion', totalPosts: 50, totalTopics: 7 },
  { id: 'user9', username: 'IndieDevFan', points: 1500, badges: [], role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2023, 7, 30).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=IDF', dataAiHint: 'indie game', totalPosts: 30, totalTopics: 4 },
  { id: 'user10', username: 'MobileMaster', points: 900, badges: [], role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2023, 8, 5).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=MM', dataAiHint: 'mobile gaming', totalPosts: 20, totalTopics: 3 },
  { id: 'user11', username: 'VRVoyager', points: 1200, badges: [], role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2023, 9, 10).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=VV', dataAiHint: 'virtual reality', totalPosts: 25, totalTopics: 3 },
  { id: 'user12', username: 'ESportsNut', points: 5000, badges: [], role: 'user', rank: 'Krallık Muhafızı', createdAt: new Date(2023, 10, 15).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=EN', dataAiHint: 'esports trophy', totalPosts: 90, totalTopics: 13 },
  { id: 'user13', username: 'CasualPlayer', points: 300, badges: [], role: 'user', rank: 'Yolcu', createdAt: new Date(2023, 11, 20).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=CP', dataAiHint: 'casual controller', totalPosts: 10, totalTopics: 2 },
  { id: 'user14', username: 'HardwareGuru', points: 2700, badges: [], role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 0, 25).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=HG', dataAiHint: 'computer hardware', totalPosts: 55, totalTopics: 6 },
  { id: 'user15', username: 'StorySeeker', points: 1900, badges: [], role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 1, 1).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=SS', dataAiHint: 'open book', totalPosts: 35, totalTopics: 4 },
  { id: 'user16', username: 'ModMaker', points: 3100, badges: [{id: 'badge-modder', name: 'Usta Modcu', icon: 'Wrench', description: 'Birçok popüler mod yayınladı.'}], role: 'user', rank: 'Bilge Rehber', createdAt: new Date(2024, 2, 5).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=MMK', dataAiHint: 'code gears', totalPosts: 65, totalTopics: 9 },
  { id: 'user17', username: 'ArtisticAdventurer', points: 2200, badges: [{id: 'badge-artist', name: 'Sanatçı Ruh', icon: 'Palette', description: 'Harika fan artlar paylaşıyor.'}], role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 3, 10).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=AA', dataAiHint: 'paint palette', totalPosts: 45, totalTopics: 5 },
  { id: 'user18', username: 'SoundSculptor', points: 1600, badges: [], role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 4, 15).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=SDS', dataAiHint: 'sound waves', totalPosts: 32, totalTopics: 4 },
  { id: 'user19', username: 'LoreKeeper', points: 4500, badges: [], role: 'user', rank: 'Arena Şampiyonu', createdAt: new Date(2024, 5, 20).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=LK', dataAiHint: 'ancient scroll', totalPosts: 85, totalTopics: 11 },
  { id: 'user20', username: 'QuestCompleter', points: 2000, badges: [], role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 6, 25).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=QC', dataAiHint: 'treasure map', totalPosts: 38, totalTopics: 5 },
  { id: 'user21', username: 'PlayerOne21', points: 150, role: 'user', rank: 'Yolcu', createdAt: new Date(2024, 6, 1).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=P21', dataAiHint: 'generic gaming', totalPosts: 7, totalTopics: 1 },
  { id: 'user22', username: 'GamerGirl22', points: 450, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 2).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=GG22', dataAiHint: 'female avatar', totalPosts: 12, totalTopics: 2 },
  { id: 'user23', username: 'ProPlayer23', points: 1500, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 3).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=PP23', dataAiHint: 'pro controller', totalPosts: 28, totalTopics: 3 },
  { id: 'user24', username: 'TheStrategist25', points: 2200, role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 6, 5).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=TS25', dataAiHint: 'strategy board', totalPosts: 42, totalTopics: 6 },
  { id: 'user25', username: 'CasualGamer24', points: 80, role: 'user', rank: 'Acemi Kaşif', createdAt: new Date(2024, 6, 4).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=CG24', dataAiHint: 'casual gamer', totalPosts: 3, totalTopics: 0 },
  { id: 'user26', username: 'User_Alpha', points: 600, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 6).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=UA', dataAiHint: 'alpha symbol', totalPosts: 18, totalTopics: 2 },
  { id: 'user27', username: 'BetaTester', points: 950, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 7).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=BT', dataAiHint: 'beta symbol', totalPosts: 22, totalTopics: 3 },
  { id: 'user28', username: 'GammaRay', points: 1300, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 8).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=GR', dataAiHint: 'gamma symbol', totalPosts: 26, totalTopics: 4 },
  { id: 'user29', username: 'DeltaForce', points: 1700, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 9).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=DF', dataAiHint: 'delta symbol', totalPosts: 33, totalTopics: 5 },
  { id: 'user30', username: 'EpsilonTarget', points: 200, role: 'user', rank: 'Yolcu', createdAt: new Date(2024, 6, 10).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=ET', dataAiHint: 'epsilon symbol', totalPosts: 9, totalTopics: 1 },
  { id: 'user31', username: 'ZetaSquad', points: 3100, role: 'user', rank: 'Bilge Rehber', createdAt: new Date(2024, 6, 11).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=ZS', dataAiHint: 'zeta symbol', totalPosts: 63, totalTopics: 8 },
  { id: 'user32', username: 'EtaHunter', points: 750, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 12).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=EH', dataAiHint: 'eta symbol', totalPosts: 17, totalTopics: 2 },
  { id: 'user33', username: 'ThetaGuardian', points: 1100, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 13).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=TG', dataAiHint: 'theta symbol', totalPosts: 23, totalTopics: 3 },
  { id: 'user34', username: 'IotaSeeker', points: 400, role: 'user', rank: 'Yolcu', createdAt: new Date(2024, 6, 14).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=IS', dataAiHint: 'iota symbol', totalPosts: 11, totalTopics: 1 },
  { id: 'user35', username: 'KappaLegend', points: 5500, role: 'user', rank: 'Krallık Muhafızı', createdAt: new Date(2024, 6, 15).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=KL', dataAiHint: 'kappa symbol', totalPosts: 95, totalTopics: 14 },
  { id: 'user36', username: 'LambdaKnight', points: 2500, role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 6, 16).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=LK', dataAiHint: 'lambda symbol', totalPosts: 48, totalTopics: 7 },
  { id: 'user37', username: 'MuMaster', points: 1900, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 17).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=MMu', dataAiHint: 'mu symbol', totalPosts: 37, totalTopics: 5 },
  { id: 'user38', username: 'NuNinja', points: 880, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 18).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=NN', dataAiHint: 'nu symbol', totalPosts: 19, totalTopics: 2 },
  { id: 'user39', username: 'XiXpert', points: 3300, role: 'user', rank: 'Bilge Rehber', createdAt: new Date(2024, 6, 19).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=XX', dataAiHint: 'xi symbol', totalPosts: 68, totalTopics: 9 },
  { id: 'user40', username: 'OmicronOracle', points: 4800, role: 'user', rank: 'Arena Şampiyonu', createdAt: new Date(2024, 6, 20).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=OO', dataAiHint: 'omicron symbol', totalPosts: 88, totalTopics: 12 },
  { id: 'user41', username: 'PiPilot', points: 1400, role: 'user', rank: 'Lonca Yoldaşı', createdAt: new Date(2024, 6, 21).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=PPi', dataAiHint: 'pi symbol', totalPosts: 29, totalTopics: 4 },
  { id: 'user42', username: 'RhoRunner', points: 700, role: 'user', rank: 'Çırak Savaşçı', createdAt: new Date(2024, 6, 22).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=RR', dataAiHint: 'rho symbol', totalPosts: 16, totalTopics: 2 },
  { id: 'user43', username: 'SigmaScribe', points: 2900, role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 6, 23).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=SSi', dataAiHint: 'sigma symbol', totalPosts: 58, totalTopics: 7 },
  { id: 'user44', username: 'TauTitan', points: 6000, role: 'user', rank: 'Efsanevi Kahraman', createdAt: new Date(2024, 6, 24).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=TT', dataAiHint: 'tau symbol', totalPosts: 100, totalTopics: 15 },
  { id: 'user45', username: 'UpsilonUser', points: 100, role: 'user', rank: 'Acemi Kaşif', createdAt: new Date(2024, 6, 25).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=UU', dataAiHint: 'upsilon symbol', totalPosts: 6, totalTopics: 1 },
  { id: 'user46', username: 'PhiPhantom', points: 3800, role: 'user', rank: 'Bilge Rehber', createdAt: new Date(2024, 6, 26).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=PPH', dataAiHint: 'phi symbol', totalPosts: 75, totalTopics: 10 },
  { id: 'user47', username: 'ChiChampion', points: 5200, role: 'user', rank: 'Krallık Muhafızı', createdAt: new Date(2024, 6, 27).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=CC', dataAiHint: 'chi symbol', totalPosts: 92, totalTopics: 13 },
  { id: 'user48', username: 'PsiSorcerer', points: 2100, role: 'user', rank: 'Deneyimli Maceracı', createdAt: new Date(2024, 6, 28).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=PS', dataAiHint: 'psi symbol', totalPosts: 41, totalTopics: 6 },
  { id: 'user49', username: 'OmegaOverlord', points: 10000, role: 'moderator', rank: 'Diyar Lordu/Leydisi', createdAt: new Date(2024, 6, 29).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=OOO', dataAiHint: 'omega symbol', totalPosts: 180, totalTopics: 25 },
  { id: 'user50', username: 'TheFinalBoss', points: 7500, role: 'user', rank: 'Efsanevi Kahraman', createdAt: new Date(2024, 6, 30).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=TFB', dataAiHint: 'final boss', totalPosts: 110, totalTopics: 18 },
  { id: 'user51', username: 'AnotherAdmin', points: 9000, role: 'admin', rank: 'Diyar Lordu/Leydisi', createdAt: new Date(2024, 7, 1).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=ADM', dataAiHint: 'admin shield', totalPosts: 170, totalTopics: 22 },
  { id: 'user52', username: 'HelpfulMod', points: 6500, role: 'moderator', rank: 'Krallık Muhafızı', createdAt: new Date(2024, 7, 2).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=MOD', dataAiHint: 'moderator gavel', totalPosts: 130, totalTopics: 17 },
  { id: 'user53', username: 'JustAUser53', points: 250, role: 'user', rank: 'Yolcu', createdAt: new Date(2024, 7, 3).toISOString(), avatarUrl: 'https://placehold.co/160x160.png?text=U53', dataAiHint: 'simple avatar', totalPosts: 8, totalTopics: 1 },
];

const userDebugger = mockUsers.find(u => u.id === 'userDebugger')!;
const reviewerUser = mockUsers.find(u => u.id === 'userReviewer')!;
const gamerGodUser = mockUsers.find(u => u.id === 'user1')!;
const pixelPrincessUser = mockUsers.find(u => u.id === 'user2')!;
const noobMasterUser = mockUsers.find(u => u.id === 'user3')!;
const cyberNinjaUser = mockUsers.find(u => u.id === 'user4')!;
const retroGamerUser = mockUsers.find(u => u.id === 'user5')!;
const strategyKingUser = mockUsers.find(u => u.id === 'user6')!;
const rpgQueenUser = mockUsers.find(u => u.id === 'user7')!;
const hardwareGuruUser = mockUsers.find(u => u.id === 'user14')!;
const storySeekerUser = mockUsers.find(u => u.id === 'user15')!;
const modMakerUser = mockUsers.find(u => u.id === 'user16')!;
const eSportsNutUser = mockUsers.find(u => u.id === 'user12')!;
const mobileMasterUser = mockUsers.find(u => u.id === 'user10')!;


export const mockCategories: Category[] = [
  {
    id: 'cat-test-main',
    name: 'Test Kategorisi Ana',
    description: 'Bu ana test kategorisi ve alt kategorileri test amaçlıdır.',
    slug: 'test-kategorisi-ana',
    topicCount: 0, 
    postCount: 0,  
    icon: TestTube2,
    subCategories: [
        { id: 'cat-test-sub1', name: 'Test Alt Kategori 1', slug: 'test-alt-kategori-1', description: 'Alt kategori 1 için test alanı.', topicCount: 0, postCount: 0, icon: FlaskConical },
        { id: 'cat-test-sub2', name: 'Test Alt Kategori 2', slug: 'test-alt-kategori-2', description: 'Alt kategori 2 için test alanı.', topicCount: 0, postCount: 0, icon: FlaskConical },
    ]
  },
  {
    id: 'cat-test-independent',
    name: 'Test Kategorisi Bağımsız',
    description: 'Bu bağımsız bir test kategorisidir.',
    slug: 'test-kategorisi-bagimsiz',
    topicCount: 0, 
    postCount: 0,  
    icon: TestTube2,
  },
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
    id: 'cat-oyun-turleri',
    name: 'Oyun Türleri',
    description: 'Farklı oyun türlerine özel tartışmalar ve stratejiler.',
    slug: 'oyun-turleri',
    topicCount: 0,
    postCount: 0,
    icon: ListTree,
    subCategories: [
      { id: 'tur-aksiyon-macera', name: 'Aksiyon & Macera', slug: 'aksiyon-macera', description: 'Heyecan dolu görevler ve keşifler.', topicCount: 0, postCount: 0, icon: Rocket },
      { id: 'tur-fps', name: 'FPS (Nişancı Oyunları)', slug: 'fps-oyunlari', description: 'Nişancılık becerileri ve taktikler.', topicCount: 0, postCount: 0, icon: Crosshair },
      { id: 'tur-rpg', name: 'RPG (Rol Yapma)', slug: 'rpg-oyunlari', description: 'Destansı hikayeler ve karakter gelişimi.', topicCount: 0, postCount: 0, icon: Shield },
      { id: 'tur-strateji', name: 'Strateji Oyunları', slug: 'strateji-oyunlari', description: 'Derinlemesine planlama ve taktikler.', topicCount: 0, postCount: 0, icon: Brain },
      { id: 'tur-moba', name: 'MOBA', slug: 'moba-oyunlari', description: 'Takım tabanlı online savaş arenaları.', topicCount: 0, postCount: 0, icon: Users2 },
      { id: 'tur-dovus', name: 'Dövüş Oyunları', slug: 'dovus-oyunlari', description: 'Birebir mücadele ve kombolar.', topicCount: 0, postCount: 0, icon: Handshake },
      { id: 'tur-spor', name: 'Spor Oyunları', slug: 'spor-oyunlari', description: 'Sanal sahalarda rekabet ve zaferler.', topicCount: 0, postCount: 0, icon: Goal },
      { id: 'tur-simulasyon', name: 'Simülasyon Oyunları', slug: 'simulasyon-oyunlari', description: 'Gerçek dünya aktivitelerini deneyimleyin.', topicCount: 0, postCount: 0, icon: Settings2 },
      { id: 'tur-hayatta-kalma', name: 'Hayatta Kalma', slug: 'hayatta-kalma', description: 'Kaynakları yönetin, tehlikelerle yüzleşin.', topicCount: 0, postCount: 0, icon: History }, 
      { id: 'tur-korku', name: 'Korku Oyunları', slug: 'korku-oyunlari', description: 'Gerilim ve korku dolu anlar.', topicCount: 0, postCount: 0, icon: Ghost }, 
    ]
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
      { id: 'oyun-cyberrush', name: 'CyberRush 2088', slug: 'cyberrush-2088', description: 'CyberRush 2088 hakkında her şey', topicCount: 0, postCount: 0, icon: Target},
      { id: 'oyun-mystic-realms', name: 'Mystic Realms RPG', slug: 'mystic-realms-rpg', description: 'Görevler, yapılar ve hikaye', topicCount: 0, postCount: 0, icon: Shield},
      { id: 'oyun-star-voyager', name: 'Star Voyager Online', slug: 'star-voyager-online', description: 'Galaksiyi keşfedin, ticaret yapın, savaşın.', topicCount: 0, postCount: 0, icon: Rocket },
      { id: 'oyun-valorant', name: 'Valorant Arena', slug: 'valorant-arena', description: 'Ajanlar, haritalar ve stratejiler.', topicCount: 0, postCount: 0, icon: ShieldCheck },
      { id: 'oyun-lol', name: 'LoL Stratejileri', slug: 'lol-stratejileri', description: 'Şampiyonlar, koridorlar ve metagame.', topicCount: 0, postCount: 0, icon: Brain },
      { id: 'oyun-minecraft', name: 'Minecraft Dünyaları', slug: 'minecraft-dunyalari', description: 'Yaratıcılığınızı serbest bırakın, maceralara atılın.', topicCount: 0, postCount: 0, icon: Columns }, 
      { id: 'oyun-gta', name: 'Grand Theft Auto Serisi', slug: 'gta-serisi', description: 'Görevler, modlar ve şehir hayatı.', topicCount: 0, postCount: 0, icon: Car }, 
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
      { id: 'platform-pc', name: 'PC Oyuncuları', slug: 'pc-oyunculari', description: 'Masaüstü ve dizüstü bilgisayar oyuncuları için.', topicCount: 0, postCount: 0, icon: Laptop },
      { id: 'platform-konsol', name: 'Konsol Oyuncuları', slug: 'konsol-oyunculari', description: 'PlayStation, Xbox, Nintendo ve diğer konsollar.', topicCount: 0, postCount: 0, icon: Gamepad2 },
      { id: 'platform-mobil', name: 'Mobil Oyuncular', slug: 'mobil-oyuncular', description: 'Akıllı telefon ve tabletlerde oyun keyfi.', topicCount: 0, postCount: 0, icon: Smartphone },
      { id: 'platform-vr', name: 'VR (Sanal Gerçeklik)', slug: 'vr-oyunlari', description: 'Sanal gerçeklik dünyasına adım atın.', topicCount: 0, postCount: 0, icon: Sparkles },
    ]
  },
  {
    id: 'cat-teknik-destek',
    name: 'Teknik Destek ve Sorun Giderme',
    description: 'Oyun hataları, donanım/yazılım sorunları için yardım ve çözümler.',
    slug: 'teknik-destek',
    topicCount: 0,
    postCount: 0,
    icon: LifeBuoy,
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
  {
    id: 'cat-klanlar',
    name: 'Klan & Takım Toplulukları',
    description: 'Oyun takımınız için üye bulun, klanınızı tanıtın veya bir takıma katılın.',
    slug: 'klanlar-takimlar',
    topicCount: 0,
    postCount: 0,
    icon: KlanIcon, 
  },
  {
    id: 'cat-espor',
    name: 'E-Spor Dünyası',
    description: 'Profesyonel oyunculuk, turnuvalar, takımlar ve e-spor haberleri.',
    slug: 'espor',
    topicCount: 0,
    postCount: 0,
    icon: Trophy,
  },
  {
    id: 'cat-retro',
    name: 'Retro Köşesi',
    description: 'Klasik oyunlar, konsollar ve nostaljik oyun anıları.',
    slug: 'retro-oyunlar',
    topicCount: 0,
    postCount: 0,
    icon: Ghost,
  },
  {
    id: 'cat-oyun-gelistirme',
    name: 'Oyun Geliştirme',
    description: 'Oyun yapımı, motorları, programlama ve tasarım üzerine tartışmalar.',
    slug: 'oyun-gelistirme',
    topicCount: 0,
    postCount: 0,
    icon: Code2,
    subCategories: [
        { id: 'gelistirme-unity', name: 'Unity Geliştiricileri', slug: 'unity-gelistiricileri', description: 'Unity motoru ile oyun geliştirme.', topicCount: 0, postCount: 0, icon: GitFork },
        { id: 'gelistirme-unreal', name: 'Unreal Engine Köşesi', slug: 'unreal-engine', description: 'Unreal Engine ile projeler ve tartışmalar.', topicCount: 0, postCount: 0, icon: ServerCog }, 
        { id: 'gelistirme-sanat', name: 'Oyun Sanatı & Tasarımı', slug: 'oyun-sanati-tasarimi', description: '2D/3D modelleme, pixel art, UI/UX tasarımı.', topicCount: 0, postCount: 0, icon: PenTool },
    ]
  },
  {
    id: 'cat-modlama',
    name: 'Modlama (Modding) & Özel İçerik',
    description: 'Oyun modları, kullanıcı yapımı haritalar, skinler ve diğer özel içerikler.',
    slug: 'modlama-ozel-icerik',
    topicCount: 0,
    postCount: 0,
    icon: Puzzle,
  },
  {
    id: 'cat-donanim-yazilim',
    name: 'Donanım & Yazılım Sohbetleri',
    description: 'PC bileşenleri, çevre birimleri, işletim sistemleri ve oyun teknolojileri.',
    slug: 'donanim-yazilim',
    topicCount: 0,
    postCount: 0,
    icon: HardDrive,
  },
  {
    id: 'cat-yayincilar',
    name: 'Yayıncılar & İçerik Üreticileri',
    description: 'Favori yayıncılarınızı tartışın veya kendi kanalınızı/içeriklerinizi tanıtın.',
    slug: 'yayincilar-icerik-ureticileri',
    topicCount: 0,
    postCount: 0,
    icon: Youtube,
    subCategories: [
        { id: 'yayinci-canli', name: 'Canlı Yayın Platformları (Twitch vb.)', slug: 'canli-yayinlar', description: 'Anlık yayınlar, yayıncılar ve tartışmalar.', topicCount: 0, postCount: 0, icon: Mic2 },
        { id: 'yayinci-video', name: 'Video İçerik Platformları (YouTube vb.)', slug: 'video-icerikleri', description: 'YouTube, Vimeo vb. platformlardaki oyun içerikleri.', topicCount: 0, postCount: 0, icon: Youtube },
    ]
  },
  {
    id: 'cat-sirketler',
    name: 'Oyun Şirketleri ve Geliştiricileri',
    description: 'Büyük oyun şirketleri ve onların oyunları hakkında genel tartışmalar.',
    slug: 'oyun-sirketleri',
    topicCount: 0,
    postCount: 0,
    icon: Building,
    subCategories: [
        { id: 'sirket-riot', name: 'Riot Games Köşesi', slug: 'riot-games', description: 'League of Legends, Valorant ve Riot\'un diğer oyunları.', topicCount: 0, postCount: 0, icon: ShieldCheck},
        { id: 'sirket-blizzard', name: 'Blizzard Fan Alanı', slug: 'blizzard-fan', description: 'Warcraft, Diablo, Overwatch ve diğer Blizzard klasikleri.', topicCount: 0, postCount: 0, icon: Shield},
    ]
  },
  {
    id: 'cat-geri-bildirim',
    name: 'Öneriler & Geri Bildirimler',
    description: 'Forum hakkındaki önerilerinizi, isteklerinizi ve geri bildirimlerinizi paylaşın.',
    slug: 'oneriler-geri-bildirimler',
    topicCount: 0,
    postCount: 0,
    icon: FeedbackIcon, 
  },
];

const now = Date.now();

export const mockTopics: Topic[] = [
  // --- TEST KONULARI ---
  {
    id: 'topic-test-main-1',
    title: 'Ana Test Kategorisi Deneme Konusu 1',
    categoryId: 'cat-test-main',
    author: userDebugger,
    createdAt: new Date(now - 10 * 60 * 1000).toISOString(), // 10 mins ago
    lastReplyAt: new Date(now - 2 * 60 * 1000).toISOString(), // 2 mins ago
    postCount: 0,
    viewCount: 15,
    tags: ['test', 'ana-kategori', 'deneme'],
    isFeatured: true,
  },
  {
    id: 'topic-test-sub1-1',
    title: 'Test Alt Kategori 1 İçin Konu',
    categoryId: 'cat-test-sub1',
    author: reviewerUser,
    createdAt: new Date(now - 15 * 60 * 1000).toISOString(), // 15 mins ago
    lastReplyAt: new Date(now - 5 * 60 * 1000).toISOString(), // 5 mins ago
    postCount: 0,
    viewCount: 8,
    tags: ['test', 'alt-kategori', 'sub1'],
  },
  {
    id: 'topic-test-sub2-1',
    title: 'Test Alt Kategori 2 - Soru & Cevap',
    categoryId: 'cat-test-sub2',
    author: userDebugger,
    createdAt: new Date(now - 20 * 60 * 1000).toISOString(), // 20 mins ago
    lastReplyAt: new Date(now - 8 * 60 * 1000).toISOString(), // 8 mins ago
    postCount: 0,
    viewCount: 12,
    tags: ['test', 'soru', 'sub2'],
  },
  {
    id: 'topic-test-independent-1',
    title: 'Bağımsız Test Kategorisi Konusu',
    categoryId: 'cat-test-independent',
    author: reviewerUser,
    createdAt: new Date(now - 25 * 60 * 1000).toISOString(), // 25 mins ago
    lastReplyAt: new Date(now - 10 * 60 * 1000).toISOString(), // 10 mins ago
    postCount: 0,
    viewCount: 5,
    tags: ['test', 'bağımsız'],
  },
  // --- MEVCUT KONULAR ---
  {
    id: 'topic-debug-test',
    title: 'Hata Ayıklama Test Konusu - Lütfen Bu Konuya Girin',
    categoryId: 'cat-genel',
    author: userDebugger,
    createdAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    lastReplyAt: new Date(now - 30 * 60 * 1000).toISOString(), // 30 mins ago
    postCount: 0,
    viewCount: 5,
    tags: ['test', 'debug', 'görünürlük'],
    isFeatured: true,
  },
  {
    id: 'topicReview',
    title: 'İnceleme için Yeni Konu: Zaman Akışı Görünümü',
    categoryId: 'cat-genel',
    author: reviewerUser,
    createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
    postCount: 0,
    viewCount: 10,
    tags: ['inceleme', 'timeline', 'test'],
    isFeatured: true,
  },
  {
    id: 'topic1',
    title: 'Nexus Hub\'a Hoş Geldiniz!',
    categoryId: 'cat-genel',
    author: gamerGodUser,
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    lastReplyAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0,
    viewCount: 1150,
    tags: ['hoşgeldiniz', 'duyuru', 'kurallar'],
    isPinned: true,
    isFeatured: true,
  },
  {
    id: 'topic2',
    title: '2024\'ün en iyi oyun anları nelerdi?',
    categoryId: 'cat-genel',
    author: pixelPrincessUser,
    createdAt: new Date(now - 200 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0,
    viewCount: 2500,
    tags: ['tartışma', 'öne çıkanlar', '2024'],
    isFeatured: true,
  },
  {
    id: 'topic3',
    title: 'CyberRush 2088 - Yama 2.5 İncelemesi ve Tartışması',
    categoryId: 'oyun-cyberrush',
    author: cyberNinjaUser, 
    createdAt: new Date(now - 90 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(), 
    postCount: 0, 
    viewCount: 1220,
    tags: ['cyberrush', 'yama', 'güncelleme', 'tartışma'],
  },
  {
    id: 'topic-aksiyon-1',
    title: 'En İyi Aksiyon & Macera Oyunları Hangileri?',
    categoryId: 'tur-aksiyon-macera',
    author: gamerGodUser,
    createdAt: new Date(now - 15 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 150, tags: ['aksiyon', 'macera', 'favoriler'],
  },
  {
    id: 'topic-fps-1',
    title: 'FPS Oyunlarında Nişan Alma İpuçları',
    categoryId: 'tur-fps',
    author: pixelPrincessUser,
    createdAt: new Date(now - 12 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 11 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 220, tags: ['fps', 'rehber', 'nişan alma'],
  },
  {
    id: 'topic-fps-crosshair', 
    title: 'En İyi Crosshair Ayarları Nelerdir? (Valorant, CS2)',
    categoryId: 'tur-fps',
    author: cyberNinjaUser,
    createdAt: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 9 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 180, tags: ['crosshair', 'valorant', 'cs2', 'ayarlar'],
  },
  {
    id: 'topic-rpg-1',
    title: 'Unutulmaz RPG Karakterleri ve Hikayeleri',
    categoryId: 'tur-rpg',
    author: rpgQueenUser,
    createdAt: new Date(now - 18 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 17 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 300, tags: ['rpg', 'karakterler', 'hikaye'], isFeatured: true
  },
  {
    id: 'topic-strateji-1',
    title: 'Strateji Oyunlarında Uzun Vadeli Planlama',
    categoryId: 'tur-strateji',
    author: strategyKingUser,
    createdAt: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 19 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 180, tags: ['strateji', 'taktik', 'planlama'],
  },
  {
    id: 'topic-pc-1',
    title: 'PC Oyuncuları İçin En İyi Donanım Yükseltmeleri',
    categoryId: 'platform-pc',
    author: hardwareGuruUser,
    createdAt: new Date(now - 25 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 24 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 450, tags: ['pc', 'donanım', 'yükseltme', 'performans'], isFeatured: true
  },
  {
    id: 'topic-pc-monitor',
    title: '2024 İçin İdeal F/P Oyuncu Monitörü Önerileri',
    categoryId: 'platform-pc',
    author: hardwareGuruUser,
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 250, tags: ['monitör', 'oyuncu', 'tavsiye', 'fiyat-performans'],
  },
  {
    id: 'topic-konsol-1',
    title: 'Yeni Nesil Konsollarda Geriye Uyumluluk Deneyimleri',
    categoryId: 'platform-konsol',
    author: eSportsNutUser,
    createdAt: new Date(now - 22 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 21 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 280, tags: ['konsol', 'ps5', 'xbox', 'geriye uyumluluk'],
  },
  {
    id: 'topic-mobil-1',
    title: 'Bağımlılık Yapan Mobil Oyunlar (Reklamsız!)',
    categoryId: 'platform-mobil',
    author: mobileMasterUser,
    createdAt: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 9 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 320, tags: ['mobil oyun', 'tavsiye', 'reklamsız'],
  },
  {
    id: 'topic-retro-1',
    title: 'Çocukluğumuzun Efsane Atari Oyunları',
    categoryId: 'cat-retro',
    author: retroGamerUser,
    createdAt: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 29 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 190, tags: ['retro', 'atari', 'nostalji'],
  },
  {
    id: 'topic-gelistirme-1',
    title: 'Oyun Geliştirmeye Yeni Başlayanlar İçin Kaynaklar',
    categoryId: 'cat-oyun-gelistirme',
    author: modMakerUser,
    createdAt: new Date(now - 35 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 33 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 500, tags: ['oyun geliştirme', 'başlangıç', 'kaynaklar', 'unity', 'unreal'], isFeatured: true
  },
  {
    id: 'topic-espor-1',
    title: 'Türkiye E-Spor Sahnesindeki Gelişmeler',
    categoryId: 'cat-espor',
    author: eSportsNutUser,
    createdAt: new Date(now - 40 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 38 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 400, tags: ['espor', 'türkiye', 'turnuvalar', 'takımlar'],
  },
  {
    id: 'topic-haber-1',
    title: 'Yeni Çıkacak Büyük Bir Oyunun Sızıntıları!',
    categoryId: 'cat-oyun-haberleri',
    author: gamerGodUser,
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 600, tags: ['oyun haberleri', 'sızıntı', 'yeni oyun'], isFeatured: true
  },
  {
    id: 'topic-rehber-1',
    title: 'En Zor Boss\'u Kesmek İçin Kapsamlı Rehber (Elden Ring Örneği)',
    categoryId: 'cat-rehberler',
    author: pixelPrincessUser,
    createdAt: new Date(now - 50 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 48 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 750, tags: ['rehber', 'boss', 'strateji', 'zor oyun'],
  },
  {
    id: 'topic-valorant-yeni-harita',
    title: 'Valorant Yeni Harita: Abyss İncelemesi',
    categoryId: 'oyun-valorant',
    author: gamerGodUser,
    createdAt: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 6 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 350, tags: ['valorant', 'yeni harita', 'abyss', 'inceleme'],
  },
  {
    id: 'topic-lol-meta-analizi',
    title: 'LoL: Orta Koridor Meta Analizi ve Şampiyon Önerileri',
    categoryId: 'oyun-lol',
    author: strategyKingUser,
    createdAt: new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(now - 13 * 24 * 60 * 60 * 1000).toISOString(),
    postCount: 0, viewCount: 420, tags: ['league of legends', 'meta', 'orta koridor', 'şampiyonlar'],
  },
];

export const mockPosts: Post[] = [
  // --- TEST GÖNDERİLERİ ---
  {
    id: 'post-test-main-1-1',
    topicId: 'topic-test-main-1',
    author: userDebugger,
    content: 'Bu ana test kategorisindeki ilk deneme konusunun ana gönderisidir. Bakalım her şey düzgün çalışıyor mu?',
    createdAt: new Date(now - 10 * 60 * 1000).toISOString(),
    likes: 3,
  },
  {
    id: 'post-test-main-1-2',
    topicId: 'topic-test-main-1',
    author: reviewerUser,
    content: 'Evet, ana kategori konusu ve bu yorum görünüyor. Güzel!',
    createdAt: new Date(now - 8 * 60 * 1000).toISOString(),
    likes: 1,
  },
  {
    id: 'post-test-main-1-3',
    topicId: 'topic-test-main-1',
    author: gamerGodUser,
    content: '> **ReviewerPerson yazdı:**\n> Evet, ana kategori konusu ve bu yorum görünüyor. Güzel!\n\nAlıntılama da çalışıyor gibi.',
    createdAt: new Date(now - 2 * 60 * 1000).toISOString(),
    likes: 2,
    quotedPostId: 'post-test-main-1-2'
  },
  {
    id: 'post-test-sub1-1-1',
    topicId: 'topic-test-sub1-1',
    author: reviewerUser,
    content: 'Bu, Test Alt Kategori 1 içindeki bir konunun ilk gönderisi. Alt kategori testleri için buradayız.',
    createdAt: new Date(now - 15 * 60 * 1000).toISOString(),
    likes: 2,
  },
  {
    id: 'post-test-sub1-1-2',
    topicId: 'topic-test-sub1-1',
    author: userDebugger,
    content: 'Alt kategori 1 de çalışıyor görünüyor. Çok iyi.',
    createdAt: new Date(now - 5 * 60 * 1000).toISOString(),
    likes: 0,
  },
  {
    id: 'post-test-sub2-1-1',
    topicId: 'topic-test-sub2-1',
    author: userDebugger,
    content: 'Test Alt Kategori 2 için açılmış bir soru konusu. Sorularınız var mı?',
    createdAt: new Date(now - 20 * 60 * 1000).toISOString(),
    likes: 1,
  },
  {
    id: 'post-test-sub2-1-2',
    topicId: 'topic-test-sub2-1',
    author: pixelPrincessUser,
    content: 'Bu alt kategorideki zaman akışı görünümü nasıl acaba?',
    createdAt: new Date(now - 8 * 60 * 1000).toISOString(),
    likes: 4,
  },
  {
    id: 'post-test-independent-1-1',
    topicId: 'topic-test-independent-1',
    author: reviewerUser,
    content: 'Bağımsız test kategorisi için bir gönderi. Bu kategori hiçbir ana kategoriye bağlı değil.',
    createdAt: new Date(now - 25 * 60 * 1000).toISOString(),
    likes: 1,
  },
  {
    id: 'post-test-independent-1-2',
    topicId: 'topic-test-independent-1',
    author: gamerGodUser,
    content: 'Bağımsız kategoriler de sorunsuz çalışmalı.',
    createdAt: new Date(now - 10 * 60 * 1000).toISOString(),
    likes: 1,
  },
  // --- MEVCUT GÖNDERİLER ---
  {
    id: 'post-debug-test-1',
    topicId: 'topic-debug-test',
    author: userDebugger,
    content: 'Bu, hata ayıklama için oluşturulmuş basit bir test konusunun ilk gönderisidir. Umarım bu sefer konu detayları doğru yüklenir!',
    createdAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
    likes: 2,
  },
  {
    id: 'post-debug-test-2',
    topicId: 'topic-debug-test',
    author: gamerGodUser,
    content: 'Test konusuna bir cevap yazıyorum. Bakalım zaman akışında nasıl görünecek.',
    createdAt: new Date(now - 45 * 60 * 1000).toISOString(),
    likes: 1,
  },
  {
    id: 'post-debug-test-3',
    topicId: 'topic-debug-test',
    author: pixelPrincessUser,
    content: '> **DebuggerUser yazdı:**\n> Bu, hata ayıklama için oluşturulmuş basit bir test konusunun ilk gönderisidir.\n\nAlıntılama da çalışıyor mu diye kontrol ediyorum!',
    createdAt: new Date(now - 30 * 60 * 1000).toISOString(),
    likes: 3,
    quotedPostId: 'post-debug-test-1'
  },
  {
    id: 'postReview1',
    topicId: 'topicReview',
    author: reviewerUser,
    content: 'Bu, zaman akışı görünümünü test etmek için oluşturulmuş ana gönderidir. Markdown desteği **kalın**, *italik* ve `kod` içermelidir.\n\n```typescript\nconsole.log("Hello, Timeline!");\n```\n\nBir de liste:\n- Öğe 1\n- Öğe 2\n  - Alt Öğe 2.1\n\n> Bu da bir alıntıdır.',
    createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    likes: 5,
  },
  {
    id: 'postReview2',
    topicId: 'topicReview',
    author: gamerGodUser,
    content: '> **ReviewerPerson yazdı:**\n> Bu, zaman akışı görünümünü test etmek için oluşturulmuş ana gönderidir.\n\nHarika görünüyor! Alıntılama özelliği de çalışıyor gibi. Avatar ve zaman damgası da yerinde.',
    createdAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
    likes: 2,
    quotedPostId: 'postReview1',
  },
  {
    id: 'postReview3',
    topicId: 'topicReview',
    author: pixelPrincessUser,
    content: 'Yeni zaman akışı görünümü çok daha modern ve kullanışlı olmuş. Beğendim!',
    createdAt: new Date(now - 50 * 60 * 1000).toISOString(),
    likes: 7,
  },
  {
    id: 'post1',
    topicId: 'topic1',
    author: gamerGodUser,
    content: 'Herkese Nexus Hub\'a hoş geldiniz! Burada olduğunuz için heyecanlıyız. Kendinizi tanıtmaktan ve forumları keşfetmekten çekinmeyin. Lütfen forum kurallarına göz atmayı unutmayın!',
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    likes: 115,
  },
  {
    id: 'post2',
    topicId: 'topic1',
    author: pixelPrincessUser,
    content: 'Bu topluluğun bir parçası olmaktan heyecan duyuyorum! Harika görünüyor. Kuralları okudum, her şey çok net.',
    createdAt: new Date(2023, 0, 15, 11, 30, 0).toISOString(),
    likes: 88,
    quotedPostId: 'post1'
  },
  {
    id: 'post2_1', 
    topicId: 'topic1',
    author: noobMasterUser,
    content: 'Merhaba herkese! Yeni üyeyim, umarım güzel vakit geçiririz.',
    createdAt: new Date(2023, 0, 16, 9, 0, 0).toISOString(),
    likes: 10,
  },
  {
    id: 'post3',
    topicId: 'topic2',
    author: pixelPrincessUser,
    content: "Bu yılki mutlak favori oyun anlarınız nelerdi? Benim için Elden Ring'deki o boss'u sonunda yenmekti! Saatlerimi aldı ama değdi.",
    createdAt: new Date(now - 200 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 122,
  },
  {
    id: 'post4',
    topicId: 'topic2',
    author: noobMasterUser,
    content: "Kesinlikle Baldur's Gate 3'ün ana hikayesini bitirmek. Ne epik bir yolculuktu! Karakterler, hikaye, her şey mükemmeldi.",
    createdAt: new Date(now - 199 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 118,
  },
  {
    id: 'post_cyberrush_1',
    topicId: 'topic3',
    author: cyberNinjaUser,
    content: 'CyberRush 2088 için yeni yama (2.5) yayında! Yeni özellikler ve hata düzeltmeleri hakkındaki düşünceleriniz neler? Bence araç kullanımı çok daha iyi olmuş.',
    createdAt: new Date(now - 90 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 70,
  },
  {
    id: 'post_cyberrush_2',
    topicId: 'topic3',
    author: pixelPrincessUser,
    content: 'Yama 2.5 ile gelen yeni görevleri deneyen oldu mu? Bence hikayeye güzel bir ekleme olmuş.',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 22,
  },
  {
    id: 'post_cyberrush_3',
    topicId: 'topic3',
    author: gamerGodUser,
    content: '> **PixelPrincess yazdı:**\n> Yama 2.5 ile gelen yeni görevleri deneyen oldu mu?\n\nEvet, yeni görevler oldukça sürükleyici! Özellikle karakter etkileşimleri çok hoşuma gitti.',
    createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 18,
    quotedPostId: 'post_cyberrush_2'
  },
  {
    id: 'post-aksiyon-1-1',
    topicId: 'topic-aksiyon-1',
    author: gamerGodUser,
    content: 'Aksiyon ve Macera kategorisindeki bu ilk konuya hoş geldiniz! En sevdiğiniz aksiyon macera oyunları nelerdir ve neden?',
    createdAt: new Date(now - 15 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-aksiyon-1-2',
    topicId: 'topic-aksiyon-1',
    author: pixelPrincessUser,
    content: 'Benim için kesinlikle "The Last of Us Part II". Hikaye anlatımı ve karakter derinliği beni çok etkiledi.',
    createdAt: new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 18,
  },
  {
    id: 'post-fps-1-1',
    topicId: 'topic-fps-1',
    author: pixelPrincessUser,
    content: 'FPS oyunlarında daha iyi nişan almak için ne gibi antrenmanlar yapıyorsunuz? Aim Lab kullanan var mı?',
    createdAt: new Date(now - 12 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 30,
  },
  {
    id: 'post-fps-1-2',
    topicId: 'topic-fps-1',
    author: gamerGodUser,
    content: '> **PixelPrincess yazdı:**\n> FPS oyunlarında daha iyi nişan almak için ne gibi antrenmanlar yapıyorsunuz? Aim Lab kullanan var mı?\n\nAim Lab kesinlikle faydalı! Ayrıca oyun içi pratik modlarını ve düşük hassasiyette oynamayı da öneririm.',
    createdAt: new Date(now - 11 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 22,
    isSolution: true,
    quotedPostId: 'post-fps-1-1',
  },
  {
    id: 'post-fps-crosshair-1', 
    topicId: 'topic-fps-crosshair',
    author: cyberNinjaUser,
    content: 'Selam millet! Valorant ve CS2 gibi oyunlarda kullandığınız en iyi crosshair ayarlarını paylaşabilir misiniz? Benimki nokta şeklinde ama farklı şeyler denemek istiyorum.',
    createdAt: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
  },
  {
    id: 'post-fps-crosshair-2',
    topicId: 'topic-fps-crosshair',
    author: gamerGodUser,
    content: 'Valorant için `0;P;c;1;h;0;f;0;0l;4;0o;0;0a;1;0f;0;1b;0` kullanıyorum, küçük ve net.',
    createdAt: new Date(now - 9 * 24 * 60 * 60 * 1000 - 10000).toISOString(),
    likes: 8,
  },
  {
    id: 'post-fps-crosshair-3',
    topicId: 'topic-fps-crosshair',
    author: pixelPrincessUser,
    content: '> **GamerGod yazdı:**\n> Valorant için `0;P;c;1;h;0;f;0;0l;4;0o;0;0a;1;0f;0;1b;0` kullanıyorum, küçük ve net.\n\nTeşekkürler! Ben de daha çok statik crosshair tercih ediyorum.',
    createdAt: new Date(now - 9 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 5,
    quotedPostId: 'post-fps-crosshair-2'
  },
  {
    id: 'post-rpg-1-1',
    topicId: 'topic-rpg-1',
    author: rpgQueenUser,
    content: 'Hangi RPG karakteri sizi en çok etkiledi ve neden? Benim için Witcher serisinden Geralt of Rivia unutulmaz.',
    createdAt: new Date(now - 18 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 45,
  },
  {
    id: 'post-rpg-1-2',
    topicId: 'topic-rpg-1',
    author: storySeekerUser,
    content: 'Mass Effect serisindeki Komutan Shepard! Özellikle Paragon seçimleriyle oynadığımda çok bağ kurmuştum.',
    createdAt: new Date(now - 17 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 33,
  },
  {
    id: 'post-strateji-1-1',
    topicId: 'topic-strateji-1',
    author: strategyKingUser,
    content: 'Strateji oyunlarında zafer için en önemli faktör nedir? Ekonomi mi, askeri güç mü, yoksa diplomasi mi?',
    createdAt: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 28,
  },
  {
    id: 'post-strateji-1-2',
    topicId: 'topic-strateji-1',
    author: gamerGodUser,
    content: 'Bence duruma göre değişir ama güçlü bir ekonomi genellikle diğer her şeyin temelini oluşturur.',
    createdAt: new Date(now - 19 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 19,
  },
  {
    id: 'post-pc-1-1',
    topicId: 'topic-pc-1',
    author: hardwareGuruUser,
    content: 'Oyun bilgisayarınız için bir sonraki donanım yükseltmeniz ne olacak? Ben yeni bir ekran kartı düşünüyorum.',
    createdAt: new Date(now - 25 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 50,
  },
  {
    id: 'post-pc-1-2',
    topicId: 'topic-pc-1',
    author: cyberNinjaUser,
    content: 'Kesinlikle daha hızlı bir NVMe SSD! Yükleme süreleri canımı sıkmaya başladı.',
    createdAt: new Date(now - 24 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 35,
  },
  {
    id: 'post-pc-monitor-1', 
    topicId: 'topic-pc-monitor',
    author: hardwareGuruUser,
    content: 'Selamlar, 1080p veya 1440p çözünürlükte, yüksek yenileme hızına sahip (144Hz+) ve uygun fiyatlı oyuncu monitörü arıyorum. Önerileriniz nelerdir?',
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 20,
  },
  {
    id: 'post-pc-monitor-2',
    topicId: 'topic-pc-monitor',
    author: gamerGodUser,
    content: 'ASUS TUF Gaming VG27AQ modeline bakabilirsin. 1440p, 165Hz ve IPS panel. Fiyatı da makul sayılır.',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000 - 20000).toISOString(),
    likes: 12,
  },
  {
    id: 'post-pc-monitor-3',
    topicId: 'topic-pc-monitor',
    author: cyberNinjaUser,
    content: 'ViewSonic XG2431 de 1080p için harika bir seçenek, özellikle rekabetçi oyunlar için çok iyi tepki süresi var.',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 7,
  },
  {
    id: 'post-konsol-1-1',
    topicId: 'topic-konsol-1',
    author: eSportsNutUser,
    content: 'PS5 ve Xbox Series X\'te geriye uyumluluk özelliği sayesinde hangi eski oyunları tekrar oynuyorsunuz?',
    createdAt: new Date(now - 22 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 20,
  },
  {
    id: 'post-konsol-1-2',
    topicId: 'topic-konsol-1',
    author: gamerGodUser,
    content: 'Red Dead Redemption 1\'i Xbox Series X\'te oynamak harika bir deneyim.',
    createdAt: new Date(now - 21 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
  },
  {
    id: 'post-mobil-1-1',
    topicId: 'topic-mobil-1',
    author: mobileMasterUser,
    content: 'Reklamsız, gerçekten keyif veren mobil oyun önerilerinizi bekliyorum. Tür fark etmez!',
    createdAt: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 40,
  },
   {
    id: 'post-mobil-1-2',
    topicId: 'topic-mobil-1',
    author: pixelPrincessUser,
    content: 'Stardew Valley mobil versiyonu harika. Bir de "Monument Valley" serisini kesinlikle öneririm.',
    createdAt: new Date(now - 9 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-retro-1-1',
    topicId: 'topic-retro-1',
    author: retroGamerUser,
    content: 'Atari salonlarında en çok hangi oyuna jeton harcardınız? Benim favorim Street Fighter II idi!',
    createdAt: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-retro-1-2',
    topicId: 'topic-retro-1',
    author: gamerGodUser,
    content: 'Pac-Man ve Space Invaders! Klasikler asla eskimez.',
    createdAt: new Date(now - 29 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 18,
  },
  {
    id: 'post-gelistirme-1-1',
    topicId: 'topic-gelistirme-1',
    author: modMakerUser,
    content: 'Oyun geliştirmeye yeni başlıyorum. Unity mi Unreal Engine mi daha iyi bir başlangıç olur? Basit bir 2D platform oyunu yapmak istiyorum.',
    createdAt: new Date(now - 35 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 55,
  },
  {
    id: 'post-gelistirme-1-2',
    topicId: 'topic-gelistirme-1',
    author: pixelPrincessUser,
    content: '2D platformer için Unity genellikle daha kullanıcı dostu bir başlangıç noktası olabilir. Çok fazla kaynak ve topluluk desteği var.',
    createdAt: new Date(now - 33 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 30,
  },
  {
    id: 'post-espor-1-1',
    topicId: 'topic-espor-1',
    author: eSportsNutUser,
    content: 'Türkiye\'deki e-spor takımlarından hangilerini destekliyorsunuz ve neden?',
    createdAt: new Date(now - 40 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 30,
  },
  {
    id: 'post-haber-1-1',
    topicId: 'topic-haber-1',
    author: gamerGodUser,
    content: 'İddialara göre Rockstar Games, GTA 6 için yeni bir fragman yayınlamaya hazırlanıyor! Detaylar ve söylentiler burada.',
    createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 70,
  },
  {
    id: 'post-haber-1-2',
    topicId: 'topic-haber-1',
    author: noobMasterUser,
    content: 'Umarım bu sefer gerçekten doğrudur! Yıllardır bekliyoruz.',
    createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 45,
  },
  {
    id: 'post-rehber-1-1',
    topicId: 'topic-rehber-1',
    author: pixelPrincessUser,
    content: 'Elden Ring\'deki Malenia boss\'unu kesmekte zorlananlar için taktiklerim ve build önerilerim bu rehberde! Gerçekten sabır isteyen bir savaş ama doğru strateji ile mümkün.',
    createdAt: new Date(now - 50 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 90,
  },
  {
    id: 'post-rehber-1-2',
    topicId: 'topic-rehber-1',
    author: noobMasterUser,
    content: '> **PixelPrincess yazdı:**\n> Elden Ring\'deki Malenia boss\'unu kesmekte zorlananlar için taktiklerim ve build önerilerim bu rehberde!\n\nBu rehber hayatımı kurtardı! Teşekkürler PixelPrincess!',
    createdAt: new Date(now - 49 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
    quotedPostId: 'post-rehber-1-1'
  },
  {
    id: 'post-rehber-1-3',
    topicId: 'topic-rehber-1',
    author: gamerGodUser,
    content: 'Harika bir rehber olmuş, tebrikler! Ben de birkaç ekleme yapmak isterim...',
    createdAt: new Date(now - 48 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 25,
  },
  {
    id: 'post-valorant-yeni-harita-1',
    topicId: 'topic-valorant-yeni-harita',
    author: gamerGodUser,
    content: 'Valorant\'ın yeni haritası Abyss hakkındaki ilk izlenimlerim: Karmaşık ama eğlenceli! Sizin düşünceleriniz neler?',
    createdAt: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 40,
  },
  {
    id: 'post-valorant-yeni-harita-2',
    topicId: 'topic-valorant-yeni-harita',
    author: pixelPrincessUser,
    content: 'Abyss\'te özellikle orta alan kontrolü çok kritik gibi geldi bana.',
    createdAt: new Date(now - 6 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 28,
  },
  {
    id: 'post-lol-meta-analizi-1',
    topicId: 'topic-lol-meta-analizi',
    author: strategyKingUser,
    content: 'Son yamadan sonra orta koridorda hangi şampiyonlar öne çıkıyor? Detaylı bir meta analizi ve şampiyon önerileri.',
    createdAt: new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 35,
  },
   {
    id: 'post-lol-meta-analizi-2',
    topicId: 'topic-lol-meta-analizi',
    author: gamerGodUser,
    content: 'Ahri ve Syndra hala çok güçlü orta koridorda.',
    createdAt: new Date(now - 13 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 20,
  },
];

export const mockContests: Contest[] = [
  {
    id: 'contest1',
    title: 'En İyi Oyun İncelemesi Yarışması',
    description: 'En sevdiğiniz oyun hakkında derinlemesine bir inceleme yazın ve harika ödüller kazanın!',
    startDate: new Date(2024, 6, 1).toISOString(),
    endDate: new Date(2024, 7, 31).toISOString(), 
    prize: '1000 Puan + "Usta Eleştirmen" Rozeti',
    status: 'active',
    icon: AwardIcon, 
  },
  {
    id: 'contest2',
    title: 'Pixel Art Tasarım Yarışması: "Retro Gelecek"',
    description: 'Retro ve fütüristik temaları birleştiren bir pixel art oluşturun. Yaratıcılığınızı sergileyin!',
    startDate: new Date(2024, 7, 15).toISOString(), 
    endDate: new Date(2024, 8, 15).toISOString(),
    prize: 'Özel "Pixel Büyücüsü" Rozeti + Forumda Öne Çıkarma',
    status: 'upcoming',
    icon: PaletteIcon, 
  },
  {
    id: 'contest3',
    title: 'Hızlı Koşu (Speedrun) Gösterisi: "Indie Hız Canavarları"',
    description: 'Favori bağımsız oyununuzda bir speedrun videosu paylaşın.',
    startDate: new Date(2024, 4, 1).toISOString(),
    endDate: new Date(2024, 4, 30).toISOString(),
    prize: '500 Puan + "Zaman Bükücü" Rozeti',
    status: 'past',
    icon: ZapIcon, 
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
  return new Promise(resolve => setTimeout(() => resolve(categoriesWithCounts), 100));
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
  return new Promise(resolve => setTimeout(() => resolve(filteredTopics), 100));
};


export const getFeaturedTopics = async (): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => topic.isFeatured)
      .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime())
  ), 50));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  const topic = mockTopics.find(t => t.id === topicId);
  if (topic) {
    const relevantPosts = mockPosts.filter(post => post.topicId === topic.id);
    topic.postCount = relevantPosts.length; 
  }
  return new Promise(resolve => setTimeout(() => resolve(topic), 50));
};

export const getPostsByTopicId = async (topicId: string): Promise<Post[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockPosts.filter(post => post.topicId === topicId)
      .sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() )
  ), 100));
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
      const contentQueryMatch = mockPosts
        .filter(p => p.topicId === topic.id)
        .some(p => p.content.toLowerCase().includes(lowerQuery));
      matchesQuery = titleMatch || tagQueryMatch || authorQueryMatch || contentQueryMatch;
    }

    if (categoryFilter && categoryFilter !== '_ALL_') { 
      matchesQuery = matchesQuery && topic.categoryId === categoryFilter;
    }
    if (tagFilter && tagFilter !== '_ALL_') { 
      matchesQuery = matchesQuery && !!topic.tags?.includes(tagFilter);
    }
    if (authorUsername && authorUsername.trim()) {
      matchesQuery = matchesQuery && topic.author.username.toLowerCase() === authorUsername.toLowerCase().trim();
    }
    return matchesQuery;
  });

  switch (sortBy) {
    case 'tarih_yeni':
      results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());
      break;
    case 'tarih_eski':
      results.sort((a, b) => new Date(a.lastReplyAt).getTime() - new Date(b.lastReplyAt).getTime());
      break;
    case 'baslik_az':
      results.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'baslik_za':
      results.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'cevap_sayisi_cok':
      results.sort((a,b) => b.postCount - a.postCount);
      break;
    case 'cevap_sayisi_az':
       results.sort((a,b) => a.postCount - b.postCount);
      break;
    case 'alaka_duzeyi':
    default:
      if (lowerQuery) {
        results.sort((a, b) => {
            const puanA = 
                (a.title.toLowerCase().includes(lowerQuery) ? 100 : 0) +
                (a.tags && a.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ? 50 : 0) +
                (mockPosts.filter(p => p.topicId === a.id && p.content.toLowerCase().includes(lowerQuery)).length > 0 ? 25 : 0) +
                (a.author.username.toLowerCase().includes(lowerQuery) ? 10 : 0);
            const puanB =
                (b.title.toLowerCase().includes(lowerQuery) ? 100 : 0) +
                (b.tags && b.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ? 50 : 0) +
                (mockPosts.filter(p => p.topicId === b.id && p.content.toLowerCase().includes(lowerQuery)).length > 0 ? 25 : 0) +
                (b.author.username.toLowerCase().includes(lowerQuery) ? 10 : 0);

            if (puanA !== puanB) {
                return puanB - puanA; 
            }
            return new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime(); 
        });
      } else {
        results.sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());
      }
      break;
  }

  return new Promise(resolve => setTimeout(() => resolve(results), 100));
};


export const getContests = async (): Promise<Contest[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockContests), 50));
};

export const getAllRankSets = async (): Promise<RankSet[]> => {
  return new Promise(resolve => setTimeout(() => resolve(rankSets), 50));
};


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

export const getFlattenedCategoriesForMoveDialog = async (): Promise<{ id: string; name: string; depth: number }[]> => {
  const allCategories = await getCategories(); 
  return flattenCategoriesForSelect(allCategories);
};


// Recalculate post counts for all users
mockUsers.forEach(user => {
  user.totalPosts = mockPosts.filter(p => p.author.id === user.id).length;
  user.totalTopics = mockTopics.filter(t => t.author.id === user.id).length;
});

// Recalculate topic details based on posts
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
    topic.lastReplyAt = topic.createdAt; 
    topic.firstPostSnippet = topic.title.substring(0,150) + (topic.title.length > 150 ? '...' : ''); 
    topic.likeCount = 0; 
  }
});
    
    
