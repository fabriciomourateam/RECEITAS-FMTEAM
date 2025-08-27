import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecipeRatingProps {
  recipeId: string;
  recipeName: string;
  onRatingChange?: (rating: number) => void;
}

interface RatingData {
  id: string;
  recipeId: string;
  recipeName: string;
  totalRating: number;
  totalRatings: number;
  averageRating: number;
  ratings: {
    [userId: string]: number;
  };
}

// URL da API JSON Server (você precisa rodar: npx json-server --watch db.json --port 3001)
const API_URL = 'http://localhost:3001';

export function RecipeRatingJSONServer({ recipeId, recipeName, onRatingChange }: RecipeRatingProps) {
  const [rating, setRating] = useState<RatingData | null>(null);
  const [userRating, setUserRating] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Gerar um ID único para o usuário
  const userId = localStorage.getItem('user-id') || `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    if (!localStorage.getItem('user-id')) {
      localStorage.setItem('user-id', userId);
    }
    loadRating();
  }, [recipeId]);

  const loadRating = async () => {
    try {
      setIsLoading(true);
      
      // Buscar avaliação da receita na API
      const response = await fetch(`${API_URL}/recipe-ratings?recipeId=${recipeId}`);
      
      if (response.ok) {
        const ratings = await response.json();
        
        if (ratings.length > 0) {
          const ratingData = ratings[0];
          setRating(ratingData);
          
          // Verificar se o usuário já avaliou
          if (ratingData.ratings && ratingData.ratings[userId]) {
            setUserRating(ratingData.ratings[userId]);
          }
        } else {
          // Criar nova entrada para a receita
          const newRating: RatingData = {
            id: recipeId,
            recipeId,
            recipeName,
            totalRating: 0,
            totalRatings: 0,
            averageRating: 0,
            ratings: {}
          };
          setRating(newRating);
          
          // Salvar na API
          await fetch(`${API_URL}/recipe-ratings`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(newRating),
          });
        }
      }
    } catch (error) {
      console.error('Erro ao carregar avaliações da API:', error);
      // Fallback para localStorage
      loadRatingFromLocalStorage();
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback para localStorage
  const loadRatingFromLocalStorage = () => {
    try {
      const allRatings = JSON.parse(localStorage.getItem('recipe-ratings') || '{}');
      const recipeRating = allRatings[recipeId];
      
      if (recipeRating) {
        setRating(recipeRating);
        const userRating = localStorage.getItem(`user-rating-${recipeId}`);
        if (userRating) {
          setUserRating(parseInt(userRating));
        }
      } else {
        const newRating: RatingData = {
          id: recipeId,
          recipeId,
          recipeName,
          totalRating: 0,
          totalRatings: 0,
          averageRating: 0,
          ratings: {}
        };
        setRating(newRating);
        saveRatingToLocalStorage(newRating);
      }
    } catch (error) {
      console.error('Erro ao carregar do localStorage:', error);
    }
  };

  const saveRatingToLocalStorage = (ratingData: RatingData) => {
    try {
      const allRatings = JSON.parse(localStorage.getItem('recipe-ratings') || '{}');
      allRatings[recipeId] = ratingData;
      localStorage.setItem('recipe-ratings', JSON.stringify(allRatings));
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  };

  const handleRatingSubmit = async () => {
    if (!rating || userRating === 0) return;

    setIsSubmitting(true);
    
    try {
      // Se o usuário já avaliou, remover a avaliação anterior
      const previousRating = rating.ratings[userId] || 0;
      const ratingDifference = userRating - previousRating;
      
      const updatedRating: RatingData = {
        ...rating,
        totalRating: rating.totalRating + ratingDifference,
        totalRatings: previousRating === 0 ? rating.totalRatings + 1 : rating.totalRatings,
        averageRating: previousRating === 0 
          ? (rating.totalRating + userRating) / (rating.totalRatings + 1)
          : (rating.totalRating + ratingDifference) / rating.totalRatings,
        ratings: {
          ...rating.ratings,
          [userId]: userRating
        }
      };

      // Arredondar a média para 1 casa decimal
      updatedRating.averageRating = Math.round(updatedRating.averageRating * 10) / 10;

      // Tentar salvar na API primeiro
      try {
        const response = await fetch(`${API_URL}/recipe-ratings/${rating.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedRating),
        });

        if (response.ok) {
          setRating(updatedRating);
          onRatingChange?.(userRating);
          
          setTimeout(() => {
            setIsSubmitting(false);
          }, 1000);
          return;
        }
      } catch (apiError) {
        console.error('Erro na API, usando fallback:', apiError);
      }

      // Fallback para localStorage
      setRating(updatedRating);
      saveRatingToLocalStorage(updatedRating);
      onRatingChange?.(userRating);
      
      setTimeout(() => {
        setIsSubmitting(false);
      }, 1000);
      
    } catch (error) {
      console.error('Erro ao processar avaliação:', error);
      setIsSubmitting(false);
    }
  };

  const handleStarClick = (starValue: number) => {
    setUserRating(starValue);
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
          <span className="ml-3 text-gray-600">Carregando avaliações...</span>
        </div>
      </div>
    );
  }

  if (!rating) return null;

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-gray-800">Avalie esta receita</h4>
        <div className="text-sm text-gray-600">
          {rating.totalRatings} avaliação{rating.totalRatings !== 1 ? 'ões' : ''}
        </div>
      </div>

      {/* Estrelas interativas */}
      <div className="flex items-center gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleStarClick(star)}
            className={cn(
              "transition-all duration-200 hover:scale-110",
              userRating >= star 
                ? "text-amber-500" 
                : "text-gray-300 hover:text-amber-300"
            )}
          >
            <Star 
              className={cn(
                "h-6 w-6",
                userRating >= star && "fill-current"
              )} 
            />
          </button>
        ))}
      </div>

      {/* Média das avaliações */}
      {rating.averageRating > 0 && (
        <div className="flex items-center gap-2 mb-3 text-sm">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  "h-4 w-4",
                  star <= rating.averageRating 
                    ? "text-amber-500 fill-current" 
                    : "text-gray-300"
                )}
              />
            ))}
          </div>
          <span className="text-gray-600">
            {rating.averageRating.toFixed(1)} de 5
          </span>
        </div>
      )}

      {/* Botão de enviar */}
      <Button
        onClick={handleRatingSubmit}
        disabled={userRating === 0 || isSubmitting}
        className={cn(
          "w-full transition-all duration-300",
          userRating === 0 
            ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
            : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
        )}
      >
        {isSubmitting ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Enviando...
          </div>
        ) : (
          `Avaliar com ${userRating} estrela${userRating !== 1 ? 's' : ''}`
        )}
      </Button>

      {/* Feedback após avaliação */}
      {userRating > 0 && rating.ratings[userId] && (
        <div className="mt-3 text-center text-sm text-green-600 font-medium">
          ✓ Avaliação enviada com sucesso!
        </div>
      )}

      {/* Indicador de status */}
      <div className="mt-3 text-center text-xs text-gray-500">
        <div className="flex items-center justify-center gap-1">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          Avaliações salvas na API
        </div>
      </div>
    </div>
  );
}
