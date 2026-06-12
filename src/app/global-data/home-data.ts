import type { Person, Post, TrendingBook } from "@/src/app/global-interface/book-interface";
import { Home, Compass, MessageCircle, Bookmark, User, Settings } from "lucide-react";

export const stories = [
  { label: "Your story", initials: "+", color: "bg-muted border-2 border-dashed border-muted-foreground/40", isAdd: true },
  { label: "Priya", initials: "PS", color: "bg-amber-400" },
  { label: "James", initials: "JR", color: "bg-sky-400" },
  { label: "Aiko", initials: "AT", color: "bg-rose-400" },
  { label: "Carlos", initials: "CM", color: "bg-emerald-400" },
  { label: "Mia K.", initials: "MK", color: "bg-violet-400" },
];

export const initialPosts: Post[] = [
  {
    id: 1,
    user: { name: "James R.", initials: "JR", color: "bg-sky-400" },
    action: "shared a book",
    timeAgo: "2 hours ago",
    caption:
      "Finally finished this masterpiece. If you haven't read it yet, you are missing out — truly one of the most thought-provoking books I've ever encountered.",
    book: {
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      year: 2011,
      pages: 443,
      genres: ["Non-fiction", "History", "Science"],
      coverColor: "bg-emerald-800",
    },
    likes: 248,
    comments: 14,
    liked: false,
    saved: false,
  },
  {
    id: 2,
    user: { name: "Priya S.", initials: "PS", color: "bg-amber-400" },
    action: "uploaded a book",
    timeAgo: "5 hours ago",
    caption:
      "Uploaded this gem for everyone! A timeless classic that never gets old. Perfect for a quiet weekend read 🌙",
    book: {
      title: "The Midnight Library",
      author: "Matt Haig",
      year: 2020,
      pages: 304,
      genres: ["Fiction", "Fantasy", "Philosophy"],
      coverColor: "bg-indigo-900",
    },
    likes: 191,
    comments: 9,
    liked: false,
    saved: false,
  },
];

export const trendingBooks: TrendingBook[] = [
  { rank: 1, title: "The Alchemist", author: "Paulo Coelho", likes: "6.1k", coverColor: "bg-zinc-800" },
  { rank: 2, title: "1984", author: "George Orwell", likes: "5.7k", coverColor: "bg-zinc-700" },
  { rank: 3, title: "Dune", author: "Frank Herbert", likes: "4.2k", coverColor: "bg-zinc-800" },
  { rank: 4, title: "Rich Dad Poor Dad", author: "R. Kiyosaki", likes: "4.8k", coverColor: "bg-zinc-700" },
];

export const initialPeople: Person[] = [
  { name: "Aiko T.", initials: "AT", color: "bg-rose-400", category: "Sci-fi", uploads: 204, following: false },
  { name: "Carlos M.", initials: "CM", color: "bg-emerald-400", category: "Non-fiction", uploads: 87, following: false },
  { name: "Mia K.", initials: "MK", color: "bg-violet-400", category: "Fiction", uploads: 132, following: false },
];

export const navItems = [
  { label: "Feed", icon: Home, active: true },
  { label: "Explore", icon: Compass, active: false },
  { label: "Messages", icon: MessageCircle, active: false, badge: 3 },
  { label: "Saved", icon: Bookmark, active: false },
  { label: "Profile", icon: User, active: false },
  { label: "Settings", icon: Settings, active: false },
];
