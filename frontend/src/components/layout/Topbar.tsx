"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Heart, PlusSquare, MessageCircle } from "lucide-react";
import { InstagramLogo } from "~/components/icons";
import { currentUser } from "~/lib/data";

export default function Topbar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="md:hidden sticky top-0 z-50 border-b border-[var(--ig-border)] bg-[var(--ig-primary-background)] px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <InstagramLogo width={103} height={29} className="text-[var(--ig-primary-text)]" />
        </Link>

        {/* Right side icons */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <button className="p-2 hover:bg-[var(--ig-hover)] rounded-lg transition-colors">
            <Search size={24} className="text-[var(--ig-primary-text)]" />
          </button>

          {/* Heart */}
          <button className="p-2 hover:bg-[var(--ig-hover)] rounded-lg transition-colors">
            <Heart size={24} className="text-[var(--ig-primary-text)]" />
          </button>

          {/* Messages */}
          <Link
            href="/messages"
            className="p-2 hover:bg-[var(--ig-hover)] rounded-lg transition-colors"
          >
            <MessageCircle size={24} className="text-[var(--ig-primary-text)]" />
          </Link>

          {/* Add Post */}
          <button className="p-2 hover:bg-[var(--ig-hover)] rounded-lg transition-colors">
            <PlusSquare size={24} className="text-[var(--ig-primary-text)]" />
          </button>

          {/* Profile */}
          <Link href={`/profile/${currentUser.username}`} className="p-1">
            <div className="w-6 h-6 rounded-full overflow-hidden">
              <Image
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                width={24}
                height={24}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}

