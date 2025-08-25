import { Button } from "@/components/ui/button";
import { Heart, Home, ChefHat } from "lucide-react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Navigation() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <nav className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 sm:gap-3">
            <img 
              src="/lovable-uploads/ef926022-2907-4848-80a9-411e50a81ea7.png" 
              alt="Receitas FM Team" 
              className="h-8 sm:h-10 md:h-12 w-auto object-contain"
            />
            <div>
              <h1 className="text-sm sm:text-lg md:text-xl font-bold text-foreground">
                <span className="hidden xs:inline">Receitas FM Team</span>
                <span className="xs:hidden">FM Team</span>
              </h1>
            </div>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant={location.pathname === "/" ? "default" : "ghost"}
              asChild
              size="sm"
              className={cn(
                "flex items-center gap-1 sm:gap-2 text-xs sm:text-sm",
                location.pathname === "/" && "bg-primary text-primary-foreground"
              )}
            >
              <a href="/">
                <Home className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Receitas</span>
              </a>
            </Button>
            
            <Button
              variant={location.pathname === "/favoritos" ? "default" : "ghost"}
              asChild
              size="sm"
              className={cn(
                "flex items-center gap-1 sm:gap-2 text-xs sm:text-sm",
                location.pathname === "/favoritos" && "bg-primary text-primary-foreground"
              )}
            >
              <a href="/favoritos">
                <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Favoritos</span>
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}