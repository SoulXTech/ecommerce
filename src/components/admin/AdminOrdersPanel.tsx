"use client";

import Link from "next/link";
import { formatINR } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";

interface SampleMockOrder {
  orderNumber: string;
  customer: string;
  city: string;
  summary: string;
  paymentLabel: string;
  dateLabel: string;
  total: number;
}

const SAMPLE_ORDERS: SampleMockOrder[] = [
  {
    orderNumber: "ED-1042",
    customer: "Ananya Iyer",
    city: "Bengaluru",
    summary: "2 × House cocoa (300 g), 1 × Oat latte",
    paymentLabel: "UPI",
    dateLabel: "Sample · Today, 10:15 am",
    total: 1047,
  },
  {
    orderNumber: "ED-1039",
    customer: "Kabir Menon",
    city: "Mumbai",
    summary: "1 × Monsoon beans, 1 × Cold brew",
    paymentLabel: "Card",
    dateLabel: "Sample · Today, 9:02 am",
    total: 1148,
  },
];

function formatSessionDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

interface AdminOrdersPanelProps {
  mounted: boolean;
  expanded?: boolean;
}

export function AdminOrdersPanel({
  mounted,
  expanded = false,
}: AdminOrdersPanelProps) {
  const storeOrders = useCartStore((s) => s.orders);
  const orders = mounted ? storeOrders : [];

  return (
    <section aria-labelledby="admin-orders-heading" className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="admin-orders-heading"
            className="font-display text-[clamp(1.6rem,2.4vw,2rem)] text-ink"
          >
            Orders desk
          </h2>
          <p className="mt-1 text-[14px] text-ink/75">
            Live mock orders from this session appear above two labeled sample orders.
          </p>
        </div>
        <span className="rounded-full bg-apricot px-3.5 py-1 text-[13px] text-ink tabular-nums">
          {orders.length} session · {SAMPLE_ORDERS.length} sample
        </span>
      </div>

      <div className="grid gap-3">
        {orders.length === 0 ? (
          <div className="rounded-[28px_12px_28px_12px] bg-white border-[1.5px] border-ink/10 p-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-ink/80">
              No checkout orders placed during this session yet.
            </p>
            <Link
              href="/shop"
              className="btn-morph bg-butter text-ink text-[14px] px-4 py-2.5"
            >
              Visit shop
            </Link>
          </div>
        ) : (
          orders.map((order) => {
            const itemSummary = order.items
              .map((item) => `${item.quantity} × ${item.name} (${item.variantLabel})`)
              .join(", ");
            return (
              <article
                key={order.orderNumber}
                className="rounded-[28px_12px_28px_12px] bg-pistachio/55 p-5 grid gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-pistachio px-3 py-0.5 text-[12px] text-ink">
                      Session order
                    </span>
                    <h3 className="text-[16px] text-ink tabular-nums">
                      {order.orderNumber}
                    </h3>
                    <span className="text-[14px] text-ink/75">
                      {order.delivery.fullName || "Customer"}
                      {order.delivery.city ? ` · ${order.delivery.city}` : ""}
                    </span>
                  </div>
                  <span className="rounded-full bg-ink text-milk px-3.5 py-1 text-[14px] tabular-nums">
                    {formatINR(order.total)}
                  </span>
                </div>

                <p className="text-[14px] text-ink/85">{itemSummary}</p>
                <p className="text-[13px] text-ink/80">
                  {formatSessionDate(order.createdAt)} · {order.paymentLabel}
                  {order.promoCode ? ` · Promo ${order.promoCode}` : ""}
                </p>

                {expanded && order.delivery.address ? (
                  <p className="text-[13px] text-ink/75 pt-1 border-t border-ink/10">
                    Deliver to: {order.delivery.address}, {order.delivery.city}
                    {order.delivery.state ? `, ${order.delivery.state}` : ""}{" "}
                    {order.delivery.pinCode}
                  </p>
                ) : null}
              </article>
            );
          })
        )}

        {SAMPLE_ORDERS.map((sample) => (
          <article
            key={sample.orderNumber}
            className="rounded-[12px_28px_12px_28px] bg-white border-[1.5px] border-ink/10 p-5 grid gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-lilac px-3 py-0.5 text-[12px] text-ink">
                  Sample mock
                </span>
                <h3 className="text-[16px] text-ink tabular-nums">
                  {sample.orderNumber}
                </h3>
                <span className="text-[14px] text-ink/75">
                  {sample.customer} · {sample.city}
                </span>
              </div>
              <span className="rounded-full bg-milk px-3.5 py-1 text-[14px] text-ink tabular-nums">
                {formatINR(sample.total)}
              </span>
            </div>
            <p className="text-[14px] text-ink/85">{sample.summary}</p>
            <p className="text-[13px] text-ink/80">
              {sample.dateLabel} · {sample.paymentLabel}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
