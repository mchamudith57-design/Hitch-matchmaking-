import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`glass-tier-2 inline-flex items-center gap-1.5 rounded-full whitespace-nowrap shrink-0 text-[#1E1917] dark:text-[#F7F3EE] hover:brightness-105 active:scale-95 transition cursor-pointer ${
        compact ? 'h-9 w-9 justify-center p-0' : 'px-3.5 py-2 text-xs font-medium'
      } ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4 text-[#D8B67E]" /> : <Moon className="h-4 w-4 text-[#5E524C]" />}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
