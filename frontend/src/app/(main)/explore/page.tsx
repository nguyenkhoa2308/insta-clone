import Link from "next/link";
import Image from "next/image";
import { posts } from "~/lib/data";

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-background ml-[72px] lg:ml-[245px]">
      <div className="flex justify-center px-4 lg:px-0">
        <div className="w-full max-w-[900px] pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {posts.map((p) => (
              <Link
                key={p.id}
                href={`/p/${p.id}`}
                className="relative aspect-square bg-black/5 dark:bg-white/5 overflow-hidden rounded"
              >
                <Image src={p.imageUrl} alt={p.caption ?? "Post"} fill className="object-cover" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

