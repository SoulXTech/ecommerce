"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";
import type { FlyToCartContextValue } from "@/types/components";

export interface ActiveFlight {
  id: number;
  productId: string;
  image?: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

const FlyToCartContext = createContext<FlyToCartContextValue>({
  registerBasket: () => {},
  trigger: () => {},
  basketBounceKey: 0,
});

const FlightsContext = createContext<{
  flights: ActiveFlight[];
  completeFlight: (id: number) => void;
}>({
  flights: [],
  completeFlight: () => {},
});

export function useFlyToCart() {
  return useContext(FlyToCartContext);
}

export function useActiveFlights() {
  return useContext(FlightsContext);
}

function SmoothScrollWrapper({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.1,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      {children}
    </ReactLenis>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  const basketRef = useRef<HTMLElement | null>(null);
  const flightCounter = useRef(0);
  const [flights, setFlights] = useState<ActiveFlight[]>([]);
  const [basketBounceKey, setBasketBounceKey] = useState(0);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useSiteStore.persist.rehydrate();
  }, []);

  const registerBasket = useCallback((el: HTMLElement | null) => {
    basketRef.current = el;
  }, []);

  const completeFlight = useCallback((id: number) => {
    setFlights((prev) => prev.filter((f) => f.id !== id));
    setBasketBounceKey((k) => k + 1);
  }, []);

  const trigger = useCallback(
    ({
      productId,
      image,
      sourceEl,
    }: {
      productId: string;
      image?: string;
      sourceEl: HTMLElement | null;
    }) => {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced || !sourceEl || !basketRef.current) {
        setBasketBounceKey((k) => k + 1);
        return;
      }

      const fromRect = sourceEl.getBoundingClientRect();
      const toRect = basketRef.current.getBoundingClientRect();
      const id = ++flightCounter.current;

      setFlights((prev) => [
        ...prev,
        {
          id,
          productId,
          image,
          fromX: fromRect.left + fromRect.width / 2,
          fromY: fromRect.top + fromRect.height / 2,
          toX: toRect.left + toRect.width / 2,
          toY: toRect.top + toRect.height / 2,
        },
      ]);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <FlyToCartContext.Provider
        value={{ registerBasket, trigger, basketBounceKey }}
      >
        <FlightsContext.Provider value={{ flights, completeFlight }}>
          <SmoothScrollWrapper>{children}</SmoothScrollWrapper>
        </FlightsContext.Provider>
      </FlyToCartContext.Provider>
    </MotionConfig>
  );
}
