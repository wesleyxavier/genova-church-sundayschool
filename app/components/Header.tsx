import { MobileThemeToggle } from "./ThemeSwitcher";

/** Top bar mobile (< lg). */
export default function Header() {
  return (
    <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between gap-md px-lg py-md bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand">
      <div className="flex items-center gap-sm min-w-0">
        <span className="material-symbols-outlined text-[22px]" aria-hidden="true">menu_book</span>
        <div className="min-w-0">
          <p className="font-headline text-headline-md leading-tight truncate">Genova EBD</p>
        </div>
      </div>
      <MobileThemeToggle />
    </header>
  );
}
