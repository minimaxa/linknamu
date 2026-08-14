import type { LinkItem } from "@/types/link";

export function LinkCard({ title, url }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/40 px-5 py-4 text-center text-sm font-medium text-[#3A2E27] shadow-[0_4px_18px_-6px_rgba(194,102,48,0.2)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-[0_8px_22px_-6px_rgba(194,102,48,0.3)] active:translate-y-0"
    >
      {title}
    </a>
  );
}
