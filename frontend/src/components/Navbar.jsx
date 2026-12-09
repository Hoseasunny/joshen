import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, brand } from '../data';

export default function Navbar({ theme = 'light', onToggleTheme = () => {} }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Keep scroll styling independent from the menu state. Closing the menu
  // from this listener caused it to disappear immediately on scrolled pages.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsidePointer = event => {
      const clickedInsidePanel = menuPanelRef.current?.contains(event.target);
      const clickedMenuButton = menuButtonRef.current?.contains(event.target);
      if (!clickedInsidePanel && !clickedMenuButton) setOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', handleOutsidePointer);
    menuPanelRef.current?.querySelector('button[aria-label="Close menu"]')?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', handleOutsidePointer);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        open || scrolled ? 'bg-white/95 shadow-lg backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <a href="#hero" className="inline-flex items-center gap-3 font-heading text-xl text-brandBlue sm:text-2xl overflow-hidden">
          <img
            src="/icons/logo.webp"
            alt={`${brand.name} logo`}
            width="176"
            height="72"
            decoding="async"
            className="h-11 w-auto rounded-xl object-cover object-center scale-150"
          />
          <span className="sr-only">{brand.name}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="nav-link text-sm font-medium text-slate-700 hover:text-brandBlue">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="button-primary pulse-cta inline-flex items-center rounded-full bg-brandBlue px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brandBlue/90"
          >
            Get Free Quote
          </a>
        </div>

        <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="theme-toggle grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-brandBlue shadow-sm"
        >
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="relative z-[72] grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-brandBlue shadow-sm lg:hidden"
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        </div>
      </div>

      <div className={`mobile-navigation-layer fixed inset-0 z-[70] lg:hidden ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close navigation menu"
          className={`absolute inset-0 h-full w-full bg-slate-950/55 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeMenu}
        />
        <aside
          ref={menuPanelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal={open ? 'true' : undefined}
          aria-label="Mobile navigation"
          inert={!open}
          className={`menu-panel absolute right-0 top-0 h-[100dvh] w-[86vw] max-w-sm overflow-y-auto border-l border-slate-200 bg-white px-5 py-5 shadow-2xl ${open ? 'open' : ''}`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <span className="font-heading text-xl text-brandBlue">{brand.name}</span>
            <button type="button" aria-label="Close menu" onClick={closeMenu} className="grid h-11 w-11 place-items-center rounded-full text-brandBlue hover:bg-slate-100">
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile navigation links" className="mt-5 flex flex-col gap-3">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl bg-white px-4 py-3 text-base font-medium text-slate-700 shadow-sm transition hover:bg-brandGreen/10 hover:text-brandBlue"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="button-primary mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brandBlue px-5 py-3.5 text-sm font-semibold text-white shadow-lg"
            onClick={closeMenu}
          >
            Get Free Quote
          </a>
        </aside>
      </div>
    </header>
  );
}
