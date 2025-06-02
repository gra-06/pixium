
import type { User, Category, Topic, Post, Badge, Contest, RankSet, RankInfo } from '@/types';
import { MessageSquare, Shield, Users, Gamepad2, Puzzle, Brain, Target, HelpCircle, Trophy, Ghost, Handshake, ListTree, Crosshair, Goal, Container, Laptop, Smartphone, CalendarDays, Award, Palette, Zap, BookOpen, Rocket, Sparkles, ShieldCheck, MoveVertical, Code2, HardDrive, Youtube, Mic2, Feather, Building, Settings2, BarChart3, MessageCircleQuestion, LifeBuoy, Users2, GitFork, PenTool, Server, Newspaper, Briefcase, Columns, Zap as ZapIcon, Palette as PaletteIcon, Award as AwardIcon, MessageCircleQuestion as FeedbackIcon, BookOpen as GuideIcon, Users as KlanIcon, ServerCog, History, Tags, SortAsc, SortDesc, UserSearch, Clock, CheckCircle, AlertTriangle, Car as LucideCarIcon, Smile, Wrench, MessageSquare as ChatIcon, UserCheck, FilePlus2, ThumbsUp, Gift, Eye } from 'lucide-react';

const Car = LucideCarIcon || Gamepad2;

export const mockUsers: User[] = [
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
    totalPosts: 2,
    totalTopics: 1,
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
  // Adding more users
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

export const mockCategories: Category[] = [
  {
    id: 'cat-genel',
    name: 'Genel Tartışma',
    description: 'Oyunlarla ilgili her şey hakkında konuşun, haberleri paylaşın!',
    slug: 'genel-tartisma',
    topicCount: 120,
    postCount: 1500,
    icon: MessageSquare,
  },
  {
    id: 'cat-oyun-haberleri',
    name: 'Oyun Haberleri ve İncelemeleri',
    description: 'En son oyun duyuruları, çıkış tarihleri, yamalar ve detaylı incelemeler.',
    slug: 'oyun-haberleri-incelemeleri',
    topicCount: 90,
    postCount: 750,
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
      { id: 'tur-aksiyon-macera', name: 'Aksiyon & Macera', slug: 'aksiyon-macera', description: 'Heyecan dolu görevler ve keşifler.', topicCount: 45, postCount: 400, icon: Rocket },
      { id: 'tur-fps', name: 'FPS (Nişancı Oyunları)', slug: 'fps-oyunlari', description: 'Nişancılık becerileri ve taktikler.', topicCount: 75, postCount: 680, icon: Crosshair },
      { id: 'tur-rpg', name: 'RPG (Rol Yapma)', slug: 'rpg-oyunlari', description: 'Destansı hikayeler ve karakter gelişimi.', topicCount: 60, postCount: 550, icon: Shield },
      { id: 'tur-strateji', name: 'Strateji Oyunları', slug: 'strateji-oyunlari', description: 'Derinlemesine planlama ve taktikler.', topicCount: 50, postCount: 450, icon: Brain },
      { id: 'tur-moba', name: 'MOBA', slug: 'moba-oyunlari', description: 'Takım tabanlı online savaş arenaları.', topicCount: 40, postCount: 350, icon: Users2 },
      { id: 'tur-dovus', name: 'Dövüş Oyunları', slug: 'dovus-oyunlari', description: 'Birebir mücadele ve kombolar.', topicCount: 30, postCount: 250, icon: Handshake },
      { id: 'tur-spor', name: 'Spor Oyunları', slug: 'spor-oyunlari', description: 'Sanal sahalarda rekabet ve zaferler.', topicCount: 35, postCount: 320, icon: Goal },
      { id: 'tur-simulasyon', name: 'Simülasyon Oyunları', slug: 'simulasyon-oyunlari', description: 'Gerçek dünya aktivitelerini deneyimleyin.', topicCount: 25, postCount: 180, icon: Settings2 },
      { id: 'tur-hayatta-kalma', name: 'Hayatta Kalma', slug: 'hayatta-kalma', description: 'Kaynakları yönetin, tehlikelerle yüzleşin.', topicCount: 20, postCount: 150, icon: History }, 
      { id: 'tur-korku', name: 'Korku Oyunları', slug: 'korku-oyunlari', description: 'Gerilim ve korku dolu anlar.', topicCount: 18, postCount: 130, icon: Ghost }, 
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
      { id: 'oyun-cyberrush', name: 'CyberRush 2088', slug: 'cyberrush-2088', description: 'CyberRush 2088 hakkında her şey', topicCount: 62, postCount: 510, icon: Target},
      { id: 'oyun-mystic-realms', name: 'Mystic Realms RPG', slug: 'mystic-realms-rpg', description: 'Görevler, yapılar ve hikaye', topicCount: 73, postCount: 615, icon: Shield},
      { id: 'oyun-star-voyager', name: 'Star Voyager Online', slug: 'star-voyager-online', description: 'Galaksiyi keşfedin, ticaret yapın, savaşın.', topicCount: 55, postCount: 480, icon: Rocket },
      { id: 'oyun-valorant', name: 'Valorant Arena', slug: 'valorant-arena', description: 'Ajanlar, haritalar ve stratejiler.', topicCount: 80, postCount: 700, icon: ShieldCheck },
      { id: 'oyun-lol', name: 'LoL Stratejileri', slug: 'lol-stratejileri', description: 'Şampiyonlar, koridorlar ve metagame.', topicCount: 85, postCount: 750, icon: Brain },
      { id: 'oyun-minecraft', name: 'Minecraft Dünyaları', slug: 'minecraft-dunyalari', description: 'Yaratıcılığınızı serbest bırakın, maceralara atılın.', topicCount: 70, postCount: 600, icon: Columns }, 
      { id: 'oyun-gta', name: 'Grand Theft Auto Serisi', slug: 'gta-serisi', description: 'Görevler, modlar ve şehir hayatı.', topicCount: 65, postCount: 580, icon: Car }, 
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
      { id: 'platform-pc', name: 'PC Oyuncuları', slug: 'pc-oyunculari', description: 'Masaüstü ve dizüstü bilgisayar oyuncuları için.', topicCount: 150, postCount: 1400, icon: Laptop },
      { id: 'platform-konsol', name: 'Konsol Oyuncuları', slug: 'konsol-oyunculari', description: 'PlayStation, Xbox, Nintendo ve diğer konsollar.', topicCount: 140, postCount: 1350, icon: Gamepad2 },
      { id: 'platform-mobil', name: 'Mobil Oyuncular', slug: 'mobil-oyuncular', description: 'Akıllı telefon ve tabletlerde oyun keyfi.', topicCount: 85, postCount: 700, icon: Smartphone },
      { id: 'platform-vr', name: 'VR (Sanal Gerçeklik)', slug: 'vr-oyunlari', description: 'Sanal gerçeklik dünyasına adım atın.', topicCount: 30, postCount: 250, icon: Sparkles },
    ]
  },
  {
    id: 'cat-teknik-destek',
    name: 'Teknik Destek ve Sorun Giderme',
    description: 'Oyun hataları, donanım/yazılım sorunları için yardım ve çözümler.',
    slug: 'teknik-destek',
    topicCount: 95,
    postCount: 800,
    icon: LifeBuoy,
  },
  {
    id: 'cat-rehberler',
    name: 'Rehberler, İpuçları & Çözümler',
    description: 'Oyun rehberleri, ipuçları ve stratejiler paylaşın ve bulun.',
    slug: 'rehberler-cozumler',
    topicCount: 115,
    postCount: 950,
    icon: GuideIcon, 
  },
  {
    id: 'cat-klanlar',
    name: 'Klan & Takım Toplulukları',
    description: 'Oyun takımınız için üye bulun, klanınızı tanıtın veya bir takıma katılın.',
    slug: 'klanlar-takimlar',
    topicCount: 70,
    postCount: 500,
    icon: KlanIcon, 
  },
  {
    id: 'cat-espor',
    name: 'E-Spor Dünyası',
    description: 'Profesyonel oyunculuk, turnuvalar, takımlar ve e-spor haberleri.',
    slug: 'espor',
    topicCount: 90,
    postCount: 800,
    icon: Trophy,
  },
  {
    id: 'cat-retro',
    name: 'Retro Köşesi',
    description: 'Klasik oyunlar, konsollar ve nostaljik oyun anıları.',
    slug: 'retro-oyunlar',
    topicCount: 65,
    postCount: 450,
    icon: Ghost,
  },
  {
    id: 'cat-oyun-gelistirme',
    name: 'Oyun Geliştirme',
    description: 'Oyun yapımı, motorları, programlama ve tasarım üzerine tartışmalar.',
    slug: 'oyun-gelistirme',
    topicCount: 50,
    postCount: 350,
    icon: Code2,
    subCategories: [
        { id: 'gelistirme-unity', name: 'Unity Geliştiricileri', slug: 'unity-gelistiricileri', description: 'Unity motoru ile oyun geliştirme.', topicCount: 20, postCount: 150, icon: GitFork },
        { id: 'gelistirme-unreal', name: 'Unreal Engine Köşesi', slug: 'unreal-engine', description: 'Unreal Engine ile projeler ve tartışmalar.', topicCount: 15, postCount: 100, icon: ServerCog }, 
        { id: 'gelistirme-sanat', name: 'Oyun Sanatı & Tasarımı', slug: 'oyun-sanati-tasarimi', description: '2D/3D modelleme, pixel art, UI/UX tasarımı.', topicCount: 15, postCount: 100, icon: PenTool },
    ]
  },
  {
    id: 'cat-modlama',
    name: 'Modlama (Modding) & Özel İçerik',
    description: 'Oyun modları, kullanıcı yapımı haritalar, skinler ve diğer özel içerikler.',
    slug: 'modlama-ozel-icerik',
    topicCount: 40,
    postCount: 280,
    icon: Puzzle,
  },
  {
    id: 'cat-donanim-yazilim',
    name: 'Donanım & Yazılım Sohbetleri',
    description: 'PC bileşenleri, çevre birimleri, işletim sistemleri ve oyun teknolojileri.',
    slug: 'donanim-yazilim',
    topicCount: 80,
    postCount: 700,
    icon: HardDrive,
  },
  {
    id: 'cat-yayincilar',
    name: 'Yayıncılar & İçerik Üreticileri',
    description: 'Favori yayıncılarınızı tartışın veya kendi kanalınızı/içeriklerinizi tanıtın.',
    slug: 'yayincilar-icerik-ureticileri',
    topicCount: 45,
    postCount: 300,
    icon: Youtube,
    subCategories: [
        { id: 'yayinci-canli', name: 'Canlı Yayın Platformları (Twitch vb.)', slug: 'canli-yayinlar', description: 'Anlık yayınlar, yayıncılar ve tartışmalar.', topicCount: 25, postCount: 180, icon: Mic2 },
        { id: 'yayinci-video', name: 'Video İçerik Platformları (YouTube vb.)', slug: 'video-icerikleri', description: 'YouTube, Vimeo vb. platformlardaki oyun içerikleri.', topicCount: 20, postCount: 120, icon: Youtube },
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
        { id: 'sirket-riot', name: 'Riot Games Köşesi', slug: 'riot-games', description: 'League of Legends, Valorant ve Riot\'un diğer oyunları.', topicCount: 30, postCount: 200, icon: ShieldCheck},
        { id: 'sirket-blizzard', name: 'Blizzard Fan Alanı', slug: 'blizzard-fan', description: 'Warcraft, Diablo, Overwatch ve diğer Blizzard klasikleri.', topicCount: 25, postCount: 180, icon: Shield},
    ]
  },
  {
    id: 'cat-geri-bildirim',
    name: 'Öneriler & Geri Bildirimler',
    description: 'Forum hakkındaki önerilerinizi, isteklerinizi ve geri bildirimlerinizi paylaşın.',
    slug: 'oneriler-geri-bildirimler',
    topicCount: 15,
    postCount: 90,
    icon: FeedbackIcon, 
  },
];

