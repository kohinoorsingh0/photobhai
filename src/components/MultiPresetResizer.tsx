"use client";

import { useCallback, useState } from "react";
import ExamResizerTool, { type PixelOption } from "@/components/ExamResizerTool";
import type { ExamPreset } from "@/lib/presets";

export interface MultiPresetSlot {
  slotId: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  preset: ExamPreset;
  uploadTitle: string;
  downloadFilename: string;
  pixelOptions?: PixelOption[];
  showFaceGuide?: boolean;
  showNameDateControls?: boolean;
}

interface SlotStatus {
  ready: boolean;
  sizeKb: number | null;
  widthPx: number;
  heightPx: number;
}

export default function MultiPresetResizer({
  slots,
}: {
  slots: MultiPresetSlot[];
}) {
  const [statuses, setStatuses] = useState<Record<string, SlotStatus>>({});

  const handleStatusChange = useCallback(
    (status: {
      presetId: string;
      ready: boolean;
      sizeKb: number | null;
      widthPx: number;
      heightPx: number;
    }) => {
      setStatuses((prev) => ({
        ...prev,
        [status.presetId]: {
          ready: status.ready,
          sizeKb: status.sizeKb,
          widthPx: status.widthPx,
          heightPx: status.heightPx,
        },
      }));
    },
    []
  );

  const readyCount = slots.filter((s) => statuses[s.preset.id]?.ready).length;

  return (
    <div className="space-y-6">
      {/* Combined 3-File Status Bar */}
      <section
        aria-label="All files readiness status"
        data-testid="multi-file-status"
        className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#0F1530]">
            File Readiness Tracker ({readyCount}/{slots.length} Ready)
          </h2>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              readyCount === slots.length
                ? "bg-[#C8F542] text-[#0F1530]"
                : "bg-[#FFF8EC] text-[#0F1530] border border-[#0F1530]/15"
            }`}
          >
            {readyCount === slots.length ? "All Files Ready" : "Upload & Crop Each File Below"}
          </span>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {slots.map((slot) => {
            const st = statuses[slot.preset.id];
            return (
              <a
                key={slot.slotId}
                href={`#${slot.slotId}`}
                data-testid={`status-${slot.preset.id}`}
                className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition ${
                  st?.ready
                    ? "border-[#0F1530] bg-[#C8F542]/25"
                    : "border-[#0F1530]/15 bg-[#FFF8EC]/60 hover:border-[#0F1530]/40"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#0F1530] truncate">
                    {slot.stepNumber}. {slot.title}
                  </p>
                  <p className="text-[11px] text-[#1F2937]/80">
                    {st?.sizeKb != null
                      ? `${st.sizeKb} KB · ${st.widthPx}×${st.heightPx}`
                      : `Target ${slot.preset.minKb}–${slot.preset.maxKb} KB`}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    st?.ready
                      ? "bg-[#C8F542] text-[#0F1530]"
                      : "bg-white text-[#1F2937] border border-[#0F1530]/15"
                  }`}
                >
                  {st?.ready ? "Ready" : st?.sizeKb != null ? "Check KB" : "Pending"}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Individual Upload + Crop + Download Slots */}
      {slots.map((slot) => (
        <section key={slot.slotId} id={slot.slotId} className="scroll-mt-4">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-extrabold text-[#0F1530]">
              {slot.stepNumber}. {slot.title} ({slot.preset.minKb}–{slot.preset.maxKb} KB)
            </h2>
            <span className="text-xs font-medium text-[#1F2937]">{slot.subtitle}</span>
          </div>
          <ExamResizerTool
            preset={slot.preset}
            uploadTitle={slot.uploadTitle}
            downloadFilename={slot.downloadFilename}
            pixelOptions={slot.pixelOptions}
            showFaceGuide={slot.showFaceGuide}
            showNameDateControls={slot.showNameDateControls}
            onResultChange={handleStatusChange}
          />
        </section>
      ))}
    </div>
  );
}
