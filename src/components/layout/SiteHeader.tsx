"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BasketIcon, CloseIcon, MenuIcon } from "@/components/art";
import { useFlyToCart } from "@/components/providers/Providers";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";
import { cn } from "@/lib/format";

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const pathname = usePathname();
  const { registerBasket, basketBounceKey } = useFlyToCart();

  const items = useCartStore((s) => s.items);
  const user = useSiteStore((s) => s.user);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  const desktopBasketRef = useRef<HTMLAnchorElement | null>(null);
  const mobileBasketRef = useRef<HTMLAnchorElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const syncBasketTarget = useCallback(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 640px)").matches;
    registerBasket(isDesktop ? desktopBasketRef.current : mobileBasketRef.current);
  }, [registerBasket]);

  useEffect(() => {
    syncBasketTarget();
    const mq = window.matchMedia("(min-width: 640px)");
    mq.addEventListener("change", syncBasketTarget);
    return () => mq.removeEventListener("change", syncBasketTarget);
  }, [syncBasketTarget]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const itemCount = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const accountLabel =
    mounted && user?.mode === "signed-in"
      ? user.name.trim().split(/\s+/)[0] || "Account"
      : mounted && user?.mode === "guest"
        ? "Account"
        : "Sign in";

  const navItems = [
    { href: "/shop", label: "Shop", active: pathname.startsWith("/shop") },
    {
      href: "/product/house-cocoa",
      label: "House cocoa",
      active: pathname === "/product/house-cocoa",
    },
    {
      href: "/account",
      label: accountLabel,
      active: pathname.startsWith("/account"),
    },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-milk transition-colors duration-200",
        scrolled || menuOpen ? "border-b border-ink/12" : "border-b border-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-[5%] py-3.5 sm:py-4"
      >
        <Link
          href="/"
          className="font-hand text-[28px] sm:text-[32px] leading-none text-ink hover:text-ink-hover transition-colors whitespace-nowrap min-h-[44px] inline-flex items-center"
        >
          Ember &amp; Drift
        </Link>

        {/* Desktop navigation */}
        <div className="hidden sm:flex items-center gap-6 lg:gap-8">
          {navItems.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-body text-[16px] text-ink hover:text-ink-hover transition-colors whitespace-nowrap min-h-[44px] inline-flex items-center",
                link.active &&
                  "underline decoration-2 underline-offset-8 decoration-apricot"
              )}
              aria-current={link.active ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}

          <Link
            ref={desktopBasketRef}
            href="/cart"
            className="btn-morph bg-ink text-milk min-h-[44px] px-5 py-2.5 text-[15px] whitespace-nowrap"
            aria-label={`Basket, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          >
            <span
              key={basketBounceKey}
              className={cn(
                "inline-flex items-center gap-2",
                basketBounceKey > 0 && "animate-ed-bounce"
              )}
            >
              <BasketIcon className="h-[18px] w-[18px] shrink-0" />
              <span>Basket</span>
              <span
                className={cn(
                  "inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-full px-1.5 text-[13px] leading-none transition-colors",
                  itemCount > 0 ? "bg-butter text-ink" : "bg-milk/20 text-milk"
                )}
              >
                {itemCount}
              </span>
            </span>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            ref={mobileBasketRef}
            href="/cart"
            className="btn-morph bg-ink text-milk min-h-[44px] min-w-[44px] px-3.5 py-2 text-[14px] whitespace-nowrap"
            aria-label={`Basket, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          >
            <span
              key={basketBounceKey}
              className={cn(
                "inline-flex items-center gap-1.5",
                basketBounceKey > 0 && "animate-ed-bounce"
              )}
            >
              <BasketIcon className="h-[18px] w-[18px] shrink-0" />
              <span
                className={cn(
                  "inline-flex min-w-[20px] h-[20px] items-center justify-center rounded-full px-1 text-[12px] leading-none",
                  itemCount > 0 ? "bg-butter text-ink" : "bg-milk/20 text-milk"
                )}
              >
                {itemCount}
              </span>
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-butter/60 text-ink hover:bg-butter transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="sm:hidden border-t border-ink/10 bg-milk px-[5%] pb-6 pt-3"
        >
          <p className="font-hand text-[22px] text-ink/80 mb-2">
            coffee and cocoa, in every form
          </p>
          <ul className="flex flex-col divide-y divide-ink/10">
            {navItems.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={link.active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center justify-between py-2 font-body text-[17px] text-ink hover:text-ink-hover transition-colors",
                    link.active && "text-ink-hover"
                  )}
                >
                  <span>{link.label}</span>
                  {link.active && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-apricot"
                    />
                  )}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between py-2 font-body text-[17px] text-ink hover:text-ink-hover transition-colors"
              >
                <span>Basket</span>
                <span className="inline-flex min-w-[26px] h-[26px] items-center justify-center rounded-full bg-butter px-2 text-[14px] text-ink">
                  {itemCount}
                </span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
