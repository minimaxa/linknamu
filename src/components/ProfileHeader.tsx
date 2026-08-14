import Image from "next/image";
import type { Profile } from "@/types/link";

export function ProfileHeader({ name, bio, avatarUrl }: Profile) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative h-32 w-32 rounded-full ring-4 ring-white/80 shadow-[0_12px_28px_-8px_rgba(194,102,48,0.45)] sm:h-36 sm:w-36">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-amber-200 via-orange-300 to-rose-300">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={`${name}의 프로필 사진`}
              fill
              sizes="144px"
              className="object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-4xl font-semibold text-white">
              {name.charAt(0)}
            </span>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-transparent to-black/10" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-[#3A2E27] sm:text-2xl">
          {name}
        </h1>
        <p className="mt-1.5 text-sm text-[#8A6F5C]">{bio}</p>
      </div>
    </div>
  );
}