const reviewerUser = mockUsers.find(u => u.id === 'userReviewer');
const gamerGodUser = mockUsers.find(u => u.id === 'user1');

export const mockTopics: Topic[] = [
  {
    id: 'topicReview',
    title: 'İnceleme için Yeni Konu: Zaman Akışı Görünümü',
    categoryId: 'cat-genel',
    author: reviewerUser!,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    postCount: 0, // Will be updated by the logic below
    viewCount: 10,
    tags: ['inceleme', 'timeline', 'test'],
    isFeatured: true,
  },
  {
    id: 'topic1',
    title: 'Nexus Hub\'a Hoş Geldiniz!',
    categoryId: 'cat-genel',
    author: gamerGodUser!,
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    lastReplyAt: new Date(2024, 6, 19, 9, 30, 0).toISOString(),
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
    author: mockUsers.find(u => u.id === 'user2')!,
    createdAt: new Date(2024, 0, 1, 14, 0, 0).toISOString(),
    lastReplyAt: new Date(2024, 6, 19, 10, 45, 0).toISOString(),
    postCount: 0,
    viewCount: 2500,
    tags: ['tartışma', 'öne çıkanlar', '2024'],
    isFeatured: true,
  },
  {
    id: 'topic3',
    title: 'CyberRush 2088 - Yama 2.5 İncelemesi ve Tartışması',
    categoryId: 'oyun-cyberrush',
    author: mockUsers.find(u => u.id === 'user4')!, 
    createdAt: new Date(2024, 4, 10, 11,0,0).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 12, 45, 0).toISOString(), 
    postCount: 0, 
    viewCount: 1220,
    tags: ['cyberrush', 'yama', 'güncelleme', 'tartışma'],
  },
  {
    id: 'topic4',
    title: 'Mystic Realms - En İyi Sınıf Yapılandırması Nedir?',
    categoryId: 'oyun-mystic-realms',
    author: mockUsers.find(u => u.id === 'user7')!, 
    createdAt: new Date(2024, 3, 5, 18,0,0).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 11, 30, 0).toISOString(), 
    postCount: 0, 
    viewCount: 1310,
    tags: ['mystic-realms', 'rehber', 'sınıflar', 'build'],
    isFeatured: true,
  },
  {
    id: 'topic5',
    title: 'PC Toplama Yardımı - Yeni Başlayanlar İçin Bütçe Dostu Sistemler',
    categoryId: 'platform-pc',
    author: mockUsers.find(u => u.id === 'user14')!, 
    createdAt: new Date(2024, 5, 1, 10,0,0).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 14, 0, 0).toISOString(), 
    postCount: 0, 
    viewCount: 990,
    tags: ['pc-toplama', 'donanım', 'bütçe', 'rehber'],
  },
  {
    id: 'topic6',
    title: 'En İyi Strateji Oyunu Hangisi? Derinlemesine Analiz',
    categoryId: 'tur-strateji',
    author: mockUsers.find(u => u.id === 'user6')!, 
    createdAt: new Date(2024, 5, 3, 10,0,0).toISOString(),
    lastReplyAt: new Date(2024, 6, 16, 12, 0, 0).toISOString(), 
    postCount: 0, 
    viewCount: 1150,
    tags: ['strateji', 'tartışma', 'favoriler', 'analiz'],
  },
  {
    id: 'topic7',
    title: 'PlayStation 5 vs Xbox Series X: Hangi Konsol Daha İyi?',
    categoryId: 'platform-konsol',
    author: mockUsers.find(u => u.id === 'user12')!, 
    createdAt: new Date(2024, 2, 15).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 15, 15, 0).toISOString(), 
    postCount: 0, 
    viewCount: 3500,
    tags: ['konsol', 'ps5', 'xbox', 'karşılaştırma'],
    isFeatured: true,
  },
  {
    id: 'topic8',
    title: 'Mobil Oyun Tavsiyeleri (iOS & Android)',
    categoryId: 'platform-mobil',
    author: mockUsers.find(u => u.id === 'user10')!, 
    createdAt: new Date(2024, 3, 20).toISOString(),
    lastReplyAt: new Date(2024, 6, 9).toISOString(),
    postCount: 0,
    viewCount: 850,
    tags: ['mobil oyun', 'tavsiye', 'ios', 'android'],
  },
  {
    id: 'topic9',
    title: 'Retro Oyun Gecesi: Hangi Klasikleri Oynuyorsunuz?',
    categoryId: 'cat-retro',
    author: mockUsers.find(u => u.id === 'user5')!, 
    createdAt: new Date(2024, 4, 5).toISOString(),
    lastReplyAt: new Date(2024, 7, 19, 14, 30, 0).toISOString(), 
    postCount: 0, 
    viewCount: 720,
    tags: ['retro', 'klasik oyunlar', 'nostalji'],
  },
  {
    id: 'topic10',
    title: 'Oyun Geliştirmeye Nereden Başlamalı? (Unity vs Unreal)',
    categoryId: 'cat-oyun-gelistirme',
    author: mockUsers.find(u => u.id === 'user16')!, 
    createdAt: new Date(2024, 1, 10).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 16, 30, 0).toISOString(), 
    postCount: 0, 
    viewCount: 1500,
    tags: ['oyun geliştirme', 'unity', 'unreal', 'başlangıç'],
  },
  {
    id: 'topic11',
    title: 'En İyi FPS Oyun Mekanikleri',
    categoryId: 'tur-fps',
    author: gamerGodUser!, 
    createdAt: new Date(2024, 5, 10).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 20, 15, 0).toISOString(), 
    postCount: 0, 
    viewCount: 920,
    tags: ['fps', 'oyun mekanikleri', 'tartışma'],
  },
  {
    id: 'topic12',
    title: 'Star Voyager Online: Yeni Genişleme Paketi Heyecanı!',
    categoryId: 'oyun-star-voyager',
    author: mockUsers.find(u => u.id === 'user11')!, 
    createdAt: new Date(2024, 6, 1).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 17, 45, 0).toISOString(), 
    postCount: 0, 
    viewCount: 600,
    tags: ['star voyager', 'mmo', 'uzay', 'genişleme'],
    isFeatured: true,
  },
  {
    id: 'topic13',
    title: 'Hangi Ekran Kartını Almalıyım? (2024 Güncel)',
    categoryId: 'cat-donanim-yazilim',
    author: mockUsers.find(u => u.id === 'user14')!, 
    createdAt: new Date(2024, 5, 20).toISOString(),
    lastReplyAt: new Date(2024, 6, 15).toISOString(),
    postCount: 0,
    viewCount: 1300,
    tags: ['ekran kartı', 'donanım', 'tavsiye', 'pc'],
  },
  {
    id: 'topic14',
    title: 'Favori Twitch Yayıncılarınız Kimler?',
    categoryId: 'yayinci-canli',
    author: mockUsers.find(u => u.id === 'user21')!, 
    createdAt: new Date(2024, 4, 25).toISOString(),
    lastReplyAt: new Date(2024, 6, 14).toISOString(),
    postCount: 0,
    viewCount: 800,
    tags: ['twitch', 'yayıncı', 'canlı yayın', 'favoriler'],
  },
  {
    id: 'topic15',
    title: 'E-Spor Turnuvaları Takvimi ve Tartışmaları',
    categoryId: 'cat-espor',
    author: mockUsers.find(u => u.id === 'user12')!, 
    createdAt: new Date(2024, 5, 5).toISOString(),
    lastReplyAt: new Date(2024, 6, 13).toISOString(),
    postCount: 0,
    viewCount: 1050,
    tags: ['espor', 'turnuva', 'takvim', 'profesyonel oyun'],
  },
   {
    id: 'topic16',
    title: 'RPG Oyunlarında Karakter Gelişimi Nasıl Olmalı?',
    categoryId: 'tur-rpg',
    author: mockUsers.find(u => u.id === 'user7')!, 
    createdAt: new Date(2024, 6, 2).toISOString(),
    lastReplyAt: new Date(2024, 7, 18, 19, 0, 0).toISOString(), 
    postCount: 0, 
    viewCount: 450,
    tags: ['rpg', 'karakter gelişimi', 'tartışma'],
  },
  {
    id: 'topic17',
    title: 'En Unutulmaz Oyun Müzikleri',
    categoryId: 'cat-genel',
    author: mockUsers.find(u => u.id === 'user18')!, 
    createdAt: new Date(2024, 3, 1).toISOString(),
    lastReplyAt: new Date(2024, 6, 12).toISOString(),
    postCount: 0,
    viewCount: 1100,
    tags: ['oyun müziği', 'soundtrack', 'nostalji', 'tartışma'],
    isFeatured: true,
  },
  {
    id: 'topic18',
    title: 'VR Teknolojisinin Geleceği ve Oyunlara Etkisi',
    categoryId: 'platform-vr',
    author: mockUsers.find(u => u.id === 'user11')!, 
    createdAt: new Date(2024, 5, 12).toISOString(),
    lastReplyAt: new Date(2024, 6, 11).toISOString(),
    postCount: 0,
    viewCount: 700,
    tags: ['vr', 'sanal gerçeklik', 'gelecek', 'teknoloji'],
  },
  {
    id: 'topic19',
    title: 'FIFA vs eFootball: Hangi Futbol Oyunu Daha İyi?',
    categoryId: 'tur-spor',
    author: mockUsers.find(u => u.id === 'user23')!, 
    createdAt: new Date(2024, 2, 22).toISOString(),
    lastReplyAt: new Date(2024, 7, 19, 13, 15, 0).toISOString(), 
    postCount: 0, 
    viewCount: 1800,
    tags: ['fifa', 'efootball', 'futbol', 'spor', 'karşılaştırma'],
  },
  {
    id: 'topic20',
    title: 'Klanımıza Katılın: "Ejderha Savaşçıları" Aktif Üyeler Arıyor!',
    categoryId: 'cat-klanlar',
    author: mockUsers.find(u => u.id === 'user35')!, 
    createdAt: new Date(2024, 6, 5).toISOString(),
    lastReplyAt: new Date(2024, 6, 16).toISOString(),
    postCount: 0,
    viewCount: 300,
    tags: ['klan', 'takım', 'üye alımı', 'aktif'],
  },
  {
    id: 'topic21',
    title: 'Valorant Yeni Ajan İncelemesi: Clove',
    categoryId: 'oyun-valorant',
    author: gamerGodUser!,
    createdAt: new Date(2024, 3, 1).toISOString(),
    lastReplyAt: new Date(2024, 6, 18).toISOString(),
    postCount: 0,
    viewCount: 950,
    tags: ['valorant', 'yeni ajan', 'clove', 'inceleme'],
  },
  {
    id: 'topic22',
    title: 'LoL Metasında Son Durum: Hangi Şampiyonlar Güçlü?',
    categoryId: 'oyun-lol',
    author: mockUsers.find(u => u.id === 'user2')!,
    createdAt: new Date(2024, 5, 15).toISOString(),
    lastReplyAt: new Date(2024, 6, 19).toISOString(),
    postCount: 0,
    viewCount: 1200,
    tags: ['league of legends', 'meta', 'şampiyonlar', 'analiz'],
  },
  {
    id: 'topic23',
    title: 'Oyun İncelemesi: "Aetherium: Echoes of the Void"',
    categoryId: 'cat-oyun-haberleri',
    author: mockUsers.find(u => u.id === 'user15')!, 
    createdAt: new Date(2024, 6, 10).toISOString(),
    lastReplyAt: new Date(2024, 7, 19, 12, 0, 0).toISOString(), 
    postCount: 0, 
    viewCount: 250,
    tags: ['oyun incelemesi', 'aetherium', 'yeni oyun', 'rpg'],
    isFeatured: true,
  },
  {
    id: 'topic24',
    title: 'YouTube Kanalım: Haftalık Oyun Haberleri ve İncelemeler',
    categoryId: 'yayinci-video',
    author: mockUsers.find(u => u.id === 'user2')!, 
    createdAt: new Date(2024, 5, 25).toISOString(),
    lastReplyAt: new Date(2024, 6, 14).toISOString(),
    postCount: 0,
    viewCount: 400,
    tags: ['youtube', 'oyun haberleri', 'tanıtım', 'içerik üretici'],
  },
  {
    id: 'topic25',
    title: 'En Zorlayıcı Boss Savaşları Hangileriydi?',
    categoryId: 'cat-genel',
    author: mockUsers.find(u => u.id === 'user50')!, 
    createdAt: new Date(2024, 2, 1).toISOString(),
    lastReplyAt: new Date(2024, 6, 13).toISOString(),
    postCount: 0,
    viewCount: 2200,
    tags: ['boss savaşı', 'zor oyunlar', 'tartışma', 'deneyimler'],
  },
  {
    id: 'topic26',
    title: 'Nexus Hub Forum Özellikleri Hakkında Geri Bildirimleriniz',
    categoryId: 'cat-geri-bildirim',
    author: gamerGodUser!, 
    createdAt: new Date(2024, 1, 1).toISOString(),
    lastReplyAt: new Date(2024, 6, 20).toISOString(),
    postCount: 0,
    viewCount: 500,
    tags: ['forum', 'geri bildirim', 'öneri', 'geliştirme'],
    isPinned: true,
  }
];

