
export interface Book {
  title: string;
  author: string;
  year: number;
  pages: number;
  genres: string[];
  coverColor: string;
}

export interface Post {
  id: number;
  user: { name: string; initials: string; color: string };
  action: string;
  timeAgo: string;
  caption: string;
  book: Book;
  likes: number;
  comments: number;
  liked: boolean;
  saved: boolean;
}

export interface TrendingBook {
  rank: number;
  title: string;
  author: string;
  likes: string;
  coverColor: string;
}

export interface Person {
  name: string;
  initials: string;
  color: string;
  category: string;
  uploads: number;
  following: boolean;
}