import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import type { LinkItem, Profile } from "@/types/link";

const profile: Profile = {
  name: "김종로",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/profile.avif",
};

const links: LinkItem[] = [
  { id: "1", title: "GitHub", url: "https://github.com" },
  { id: "2", title: "LinkedIn", url: "https://linkedin.com" },
  { id: "3", title: "Blog", url: "https://example.com/blog" },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#FFF8F0] via-[#FFEFDD] to-[#FFDCC2] px-6 py-16 sm:px-8">
      <main className="flex w-full max-w-sm flex-col items-center gap-10 sm:gap-12">
        <ProfileHeader {...profile} />
        <div className="flex w-full flex-col gap-5">
          {links.map((link) => (
            <LinkCard key={link.id} {...link} />
          ))}
        </div>
      </main>
    </div>
  );
}
