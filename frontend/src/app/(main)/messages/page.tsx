import Link from "next/link";
import Avatar from "~/components/ui/Avatar";
import { currentUser, users } from "~/lib/data";

export default function MessagesPage() {
  const people = users.filter((user) => user.id !== currentUser.id);

  return (
    <div className="min-h-screen bg-background ml-[72px] lg:ml-[245px]">
      <div className="flex justify-center px-4 lg:px-0">
        <div className="w-full max-w-4xl pt-8">
          <div className="flex flex-col gap-6">
            <header>
              <h1 className="text-lg font-semibold text-foreground">
                Messages
              </h1>
              <p className="text-sm text-secondary">
                Start a chat by selecting a friend below.
              </p>
            </header>
            <ul className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 dark:divide-white/10 dark:border-white/10">
              {people.map((user) => (
                <li key={user.id} className="bg-background">
                  <Link
                    href="/messages/"
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Avatar
                      src={user.avatarUrl}
                      alt={user.username}
                      size={44}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">
                        {user.username}
                      </p>
                      <p className="text-xs text-secondary">{user.name}</p>
                    </div>
                    <span className="text-xs font-medium text-secondary">
                      View
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