export const mockPosts: Post[] = [
  {
    id: 'postReview1',
    topicId: 'topicReview',
    author: reviewerUser!,
    content: 'Bu, zaman akışı görünümünü test etmek için oluşturulmuş ana gönderidir. Markdown desteği **kalın**, *italik* ve `kod` içermelidir.\n\n```typescript\nconsole.log("Hello, Timeline!");\n```\n\nBir de liste:\n- Öğe 1\n- Öğe 2\n  - Alt Öğe 2.1\n\n> Bu da bir alıntıdır.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 5,
  },
  {
    id: 'postReview2',
    topicId: 'topicReview',
    author: gamerGodUser!,
    content: '> **ReviewerPerson yazdı:**\n> Bu, zaman akışı görünümünü test etmek için oluşturulmuş ana gönderidir.\n\nHarika görünüyor! Alıntılama özelliği de çalışıyor gibi. Avatar ve zaman damgası da yerinde.',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    likes: 2,
    quotedPostId: 'postReview1',
  },
  {
    id: 'post1',
    topicId: 'topic1',
    author: gamerGodUser!,
    content: 'Herkese Nexus Hub\'a hoş geldiniz! Burada olduğunuz için heyecanlıyız. Kendinizi tanıtmaktan ve forumları keşfetmekten çekinmeyin. Lütfen forum kurallarına göz atmayı unutmayın!',
    createdAt: new Date(2023, 0, 15, 10, 0, 0).toISOString(),
    likes: 115,
  },
  {
    id: 'post2',
    topicId: 'topic1',
    author: mockUsers.find(u => u.id === 'user2')!,
    content: 'Bu topluluğun bir parçası olmaktan heyecan duyuyorum! Harika görünüyor. Kuralları okudum, her şey çok net.',
    createdAt: new Date(2023, 0, 15, 11, 30, 0).toISOString(),
    likes: 88,
    quotedPostId: 'post1'
  },
  {
    id: 'post3',
    topicId: 'topic2',
    author: mockUsers.find(u => u.id === 'user2')!,
    content: "Bu yılki mutlak favori oyun anlarınız nelerdi? Benim için Elden Ring'deki o boss'u sonunda yenmekti! Saatlerimi aldı ama değdi.",
    createdAt: new Date(2024, 0, 1, 14, 5, 0).toISOString(),
    likes: 122,
  },
  {
    id: 'post4',
    topicId: 'topic2',
    author: mockUsers.find(u => u.id === 'user3')!,
    content: "Kesinlikle Baldur's Gate 3'ün ana hikayesini bitirmek. Ne epik bir yolculuktu! Karakterler, hikaye, her şey mükemmeldi.",
    createdAt: new Date(2024, 0, 1, 16, 20, 0).toISOString(),
    likes: 118,
  },
  {
    id: 'post5',
    topicId: 'topic3',
    author: mockUsers.find(u => u.id === 'user4')!,
    content: "CyberRush 2088 için yeni yama (2.5) yayında! Yeni özellikler ve hata düzeltmeleri hakkındaki düşünceleriniz neler? Bence araç kullanımı çok daha iyi olmuş.\n\n```javascript\nfunction newFeature() {\n  console.log('Araç fiziği geliştirildi!');\n}\n```",
    createdAt: new Date(2024, 4, 10, 11, 5, 0).toISOString(),
    likes: 70,
  },
  {
    id: 'post6',
    topicId: 'topic5',
    author: mockUsers.find(u => u.id === 'user14')!,
    content: "Selamlar, PC toplama konusunda biraz yardıma ihtiyacım var. Özellikle bütçe dostu ama güncel oyunları orta ayarlarda oynatabilecek bir sistem arıyorum. Önerileriniz nelerdir?\n\n- **İşlemci:** ?\n- **Ekran Kartı:** ?\n- **RAM:** ?\n- **Depolama:** ?",
    createdAt: new Date(2024, 5, 1, 10, 2, 0).toISOString(),
    likes: 22,
  },
  {
    id: 'post7',
    topicId: 'topic5',
    author: gamerGodUser!,
    content: "> **HardwareGuru yazdı:**\n> Selamlar, PC toplama konusunda biraz yardıma ihtiyacım var...\n\nHarika bir soru! Öncelikle işlemci olarak AMD Ryzen 5 5600 veya Intel Core i5-12400F düşünebilirsin. Ekran kartı olarak RTX 3050 veya RX 6600 iyi bir başlangıç olabilir. 16GB RAM ve hızlı bir NVMe SSD de şart. [Örnek bir sistem linki](https://www.example.com/pc-build).",
    createdAt: new Date(2024, 5, 1, 12, 15, 0).toISOString(),
    likes: 55,
    isSolution: true,
  },
  {
    id: 'post8',
    topicId: 'topic6',
    author: mockUsers.find(u => u.id === 'user6')!,
    content: "Strateji oyunları arasında bence hala **Age of Empires II** tahtını koruyor! Ama *Civilization VI* da saatlerimi aldı. Sizin favorileriniz neler?",
    createdAt: new Date(2024, 5, 3, 14, 0, 0).toISOString(),
    likes: 77,
  },
  {
    id: 'post9',
    topicId: 'topic7',
    author: mockUsers.find(u => u.id === 'user12')!,
    content: 'Arkadaşlar, PS5 ve Xbox Series X arasında kaldım. İki konsolu da deneyimleyenler varsa artılarını eksilerini yazabilir mi? Özellikle özel oyunlar ve performans konusunda merak ediyorum.',
    createdAt: new Date(2024, 2, 15, 10, 0, 0).toISOString(),
    likes: 150,
  },
  {
    id: 'post10',
    topicId: 'topic7',
    author: gamerGodUser!,
    content: 'İkisi de harika konsollar! PS5 daha çok hikaye odaklı özel oyunlarıyla öne çıkarken, Xbox Game Pass ile büyük bir kütüphane sunuyor. Performansları çok yakın.',
    createdAt: new Date(2024, 2, 15, 12, 30, 0).toISOString(),
    likes: 90,
  },
  {
    id: 'post11',
    topicId: 'topic10',
    author: mockUsers.find(u => u.id === 'user16')!,
    content: 'Oyun geliştirmeye yeni başlayacağım. Hangi motoru önerirsiniz? Unity mi yoksa Unreal Engine mi? 2D bir platform oyunu yapmak istiyorum.',
    createdAt: new Date(2024, 1, 10, 11, 0, 0).toISOString(),
    likes: 80,
  },
  {
    id: 'post12',
    topicId: 'topic10',
    author: mockUsers.find(u => u.id === 'user2')!,
    content: '2D için Unity genellikle daha başlangıç dostu olarak kabul edilir ve topluluk desteği çok geniştir. Unreal ise görsel kalitesiyle öne çıkar ama öğrenme eğrisi biraz daha dik olabilir.',
    createdAt: new Date(2024, 1, 10, 14, 0, 0).toISOString(),
    likes: 65,
    isSolution: true
  },
  {
    id: 'post13',
    topicId: 'topic12',
    author: mockUsers.find(u => u.id === 'user11')!,
    content: 'Star Voyager Online için gelen yeni genişleme paketi harika olmuş! Yeni gezegenler ve görevler oyuna taze bir soluk getirmiş. Siz denediniz mi?',
    createdAt: new Date(2024, 6, 1, 10,0,0).toISOString(),
    likes: 40,
  },
  {
    id: 'post14',
    topicId: 'topic1',
    author: mockUsers.find(u => u.id === 'user4')!,
    content: 'Merhaba herkese, ben de aranıza yeni katıldım. Forum çok hareketli görünüyor!',
    createdAt: new Date(2024, 6, 15, 10,0,0).toISOString(),
    likes: 25,
  },
  {
    id: 'post15',
    topicId: 'topic23',
    author: mockUsers.find(u => u.id === 'user15')!,
    content: 'Arkadaşlar, yeni çıkan bağımsız RPG oyunu "Aetherium: Echoes of the Void" oyununu denedim ve kesinlikle bayıldım! Hikayesi, atmosferi ve müzikleri muazzam. Detaylı incelememi yakında paylaşacağım. Sizlerden oynayan var mı?\n\n![Oyun Sahnesi](https://placehold.co/600x400.png)',
    createdAt: new Date(2024, 6, 10, 14,0,0).toISOString(),
    likes: 33,
  },
  {
    id: 'post16',
    topicId: 'topic23',
    author: mockUsers.find(u => u.id === 'user6')!,
    content: '@StorySeeker Ben de merak ediyordum o oyunu, incelemeni bekliyorum!',
    createdAt: new Date(2024, 6, 11, 9,0,0).toISOString(),
    likes: 12,
  },
  {
    id: 'post17',
    topicId: 'topic17',
    author: mockUsers.find(u => u.id === 'user18')!,
    content: 'Sizi en çok etkileyen, yıllar geçse de unutamadığınız oyun müzikleri hangileri? Benim için Chrono Trigger ve Skyrim OST\'leri hala zirvede.',
    createdAt: new Date(2024, 3, 1, 10,0,0).toISOString(),
    likes: 95,
  },
  {
    id: 'post18',
    topicId: 'topic17',
    author: mockUsers.find(u => u.id === 'user4')!,
    content: 'Kesinlikle The Last of Us! Gustavo Santaolalla harikalar yaratmış.',
    createdAt: new Date(2024, 3, 2, 11,0,0).toISOString(),
    likes: 60,
  },
   {
    id: 'post19',
    topicId: 'topic19',
    author: mockUsers.find(u => u.id === 'user23')!,
    content: 'Yıllardır süren tartışma: FIFA mı (yeni adıyla EA Sports FC mi demeliyim) yoksa eFootball (eski PES) mi? Hangi serinin oynanışı ve modları size daha çok hitap ediyor?',
    createdAt: new Date(2024, 2, 22, 10,0,0).toISOString(),
    likes: 120,
  },
  {
    id: 'post20',
    topicId: 'topic19',
    author: mockUsers.find(u => u.id === 'user12')!,
    content: 'Ben hala PES döneminin Master League modunu özlüyorum. Ama EA FC\'nin lisansları ve sunumu daha iyi.',
    createdAt: new Date(2024, 2, 23, 10,0,0).toISOString(),
    likes: 70,
  },
  {
    id: 'post21',
    topicId: 'topic1',
    author: mockUsers.find(u => u.id === 'user21')!, 
    content: 'Selamlar! Foruma yeni üye oldum, herkese iyi eğlenceler dilerim.',
    createdAt: new Date(2024, 6, 16, 14, 30, 0).toISOString(),
    likes: 15,
  },
  {
    id: 'post22',
    topicId: 'topic1',
    author: gamerGodUser!, 
    content: '> **PlayerOne21 yazdı:**\n> Selamlar! Foruma yeni üye oldum, herkese iyi eğlenceler dilerim.\n\nHoş geldin @PlayerOne21! Umarız aramızda güzel vakit geçirirsin.',
    createdAt: new Date(2024, 6, 17, 10, 5, 0).toISOString(),
    likes: 10,
    quotedPostId: 'post21'
  },
  {
    id: 'post23',
    topicId: 'topic3', 
    author: mockUsers.find(u => u.id === 'user2')!, 
    content: 'Yama 2.5 ile gelen yeni görevleri deneyen oldu mu? Bence hikayeye güzel bir ekleme olmuş.',
    createdAt: new Date(2024, 6, 15, 10, 0, 0).toISOString(),
    likes: 22,
  },
  {
    id: 'post24',
    topicId: 'topic3', 
    author: mockUsers.find(u => u.id === 'user4')!, 
    content: '> **PixelPrincess yazdı:**\n> Yama 2.5 ile gelen yeni görevleri deneyen oldu mu? Bence hikayeye güzel bir ekleme olmuş.\n\nEvet, yeni görevler oldukça sürükleyici! Özellikle karakter etkileşimleri çok hoşuma gitti.',
    createdAt: new Date(2024, 7, 18, 12, 45, 0).toISOString(), 
    likes: 18,
    quotedPostId: 'post23'
  },
  {
    id: 'post25',
    topicId: 'topic4', 
    author: mockUsers.find(u => u.id === 'user5')!, 
    content: 'Arkadaşlar, Mystic Realms\'de büyücü sınıfı için hangi yetenek ağacını önerirsiniz? Elementalist mi yoksa Necromancer mı daha etkili?',
    createdAt: new Date(2024, 6, 15, 16, 0, 0).toISOString(),
    likes: 30,
  },
  {
    id: 'post26',
    topicId: 'topic4', 
    author: mockUsers.find(u => u.id === 'user7')!, 
    content: '@RetroGamer, bence her ikisi de farklı oyun tarzlarına hitap ediyor. Elementalist saf hasar üzerine kurulu, Necromancer ise daha çok kontrol ve summon üzerine. Kişisel tercihim Elementalist yönünde oldu.',
    createdAt: new Date(2024, 7, 18, 11, 30, 0).toISOString(), 
    likes: 25,
  },
  {
    id: 'post27',
    topicId: 'topic5', 
    author: mockUsers.find(u => u.id === 'user23')!, 
    content: 'RTX 3050 yerine biraz daha bütçe ayırıp RTX 3060 veya RX 6600 XT almak uzun vadede daha iyi olmaz mı? Özellikle 1080p\'de yüksek ayarlarda oynamak için.',
    createdAt: new Date(2024, 7, 18, 14, 0, 0).toISOString(), 
    likes: 19,
  },
  {
    id: 'post28',
    topicId: 'topic6', 
    author: mockUsers.find(u => u.id === 'user24')!, 
    content: 'Paradox Interactive\'in oyunlarını (Crusader Kings, Europa Universalis gibi) da unutmamak lazım. Derinlik ve tekrar oynanabilirlik açısından harikalar.',
    createdAt: new Date(2024, 6, 16, 12, 0, 0).toISOString(), 
    likes: 35,
  },
  {
    id: 'post29',
    topicId: 'topic7', 
    author: mockUsers.find(u => u.id === 'user26')!, 
    content: 'Benim için Game Pass faktörü Xbox\'ı bir adım öne çıkarıyor. Sürekli yeni oyunlar deneme fırsatı sunması çok iyi.',
    createdAt: new Date(2024, 7, 18, 15, 15, 0).toISOString(), 
    likes: 40,
  },
  {
    id: 'post30',
    topicId: 'topic9', 
    author: mockUsers.find(u => u.id === 'user3')!, 
    content: 'Super Mario World ve Chrono Trigger benim için hala efsane! Arada bir açıp oynuyorum.',
    createdAt: new Date(2024, 7, 19, 14, 30, 0).toISOString(), 
    likes: 28,
  },
  {
    id: 'post31',
    topicId: 'topic10', 
    author: mockUsers.find(u => u.id === 'user8')!, 
    content: 'Peki ya Godot Engine? Özellikle 2D için son zamanlarda çok popülerleştiğini duyuyorum.',
    createdAt: new Date(2024, 7, 18, 16, 30, 0).toISOString(), 
    likes: 20,
  },
  {
    id: 'post32',
    topicId: 'topic11', 
    author: mockUsers.find(u => u.id === 'user4')!, 
    content: 'Bence iyi bir FPS oyununda vuruş hissi (hit registration) ve akıcı hareket sistemi çok önemli. Titanfall 2 bu konuda zirveydi.',
    createdAt: new Date(2024, 7, 18, 20, 15, 0).toISOString(), 
    likes: 33,
  },
  {
    id: 'post33',
    topicId: 'topic12', 
    author: mockUsers.find(u => u.id === 'user31')!, 
    content: 'Yeni gemi tasarımları ve özelleştirme seçenekleri de gelmiş, hemen denemem lazım!',
    createdAt: new Date(2024, 7, 18, 17, 45, 0).toISOString(), 
    likes: 15,
  },
  {
    id: 'post34',
    topicId: 'topic16', 
    author: mockUsers.find(u => u.id === 'user18')!, 
    content: 'Karakter gelişiminde sadece istatistikler değil, hikaye ile entegrasyonu da çok önemli bence. Karakterimizin yaptığı seçimler gelişimini etkilemeli.',
    createdAt: new Date(2024, 7, 18, 19, 0, 0).toISOString(), 
    likes: 22,
  },
  {
    id: 'post35',
    topicId: 'topic23', 
    author: mockUsers.find(u => u.id === 'user2')!, 
    content: '> **StorySeeker yazdı:**\n> Arkadaşlar, yeni çıkan bağımsız RPG oyunu "Aetherium: Echoes of the Void" oyununu denedim ve kesinlikle bayıldım!\n\nİncelemeni okudum @StorySeeker, harika olmuş! Oyunu hemen istek listeme ekledim.',
    createdAt: new Date(2024, 7, 19, 12, 0, 0).toISOString(), 
    likes: 10,
    quotedPostId: 'post15'
  },
   {
    id: 'post36',
    topicId: 'topic2', 
    author: mockUsers.find(u => u.id === 'user35')!, 
    content: 'Helldivers 2\'de arkadaşlarımla zorlu bir görevi son saniyede tamamlamak kesinlikle bu yılki favori anılarımdan biriydi!',
    createdAt: new Date(2024, 6, 17, 11, 20, 0).toISOString(),
    likes: 55,
  },
  {
    id: 'post37',
    topicId: 'topic1',
    author: mockUsers.find(u => u.id === 'user4')!,
    content: 'Harika bir topluluk! Katıldığım için mutluyum.',
    createdAt: new Date(2024, 7, 18, 9,0,0).toISOString(),
    likes: 5,
  },
  {
    id: 'post38',
    topicId: 'topic23',
    author: mockUsers.find(u => u.id === 'user7')!,
    content: 'Aetherium gerçekten de yılın sürprizlerinden biri olabilir. İndirimleri takip ediyorum!',
    createdAt: new Date(2024, 6, 18, 10,15,0).toISOString(),
    likes: 7,
  },
  {
    id: 'post39',
    topicId: 'topic4',
    author: mockUsers.find(u => u.id === 'user12')!,
    content: 'Mystic Realms\'de Necromancer build\'i deneyen var mı? PvP\'de nasıl performans gösteriyor merak ediyorum.',
    createdAt: new Date(2024, 6, 18, 11,30,0).toISOString(),
    likes: 11,
  },
  {
    id: 'post40',
    topicId: 'topic3',
    author: mockUsers.find(u => u.id === 'user21')!,
    content: 'CyberRush\'ın yeni yamasıyla gelen performans iyileştirmeleri gerçekten fark ediliyor. Artık daha akıcı!',
    createdAt: new Date(2024, 6, 18, 12,45,0).toISOString(),
    likes: 9,
  },
  {
    id: 'post41',
    topicId: 'topic5',
    author: mockUsers.find(u => u.id === 'user26')!,
    content: 'PC toplama konusunda RAM hızları ne kadar önemli? 3200 MHz ile 3600 MHz arasında büyük fark olur mu?',
    createdAt: new Date(2024, 6, 18, 14,0,0).toISOString(),
    likes: 6,
  },
  {
    id: 'post42',
    topicId: 'topic7',
    author: mockUsers.find(u => u.id === 'user30')!,
    content: 'PS5\'in DualSense kontrolcüsü gerçekten oyun deneyimini farklı bir boyuta taşıyor bence.',
    createdAt: new Date(2024, 6, 18, 15,15,0).toISOString(),
    likes: 14,
  },
  {
    id: 'post43',
    topicId: 'topic10',
    author: mockUsers.find(u => u.id === 'user18')!,
    content: 'Oyun geliştirmede ses tasarımı hakkında daha fazla kaynak ve tartışma görmek isterim.',
    createdAt: new Date(2024, 6, 18, 16,30,0).toISOString(),
    likes: 8,
  },
  {
    id: 'post44',
    topicId: 'topic12',
    author: mockUsers.find(u => u.id === 'user34')!,
    content: 'Star Voyager Online\'da hangi fraksiyonu seçtiniz? Ben galaktik imparatorluğa katıldım!',
    createdAt: new Date(2024, 6, 18, 17,45,0).toISOString(),
    likes: 5,
  },
  {
    id: 'post45',
    topicId: 'topic16',
    author: mockUsers.find(u => u.id === 'user37')!,
    content: 'RPG oyunlarında seçimlerin hikayeye etkisi benim için en önemli unsur.',
    createdAt: new Date(2024, 6, 18, 19,0,0).toISOString(),
    likes: 10,
  },
  {
    id: 'post46',
    topicId: 'topic11',
    author: mockUsers.find(u => u.id === 'user40')!,
    content: 'Apex Legends\'daki ping sistemi hala diğer FPS oyunları için bir standart olmalı.',
    createdAt: new Date(2024, 6, 18, 20,15,0).toISOString(),
    likes: 12,
  },
  {
    id: 'post47',
    topicId: 'topic1',
    author: mockUsers.find(u => u.id === 'user43')!,
    content: 'Selamlar, SigmaScribe ben. Forumda güzel tartışmalar dönüyor gibi, takipteyim!',
    createdAt: new Date(2024, 7, 19, 9,30,0).toISOString(),
    likes: 3,
  },
  {
    id: 'post48',
    topicId: 'topic2',
    author: mockUsers.find(u => u.id === 'user45')!,
    content: 'Benim için bu yılki en iyi oyun anı, Stardew Valley\'de ilk dev mahsulümü almak oldu. Küçük ama tatmin edici!',
    createdAt: new Date(2024, 6, 19, 10,45,0).toISOString(),
    likes: 17,
  },
  {
    id: 'post49',
    topicId: 'topic23',
    author: mockUsers.find(u => u.id === 'user47')!,
    content: 'Aetherium\'u kesinlikle deneyeceğim. Bağımsız yapımlara her zaman destek olmak lazım.',
    createdAt: new Date(2024, 6, 19, 12,0,0).toISOString(),
    likes: 6,
  },
  {
    id: 'post50',
    topicId: 'topic19',
    author: mockUsers.find(u => u.id === 'user50')!,
    content: 'eFootball\'un mobil versiyonu şaşırtıcı derecede iyi. Konsoldaki kadar olmasa da keyif veriyor.',
    createdAt: new Date(2024, 7, 19, 13, 15, 0).toISOString(),
    likes: 8,
  },
  {
    id: 'post51',
    topicId: 'topic9',
    author: mockUsers.find(u => u.id === 'user52')!,
    content: 'Retro oyunlardan Monkey Island serisinin yeri bende ayrıdır. O mizah, o bulmacalar...',
    createdAt: new Date(2024, 6, 19, 14,30,0).toISOString(),
    likes: 11,
  }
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


// API-like functions
export const getCategories = async (): Promise<Category[]> => {
  // Calculate topic and post counts for parent categories
  const calculateCounts = (category: Category): Category => {
    if (category.subCategories && category.subCategories.length > 0) {
      let totalTopicCount = 0;
      let totalPostCount = 0;
      const processedSubCategories = category.subCategories.map(sub => {
        const processedSub = calculateCounts(sub);
        totalTopicCount += processedSub.topicCount;
        totalPostCount += processedSub.postCount;
        return processedSub;
      });
      return { ...category, topicCount: totalTopicCount, postCount: totalPostCount, subCategories: processedSubCategories };
    }
    return category;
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
  const allCategories = await getCategories();
  let relevantCategoryIds: string[] = [categoryId];

  // Function to find all subcategory IDs recursively
  const findSubCategoryIds = (catId: string, allCats: Category[]): string[] => {
    let ids: string[] = [];
    const parentCat = allCats.find(c => c.id === catId);
    if (parentCat && parentCat.subCategories) {
      for (const subCat of parentCat.subCategories) {
        ids.push(subCat.id);
        ids = ids.concat(findSubCategoryIds(subCat.id, subCat.subCategories || [])); // Pass subCat.subCategories or empty array
      }
    }
    return ids;
  };

  const categoryToList = allCategories.find(c => c.id === categoryId) || 
                        allCategories.flatMap(c => c.subCategories || []).find(sc => sc.id === categoryId);

  if (categoryToList && categoryToList.subCategories && categoryToList.subCategories.length > 0) {
     relevantCategoryIds = relevantCategoryIds.concat(findSubCategoryIds(categoryId, allCategories));
  }


  const filteredTopics = mockTopics.filter(topic => relevantCategoryIds.includes(topic.categoryId))
    .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());

  return new Promise(resolve => setTimeout(() => resolve(filteredTopics), 100));
};


export const getFeaturedTopics = async (): Promise<Topic[]> => {
  return new Promise(resolve => setTimeout(() => resolve(
    mockTopics.filter(topic => topic.isFeatured)
      .sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime())
  ), 50));
};

