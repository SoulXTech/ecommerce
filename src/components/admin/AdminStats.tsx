"use client";

import { INITIAL_PRODUCTS } from "@/data/products";
import { ADMIN_SAMPLE_METRICS } from "@/data/siteContent";
import { formatINR } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";

interface AdminStatsProps {
  mounted: boolean;
}

export function AdminStats({ mounted }: AdminStatsProps) {
  const storeProducts = useSiteStore((s) => s.products);
  const storeOrders = useCartStore((s) => s.orders);

  const products = mounted ? storeProducts : INITIAL_PRODUCTS;
  const orders = mounted ? storeOrders : [];

  const sessionSales = orders.reduce((sum, order) => sum + order.total, 0);
  const totalSales = ADMIN_SAMPLE_METRICS.salesToday + sessionSales;
  const totalOrders = ADMIN_SAMPLE_METRICS.ordersToday + orders.length;
  const lowStockCount = products.filter((p) => p.stock <= 10).length;

  return (
    <section aria-label="Store summary figures" className="flex flex-wrap gap-5">
      <div className="flex-[2_1_180px] bg-pistachio rounded-[60px_10px_60px_10px] p-7 sm:p-8 flex flex-col justify-between gap-4 min-h-[148px]">
        <p className="text-[14px] text-ink/80">Sales today</p>
        <div>
          <p className="font-display text-[clamp(2.25rem,3.6vw,3.3rem)] leading-none text-ink tabular-nums">
            {formatINR(totalSales)}
          </p>
          <p className="mt-2 text-[13px] text-ink/75 tabular-nums">
            {sessionSales > 0
              ? `Includes +${formatINR(sessionSales)} from ${orders.length} session ${orders.length === 1 ? "order" : "orders"}`
              : "Sample daily baseline"}
          </p>
        </div>
      </div>

      <div className="flex-[1_1_180px] bg-apricot rounded-[10px_60px_10px_60px] p-7 sm:p-8 flex flex-col justify-between gap-4 min-h-[148px]">
        <p className="text-[14px] text-ink/80">Orders</p>
        <div>
          <p className="font-display text-[clamp(2.25rem,3.6vw,3.3rem)] leading-none text-ink tabular-nums">
            {totalOrders}
          </p>
          <p className="mt-2 text-[13px] text-ink/75 tabular-nums">
            {orders.length > 0
              ? `${orders.length} new in session`
              : "Sample count"}
          </p>
        </div>
      </div>

      <div className="flex-[1_1_180px] bg-sky rounded-[60px_60px_10px_60px] p-7 sm:p-8 flex flex-col justify-between gap-4 min-h-[148px]">
        <p className="text-[14px] text-ink/80">Low stock</p>
        <div>
          <p className="font-display text-[clamp(2.25rem,3.6vw,3.3rem)] leading-none text-ink tabular-nums">
            {lowStockCount}
          </p>
          <p className="mt-2 text-[13px] text-ink/75">
            {lowStockCount > 0 ? "10 units or fewer" : "All items stocked"}
          </p>
        </div>
      </div>
    </section>
  );
}
