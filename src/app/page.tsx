import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import type { LinkItem, Profile } from "@/types/link";

const profile: Profile = {
  name: "김종로",
  bio: "세계 최강 바이브코더",
};

const links: LinkItem[] = [
  { id: "1", title: "GitHub", url: "https://github.com" },
  { id: "2", title: "LinkedIn", url: "https://linkedin.com" },
  { id: "3", title: "Blog", url: "https://example.com/blog" },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
      <main className="flex w-full max-w-sm flex-col gap-8 rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
        <ProfileHeader {...profile} />
        <div className="flex flex-col gap-5">
          {links.map((link) => (
            <LinkCard key={link.id} {...link} />
          ))}
        </div>
      </main>
    </div>
  );
}