export const getTopicById = async (topicId: string): Promise<Topic | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(mockTopics.find(topic => topic.id === topicId)), 50));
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
  sortBy: string = 'alaka_duzeyi' // Default sort order
): Promise<Topic[]> => {
  const lowerQuery = query.toLowerCase().trim();

  let results = mockTopics.filter(topic => {
    let matchesQuery = true; // Assume true if query is empty

    if (lowerQuery) {
      const titleMatch = topic.title.toLowerCase().includes(lowerQuery);
      const tagQueryMatch = topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
      const authorQueryMatch = topic.author.username.toLowerCase().includes(lowerQuery);
      const contentQueryMatch = mockPosts
        .filter(p => p.topicId === topic.id)
        .some(p => p.content.toLowerCase().includes(lowerQuery));
      matchesQuery = titleMatch || tagQueryMatch || authorQueryMatch || contentQueryMatch;
    }

    if (categoryFilter && categoryFilter !== '_ALL_') { // Check for _ALL_
      matchesQuery = matchesQuery && topic.categoryId === categoryFilter;
    }
    if (tagFilter && tagFilter !== '_ALL_') { // Check for _ALL_
      matchesQuery = matchesQuery && !!topic.tags?.includes(tagFilter);
    }
    if (authorUsername && authorUsername.trim()) {
      matchesQuery = matchesQuery && topic.author.username.toLowerCase() === authorUsername.toLowerCase().trim();
    }
    return matchesQuery;
  });

  // Sorting logic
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
                return puanB - puanA; // Higher score first
            }
            return new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime(); // Then by date
        });
      } else {
        // If no query and relevance is chosen, sort by most recent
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


// Helper function for hierarchical category select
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

// New helper for TopicPage's "Move Topic" Dialog
export const getFlattenedCategoriesForMoveDialog = async (): Promise<{ id: string; name: string; depth: number }[]> => {
  const allCategories = await getCategories();
  return flattenCategoriesForSelect(allCategories);
};

// Populate last reply snippets, first post snippets, and like counts for topics
mockTopics.forEach(topic => {
  const relevantPosts = mockPosts
    .filter(post => post.topicId === topic.id)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()); 

  if (relevantPosts.length > 0) {
    const firstPost = relevantPosts[0];
    topic.firstPostSnippet = firstPost.content.replace(/<[^>]*>?/gm, '').replace(/\n/g, ' ').substring(0, 150) + (firstPost.content.length > 150 ? '...' : '');
    topic.likeCount = firstPost.likes; 

    const lastReply = relevantPosts[relevantPosts.length - 1]; 
    topic.lastReplyAt = lastReply.createdAt;
    topic.lastReplyAuthorUsername = lastReply.author.username;
    topic.lastReplyAuthorAvatarUrl = lastReply.author.avatarUrl;
    topic.lastReplyAuthorId = lastReply.author.id; 
    topic.lastReplySnippet = lastReply.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + (lastReply.content.length > 120 ? '...' : '');
  } else {
    topic.lastReplyAt = topic.createdAt; 
    topic.firstPostSnippet = topic.title; 
    topic.likeCount = 0; 
  }
  topic.postCount = relevantPosts.length; 
});
    

// Update topic counts for all categories including subcategories
const updateCategoryCounts = (categories: Category[]): void => {
  categories.forEach(category => {
    if (category.subCategories && category.subCategories.length > 0) {
      updateCategoryCounts(category.subCategories);
      category.topicCount = category.subCategories.reduce((sum, subCat) => sum + subCat.topicCount, 0);
      category.postCount = category.subCategories.reduce((sum, subCat) => sum + subCat.postCount, 0);

    } else {
      const topicsInCat = mockTopics.filter(t => t.categoryId === category.id);
      category.topicCount = topicsInCat.length;
      category.postCount = topicsInCat.reduce((sum, topic) => sum + (topic.postCount || 0), 0);
    }
  });
};
updateCategoryCounts(mockCategories);

const recalculateParentPostCounts = (categories: Category[]): void => {
  categories.forEach(category => {
    if (category.subCategories && category.subCategories.length > 0) {
      recalculateParentPostCounts(category.subCategories); 
      category.postCount = category.subCategories.reduce((sum, subCat) => sum + subCat.postCount, 0);
    }
  });
};
recalculateParentPostCounts(mockCategories);
