import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { Home, Search, MessageCircle, User, Plus, Compass } from "lucide-react";


const NAV_ITEMS = [
  { label: "Feed", icon: Home },
  { label: "Explore", icon: Compass },
  { label: "Add", icon: Plus },
  { label: "Messages", icon: MessageCircle },
  { label: "Profile", icon: User },
];

interface MobileFooterProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export function MobileFooter({ activeNav, setActiveNav }: MobileFooterProps) {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden
                 flex justify-around items-center
                 h-15 px-2
                 border-t bg-background/95 backdrop-blur-sm"
    >
      {NAV_ITEMS.map(({ label, icon: Icon }) => {
        const isAdd = label === "Add";
        const isActive = activeNav === label;

        return (
          <Button
            key={label}
            variant="ghost"
            size="icon"
            onClick={() => setActiveNav(label)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 h-20 w-20 rounded-xl",
              isAdd &&
                "bg-[#5d38d7] hover:bg-[#4a2db5] text-white rounded-full h-12 w-12",
              isActive && !isAdd && "text-[#5d38d7]",
            )}
          >
            <Icon className={cn("w-11 h-11", isAdd && "w-6 h-6")} />
            {!isAdd && <span className="text-xs">{label}</span>}
          </Button>
        );
      })}
    </footer>
  );
}
