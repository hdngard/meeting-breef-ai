import { useTheme } from "./theme-context";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher flex items-center gap-0.5 rounded-full border border-[#d6dfda] bg-[#f8faf8]/80 p-1 shadow-sm" role="group" aria-label="Тема оформления">
      <button type="button" aria-label="Светлая тема" aria-pressed={theme === "light"} onClick={() => setTheme("light")} className="theme-switch-option grid h-7 w-7 place-items-center rounded-full transition-colors">
        <SunIcon />
      </button>
      <button type="button" aria-label="Тёмная тема" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")} className="theme-switch-option grid h-7 w-7 place-items-center rounded-full transition-colors">
        <MoonIcon />
      </button>
    </div>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 2.5V5M12 19V21.5M21.5 12H19M5 12H2.5M18.72 5.28L17 7M7 17L5.28 18.72M18.72 18.72L17 17M7 7L5.28 5.28" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
