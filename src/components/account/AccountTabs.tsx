"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSiteStore } from "@/store/useSiteStore";
import { useCartStore } from "@/store/useCartStore";
import { cn, formatINR } from "@/lib/format";

type AuthTab = "signin" | "signup";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function nameFromEmail(email: string): string {
  const local = email.split("@")[0]?.trim() ?? "";
  if (!local) return "Friend";
  const cleaned = local.replace(/[._-]+/g, " ").trim();
  if (!cleaned) return "Friend";
  return cleaned
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatOrderDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AccountTabs() {
  const router = useRouter();
  const mounted = useIsMounted();
  const user = useSiteStore((s) => s.user);
  const signIn = useSiteStore((s) => s.signIn);
  const signOut = useSiteStore((s) => s.signOut);
  const orders = useCartStore((s) => s.orders);

  const [tab, setTab] = useState<AuthTab>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const signInTabRef = useRef<HTMLButtonElement>(null);
  const signUpTabRef = useRef<HTMLButtonElement>(null);

  const switchTab = (next: AuthTab) => {
    setTab(next);
    setErrors({});
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "End") {
      e.preventDefault();
      switchTab("signup");
      signUpTabRef.current?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "Home") {
      e.preventDefault();
      switchTab("signin");
      signInTabRef.current?.focus();
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (tab === "signup" && name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    }
    if (password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const displayName =
      tab === "signup" ? name.trim() : nameFromEmail(cleanEmail);

    signIn({
      mode: "signed-in",
      name: displayName,
      email: cleanEmail,
      keepSignedIn,
    });
    setPassword("");
    setErrors({});
  };

  const handleGuest = () => {
    signIn({
      mode: "guest",
      name: "Guest",
      email: "",
      keepSignedIn: false,
    });
    router.push("/");
  };

  const handleSignOut = (openSignUp = false) => {
    signOut();
    setPassword("");
    setErrors({});
    if (openSignUp) {
      setTab("signup");
    }
  };

  if (!mounted) {
    return (
      <div
        className="flex-1 min-w-[280px] bg-white rounded-[160px_160px_30px_30px] md:rounded-[200px_200px_30px_30px] px-7 sm:px-11 pt-16 sm:pt-20 pb-11 flex flex-col justify-center gap-5"
        aria-busy="true"
        aria-label="Loading account panel"
      >
        <div className="h-11 w-48 rounded-[30px_12px_30px_12px] bg-milk" />
        <div className="h-10 w-56 rounded-[18px] bg-milk" />
        <div className="h-12 w-full rounded-[18px] bg-milk" />
        <div className="h-12 w-full rounded-[18px] bg-milk" />
        <div className="h-12 w-full rounded-[40px_12px_40px_12px] bg-lilac/40" />
      </div>
    );
  }

  if (user) {
    const isGuest = user.mode === "guest";
    const recentOrders = orders.slice(0, 4);

    return (
      <div className="flex-1 min-w-[280px] bg-white rounded-[160px_160px_30px_30px] md:rounded-[200px_200px_30px_30px] px-7 sm:px-11 pt-16 sm:pt-20 pb-11 flex flex-col justify-between gap-7">
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3.5 py-1 text-[13px] text-ink",
                isGuest ? "bg-butter" : "bg-pistachio"
              )}
            >
              {isGuest ? "Guest mode" : "Signed in"}
            </span>
            {user.email ? (
              <span className="inline-flex items-center rounded-full bg-milk px-3.5 py-1 text-[13px] text-ink/85 break-all">
                {user.email}
              </span>
            ) : null}
          </div>

          <div>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.65rem)] leading-[1.06] text-ink">
              {isGuest ? "Browsing as guest" : `Welcome back, ${user.name}`}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
              {isGuest
                ? "Your basket and preferences are saved locally in this browser. Sign up anytime to add a name and email."
                : "Frontend demo session active. Your basket and recent orders stay right here in your browser."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <Link
              href="/shop"
              className="btn-morph bg-pistachio text-ink text-[15px] px-4 py-3 text-center"
            >
              Shop the shelf
            </Link>
            <Link
              href="/cart"
              className="btn-morph bg-apricot text-ink text-[15px] px-4 py-3 text-center"
            >
              View basket
            </Link>
            <Link
              href="/admin"
              className="btn-morph bg-lilac text-ink text-[15px] px-4 py-3 text-center"
            >
              Store admin
            </Link>
          </div>

          <section aria-labelledby="account-orders-heading" className="grid gap-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <h3
                id="account-orders-heading"
                className="font-display text-[22px] text-ink"
              >
                Recent orders
              </h3>
              <span className="rounded-full bg-sky px-3 py-0.5 text-[13px] text-ink tabular-nums">
                {orders.length} {orders.length === 1 ? "order" : "orders"}
              </span>
            </div>

            {recentOrders.length === 0 ? (
              <div className="rounded-[26px_12px_26px_12px] bg-milk p-5 text-[15px] text-ink/80">
                <p>No mock orders placed in this browser yet.</p>
                <Link
                  href="/shop"
                  className="mt-2 inline-block underline underline-offset-4 hover:text-ink-hover"
                >
                  Pick a tin or bag to try checkout
                </Link>
              </div>
            ) : (
              <ul className="grid gap-2.5">
                {recentOrders.map((order) => {
                  const unitCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  );
                  return (
                    <li
                      key={order.orderNumber}
                      className="rounded-[24px_10px_24px_10px] bg-milk px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] text-ink tabular-nums">
                          {order.orderNumber}
                        </p>
                        <p className="text-[13px] text-ink/80">
                          {formatOrderDate(order.createdAt)} · {unitCount}{" "}
                          {unitCount === 1 ? "item" : "items"} ·{" "}
                          {order.paymentLabel}
                        </p>
                      </div>
                      <span className="rounded-full bg-butter px-3.5 py-1 text-[14px] text-ink tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-ink/10">
          <button
            type="button"
            onClick={() => handleSignOut(false)}
            className="btn-morph bg-milk border-[1.5px] border-ink text-ink text-[15px] px-5 py-3"
          >
            Sign out
          </button>
          {isGuest ? (
            <button
              type="button"
              onClick={() => handleSignOut(true)}
              className="btn-morph bg-butter text-ink text-[15px] px-5 py-3"
            >
              Create account
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-w-[280px] bg-white rounded-[160px_160px_30px_30px] md:rounded-[200px_200px_30px_30px] px-7 sm:px-11 pt-16 sm:pt-20 pb-11 flex flex-col justify-between gap-6">
      <div>
        <div
          role="tablist"
          aria-label="Account access"
          onKeyDown={handleTabKeyDown}
          className="inline-flex items-center gap-2.5"
        >
          <button
            ref={signInTabRef}
            id="tab-signin"
            type="button"
            role="tab"
            aria-selected={tab === "signin"}
            aria-controls="panel-account-auth"
            tabIndex={tab === "signin" ? 0 : -1}
            onClick={() => switchTab("signin")}
            className={cn(
              "rounded-[28px_10px_28px_10px] px-5 py-2.5 text-[15px] cursor-pointer transition-colors border-[1.5px]",
              tab === "signin"
                ? "bg-butter border-ink/15 text-ink"
                : "bg-milk border-ink text-ink hover:bg-butter/45"
            )}
          >
            Sign in
          </button>
          <button
            ref={signUpTabRef}
            id="tab-signup"
            type="button"
            role="tab"
            aria-selected={tab === "signup"}
            aria-controls="panel-account-auth"
            tabIndex={tab === "signup" ? 0 : -1}
            onClick={() => switchTab("signup")}
            className={cn(
              "rounded-[10px_28px_10px_28px] px-5 py-2.5 text-[15px] cursor-pointer transition-colors border-[1.5px]",
              tab === "signup"
                ? "bg-butter border-ink/15 text-ink"
                : "bg-milk border-ink text-ink hover:bg-butter/45"
            )}
          >
            Sign up
          </button>
        </div>

        <div
          id="panel-account-auth"
          role="tabpanel"
          aria-labelledby={tab === "signin" ? "tab-signin" : "tab-signup"}
          className="mt-7"
        >
          <h2 className="font-display text-[clamp(2rem,3vw,2.65rem)] leading-[1.05] text-ink">
            {tab === "signin" ? "Welcome back" : "Create account"}
          </h2>

          <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4">
            {tab === "signup" ? (
              <div className="grid gap-1.5">
                <label htmlFor="account-name" className="text-[14px] text-ink">
                  Name
                </label>
                <input
                  id="account-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Maya Rao"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "account-name-error" : undefined}
                  className={cn(
                    "w-full rounded-[18px] bg-milk border-[1.5px] px-4 py-3 text-[15px] text-ink placeholder:text-ink/65",
                    errors.name ? "border-ink bg-rose/25" : "border-ink/25 focus:border-ink"
                  )}
                />
                {errors.name ? (
                  <p
                    id="account-name-error"
                    role="alert"
                    className="text-[13px] text-ink"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="grid gap-1.5">
              <label htmlFor="account-email" className="text-[14px] text-ink">
                Email
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "account-email-error" : undefined}
                className={cn(
                  "w-full rounded-[18px] bg-milk border-[1.5px] px-4 py-3 text-[15px] text-ink placeholder:text-ink/65",
                  errors.email ? "border-ink bg-rose/25" : "border-ink/25 focus:border-ink"
                )}
              />
              {errors.email ? (
                <p
                  id="account-email-error"
                  role="alert"
                  className="text-[13px] text-ink"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="account-password" className="text-[14px] text-ink">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-[13px] text-ink/75 underline underline-offset-4 hover:text-ink cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                id="account-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={tab === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="At least 6 characters"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "account-password-error" : undefined
                }
                className={cn(
                  "w-full rounded-[18px] bg-milk border-[1.5px] px-4 py-3 text-[15px] text-ink placeholder:text-ink/65",
                  errors.password
                    ? "border-ink bg-rose/25"
                    : "border-ink/25 focus:border-ink"
                )}
              />
              {errors.password ? (
                <p
                  id="account-password-error"
                  role="alert"
                  className="text-[13px] text-ink"
                >
                  {errors.password}
                </p>
              ) : null}
            </div>

            <label
              htmlFor="account-keep-signed-in"
              className="mt-1 inline-flex items-center gap-2.5 text-[14px] text-ink cursor-pointer select-none"
            >
              <input
                id="account-keep-signed-in"
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="h-4 w-4 accent-[#3B2A33]"
              />
              <span>Keep me signed in</span>
            </label>

            <p className="rounded-[18px] bg-milk px-4 py-2.5 text-[13px] leading-snug text-ink/75">
              Frontend demo only — credentials stay in your browser.
            </p>

            <div className="mt-1 grid gap-3">
              <button
                type="submit"
                className="btn-morph bg-ink text-milk hover:bg-ink-hover w-full justify-center"
              >
                {tab === "signin" ? "Welcome back" : "Create account"}
              </button>

              <button
                type="button"
                onClick={handleGuest}
                className="btn-morph bg-butter text-ink w-full justify-center border-[1.5px] border-ink/15"
              >
                Continue as guest
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
