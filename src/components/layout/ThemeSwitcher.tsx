
// src/components/layout/ThemeSwitcher.tsx
'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Palette, Check } from 'lucide-react';

export default function ThemeSwitcher() {
  const { themeName, setTheme, availableThemes } = useTheme();

  if (!availableThemes || availableThemes.length === 0) {
    return null; // Don't render if no themes are available
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Temayı değiştir">
          <Palette className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-popover text-popover-foreground border-border shadow-lg">
        <DropdownMenuLabel>Tema Seçin</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={themeName} onValueChange={setTheme}>
          {availableThemes.map((themeOption) => (
            <DropdownMenuRadioItem
              key={themeOption.name}
              value={themeOption.name}
              className="cursor-pointer flex justify-between items-center"
            >
              <span>{themeOption.displayName}</span>
              {themeName === themeOption.name && <Check className="h-4 w-4 text-primary" />}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

    