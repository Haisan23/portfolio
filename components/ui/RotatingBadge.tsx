import { ArrowUpRight } from "lucide-react";

/** Circular text that spins around a green arrow button (classic portfolio badge). */
export default function RotatingBadge({
  text,
  href,
  label,
  size = 148,
}: {
  text: string;
  href: string;
  label: string;
  size?: number;
}) {
  const id = `badge-${text.replace(/[^a-z]/gi, "").slice(0, 12)}`;
  return (
    <a
      href={href}
      aria-label={label}
      data-cursor="link"
      className="group relative grid shrink-0 place-items-center rounded-full"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text className="fill-ink font-mono text-[14px] uppercase">
          <textPath href={`#${id}`} textLength={Math.round(2 * Math.PI * 76) - 6} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="grid h-[42%] w-[42%] place-items-center rounded-full bg-accent text-bg shadow-[0_0_40px_-8px_rgba(0,252,196,.8)] transition-transform duration-500 ease-out-expo group-hover:scale-110">
        <ArrowUpRight className="h-1/2 w-1/2 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
      </span>
    </a>
  );
}
