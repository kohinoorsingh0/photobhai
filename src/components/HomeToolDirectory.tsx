"use client";

import { useState } from "react";
import Link from "next/link";
import type { SitePageEntry } from "@/lib/pages";

export interface HomeToolGroup {
  id: string;
  heading: string;
  items: SitePageEntry[];
}

interface HomeToolDirectoryProps {
  groups: HomeToolGroup[];
}

export default function HomeToolDirectory({ groups }: HomeToolDirectoryProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const filteredGroups = trimmed
    ? groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) =>
            item.label.toLowerCase().includes(trimmed)
          ),
        }))
        .filter((group) => group.items.length > 0)
    : groups;

  const visibleCount = filteredGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <div className="space-y-8">
      {/* Simple Client-Side Tool Search Box */}
      <div className="rounded-2xl border border-[#0F1530]/12 bg-white p-4 shadow-sm">
        <label
          htmlFor="tool-search"
          className="block text-xs font-extrabold uppercase tracking-wide text-[#0F1530]"
        >
          Find a Tool
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by exam or name (e.g., SSC, NEET, Signature, PDF)…"
            className="w-full min-h-[44px] rounded-xl border border-[#0F1530]/20 bg-[#FFF8EC]/60 px-3.5 py-2 text-sm text-[#0F1530] placeholder:text-[#1F2937]/60 focus:border-[#0F1530] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="min-h-[44px] shrink-0 rounded-xl bg-[#C8F542] px-4 py-2 text-xs font-extrabold text-[#0F1530] hover:brightness-95"
            >
              Clear
            </button>
          ) : null}
        </div>
        {trimmed ? (
          <p className="mt-2 text-xs font-medium text-[#1F2937]/80">
            Showing {visibleCount} {visibleCount === 1 ? "tool" : "tools"} for &ldquo;{query.trim()}&rdquo;
          </p>
        ) : null}
      </div>

      {/* Category-Wise Tool Card Sections */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-2xl border border-[#0F1530]/12 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-[#0F1530]">
            No tools matched &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-[#C8F542] px-4 py-2 text-xs font-extrabold text-[#0F1530] hover:brightness-95"
          >
            Show All Tools
          </button>
        </div>
      ) : (
        filteredGroups.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-4"
          >
            <div className="mb-3">
              <h2
                id={`${section.id}-heading`}
                className="text-xl font-extrabold text-[#0F1530] sm:text-2xl"
              >
                {section.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  data-testid="home-tool-card"
                  className="group flex min-h-[136px] flex-col justify-between rounded-2xl border border-[#0F1530]/12 bg-white p-4 shadow-sm transition hover:border-[#0F1530] hover:shadow-md"
                >
                  <div>
                    {item.badge ? (
                      <span className="inline-block rounded-full bg-[#C8F542] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F1530]">
                        {item.badge}
                      </span>
                    ) : null}
                    <h3
                      className={
                        item.badge
                          ? "mt-2.5 text-base font-extrabold text-[#0F1530] group-hover:underline"
                          : "text-base font-extrabold text-[#0F1530] group-hover:underline"
                      }
                    >
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#1F2937]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end text-xs font-extrabold text-[#0F1530]">
                    <span className="rounded-lg bg-[#FFF8EC] px-2.5 py-1 group-hover:bg-[#C8F542]">
                      Open Tool →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
