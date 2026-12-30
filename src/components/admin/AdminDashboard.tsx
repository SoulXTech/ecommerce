"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Link from "next/link";
import { AdminStats } from "./AdminStats";
import { AdminProductTable } from "./AdminProductTable";
import { AdminOrdersPanel } from "./AdminOrdersPanel";
import { OfferBannerEditor } from "./OfferBannerEditor";
import { cn } from "@/lib/format";

type AdminSection = "overview" | "products" | "orders" | "offers";

const SECTIONS: Array<{ id: AdminSection; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
  { id: "offers", label: "Offers and banners" },
];

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function AdminDashboard() {
  const mounted = useIsMounted();
  const [active, setActive] = useState<AdminSection>("overview");
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectSection = (next: AdminSection, moveFocusToPanel = false) => {
    setActive(next);
    if (moveFocusToPanel) {
      requestAnimationFrame(() => {
        panelRef.current?.focus();
      });
    }
  };

  const handleNavKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = SECTIONS.findIndex((s) => s.id === active);
    let targetIndex = -1;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      targetIndex = (currentIndex + 1) % SECTIONS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      targetIndex = (currentIndex - 1 + SECTIONS.length) % SECTIONS.length;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = SECTIONS.length - 1;
    }

    if (targetIndex >= 0) {
      e.preventDefault();
      const target = SECTIONS[targetIndex];
      setActive(target.id);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  const activeLabel =
    SECTIONS.find((s) => s.id === active)?.label ?? "Overview";

  return (
    <div className="bg-milk min-h-[calc(100vh-72px)] flex flex-col md:flex-row">
      <aside className="bg-lilac md:w-[230px] md:shrink-0 rounded-[0_48px_0_0] md:rounded-[0_90px_0_0] p-7 flex flex-col gap-5">
        <div>
          <Link
            href="/"
            className="font-hand text-[30px] leading-none text-ink whitespace-nowrap inline-block"
          >
            Ember &amp; Drift
          </Link>
          <p className="mt-1.5 text-[13px] text-ink/75">Counter desk</p>
        </div>

        <div
          role="tablist"
          aria-label="Admin sections"
          onKeyDown={handleNavKeyDown}
          className="flex flex-wrap md:flex-col gap-2"
        >
          {SECTIONS.map((section, idx) => {
            const isActive = active === section.id;
            return (
              <button
                key={section.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`admin-tab-${section.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="admin-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectSection(section.id, true)}
                className={cn(
                  "text-left rounded-[22px_8px_22px_8px] px-4 py-2.5 text-[15px] cursor-pointer transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-butter text-ink"
                    : "text-ink/85 hover:bg-milk/70"
                )}
              >
                {section.label}
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-5 border-t border-ink/15 hidden md:flex flex-col gap-2 text-[14px] text-ink/85">
          <Link href="/" className="hover:underline underline-offset-4">
            Homepage
          </Link>
          <Link href="/shop" className="hover:underline underline-offset-4">
            Shop shelf
          </Link>
          <Link href="/account" className="hover:underline underline-offset-4">
            Account
          </Link>
        </div>
      </aside>

      <div
        id="admin-panel"
        ref={panelRef}
        role="tabpanel"
        aria-labelledby={`admin-tab-${active}`}
        tabIndex={-1}
        className="p-6 sm:p-10 grid gap-7 content-start min-w-0 flex-1 max-w-[1160px] focus:outline-none"
      >
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.03] text-ink">
              The counter
            </h1>
            <p className="mt-1.5 text-[15px] text-ink/80">
              Sample figures for layout. Changes persist locally in your browser.
            </p>
          </div>
          <span className="inline-flex rounded-full bg-white border-[1.5px] border-ink/10 px-4 py-1.5 text-[13px] text-ink/80">
            {activeLabel}
          </span>
        </header>

        {active === "overview" ? (
          <>
            <AdminStats mounted={mounted} />
            <AdminProductTable mounted={mounted} />
            <AdminOrdersPanel mounted={mounted} />
            <OfferBannerEditor mounted={mounted} />
          </>
        ) : null}

        {active === "products" ? (
          <>
            <AdminStats mounted={mounted} />
            <AdminProductTable mounted={mounted} />
          </>
        ) : null}

        {active === "orders" ? (
          <>
            <AdminStats mounted={mounted} />
            <AdminOrdersPanel mounted={mounted} expanded />
          </>
        ) : null}

        {active === "offers" ? (
          <OfferBannerEditor mounted={mounted} showPreview />
        ) : null}
      </div>
    </div>
  );
}
