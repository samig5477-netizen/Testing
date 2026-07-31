import React, { useState } from 'react';
import type { FoodEntry } from '../../types';
import { format, parseISO } from 'date-fns';

interface FoodEntryListProps {
  entries: FoodEntry[];
  onEdit: (entry: FoodEntry) => void;
  onDelete: (id: string) => void;
}

export const FoodEntryList: React.FC<FoodEntryListProps> = ({ entries, onEdit, onDelete }) => {
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedEntry(expandedEntry === id ? null : id);
  };

  const getMealTypeColor = (mealType: string) => {
    switch (mealType) {
      case 'breakfast':
        return 'bg-yellow-100 text-yellow-800';
      case 'lunch':
        return 'bg-green-100 text-green-800';
      case 'dinner':
        return 'bg-blue-100 text-blue-800';
      case 'snack':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No food entries yet. Add your first entry!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div
            className="p-4 cursor-pointer flex items-center justify-between"
            onClick={() => toggleExpand(entry.id)}
          >
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMealTypeColor(entry.meal_type)}`}>
                  {entry.meal_type.charAt(0).toUpperCase() + entry.meal_type.slice(1)}
                </span>
                <h3 className="font-medium text-gray-900">{entry.name}</h3>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {format(parseISO(entry.logged_at), 'h:mm a')}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-gray-900">{entry.calories} cal</span>
              <svg
                className={`w-5 h-5 transition-transform ${expandedEntry === entry.id ? 'transform rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {expandedEntry === entry.id && (
            <div className="px-4 pb-4 bg-gray-50">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-medium text-gray-500">Protein</div>
                  <div className="text-lg font-semibold text-purple-600">{entry.protein}g</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-500">Carbs</div>
                  <div className="text-lg font-semibold text-green-600">{entry.carbs}g</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-500">Fat</div>
                  <div className="text-lg font-semibold text-orange-600">{entry.fat}g</div>
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(entry);
                  }}
                  className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-100"
                >
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to delete this entry?')) {
                      onDelete(entry.id);
                    }
                  }}
                  className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm font-medium hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
