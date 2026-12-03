export default function HomePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <div className="rounded-2xl border border-[#0F1530]/10 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-[#C8F542] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0F1530]">
          Client-Side Exam Tools
        </span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F1530] sm:text-4xl">
          PhotoBhai — Exam Photo &amp; Signature Resizer
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1F2937]">
          Resize signatures and passport photos to exact exam pixel dimensions and
          KB limits directly inside your browser. No server upload, no signup,
          free for every form.
        </p>
      </div>
    </section>
  );
}
