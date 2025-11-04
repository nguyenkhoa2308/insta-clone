"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Smile,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { posts } from "~/lib/data";
import { timeAgo } from "~/lib/utils";

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;

  // Tìm post theo id
  const post = posts.find((p) => p.id === id);

  // Nếu không có post -> 404 ngay, trước khi gọi hook
  if (!post) {
    notFound();
  }

  // An toàn vì đã notFound() nếu post không tồn tại
  const images = (
    post.imageUrls?.length
      ? post.imageUrls
      : post.imageUrl
      ? [post.imageUrl]
      : []
  ) as string[];
  const hasMultipleImages = images.length > 1;

  const [liked, setLiked] = useState<boolean>(!!post.isLiked);
  const [likes, setLikes] = useState<number>(post.likes ?? 0);
  const [saved, setSaved] = useState<boolean>(false);
  const [comment, setComment] = useState<string>("");
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikes((n) => (liked ? Math.max(0, n - 1) : n + 1));
  };

  const toggleSave = () => setSaved((v) => !v);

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

  const closeModal = () => router.back();

  // Khóa scroll khi mở modal
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev || "unset";
    };
  }, []);

  // Đóng bằng phím Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      {/* Close button - Fixed to top right of viewport */}
      <button
        onClick={closeModal}
        className="fixed top-4 right-4 z-[60] p-2 text-white hover:bg-black/20 rounded-full transition-colors"
        title="Close Modal"
      >
        <X size={24} />
      </button>

      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={closeModal}
      >
        {/* Modal content */}
        <div
          className="bg-black max-w-[1400px] w-full max-h-[95vh] overflow-hidden relative flex flex-col lg:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left side - Image */}
          <div className="lg:flex-1 bg-black relative">
            {images.length > 0 ? (
              <Image
                src={images[currentImageIndex]}
                alt={post.caption ?? "Post"}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full min-h-[400px] bg-neutral-900 flex items-center justify-center text-white/60">
                No image
              </div>
            )}

            {/* Navigation arrows for multiple images */}
            {hasMultipleImages && (
              <>
                {currentImageIndex > 0 && (
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors z-10"
                    title="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}
                {currentImageIndex < images.length - 1 && (
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors z-10"
                    title="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </>
            )}

            {/* Dots indicator */}
            {hasMultipleImages && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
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

          {/* Right side - Content */}
          <div
            className="lg:w-[420px] flex flex-col h-[95vh]"
            style={{ backgroundColor: "#212328" }}
          >
            {/* Post Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <Link
                  href={`/profile/${post.author.username}`}
                  onClick={closeModal}
                >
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
                <Link
                  href={`/profile/${post.author.username}`}
                  onClick={closeModal}
                  className="font-semibold text-sm hover:underline text-foreground"
                >
                  {post.author.username}
                </Link>
              </div>
              <button className="p-1" title="More">
                <MoreHorizontal size={20} className="text-foreground" />
              </button>
            </div>

            {/* Comments Section */}
            <div className="flex-1 overflow-y-auto px-4 py-0 min-h-0">
              {/* Caption as first comment */}
              {post.caption && (
                <div className="py-3">
                  <div className="flex gap-3">
                    <Link
                      href={`/profile/${post.author.username}`}
                      onClick={closeModal}
                    >
                      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={post.author.avatarUrl}
                          alt={post.author.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    <div className="flex-1">
                      <div className="text-sm">
                        <Link
                          href={`/profile/${post.author.username}`}
                          onClick={closeModal}
                          className="font-semibold mr-2 hover:underline text-foreground"
                        >
                          {post.author.username}
                        </Link>
                        <span className="text-foreground">{post.caption}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-secondary">
                        <span>{timeAgo(post.createdAt)}</span>
                        <button className="font-medium hover:text-foreground">
                          Reply
                        </button>
                      </div>
                    </div>
                    <button className="p-1" title="Like">
                      <Heart size={12} className="text-foreground" />
                    </button>
                  </div>
                </div>
              )}

              {/* Comments */}
              <div>
                {post.comments.map((c) => (
                  <div key={c.id} className="py-3">
                    <div className="flex gap-3">
                      <Link
                        href={`/profile/${c.user.username}`}
                        onClick={closeModal}
                      >
                        <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                          <Image
                            src={c.user.avatarUrl}
                            alt={c.user.name}
                            width={32}
                            height={32}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </Link>
                      <div className="flex-1">
                        <div className="text-sm">
                          <Link
                            href={`/profile/${c.user.username}`}
                            onClick={closeModal}
                            className="font-semibold mr-2 hover:underline text-foreground"
                          >
                            {c.user.username}
                          </Link>
                          <span className="text-foreground">{c.text}</span>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-secondary">
                          <span>2h</span>
                          <button className="font-medium hover:text-foreground">
                            Reply
                          </button>
                        </div>
                      </div>
                      <button className="p-1" title="Like">
                        <Heart size={12} className="text-foreground" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Post Actions - Fixed at bottom */}
            <div className="border-t border-white/10">
              {/* Action Buttons */}
              <div className="flex items-center justify-between px-4 py-2">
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
                  <button
                    className="hover:opacity-50 transition-opacity"
                    title="Comment"
                  >
                    <MessageCircle size={24} className="text-foreground" />
                  </button>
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
                      saved
                        ? "fill-foreground text-foreground"
                        : "text-foreground"
                    }
                  />
                </button>
              </div>

              {/* Likes Count */}
              <div className="px-4 py-1">
                <div className="font-semibold text-sm text-foreground">
                  {likes.toLocaleString()} likes
                </div>
              </div>

              {/* Time */}
              <div className="px-4 pb-2">
                <div className="text-xs text-secondary uppercase">
                  {timeAgo(post.createdAt)}
                </div>
              </div>

              {/* Add Comment */}
              <div className="border-t border-white/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <button
                    className="hover:opacity-50 transition-opacity"
                    title="Choose Icon"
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
          </div>
        </div>
      </div>
    </>
  );
}
