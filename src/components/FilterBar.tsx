import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Sparkles, X } from "lucide-react";
import { categories, sweeteners } from "@/data/recipes";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedSweetener: string;
  onSweetenerChange: (value: string) => void;
}

export function FilterBar({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  selectedSweetener,
  onSweetenerChange
}: FilterBarProps) {
  const hasActiveFilters = searchTerm || selectedCategory !== "Todos" || selectedSweetener !== "Todos";

  const clearAllFilters = () => {
    onSearchChange("");
    onCategoryChange("Todos");
    onSweetenerChange("Todos");
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 border border-amber-200 rounded-2xl p-6 shadow-lg">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-red-400 to-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg">
              <Filter className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Filtrar Receitas</h2>
              <p className="text-sm text-gray-600">Encontre a receita perfeita para você</p>
            </div>
          </div>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full p-2 transition-all duration-300"
              title="Limpar todos os filtros"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        {/* Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Search Input */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Search className="h-4 w-4 text-amber-600" />
              Buscar Receitas
            </label>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-300"></div>
              <Input
                placeholder="Digite ingredientes ou nome..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="relative bg-white/80 backdrop-blur-sm border-amber-200 focus:border-amber-400 focus:ring-amber-400 pl-10 rounded-lg transition-all duration-300"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-500" />
            </div>
          </div>

          {/* Category Select */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-orange-600" />
              Categoria
            </label>
            <Select value={selectedCategory} onValueChange={onCategoryChange}>
              <SelectTrigger className="bg-white/80 backdrop-blur-sm border-amber-200 focus:border-amber-400 focus:ring-amber-400 rounded-lg transition-all duration-300">
                <SelectValue placeholder="Todas as categorias" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sweetener Select */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-red-600" />
              Adoçante
            </label>
            <Select value={selectedSweetener} onValueChange={onSweetenerChange}>
              <SelectTrigger className="bg-white/80 backdrop-blur-sm border-amber-200 focus:border-amber-400 focus:ring-amber-400 rounded-lg transition-all duration-300">
                <SelectValue placeholder="Todos os adoçantes" />
              </SelectTrigger>
              <SelectContent>
                {sweeteners.map((sweetener) => (
                  <SelectItem key={sweetener} value={sweetener}>
                    {sweetener}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mt-6 pt-4 border-t border-amber-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">Filtros ativos:</span>
              {searchTerm && (
                <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">
                  Busca: "{searchTerm}"
                </Badge>
              )}
              {selectedCategory !== "Todos" && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
                  {selectedCategory}
                </Badge>
              )}
              {selectedSweetener !== "Todos" && (
                <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200">
                  {selectedSweetener}
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Badge component para os filtros ativos
function Badge({ variant, className, children }: { variant?: string; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      className
    )}>
      {children}
    </span>
  );
}