import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Users, Zap, Star } from "lucide-react";
import { Recipe } from "@/data/recipes";
import { cn } from "@/lib/utils";

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: string) => void;
  onViewDetails: (recipeId: string) => void;
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite, onViewDetails }: RecipeCardProps) {
  const getCategoryColor = (categoria: string) => {
    switch (categoria.toLowerCase()) {
      case 'hipocalórico':
        return 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200 shadow-sm';
      case 'hipercalórico':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border-orange-200 shadow-sm';
      case 'hiperproteico':
        return 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-900 border-amber-200 shadow-sm';
      case 'sem lactose':
        return 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border-blue-200 shadow-sm';
      case 'vegano':
        return 'bg-gradient-to-r from-purple-100 to-violet-100 text-purple-800 border-purple-200 shadow-sm';
      default:
        return 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border-gray-200 shadow-sm';
    }
  };

  const categories = Array.isArray(recipe.categoria) ? recipe.categoria : [recipe.categoria];

  return (
    <Card className="recipe-card group cursor-pointer bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] rounded-2xl overflow-hidden">
      {/* Gradient Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl"></div>
      
      <div className="relative p-6" onClick={() => onViewDetails(recipe.id)}>
        {/* Header with Recipe Name and Favorite Button */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors duration-300 leading-tight">
            {recipe.nome}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full p-2 transition-all duration-300"
          >
            <Heart
              className={cn(
                "h-5 w-5 transition-all duration-300",
                isFavorite && "fill-red-500 text-red-500 scale-110"
              )}
            />
          </Button>
        </div>

        {/* Categories Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((c) => (
            <Badge key={c} className={cn(getCategoryColor(c), "font-medium")}>
              {c}
            </Badge>
          ))}
          {recipe.adocado_com && (
            <Badge variant="outline" className="border-amber-300 text-amber-700 bg-amber-50 font-medium">
              {recipe.adocado_com}
            </Badge>
          )}
        </div>

        {/* Recipe Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
            <Users className="h-4 w-4 text-blue-500" />
            <span className="font-medium">{recipe.rendimento}</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
            <Zap className="h-4 w-4 text-orange-500" />
            <span className="font-medium">{recipe.nutricional.kcal} kcal</span>
          </div>
        </div>

        {/* Nutritional Info with Better Styling */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <div className="font-bold text-blue-700 text-lg">{recipe.nutricional.proteina}g</div>
            <div className="text-xs text-blue-600 font-medium">Proteína</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
            <div className="font-bold text-green-700 text-lg">{recipe.nutricional.carboidrato}g</div>
                                    <div className="text-xs text-green-600 font-medium">Carboidrato</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
            <div className="font-bold text-orange-700 text-lg">{recipe.nutricional.gordura}g</div>
            <div className="text-xs text-orange-600 font-medium">Gordura</div>
          </div>
        </div>

        {/* Hover Effect Indicator */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </div>
    </Card>
  );
}