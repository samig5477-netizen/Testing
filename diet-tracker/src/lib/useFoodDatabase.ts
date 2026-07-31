import { useEffect, useState } from 'react';
import type { FoodItem } from '../types';

let foodDatabase: FoodItem[] | null = null;

export const useFoodDatabase = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFoodDatabase = async () => {
      if (foodDatabase) {
        setFoods(foodDatabase);
        setLoading(false);
        return;
      }

      try {
        const response = await import('../data/foodDatabase.json');
        foodDatabase = response.default;
        setFoods(foodDatabase);
        setLoading(false);
      } catch (error) {
        console.error('Error loading food database:', error);
        setLoading(false);
      }
    };

    loadFoodDatabase();
  }, []);

  const searchFoods = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return foods.filter(food => 
      food.name.toLowerCase().includes(lowerQuery)
    );
  };

  return { foods, loading, searchFoods };
};
