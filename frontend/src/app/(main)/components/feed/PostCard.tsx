"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Smile,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Post } from "~/lib/types";
import { timeAgo } from "~/lib/utils";

type Props = { post: Post };

export default function PostCard({ post }: Props) {
  const [liked, setLiked] = useState(!!post.isLiked);
  const [likes, setLikes] = useState(post.likes);
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = post.imageUrls || [post.imageUrl];
  const hasMultipleImages = images.length > 1;

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikes((n) => (liked ? Math.max(0, n - 1) : n + 1));
  };

  const toggleSave = () => {
    setSaved((v) => !v);
  };

  const handleDoubleClick = () => {
    if (!liked) {
      setLiked(true);
      setLikes((n) => n + 1);
    }
  };

  const nextImage = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex((prev) => prev + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex((prev) => prev - 1);
    }
  };

  return (
    <article className="bg-background border border-black/10 dark:border-white/10 rounded-lg overflow-hidden">
      {/* Post Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${post.author.username}`}>
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <Image
                src={post.author.avatarUrl}
                alt={post.author.name}
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href={`/profile/${post.author.username}`}
              className="font-semibold text-sm hover:underline text-foreground"
            >
              {post.author.username}
            </Link>
            <span className="text-secondary text-sm">·</span>
            <span className="text-xs text-secondary">
              {timeAgo(post.createdAt)}
            </span>
          </div>
        </div>
        <button
          className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
          title="More button"
        >
          <MoreHorizontal size={16} className="text-foreground" />
        </button>
      </header>

      {/* Post Image */}
      <div
        className="relative aspect-square bg-black/5 dark:bg-white/5 select-none"
        onDoubleClick={handleDoubleClick}
      >
        <Image
          src={images[currentImageIndex]}
          alt={post.caption ?? "Post image"}
          fill
          className="object-cover"
          priority
        />

        {/* Navigation arrows for multiple images */}
        {hasMultipleImages && (
          <>
            {currentImageIndex > 0 && (
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                title="Previous"
              >
                <ChevronLeft size={16} />
              </button>
            )}
            {currentImageIndex < images.length - 1 && (
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                title="Next"
              >
                <ChevronRight size={16} />
              </button>
            )}
          </>
        )}

        {/* Dots indicator for multiple images */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex
                    ? "bg-white"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                title="Dot"
              />
            ))}
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLike}
              className="hover:opacity-50 transition-all duration-150"
              aria-label={liked ? "Unlike" : "Like"}
            >
              <Heart
                size={24}
                className={
                  liked ? "fill-red-500 text-red-500" : "text-foreground"
                }
              />
            </button>
            <Link
              href={`/p/${post.id}`}
              className="hover:opacity-50 transition-opacity"
            >
              <MessageCircle size={24} className="text-foreground" />
            </Link>
            <button
              className="hover:opacity-50 transition-opacity"
              title="Share"
            >
              <Send size={24} className="text-foreground" />
            </button>
          </div>
          <button
            onClick={toggleSave}
            className="hover:opacity-50 transition-opacity"
            aria-label={saved ? "Unsave" : "Save"}
          >
            <Bookmark
              size={24}
              className={
                saved ? "fill-foreground text-foreground" : "text-foreground"
              }
            />
          </button>
        </div>

        {/* Likes Count */}
        <div className="font-semibold text-sm mb-2 text-foreground">
          {likes.toLocaleString()} likes
        </div>

        {/* Caption */}
        {post.caption && (
          <div className="text-sm mb-2 text-foreground">
            <Link
              href={`/profile/${post.author.username}`}
              className="font-semibold mr-2 hover:underline"
            >
              {post.author.username}
            </Link>
            <span>{post.caption}</span>
          </div>
        )}

        {/* Comments */}
        {post.comments.length > 0 && (
          <div className="space-y-1 mb-2">
            <Link
              href={`/p/${post.id}`}
              className="text-sm text-secondary hover:underline block"
            >
              View all {post.comments.length} comments
            </Link>
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="text-sm text-foreground">
                <Link
                  href={`/profile/${comment.user.username}`}
                  className="font-semibold mr-2 hover:underline"
                >
                  {comment.user.username}
                </Link>
                <span>{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Add Comment */}
        <div className="border-t border-black/10 dark:border-white/10 pt-3">
          <div className="flex items-center gap-3">
            <button
              className="hover:opacity-50 transition-opacity"
              title="Icon"
            >
              <Smile size={24} className="text-foreground" />
            </button>
            <input
              type="text"
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="flex-1 text-sm bg-transparent border-none outline-none placeholder-secondary text-foreground"
            />
            {comment.trim() && (
              <button
                className="text-[#0095f6] font-semibold text-sm hover:opacity-70 transition-colors"
                onClick={() => setComment("")}
              >
                Post
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
