"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DEFAULT_OFFER_ITEMS } from "@/data/siteContent";
import { useSiteStore } from "@/store/useSiteStore";

const PRESET_HEADLINES = [
  "Winter offer: 2 cocoa tins, 15% off with DRIFT15",
  "Monsoon beans just back from the roaster",
  "Free delivery over ₹999 all week",
];

interface OfferBannerEditorProps {
  mounted: boolean;
  showPreview?: boolean;
}

export function OfferBannerEditor({
  mounted,
  showPreview = false,
}: OfferBannerEditorProps) {
  const storeBannerPrimary = useSiteStore((s) => s.bannerPrimary);
  const storeOfferItems = useSiteStore((s) => s.offerItems);
  const setOfferItems = useSiteStore((s) => s.setOfferItems);
  const resetDemoData = useSiteStore((s) => s.resetDemoData);

  const bannerPrimary = mounted ? storeBannerPrimary : DEFAULT_OFFER_ITEMS[0];
  const offerItems = mounted ? storeOfferItems : DEFAULT_OFFER_ITEMS;

  const [primaryDraft, setPrimaryDraft] = useState<string | null>(null);
  const [lineTwoDraft, setLineTwoDraft] = useState<string | null>(null);
  const [lineThreeDraft, setLineThreeDraft] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    kind: "published" | "reset";
    message: string;
  } | null>(null);

  const primaryValue = primaryDraft ?? bannerPrimary;
  const lineTwoValue = lineTwoDraft ?? (offerItems[1] ?? "");
  const lineThreeValue = lineThreeDraft ?? (offerItems[2] ?? "");

  const handlePublish = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPrimary = primaryValue.trim() || DEFAULT_OFFER_ITEMS[0];
    const extras = [lineTwoValue, lineThreeValue]
      .map((line) => line.trim())
      .filter(Boolean);

    setOfferItems([cleanedPrimary, ...extras]);
    setPrimaryDraft(null);
    setLineTwoDraft(null);
    setLineThreeDraft(null);
    setFeedback({
      kind: "published",
      message: "Published! Visit the homepage to see the updated marquee.",
    });
  };

  const handleReset = () => {
    resetDemoData();
    setPrimaryDraft(null);
    setLineTwoDraft(null);
    setLineThreeDraft(null);
    setFeedback({
      kind: "reset",
      message: "Demo banner, stock, and prices have been reset to defaults.",
    });
  };

  const previewItems = [
    primaryValue.trim() || DEFAULT_OFFER_ITEMS[0],
    lineTwoValue.trim(),
    lineThreeValue.trim(),
  ].filter(Boolean);

  return (
    <section aria-labelledby="offer-banner-heading" className="grid gap-5">
      <div className="bg-rose rounded-[50px_10px_50px_10px] p-6 sm:p-7">
        <div className="max-w-[68ch]">
          <h2
            id="offer-banner-heading"
            className="font-display text-[clamp(1.6rem,2.4vw,2rem)] text-ink"
          >
            Offers and banners
          </h2>
          <p className="mt-1.5 text-[15px] text-ink/80">
            Edit the marquee headline shown at the top of the storefront.
          </p>
        </div>

        <form onSubmit={handlePublish} className="mt-5 grid gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="banner-primary" className="text-[14px] text-ink">
              Homepage banner text
            </label>
            <input
              id="banner-primary"
              type="text"
              value={primaryValue}
              onChange={(e) => {
                setPrimaryDraft(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder={DEFAULT_OFFER_ITEMS[0]}
              className="w-full rounded-[18px] bg-white border-[1.5px] border-ink/20 focus:border-ink px-4 py-3 text-[15px] text-ink placeholder:text-ink/65"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-ink/75">Quick presets:</span>
            {PRESET_HEADLINES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setPrimaryDraft(preset);
                  setFeedback(null);
                }}
                className="rounded-full bg-milk/85 px-3 py-1 text-[12px] text-ink cursor-pointer hover:bg-butter transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="grid gap-1.5">
              <label htmlFor="banner-line-2" className="text-[13px] text-ink/85">
                Extra marquee line 2 (optional)
              </label>
              <input
                id="banner-line-2"
                type="text"
                value={lineTwoValue}
                onChange={(e) => {
                  setLineTwoDraft(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder="New: cold brew concentrate"
                className="w-full rounded-[16px] bg-milk/90 border-[1.5px] border-ink/15 focus:border-ink px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink/65"
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="banner-line-3" className="text-[13px] text-ink/85">
                Extra marquee line 3 (optional)
              </label>
              <input
                id="banner-line-3"
                type="text"
                value={lineThreeValue}
                onChange={(e) => {
                  setLineThreeDraft(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder="Free delivery over ₹999"
                className="w-full rounded-[16px] bg-milk/90 border-[1.5px] border-ink/15 focus:border-ink px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink/65"
              />
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="btn-morph bg-ink text-milk hover:bg-ink-hover"
            >
              Publish banner
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn-morph bg-milk/85 text-ink border-[1.5px] border-ink"
            >
              Reset demo
            </button>
          </div>

          {feedback ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[18px] bg-butter px-4 py-3 text-[14px] text-ink flex flex-wrap items-center justify-between gap-2"
            >
              <span>{feedback.message}</span>
              {feedback.kind === "published" ? (
                <Link
                  href="/"
                  className="underline underline-offset-4 hover:text-ink-hover"
                >
                  Open homepage
                </Link>
              ) : null}
            </div>
          ) : null}
        </form>
      </div>

      {showPreview ? (
        <div className="grid gap-2">
          <p className="text-[13px] text-ink/75">Live marquee preview</p>
          <div className="overflow-hidden rounded-[22px] bg-ink text-milk py-3.5 on-ink">
            <div className="animate-ed-marquee gap-10 pr-10 text-[15px] whitespace-nowrap">
              {[...previewItems, ...previewItems].map((line, idx) => (
                <span key={`${idx}-${line}`} className="inline-flex items-center gap-10">
                  <span>{line}</span>
                  <span aria-hidden="true" className="text-butter">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
