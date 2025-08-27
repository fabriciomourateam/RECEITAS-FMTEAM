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
  recipeId: string;
  recipeName: string;
  totalRating: number;
  totalRatings: number;
  averageRating: number;
  ratings: {
    [userId: string]: number;
  };
}

export function RecipeRating({ recipeId, recipeName, onRatingChange }: RecipeRatingProps) {
  const [rating, setRating] = useState<RatingData | null>(null);
  const [userRating, setUserRating] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [firebaseAvailable, setFirebaseAvailable] = useState(false);

  // Gerar um ID único para o usuário
  const userId = localStorage.getItem('user-id') || `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    // Salvar o ID do usuário se não existir
    if (!localStorage.getItem('user-id')) {
      localStorage.setItem('user-id', userId);
    }
    
    loadRating();
  }, [recipeId]);

  const loadRating = async () => {
    try {
      setIsLoading(true);
      
      // Tentar usar Firebase primeiro
      try {
        const { db } = await import("@/lib/firebase");
        const { doc, getDoc } = await import("firebase/firestore");
        
        const ratingRef = doc(db, 'recipe-ratings', recipeId);
        const ratingDoc = await getDoc(ratingRef);
        
        if (ratingDoc.exists()) {
          const ratingData = ratingDoc.data() as RatingData;
          setRating(ratingData);
          setFirebaseAvailable(true);
          
          // Verificar se o usuário já avaliou
          if (ratingData.ratings && ratingData.ratings[userId]) {
            setUserRating(ratingData.ratings[userId]);
          }
        } else {
          // Criar nova entrada para a receita
          const newRating: RatingData = {
            recipeId,
            recipeName,
            totalRating: 0,
            totalRatings: 0,
            averageRating: 0,
            ratings: {}
          };
          setRating(newRating);
          setFirebaseAvailable(true);
          
          // Salvar no Firebase
          const { setDoc } = await import("firebase/firestore");
          await setDoc(ratingRef, newRating);
        }
      } catch (firebaseError) {
        console.warn("Firebase não disponível, usando localStorage:", firebaseError);
        setFirebaseAvailable(false);
        loadRatingFromLocalStorage();
      }
    } catch (error) {
      console.error('Erro ao carregar avaliações:', error);
      setFirebaseAvailable(false);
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

      // Tentar salvar no Firebase primeiro
      if (firebaseAvailable) {
        try {
          const { db } = await import("@/lib/firebase");
          const { setDoc, doc } = await import("firebase/firestore");
          
          const ratingRef = doc(db, 'recipe-ratings', recipeId);
          await setDoc(ratingRef, updatedRating);
          
          setRating(updatedRating);
          onRatingChange?.(userRating);
          
          setTimeout(() => {
            setIsSubmitting(false);
          }, 1000);
          return;
        } catch (firebaseError) {
          console.warn("Erro no Firebase, usando localStorage:", firebaseError);
          setFirebaseAvailable(false);
        }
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
          <div className={cn(
            "w-2 h-2 rounded-full",
            firebaseAvailable ? "bg-green-500 animate-pulse" : "bg-blue-500 animate-pulse"
          )}></div>
          {firebaseAvailable ? "Avaliações salvas online" : "Avaliações salvas localmente"}
        </div>
      </div>
    </div>
  );
}
