import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const GoalSettings: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const [calories, setCalories] = useState<number>(profile?.daily_calorie_goal || 2000);
  const [protein, setProtein] = useState<number>(profile?.protein_goal || 100);
  const [carbs, setCarbs] = useState<number>(profile?.carb_goal || 250);
  const [fat, setFat] = useState<number>(profile?.fat_goal || 70);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const { error: updateError } = await updateProfile({
      daily_calorie_goal: calories,
      protein_goal: protein,
      carb_goal: carbs,
      fat_goal: fat,
    });

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess('Goals updated successfully!');
    }

    setLoading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Goals</h3>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4" role="alert">
          <span className="block sm:inline">{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="calories" className="block text-sm font-medium text-gray-700">
            Daily Calorie Goal
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <input
              type="number"
              id="calories"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              min="100"
              max="10000"
              className="focus:ring-purple-500 focus:border-purple-500 block w-full pl-4 pr-12 sm:text-sm border-gray-300 rounded-md"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm" id="calories-suffix">
                kcal
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="protein" className="block text-sm font-medium text-gray-700">
              Protein Goal
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="number"
                id="protein"
                value={protein}
                onChange={(e) => setProtein(Number(e.target.value))}
                min="0"
                max="1000"
                step="1"
                className="focus:ring-purple-500 focus:border-purple-500 block w-full pl-4 pr-12 sm:text-sm border-gray-300 rounded-md"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-gray-500 sm:text-sm" id="protein-suffix">
                  g
                </span>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="carbs" className="block text-sm font-medium text-gray-700">
              Carbs Goal
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="number"
                id="carbs"
                value={carbs}
                onChange={(e) => setCarbs(Number(e.target.value))}
                min="0"
                max="1000"
                step="1"
                className="focus:ring-purple-500 focus:border-purple-500 block w-full pl-4 pr-12 sm:text-sm border-gray-300 rounded-md"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-gray-500 sm:text-sm" id="carbs-suffix">
                  g
                </span>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="fat" className="block text-sm font-medium text-gray-700">
              Fat Goal
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="number"
                id="fat"
                value={fat}
                onChange={(e) => setFat(Number(e.target.value))}
                min="0"
                max="1000"
                step="1"
                className="focus:ring-purple-500 focus:border-purple-500 block w-full pl-4 pr-12 sm:text-sm border-gray-300 rounded-md"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-gray-500 sm:text-sm" id="fat-suffix">
                  g
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex justify-center rounded-md border border-transparent bg-purple-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Goals'}
          </button>
        </div>
      </form>
    </div>
  );
};
