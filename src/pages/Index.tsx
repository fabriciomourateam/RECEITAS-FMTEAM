import { useState, useEffect } from "react";
import { recipes } from "@/data/recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeDetail } from "@/components/RecipeDetail";
import { FilterBar } from "@/components/FilterBar";
import { Navigation } from "@/components/Navigation";
import { OrientationsModal } from "@/components/OrientationsModal";
import { Button } from "@/components/ui/button";
import { ChefHat, Sparkles, Info, UtensilsCrossed } from "lucide-react";

const Index = () => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedSweetener, setSelectedSweetener] = useState("Todos");
  const [isOrientationsOpen, setIsOrientationsOpen] = useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('recipe-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const toggleFavorite = (recipeId: string) => {
    const newFavorites = favorites.includes(recipeId)
      ? favorites.filter(id => id !== recipeId)
      : [...favorites, recipeId];
    
    setFavorites(newFavorites);
    localStorage.setItem('recipe-favorites', JSON.stringify(newFavorites));
  };

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.ingredientes.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "Todos" || 
                           (Array.isArray(recipe.categoria) ? recipe.categoria.includes(selectedCategory) : recipe.categoria === selectedCategory);
    const matchesSweetener = selectedSweetener === "Todos" || 
                             (recipe.adocado_com && recipe.adocado_com.includes(selectedSweetener));
    
    return matchesSearch && matchesCategory && matchesSweetener;
  });

  const selectedRecipeData = recipes.find(recipe => recipe.id === selectedRecipe);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section Melhorado */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-8 md:p-12 mb-12">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-40 h-40 bg-gradient-to-br from-red-400 to-pink-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative text-center">
            {/* Animated Icons */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="animate-bounce">
                <ChefHat className="h-10 w-10 text-amber-600" />
              </div>
              <div className="animate-pulse">
                <Sparkles className="h-8 w-8 text-orange-500" />
              </div>
              <div className="animate-bounce" style={{ animationDelay: '0.5s' }}>
                <UtensilsCrossed className="h-10 w-10 text-red-500" />
              </div>
            </div>
            
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent animate-fade-in">
              RECEITAS <span className="text-amber-700">FMTEAM</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed animate-fade-in-up">
              Coleção de receitas equilibradas para encaixar no seu planejamento alimentar
            </p>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg">
                <div className="text-2xl font-bold text-amber-600">{recipes.length}</div>
                <div className="text-sm text-gray-600">Receitas</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg">
                <div className="text-2xl font-bold text-orange-600">{recipes.filter(r => Array.isArray(r.categoria) ? r.categoria.includes('Hipocalórico') : r.categoria === 'Hipocalórico').length}</div>
                <div className="text-sm text-gray-600">Hipocalóricas</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg">
                <div className="text-2xl font-bold text-red-600">{recipes.filter(r => Array.isArray(r.categoria) ? r.categoria.includes('Hiperproteico') : r.categoria === 'Hiperproteico').length}</div>
                <div className="text-sm text-gray-600">Hiperproteicas</div>
              </div>
            </div>
            
            {/* Orientations Button */}
            <div className="flex justify-center">
              <Button 
                onClick={() => setIsOrientationsOpen(true)}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: '0.3s' }}
              >
                <Info className="h-5 w-5" />
                Siga essas orientações para usar as receitas!
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSweetener={selectedSweetener}
            onSweetenerChange={setSelectedSweetener}
          />
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {filteredRecipes.length} receita{filteredRecipes.length !== 1 ? 's' : ''} encontrada{filteredRecipes.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length === 0 ? (
          <div className="text-center py-16">
            <ChefHat className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Nenhuma receita encontrada
            </h2>
            <p className="text-muted-foreground">
              Tente ajustar os filtros para encontrar mais receitas
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe, index) => (
              <div 
                key={recipe.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <RecipeCard
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={toggleFavorite}
                  onViewDetails={setSelectedRecipe}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <RecipeDetail
        recipe={selectedRecipeData || null}
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        isFavorite={selectedRecipe ? favorites.includes(selectedRecipe) : false}
        onToggleFavorite={toggleFavorite}
      />

      <OrientationsModal
        isOpen={isOrientationsOpen}
        onClose={() => setIsOrientationsOpen(false)}
      />
    </div>
  );
};

export default Index;
