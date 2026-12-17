/** "Haisan." wordmark: the H sits in a green disc, echoing the reference template's logo. Spins on hover of a `group` parent. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center text-[22px] font-semibold leading-none tracking-tight ${className}`}>
      <span className="relative mr-[2px] grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-accent text-[0.82em] font-bold text-bg shadow-[0_0_28px_-6px_rgba(0,252,196,.75)] transition-transform duration-700 ease-out-expo group-hover:rotate-[360deg]">
        H
      </span>
      <span>aisan</span>
      <span className="text-accent">.</span>
    </span>
  );
}
