import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Clock, Users, Zap, Star } from "lucide-react";
import { Recipe } from "@/data/recipes";
import { RecipeRating } from "./RecipeRating";
import { cn } from "@/lib/utils";

interface RecipeDetailProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: string) => void;
}

export function RecipeDetail({ recipe, isOpen, onClose, isFavorite, onToggleFavorite }: RecipeDetailProps) {
  if (!recipe) return null;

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 bg-white/95 backdrop-blur-sm">
        <DialogHeader>
          <div className="flex justify-between items-start gap-4">
            <DialogTitle className="text-xl sm:text-2xl font-bold flex-1 pr-2 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              {recipe.nome}
            </DialogTitle>
            <div className="flex items-center flex-shrink-0 mr-8">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleFavorite(recipe.id)}
                className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full p-2 transition-all duration-300"
                title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              >
                <Heart 
                  className={cn(
                    "h-5 w-5 transition-all duration-300",
                    isFavorite && "fill-red-500 text-red-500 scale-110"
                  )}
                />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna principal com informações da receita */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tags e informações rápidas */}
            <div className="flex flex-wrap gap-2">
              {(Array.isArray(recipe.categoria) ? recipe.categoria : [recipe.categoria]).map((c) => (
                <Badge key={c} className={cn(getCategoryColor(c), "font-medium")}>
                  {c}
                </Badge>
              ))}
              <Badge variant="outline" className="border-amber-300 text-amber-700 bg-amber-50 font-medium">
                {recipe.tipo}
              </Badge>
              {recipe.adocado_com && (
                <Badge variant="outline" className="border-amber-300 text-amber-700 bg-amber-50 font-medium">
                  Adoçado com {recipe.adocado_com}
                </Badge>
              )}
            </div>

            {/* Informações de rendimento e porção */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Rendimento</div>
                  <div className="text-sm text-gray-600">{recipe.rendimento}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Zap className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Porção</div>
                  <div className="text-sm text-gray-600">{recipe.porcao}</div>
                </div>
              </div>
            </div>

            {/* Informações nutricionais */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full"></div>
                Informações Nutricionais
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl shadow-sm">
                  <div className="text-xl font-bold text-amber-700">{recipe.nutricional.kcal}</div>
                  <div className="text-sm text-amber-600 font-medium">kcal</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl shadow-sm">
                  <div className="text-xl font-bold text-blue-700">{recipe.nutricional.proteina}g</div>
                  <div className="text-sm text-blue-600 font-medium">Proteína</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl shadow-sm">
                  <div className="text-xl font-bold text-green-700">{recipe.nutricional.carboidrato}g</div>
                  <div className="text-sm text-green-600 font-medium">Carboidrato</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl shadow-sm">
                  <div className="text-xl font-bold text-orange-700">{recipe.nutricional.gordura}g</div>
                  <div className="text-sm text-orange-600 font-medium">Gordura</div>
                </div>
              </div>
            </div>

            {/* Ingredientes */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-green-400 to-emerald-400 rounded-full"></div>
                Ingredientes
              </h3>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <ul className="space-y-2">
                  {recipe.ingredientes.map((ingrediente, index) => (
                    <li key={index} className="flex items-start gap-3 p-2 hover:bg-white/50 rounded-md transition-colors duration-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{ingrediente}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modo de preparo */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-purple-400 to-violet-400 rounded-full"></div>
                Modo de Preparo
              </h3>
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-200">
                <p className="leading-relaxed whitespace-pre-line text-gray-700">{recipe.preparo}</p>
              </div>
            </div>
          </div>

          {/* Coluna lateral com avaliações */}
          <div className="lg:col-span-1 space-y-6">
            {/* Sistema de Avaliações */}
            <RecipeRating 
              recipeId={recipe.id} 
              recipeName={recipe.nome}
              onRatingChange={(rating) => {
                console.log(`Receita ${recipe.nome} avaliada com ${rating} estrelas`);
              }}
            />

            {/* Informações adicionais */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
                Dicas
              </h4>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Esta receita é ideal para {Array.isArray(recipe.categoria) ? recipe.categoria.join(', ') : recipe.categoria}</p>
                <p>• Pode ser preparada em {recipe.tempo_preparo || 'poucos minutos'}</p>
                <p>• Perfeita para {recipe.ocasiao || 'qualquer ocasião'}</p>
              </div>
            </div>

            {/* Compartilhar */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                Compartilhar
              </h4>
              <Button 
                variant="outline" 
                className="w-full border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                onClick={() => {
                  navigator.share?.({
                    title: recipe.nome,
                    text: `Confira esta receita incrível: ${recipe.nome}`,
                    url: window.location.href
                  }).catch(() => {
                    // Fallback para copiar link
                    navigator.clipboard.writeText(window.location.href);
                  });
                }}
              >
                Compartilhar Receita
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}