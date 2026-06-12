"use client";

import { Bookmark, Heart, MessageSquare, Share2 } from "lucide-react";
import { useState } from "react";
import { BookCard } from "./book-card";
import { initialPeople, initialPosts } from "../global-data/home-data";
import { Person, Post } from "../global-interface/book-interface";
import { Separator } from "../components/ui/separator";


export default function UserPosts() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  };

  const toggleSave = (id: number) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)),
    );
  };

  const toggleFollow = (name: string) => {
    setPeople((prev) =>
      prev.map((p) =>
        p.name === name ? { ...p, following: !p.following } : p,
      ),
    );
  };
  return (
    <>
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-card border border-border rounded-2xl p-5"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-full ${post.user.color} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}
              >
                {post.user.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground leading-tight">
                  {post.user.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {post.action} · {post.timeAgo}
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-foreground mt-3 leading-relaxed">
            {post.caption}
          </p>
          <BookCard book={post.book} />
          <Separator className="my-4" />
          <div className="flex items-center gap-5">
            <button
              onClick={() => toggleLike(post.id)}
              className={`flex items-center gap-1.5 text-sm transition-colors ${
                post.liked
                  ? "text-rose-500"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${post.liked ? "fill-rose-500" : ""}`}
              />
              {post.likes}
              <Separator
                orientation="vertical"
                className="block md:hidden  ml-1  h-5"
              />
            </button>

            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <MessageSquare className="w-4 h-4" />
              {post.comments} <span className="hidden md:block">comments</span>
              <Separator
                orientation="vertical"
                className="block md:hidden  ml-1  h-5"
              />
            </button>
            <button
              onClick={() => toggleSave(post.id)}
              className={`flex items-center gap-1.5 text-sm transition-colors ${
                post.saved
                  ? "text-indigo-500"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${post.saved ? "fill-indigo-500" : ""}`}
              />
              Save
              <Separator
                orientation="vertical"
                className="block md:hidden  ml-1  h-5"
              />
            </button>
            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
