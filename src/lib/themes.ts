
// src/lib/themes.ts
export interface ThemeColors {
  '--background': string;
  '--foreground': string;
  '--card': string;
  '--card-foreground': string;
  '--popover': string;
  '--popover-foreground': string;
  '--primary': string;
  '--primary-foreground': string;
  '--secondary': string;
  '--secondary-foreground': string;
  '--muted': string;
  '--muted-foreground': string;
  '--accent': string;
  '--accent-foreground': string;
  '--destructive': string;
  '--destructive-foreground': string;
  '--border': string;
  '--input': string;
  '--ring': string;
  '--chart-1': string;
  '--chart-2': string;
  '--chart-3': string;
  '--chart-4': string;
  '--chart-5': string;
  '--sidebar-background': string;
  '--sidebar-foreground': string;
  '--sidebar-primary': string;
  '--sidebar-primary-foreground': string;
  '--sidebar-accent': string;
  '--sidebar-accent-foreground': string;
  '--sidebar-border': string;
  '--sidebar-ring': string;
}

export interface Theme {
  name: string;
  displayName: string;
  colors: ThemeColors;
}

export const themes: Theme[] = [
  {
    name: 'default-pastel',
    displayName: 'Yumuşak Pastel (Varsayılan)',
    colors: {
      '--background': '220 20% 96%',
      '--foreground': '220 10% 25%',
      '--card': '220 25% 99%',
      '--card-foreground': '220 10% 25%',
      '--popover': '220 20% 97%',
      '--popover-foreground': '220 10% 25%',
      '--primary': '220 70% 75%',
      '--primary-foreground': '220 70% 15%',
      '--secondary': '220 30% 88%',
      '--secondary-foreground': '220 10% 35%',
      '--muted': '220 25% 92%',
      '--muted-foreground': '220 10% 55%',
      '--accent': '30 100% 82%', // Pastel Apricot/Peach
      '--accent-foreground': '30 100% 20%',
      '--destructive': '0 70% 60%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '220 20% 88%',
      '--input': '220 20% 94%',
      '--ring': '30 100% 75%',
      '--chart-1': '220 70% 75%', // primary
      '--chart-2': '30 100% 82%', // accent
      '--chart-3': '220 60% 80%',
      '--chart-4': '30 90% 88%',
      '--chart-5': '220 50% 85%',
      '--sidebar-background': '220 22% 94%',
      '--sidebar-foreground': '220 10% 30%',
      '--sidebar-primary': '220 70% 75%',
      '--sidebar-primary-foreground': '220 70% 15%',
      '--sidebar-accent': '220 30% 90%',
      '--sidebar-accent-foreground': '30 100% 82%',
      '--sidebar-border': '220 20% 85%',
      '--sidebar-ring': '30 100% 75%',
    },
  },
  {
    name: 'nexus-hub',
    displayName: 'Nexus Hub (PRD)',
    colors: {
      '--background': '278 20% 13%', // #231A29
      '--foreground': '278 15% 85%', // Light text for dark bg
      '--card': '278 20% 18%',    // Slightly lighter than bg
      '--card-foreground': '278 15% 85%',
      '--popover': '278 20% 20%',
      '--popover-foreground': '278 15% 85%',
      '--primary': '282 100% 41%',  // #9400D3 (Saturated Purple)
      '--primary-foreground': '282 100% 90%', // Light text for purple
      '--secondary': '278 25% 25%', // Muted dark purple
      '--secondary-foreground': '278 15% 75%',
      '--muted': '278 20% 22%',
      '--muted-foreground': '278 15% 60%',
      '--accent': '328 100% 54%',   // #FF1493 (Vibrant Magenta)
      '--accent-foreground': '328 100% 95%', // Light text for magenta
      '--destructive': '0 70% 50%', // Standard Red
      '--destructive-foreground': '0 0% 98%',
      '--border': '278 20% 25%',
      '--input': '278 20% 20%',
      '--ring': '328 100% 54%', // Accent for rings
      '--chart-1': '282 100% 41%', // primary
      '--chart-2': '328 100% 54%', // accent
      '--chart-3': '282 80% 55%', // Lighter primary
      '--chart-4': '328 80% 65%', // Lighter accent
      '--chart-5': '270 70% 60%', // Another purple variant
      '--sidebar-background': '278 20% 10%',
      '--sidebar-foreground': '278 15% 80%',
      '--sidebar-primary': '282 100% 41%',
      '--sidebar-primary-foreground': '282 100% 90%',
      '--sidebar-accent': '278 20% 16%',
      '--sidebar-accent-foreground': '328 100% 54%',
      '--sidebar-border': '278 20% 20%',
      '--sidebar-ring': '328 100% 54%',
    },
  },
  {
    name: 'cyberpunk-neon',
    displayName: 'Cyberpunk Neon',
    colors: {
      '--background': '240 30% 5%', // Very dark desaturated blue
      '--foreground': '210 100% 90%', // Light cyan/blue for text
      '--card': '240 30% 10%', // Slightly lighter dark blue
      '--card-foreground': '210 100% 90%',
      '--popover': '240 30% 12%',
      '--popover-foreground': '210 100% 90%',
      '--primary': '190 100% 50%', // Electric Cyan
      '--primary-foreground': '240 30% 5%',
      '--secondary': '240 20% 25%', // Muted dark blue
      '--secondary-foreground': '210 80% 75%',
      '--muted': '240 25% 15%',
      '--muted-foreground': '210 50% 60%',
      '--accent': '145 90% 45%', // Neon Green (was magenta 300 100% 55%)
      '--accent-foreground': '145 100% 10%', // Dark Green (was white 0 0% 100%)
      '--destructive': '0 80% 55%', // Bright Red
      '--destructive-foreground': '0 0% 100%',
      '--border': '240 20% 20%',
      '--input': '240 20% 18%',
      '--ring': '145 90% 45%', // accent (green)
      '--chart-1': '190 100% 50%', // primary (cyan)
      '--chart-2': '145 90% 45%', // accent (green)
      '--chart-3': '210 100% 60%', // Lighter primary (blue)
      '--chart-4': '145 70% 60%', // Lighter accent (green)
      '--chart-5': '240 100% 70%', // Another blue
      '--sidebar-background': '240 30% 8%',
      '--sidebar-foreground': '210 100% 85%',
      '--sidebar-primary': '190 100% 50%',
      '--sidebar-primary-foreground': '240 30% 5%',
      '--sidebar-accent': '240 20% 15%', // hover bg for items
      '--sidebar-accent-foreground': '145 80% 85%', // text on hover (light green)
      '--sidebar-border': '240 20% 15%',
      '--sidebar-ring': '145 90% 45%',
    },
  },
  {
    name: 'oceanic-calm',
    displayName: 'Okyanus Sakinliği',
    colors: {
      '--background': '210 60% 15%', // Deep Ocean Blue
      '--foreground': '200 30% 85%', // Light sandy grey
      '--card': '210 50% 22%', // Slightly lighter deep blue
      '--card-foreground': '200 30% 85%',
      '--popover': '210 50% 25%',
      '--popover-foreground': '200 30% 85%',
      '--primary': '180 70% 45%',  // Teal
      '--primary-foreground': '210 60% 10%',
      '--secondary': '200 40% 35%', // Muted sea blue
      '--secondary-foreground': '200 30% 90%',
      '--muted': '210 40% 28%',
      '--muted-foreground': '200 30% 65%',
      '--accent': '45 80% 60%',   // Sandy Yellow/Gold
      '--accent-foreground': '45 90% 15%',
      '--destructive': '0 60% 50%',
      '--destructive-foreground': '0 0% 95%',
      '--border': '210 40% 30%',
      '--input': '210 40% 25%',
      '--ring': '180 70% 45%',
      '--chart-1': '180 70% 45%', // primary
      '--chart-2': '45 80% 60%',  // accent
      '--chart-3': '190 60% 55%',
      '--chart-4': '50 70% 70%',
      '--chart-5': '200 50% 60%',
      '--sidebar-background': '210 60% 12%',
      '--sidebar-foreground': '200 30% 80%',
      '--sidebar-primary': '180 70% 45%',
      '--sidebar-primary-foreground': '210 60% 10%',
      '--sidebar-accent': '210 50% 20%',
      '--sidebar-accent-foreground': '45 80% 60%',
      '--sidebar-border': '210 40% 25%',
      '--sidebar-ring': '180 70% 45%',
    },
  },
  {
    name: 'forest-whisper',
    displayName: 'Orman Fısıltısı',
    colors: {
      '--background': '120 40% 10%', // Deep Forest Green
      '--foreground': '100 20% 88%', // Light mossy green
      '--card': '120 35% 15%',
      '--card-foreground': '100 20% 88%',
      '--popover': '120 35% 18%',
      '--popover-foreground': '100 20% 88%',
      '--primary': '90 60% 45%',  // Leaf Green
      '--primary-foreground': '120 40% 5%',
      '--secondary': '110 30% 30%', // Muted darker green
      '--secondary-foreground': '100 20% 75%',
      '--muted': '110 30% 20%',
      '--muted-foreground': '100 20% 60%',
      '--accent': '40 50% 55%',   // Earthy Brown
      '--accent-foreground': '40 100% 10%',
      '--destructive': '0 50% 45%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '110 30% 25%',
      '--input': '110 30% 22%',
      '--ring': '90 60% 45%',
      '--chart-1': '90 60% 45%',
      '--chart-2': '40 50% 55%',
      '--chart-3': '100 50% 55%',
      '--chart-4': '45 40% 65%',
      '--chart-5': '80 40% 60%',
      '--sidebar-background': '120 40% 8%',
      '--sidebar-foreground': '100 20% 80%',
      '--sidebar-primary': '90 60% 45%',
      '--sidebar-primary-foreground': '120 40% 5%',
      '--sidebar-accent': '120 30% 12%',
      '--sidebar-accent-foreground': '40 50% 55%',
      '--sidebar-border': '110 30% 15%',
      '--sidebar-ring': '90 60% 45%',
    },
  },
  {
    name: 'sunset-blaze',
    displayName: 'Gün Batımı Ateşi',
    colors: {
      '--background': '25 60% 8%',  // Deep Dark Orange/Brown
      '--foreground': '35 100% 92%', // Pale Yellow
      '--card': '25 50% 12%',
      '--card-foreground': '35 100% 92%',
      '--popover': '25 50% 15%',
      '--popover-foreground': '35 100% 92%',
      '--primary': '15 90% 55%',  // Fiery Orange
      '--primary-foreground': '25 60% 5%',
      '--secondary': '30 40% 30%', // Muted red-brown
      '--secondary-foreground': '35 80% 80%',
      '--muted': '30 40% 20%',
      '--muted-foreground': '35 60% 70%',
      '--accent': '45 100% 60%', // Bright Yellow
      '--accent-foreground': '45 100% 10%',
      '--destructive': '0 70% 50%',
      '--destructive-foreground': '0 0% 100%',
      '--border': '30 40% 25%',
      '--input': '30 40% 22%',
      '--ring': '15 90% 55%',
      '--chart-1': '15 90% 55%',
      '--chart-2': '45 100% 60%',
      '--chart-3': '25 80% 65%',
      '--chart-4': '50 90% 70%',
      '--chart-5': '10 70% 60%',
      '--sidebar-background': '25 60% 6%',
      '--sidebar-foreground': '35 100% 88%',
      '--sidebar-primary': '15 90% 55%',
      '--sidebar-primary-foreground': '25 60% 5%',
      '--sidebar-accent': '25 50% 10%',
      '--sidebar-accent-foreground': '45 100% 60%',
      '--sidebar-border': '30 40% 15%',
      '--sidebar-ring': '15 90% 55%',
    },
  },
  {
    name: 'nordic-night',
    displayName: 'Nordik Gece', // (Inspired by Nord Theme)
    colors: {
      '--background': '210 38% 12%', // nord0 (darkest blue/gray)
      '--foreground': '210 30% 88%', // nord6 (snow)
      '--card': '210 35% 16%',   // nord1
      '--card-foreground': '210 30% 88%',
      '--popover': '210 35% 18%',  // nord1
      '--popover-foreground': '210 30% 88%',
      '--primary': '200 60% 55%',  // nord9 (frost blue)
      '--primary-foreground': '210 38% 8%',
      '--secondary': '210 30% 25%', // nord3 (darker gray)
      '--secondary-foreground': '210 25% 75%', // nord4
      '--muted': '210 30% 20%',   // nord2
      '--muted-foreground': '210 20% 60%', // nord4
      '--accent': '180 50% 60%',  // nord10 (polar night - a teal/cyan)
      '--accent-foreground': '210 38% 10%',
      '--destructive': '0 60% 55%',   // nord11 (aurora red)
      '--destructive-foreground': '0 0% 98%',
      '--border': '210 30% 28%',   // nord3
      '--input': '210 30% 22%',    // nord1 slightly darker
      '--ring': '200 60% 55%',
      '--chart-1': '200 60% 55%', // nord9
      '--chart-2': '180 50% 60%', // nord10
      '--chart-3': '210 50% 65%', // nord8
      '--chart-4': '140 40% 60%', // nord14 (aurora green)
      '--chart-5': '40 60% 65%',  // nord13 (aurora yellow)
      '--sidebar-background': '210 38% 10%',
      '--sidebar-foreground': '210 30% 85%',
      '--sidebar-primary': '200 60% 55%',
      '--sidebar-primary-foreground': '210 38% 8%',
      '--sidebar-accent': '210 35% 15%',
      '--sidebar-accent-foreground': '180 50% 60%',
      '--sidebar-border': '210 30% 20%',
      '--sidebar-ring': '200 60% 55%',
    },
  },
  {
    name: 'dracula',
    displayName: 'Drakula', // (Inspired by Dracula Theme)
    colors: {
      '--background': '232 28% 17%', // background
      '--foreground': '60 30% 96%',  // foreground (f8f8f2)
      '--card': '230 25% 20%',   // current line
      '--card-foreground': '60 30% 96%',
      '--popover': '230 25% 22%',
      '--popover-foreground': '60 30% 96%',
      '--primary': '265 89% 78%',  // purple
      '--primary-foreground': '232 28% 10%',
      '--secondary': '230 15% 30%', // lighter comment gray
      '--secondary-foreground': '60 25% 85%',
      '--muted': '230 20% 25%',   // comment color
      '--muted-foreground': '230 15% 60%',
      '--accent': '326 100% 74%', // pink
      '--accent-foreground': '232 28% 10%',
      '--destructive': '0 100% 71%',   // red
      '--destructive-foreground': '0 0% 100%',
      '--border': '230 15% 28%',
      '--input': '230 15% 26%',
      '--ring': '326 100% 74%',
      '--chart-1': '265 89% 78%', // purple
      '--chart-2': '326 100% 74%', // pink
      '--chart-3': '189 100% 71%', // cyan
      '--chart-4': '135 94% 65%', // green
      '--chart-5': '47 100% 70%',  // orange
      '--sidebar-background': '232 28% 15%',
      '--sidebar-foreground': '60 30% 92%',
      '--sidebar-primary': '265 89% 78%',
      '--sidebar-primary-foreground': '232 28% 10%',
      '--sidebar-accent': '230 25% 18%',
      '--sidebar-accent-foreground': '326 100% 74%',
      '--sidebar-border': '230 15% 25%',
      '--sidebar-ring': '326 100% 74%',
    },
  },
  {
    name: 'solarized-light',
    displayName: 'Solarized Açık',
    colors: {
      '--background': '44 100% 97%', // base3
      '--foreground': '203 18% 40%', // base00
      '--card': '36 100% 93%',   // base2
      '--card-foreground': '203 18% 40%',
      '--popover': '36 100% 94%',
      '--popover-foreground': '203 18% 40%',
      '--primary': '204 68% 53%',  // blue
      '--primary-foreground': '44 100% 99%', // base3
      '--secondary': '36 26% 85%',  // base1
      '--secondary-foreground': '203 18% 45%',
      '--muted': '36 26% 88%',    // base1
      '--muted-foreground': '203 18% 55%', // base01
      '--accent': '173 46% 51%',  // cyan
      '--accent-foreground': '44 100% 99%',
      '--destructive': '12 76% 54%', // red
      '--destructive-foreground': '44 100% 99%',
      '--border': '36 26% 80%',    // base0
      '--input': '36 26% 90%',
      '--ring': '173 46% 51%',
      '--chart-1': '204 68% 53%', // blue
      '--chart-2': '173 46% 51%', // cyan
      '--chart-3': '135 43% 55%', // green
      '--chart-4': '30 77% 60%',  // orange
      '--chart-5': '267 34% 63%', // violet
      '--sidebar-background': '44 100% 95%',
      '--sidebar-foreground': '203 18% 45%',
      '--sidebar-primary': '204 68% 53%',
      '--sidebar-primary-foreground': '44 100% 99%',
      '--sidebar-accent': '36 100% 90%',
      '--sidebar-accent-foreground': '173 46% 51%',
      '--sidebar-border': '36 26% 85%',
      '--sidebar-ring': '173 46% 51%',
    },
  },
  {
    name: 'solarized-dark',
    displayName: 'Solarized Koyu',
    colors: {
      '--background': '203 30% 13%', // base03
      '--foreground': '36 26% 75%',  // base0
      '--card': '203 30% 17%',   // base02
      '--card-foreground': '36 26% 75%',
      '--popover': '203 30% 19%',
      '--popover-foreground': '36 26% 75%',
      '--primary': '204 68% 53%',  // blue
      '--primary-foreground': '203 30% 8%',
      '--secondary': '203 18% 35%', // base01
      '--secondary-foreground': '36 26% 80%',
      '--muted': '203 18% 28%',   // base01
      '--muted-foreground': '36 26% 60%', // base1
      '--accent': '173 46% 51%',  // cyan
      '--accent-foreground': '203 30% 8%',
      '--destructive': '12 76% 54%', // red
      '--destructive-foreground': '203 30% 95%',
      '--border': '203 18% 25%',
      '--input': '203 18% 22%',
      '--ring': '173 46% 51%',
      '--chart-1': '204 68% 53%', // blue
      '--chart-2': '173 46% 51%', // cyan
      '--chart-3': '135 43% 55%', // green
      '--chart-4': '30 77% 60%',  // orange
      '--chart-5': '267 34% 63%', // violet
      '--sidebar-background': '203 30% 11%',
      '--sidebar-foreground': '36 26% 70%',
      '--sidebar-primary': '204 68% 53%',
      '--sidebar-primary-foreground': '203 30% 8%',
      '--sidebar-accent': '203 30% 16%',
      '--sidebar-accent-foreground': '173 46% 51%',
      '--sidebar-border': '203 18% 20%',
      '--sidebar-ring': '173 46% 51%',
    },
  },
  {
    name: 'sakura-dream',
    displayName: 'Sakura Rüyası',
    colors: {
      '--background': '345 60% 97%', // Very light pink
      '--foreground': '340 40% 30%', // Dark desaturated pink/purple
      '--card': '345 70% 99%',   // Almost white pinkish
      '--card-foreground': '340 40% 30%',
      '--popover': '345 70% 98%',
      '--popover-foreground': '340 40% 30%',
      '--primary': '335 80% 70%',  // Sakura Pink
      '--primary-foreground': '340 60% 10%',
      '--secondary': '340 50% 90%', // Lighter pink
      '--secondary-foreground': '340 40% 40%',
      '--muted': '340 50% 94%',
      '--muted-foreground': '340 30% 60%',
      '--accent': '130 50% 75%',  // Soft Mint Green
      '--accent-foreground': '130 60% 20%',
      '--destructive': '0 70% 65%',
      '--destructive-foreground': '0 0% 99%',
      '--border': '340 50% 88%',
      '--input': '340 50% 95%',
      '--ring': '335 80% 70%',
      '--chart-1': '335 80% 70%', // primary
      '--chart-2': '130 50% 75%', // accent
      '--chart-3': '340 70% 80%',
      '--chart-4': '120 40% 85%',
      '--chart-5': '350 60% 85%',
      '--sidebar-background': '345 60% 95%',
      '--sidebar-foreground': '340 40% 35%',
      '--sidebar-primary': '335 80% 70%',
      '--sidebar-primary-foreground': '340 60% 10%',
      '--sidebar-accent': '345 60% 92%',
      '--sidebar-accent-foreground': '130 50% 75%',
      '--sidebar-border': '340 50% 85%',
      '--sidebar-ring': '335 80% 70%',
    },
  },
  {
    name: 'midnight-emerald',
    displayName: 'Gece Zümrütü',
    colors: {
      '--background': '150 20% 5%', // Very Dark Gray-Green
      '--foreground': '140 40% 90%', // Light Emerald/Silver
      '--card': '150 20% 8%',
      '--card-foreground': '140 40% 90%',
      '--popover': '150 20% 10%',
      '--popover-foreground': '140 40% 90%',
      '--primary': '200 30% 75%',  // Cool Silver/Gray
      '--primary-foreground': '150 20% 3%',
      '--secondary': '150 15% 20%', // Darker muted green
      '--secondary-foreground': '140 30% 70%',
      '--muted': '150 15% 12%',
      '--muted-foreground': '140 25% 55%',
      '--accent': '145 90% 45%',  // Bright Emerald Green
      '--accent-foreground': '0 0% 100%', // White
      '--destructive': '0 70% 50%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '150 15% 18%',
      '--input': '150 15% 15%',
      '--ring': '145 90% 45%',
      '--chart-1': '200 30% 75%', // primary
      '--chart-2': '145 90% 45%', // accent
      '--chart-3': '140 70% 55%',
      '--chart-4': '160 50% 65%',
      '--chart-5': '190 40% 60%',
      '--sidebar-background': '150 20% 4%',
      '--sidebar-foreground': '140 40% 85%',
      '--sidebar-primary': '200 30% 75%',
      '--sidebar-primary-foreground': '150 20% 3%',
      '--sidebar-accent': '150 18% 7%',
      '--sidebar-accent-foreground': '145 90% 45%',
      '--sidebar-border': '150 15% 10%',
      '--sidebar-ring': '145 90% 45%',
    },
  },
  {
    name: 'classic-light',
    displayName: 'Klasik Açık',
    colors: {
      '--background': '0 0% 100%', // White
      '--foreground': '0 0% 10%',   // Near Black
      '--card': '0 0% 98%',
      '--card-foreground': '0 0% 10%',
      '--popover': '0 0% 97%',
      '--popover-foreground': '0 0% 10%',
      '--primary': '210 80% 50%',  // Classic Blue
      '--primary-foreground': '0 0% 100%',
      '--secondary': '210 20% 90%', // Light Gray-Blue
      '--secondary-foreground': '0 0% 15%',
      '--muted': '210 20% 94%',
      '--muted-foreground': '0 0% 40%',
      '--accent': '10 80% 55%',   // Classic Orange
      '--accent-foreground': '0 0% 100%',
      '--destructive': '0 80% 50%',
      '--destructive-foreground': '0 0% 100%',
      '--border': '210 20% 85%',
      '--input': '210 20% 96%',
      '--ring': '210 80% 50%',
      '--chart-1': '210 80% 50%',
      '--chart-2': '10 80% 55%',
      '--chart-3': '120 60% 50%', // Green
      '--chart-4': '30 70% 60%',  // Yellow-Orange
      '--chart-5': '240 50% 60%', // Purple
      '--sidebar-background': '0 0% 96%',
      '--sidebar-foreground': '0 0% 15%',
      '--sidebar-primary': '210 80% 50%',
      '--sidebar-primary-foreground': '0 0% 100%',
      '--sidebar-accent': '0 0% 90%',
      '--sidebar-accent-foreground': '10 80% 55%',
      '--sidebar-border': '0 0% 88%',
      '--sidebar-ring': '210 80% 50%',
    },
  },
];
    