import { Moon, Sun } from 'lucide-react';

interface TopBarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function TopBar({ theme, onToggleTheme }: TopBarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="topbar">
      <div />
      <button
        type="button"
        role="switch"
        aria-checked={!isDark}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        className="theme-switch"
        onClick={onToggleTheme}
      >
        <span className={`theme-switch-track ${!isDark ? 'is-light' : ''}`}>
          <span className="theme-switch-thumb">
            {isDark ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
          </span>
        </span>
      </button>
    </header>
  );
}
