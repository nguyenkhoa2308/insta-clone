import Link from "next/link";
import { posts, users, currentUser } from "~/lib/data";
import StoryBar from "~/app/(main)/components/feed/StoryBar";
import PostCard from "~/app/(main)/components/feed/PostCard";
import Image from "next/image";

export default function Home() {
  const suggestedUsers = users.filter(u => u.id !== currentUser.id).slice(0, 5);

  return (
    <div className="min-h-screen bg-background ml-[72px] lg:ml-[245px]">
      <div className="flex justify-center px-4 lg:px-0">
        <div className="w-full max-w-[630px] lg:max-w-[975px] flex gap-8 pt-8">
          {/* Main Feed */}
          <div className="w-full lg:w-[630px] mx-auto lg:mx-0">
            <div className="max-w-[470px] lg:max-w-[630px] mx-auto">
              <div className="flex flex-col space-y-6">
                <StoryBar />
                <div className="flex flex-col space-y-6">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block w-[319px] ml-16">
            <div className="sticky top-8">
              {/* Current User Profile */}
              <div className="flex items-center gap-4 mb-6">
                <Link
                  href={`/profile/${currentUser.username}`}
                  className="w-14 h-14 rounded-full overflow-hidden"
                >
                  <Image
                    width={56}
                    height={56}
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/profile/${currentUser.username}`}
                    className="font-semibold text-sm block truncate hover:underline text-foreground"
                  >
                    {currentUser.username}
                  </Link>
                  <div className="text-secondary text-sm truncate">{currentUser.name}</div>
                </div>
                <button className="text-[#0095f6] text-xs font-semibold hover:opacity-70">
                  Switch
                </button>
              </div>

              {/* Suggestions */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-secondary font-semibold text-sm">Suggested for you</h3>
                  <Link href="/explore" className="text-foreground text-xs font-semibold hover:opacity-70">
                    See All
                  </Link>
                </div>

                <div className="space-y-3">
                  {suggestedUsers.map((user) => (
                    <div key={user.id} className="flex items-center gap-3">
                      <Link
                        href={`/profile/${user.username}`}
                        className="w-8 h-8 rounded-full overflow-hidden"
                      >
                        <Image
                          width={32}
                          height={32}
                          src={user.avatarUrl}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/profile/${user.username}`}
                          className="font-semibold text-sm block truncate hover:underline text-foreground"
                        >
                          {user.username}
                        </Link>
                        <div className="text-secondary text-xs truncate">Suggested for you</div>
                      </div>
                      <button className="text-[#0095f6] text-xs font-semibold hover:opacity-70">
                        Follow
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="text-xs text-secondary space-y-3">
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <Link href="#" className="hover:underline">About</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Help</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Press</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">API</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Jobs</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Privacy</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Terms</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Locations</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Language</Link>
                  <span>·</span>
                  <Link href="#" className="hover:underline">Meta Verified</Link>
                </div>
                <div className="text-secondary uppercase text-xs">
                  © 2024 Instagram from Meta
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
