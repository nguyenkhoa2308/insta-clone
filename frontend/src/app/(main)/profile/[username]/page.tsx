import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Settings, Grid, Bookmark, Tag } from "lucide-react";
import { posts, users, currentUser } from "~/lib/data";

export default function ProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const user = users.find((u) => u.username === params.username);
  if (!user) return notFound();
  const userPosts = posts.filter((p) => p.author.username === user.username);
  const isOwnProfile = user.username === currentUser.username;

  return (
    <div className="min-h-screen bg-background ml-[72px] lg:ml-[245px]">
      <div className="flex justify-center px-4 lg:px-0">
        <div className="w-full max-w-[900px] pt-8">
          <div className="flex flex-col gap-8">
            {/* Profile Header */}
            <section className="flex items-center gap-8 lg:gap-16">
              <div className="w-20 h-20 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-black/5 dark:bg-white/10 flex-shrink-0">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 flex-1 min-w-0">
                <div className="flex items-center gap-4 flex-wrap">
                  <h1 className="text-xl lg:text-2xl font-light text-foreground">
                    {user.username}
                  </h1>
                  {isOwnProfile ? (
                    <div className="flex gap-2">
                      <button className="px-4 py-1.5 bg-primary hover:bg-black/10 dark:hover:bg-white/10 rounded-lg text-sm font-medium text-foreground border border-black/10 dark:border-white/10 transition-colors">
                        Edit profile
                      </button>
                      <button className="px-4 py-1.5 bg-primary hover:bg-black/10 dark:hover:bg-white/10 rounded-lg text-sm font-medium text-foreground border border-black/10 dark:border-white/10 transition-colors">
                        View archive
                      </button>
                      <button
                        className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        title="Settings"
                      >
                        <Settings size={20} className="text-foreground" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button className="px-6 py-1.5 bg-[#0095f6] hover:bg-[#0095f6]/80 rounded-lg text-sm font-medium text-white transition-colors">
                        Follow
                      </button>
                      <button className="px-4 py-1.5 bg-primary hover:bg-black/10 dark:hover:bg-white/10 rounded-lg text-sm font-medium text-foreground border border-black/10 dark:border-white/10 transition-colors">
                        Message
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex gap-8 text-sm">
                  <span className="text-foreground">
                    <strong>{userPosts.length}</strong> posts
                  </span>
                  <button className="text-foreground hover:underline">
                    <strong>1,234</strong> followers
                  </button>
                  <button className="text-foreground hover:underline">
                    <strong>567</strong> following
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="font-medium text-sm text-foreground">
                    {user.name}
                  </div>
                  {user.bio && (
                    <p className="text-sm text-foreground whitespace-pre-wrap">
                      {user.bio}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Tabs */}
            <div className="border-t border-black/10 dark:border-white/10">
              <div className="flex justify-center">
                <div className="flex gap-16">
                  <button className="flex items-center gap-2 py-3 border-t border-foreground text-foreground">
                    <Grid size={12} />
                    <span className="text-xs font-medium uppercase tracking-wide">
                      Posts
                    </span>
                  </button>
                  <button className="flex items-center gap-2 py-3 text-secondary hover:text-foreground transition-colors">
                    <Bookmark size={12} />
                    <span className="text-xs font-medium uppercase tracking-wide">
                      Saved
                    </span>
                  </button>
                  <button className="flex items-center gap-2 py-3 text-secondary hover:text-foreground transition-colors">
                    <Tag size={12} />
                    <span className="text-xs font-medium uppercase tracking-wide">
                      Tagged
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Posts Grid */}
            <section>
              {userPosts.length > 0 ? (
                <div className="grid grid-cols-3 gap-1">
                  {userPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/p/${post.id}`}
                      className="relative aspect-square bg-black/5 dark:bg-white/5 overflow-hidden group"
                    >
                      <Image
                        src={post.imageUrl}
                        alt={post.caption ?? "Post"}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-foreground flex items-center justify-center mb-4">
                    <Grid size={24} className="text-foreground" />
                  </div>
                  <h3 className="text-xl font-light text-foreground mb-2">
                    No Posts Yet
                  </h3>
                  <p className="text-secondary text-sm">
                    {isOwnProfile
                      ? "When you share photos, they'll appear on your profile."
                      : `${user.username} hasn't shared any photos yet.`}
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
