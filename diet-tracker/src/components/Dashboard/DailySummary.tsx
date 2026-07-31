import React from 'react';
import type { DailyTotals } from '../../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DailySummaryProps {
  totals: DailyTotals;
  goals: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

const COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444'];

const macroData = (totals: DailyTotals) => [
  { name: 'Protein', value: totals.protein, color: COLORS[0] },
  { name: 'Carbs', value: totals.carbs, color: COLORS[1] },
  { name: 'Fat', value: totals.fat, color: COLORS[2] },
];

export const DailySummary: React.FC<DailySummaryProps> = ({ totals, goals }) => {
  const calorieProgress = (totals.calories / goals.calories) * 100;
  const proteinProgress = (totals.protein / goals.protein) * 100;
  const carbsProgress = (totals.carbs / goals.carbs) * 100;
  const fatProgress = (totals.fat / goals.fat) * 100;

  const remainingCalories = goals.calories - totals.calories;

  return (
    <div className="space-y-6">
      {/* Calorie Progress */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Calories</h3>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{totals.calories}</div>
            <div className="text-sm text-gray-500">of {goals.calories} kcal</div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div
            className={`bg-purple-600 h-4 rounded-full transition-all duration-300 ${calorieProgress > 100 ? 'bg-red-500' : ''}`}
            style={{ width: `${Math.min(calorieProgress, 100)}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-sm text-gray-600">
          <span>{Math.round(calorieProgress)}% consumed</span>
          <span className={remainingCalories >= 0 ? 'text-green-600' : 'text-red-600'}>
            {remainingCalories >= 0 ? '+' : ''}{remainingCalories} remaining
          </span>
        </div>
      </div>

      {/* Macro Breakdown */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Macro Breakdown</h3>
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={macroData(totals)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : '0'}%`}
                >
                  {macroData(totals).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Protein</span>
                <span className="text-sm font-medium text-purple-600">{totals.protein}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: `${Math.min(proteinProgress, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Goal: {goals.protein}g ({Math.round(proteinProgress)}%)
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Carbs</span>
                <span className="text-sm font-medium text-green-600">{totals.carbs}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: `${Math.min(carbsProgress, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Goal: {goals.carbs}g ({Math.round(carbsProgress)}%)
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Fat</span>
                <span className="text-sm font-medium text-orange-600">{totals.fat}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${Math.min(fatProgress, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Goal: {goals.fat}g ({Math.round(fatProgress)}%)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
