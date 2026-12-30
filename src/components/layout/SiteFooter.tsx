"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  BrandWordmark,
  FooterHillsSvg,
  ProductArt,
  SteamingCupSvg,
} from "@/components/art";
import { useSiteStore } from "@/store/useSiteStore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SiteFooter() {
  const addNewsletterEmail = useSiteStore((s) => s.addNewsletterEmail);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_RE.test(cleaned)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    addNewsletterEmail(cleaned);
    setEmail("");
    setStatus("success");
    setMessage("You're on the list — demo only, no emails sent.");
  };

  return (
    <footer className="on-ink relative mt-20 sm:mt-28 w-full overflow-x-clip text-milk">
      {/* Layered hills + floating steaming mug perched on top right */}
      <div className="relative w-full leading-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] sm:right-[12%] -top-10 sm:-top-14 z-10 w-[120px] sm:w-[150px]"
        >
          <SteamingCupSvg
            cupColor="#F3D98B"
            steamColor="#3B2A33"
            withAnimatedSteam
          />
        </div>
        <FooterHillsSvg className="block h-auto w-full" />
      </div>

      {/* Main ink footer body */}
      <div className="bg-ink px-[6%] pt-12 pb-6 md:pt-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap lg:flex-nowrap items-start justify-between gap-10 lg:gap-12">
          {/* Newsletter column */}
          <div className="flex-[2_1_320px] max-w-[480px]">
            <h2 className="font-display text-[clamp(34px,4.5vw,56px)] leading-[1.04] text-milk">
              Stay for a second cup.
            </h2>
            <p className="font-hand text-[26px] text-butter mt-2">
              new roasts and offers, now and then
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col sm:flex-row sm:items-end gap-3"
            >
              <div className="flex-1">
                <label
                  htmlFor="footer-email"
                  className="mb-1.5 block font-body text-[14px] text-milk/90"
                >
                  Email
                </label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") {
                      setStatus("idle");
                      setMessage("");
                    }
                  }}
                  placeholder="you@example.com"
                  aria-invalid={status === "error" ? true : undefined}
                  aria-describedby={message ? "footer-email-feedback" : undefined}
                  className="min-h-[48px] w-full rounded-[14px] bg-white px-4 py-3 font-body text-[16px] text-ink placeholder:text-ink/65"
                />
              </div>

              <button
                type="submit"
                className="btn-morph min-h-[48px] shrink-0 bg-butter px-7 text-ink"
              >
                Subscribe
              </button>
            </form>

            {message && (
              <p
                id="footer-email-feedback"
                role={status === "error" ? "alert" : "status"}
                className={
                  status === "error"
                    ? "mt-3 font-body text-[14px] text-rose"
                    : "mt-3 font-body text-[14px] text-pistachio"
                }
              >
                {message}
              </p>
            )}
          </div>

          {/* Center House cocoa arch thumbnail */}
          <Link
            href="/product/house-cocoa"
            aria-label="Shop House cocoa"
            className="group shrink-0 self-center lg:self-start"
          >
            <div className="relative aspect-[3/4] w-[150px] overflow-hidden rounded-[48px_48px_16px_16px] bg-rose transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-2">
              <ProductArt
                productId="house-cocoa"
                className="h-full w-full"
                sizes="150px"
              />
            </div>
          </Link>

          {/* Navigation columns */}
          <div className="flex flex-[1_1_240px] gap-12 sm:gap-16">
            <div>
              <h3 className="font-hand text-[24px] text-apricot mb-3">Shop</h3>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/shop?cat=coffee"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Coffee
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?cat=cocoa"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Cocoa
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product/cold-brew"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Cold brew
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-hand text-[24px] text-sky mb-3">Orders</h3>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/cart"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Basket
                  </Link>
                </li>
                <li>
                  <Link
                    href="/checkout/delivery"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Delivery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/account"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    My account
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex min-h-[36px] items-center font-body text-[15px] text-milk/90 hover:text-butter transition-colors"
                  >
                    Store admin
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal row */}
        <div className="mx-auto mt-14 flex max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-lilac pt-5 font-body text-[14px] text-milk/85">
          <span>
            Ember &amp; Drift · Demo storefront · hello@emberanddrift.example
          </span>
          <span className="font-hand text-[20px] text-lilac">
            roasted slow, poured warm
          </span>
        </div>

        {/* Oversized wordmark */}
        <div className="mx-auto mt-4 max-w-[1440px] overflow-hidden text-center select-none">
          <BrandWordmark className="font-display text-[11.5vw] leading-[0.88] tracking-[-0.02em] text-lilac whitespace-nowrap" />
        </div>
      </div>
    </footer>
  );
}
