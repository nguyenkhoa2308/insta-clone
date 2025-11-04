import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { users, currentUser } from "~/lib/data";

export default function StoryBar() {
  return (
    <div className="border border-black/10 dark:border-white/10 rounded-lg bg-background p-4">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {/* Your Story */}
        <button className="flex flex-col items-center gap-1 shrink-0 group">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-black/20 dark:border-white/20">
              <Image
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#0095f6] rounded-full flex items-center justify-center border-2 border-background">
              <Plus size={12} className="text-white" />
            </div>
          </div>
          <span className="text-xs text-foreground max-w-[64px] truncate">
            Your story
          </span>
        </button>

        {/* Other Users' Stories */}
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/stories/${user.username}`}
            className="flex flex-col items-center gap-1 shrink-0 group"
          >
            <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-background">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </div>
            </div>
            <span className="text-xs text-foreground max-w-[64px] truncate">
              {user.username}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
