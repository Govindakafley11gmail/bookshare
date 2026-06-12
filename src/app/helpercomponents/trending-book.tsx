import { BookOpen, Flame } from "lucide-react";
import { trendingBooks } from "../global-data/home-data";

export default function TrendingBookCard() {
  return (
    <div className="md:block hidden bg-card border border-border rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Flame className="w-4 h-4 text-orange-500" />
        <h3 className="text-sm font-semibold">Trending this week</h3>
      </div>
      <div className="space-y-3">
        {trendingBooks.map((book) => (
          <div
            key={book.rank}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <span className="text-xs font-bold text-muted-foreground w-4 flex-shrink-0">
              {book.rank}
            </span>
            <div
              className={`${book.coverColor} w-8 h-10 rounded flex items-center justify-center flex-shrink-0`}
            >
              <BookOpen className="text-white/60 w-3.5 h-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-foreground truncate group-hover:text-indigo-600 transition-colors">
                {book.title}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {book.likes} likes · {book.author}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
