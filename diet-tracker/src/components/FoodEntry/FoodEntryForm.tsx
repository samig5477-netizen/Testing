import React, { useState, useEffect } from 'react';
import type { MealType, FoodItem } from '../../types';
import { useFoodDatabase } from '../../lib/useFoodDatabase';
import { format } from 'date-fns';

interface FoodEntryFormProps {
  onSubmit: (data: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    meal_type: MealType;
    logged_at: string;
  }) => void;
  initialData?: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    meal_type: MealType;
    logged_at: string;
  } | null;
  onCancel?: () => void;
}

const mealTypes: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

export const FoodEntryForm: React.FC<FoodEntryFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const { foods, searchFoods } = useFoodDatabase();
  const [name, setName] = useState(initialData?.name || '');
  const [calories, setCalories] = useState<number>(initialData?.calories || 0);
  const [protein, setProtein] = useState<number>(initialData?.protein || 0);
  const [carbs, setCarbs] = useState<number>(initialData?.carbs || 0);
  const [fat, setFat] = useState<number>(initialData?.fat || 0);
  const [mealType, setMealType] = useState<MealType>(initialData?.meal_type || 'breakfast');
  const [loggedAt, setLoggedAt] = useState<string>(initialData?.logged_at || format(new Date(), 'yyyy-MM-dd HH:mm'));
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<FoodItem[]>([]);

  useEffect(() => {
    if (searchQuery.length > 1) {
      setSuggestions(searchFoods(searchQuery));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery, foods]);

  const handleSelectFood = (food: FoodItem) => {
    setName(food.name);
    setCalories(food.calories);
    setProtein(food.protein);
    setCarbs(food.carbs);
    setFat(food.fat);
    setSearchQuery(food.name);
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      meal_type: mealType,
      logged_at: loggedAt,
    });
    
    // Reset form if not editing
    if (!initialData) {
      setName('');
      setCalories(0);
      setProtein(0);
      setCarbs(0);
      setFat(0);
      setMealType('breakfast');
      setLoggedAt(format(new Date(), 'yyyy-MM-dd HH:mm'));
      setSearchQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="food-search" className="block text-sm font-medium text-gray-700">
          Food Name
        </label>
        <div className="relative">
          <input
            type="text"
            id="food-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search for food..."
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
              {suggestions.map((food, index) => (
                <li
                  key={index}
                  onClick={() => handleSelectFood(food)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  <div className="font-medium">{food.name}</div>
                  <div className="text-xs text-gray-500">
                    {food.calories} cal, {food.protein}g P, {food.carbs}g C, {food.fat}g F
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Food Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="calories" className="block text-sm font-medium text-gray-700">
            Calories
          </label>
          <input
            type="number"
            id="calories"
            value={calories}
            onChange={(e) => setCalories(Number(e.target.value))}
            required
            min="0"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="protein" className="block text-sm font-medium text-gray-700">
            Protein (g)
          </label>
          <input
            type="number"
            id="protein"
            value={protein}
            onChange={(e) => setProtein(Number(e.target.value))}
            required
            min="0"
            step="0.1"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="carbs" className="block text-sm font-medium text-gray-700">
            Carbs (g)
          </label>
          <input
            type="number"
            id="carbs"
            value={carbs}
            onChange={(e) => setCarbs(Number(e.target.value))}
            required
            min="0"
            step="0.1"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="fat" className="block text-sm font-medium text-gray-700">
            Fat (g)
          </label>
          <input
            type="number"
            id="fat"
            value={fat}
            onChange={(e) => setFat(Number(e.target.value))}
            required
            min="0"
            step="0.1"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="meal-type" className="block text-sm font-medium text-gray-700">
          Meal Type
        </label>
        <select
          id="meal-type"
          value={mealType}
          onChange={(e) => setMealType(e.target.value as MealType)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
        >
          {mealTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="logged-at" className="block text-sm font-medium text-gray-700">
          Date & Time
        </label>
        <input
          type="datetime-local"
          id="logged-at"
          value={loggedAt}
          onChange={(e) => setLoggedAt(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
        />
      </div>

      <div className="flex space-x-4">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-purple-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        >
          {initialData ? 'Update Entry' : 'Add Entry'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
