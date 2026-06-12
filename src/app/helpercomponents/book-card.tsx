import { Bookmark, BookOpen, Download, Eye } from "lucide-react";


import type { Book } from "../global-interface/book-interface";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
export function BookCard({ book }: { book: Book }) {
  return (
    <div className="border border-border rounded-xl p-4 mt-3 bg-[#F5F2FF]">
      <div className="flex gap-4 items-start">
        <div
          className={`${book.coverColor} rounded-lg w-14 h-20 flex items-center justify-center flex-shrink-0`}
        >
          <BookOpen className="text-white/70 w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground leading-tight">
            {book.title}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {book.author} · {book.year} · {book.pages} pages
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {book.genres.map((g) => (
              <Badge
                key={g}
                variant="secondary"
                className="text-[11px] px-2 py-0.5 rounded-full font-normal"
              >
                {g}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <Button
          size="sm"
          className="h-8 text-xs bg-[#4F29CD] hover:bg-[#4a2db5] text-white rounded-lg gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          Get book
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-8 text-xs bg-[#F5F2FF] hover:bg-[#e0d9ff] text-[#4F29CD] border-[#4F29CD] rounded-lg gap-1.5"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </Button>
    
      </div>
    </div>
  );
}
