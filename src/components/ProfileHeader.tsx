import Image from "next/image";
import type { Profile } from "@/types/link";

export function ProfileHeader({ name, bio, avatarUrl }: Profile) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 sm:h-36 sm:w-36">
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
      <div>
        <h1 className="text-lg font-bold sm:text-xl">{name}</h1>
        <p className="mt-1 text-sm text-black/60 dark:text-white/60">{bio}</p>
      </div>
    </div>
  );
}
