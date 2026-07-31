import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFoodEntries, useDailyTotals, useHistory } from '../lib/useFoodEntries';
import { FoodEntryForm } from '../components/FoodEntry/FoodEntryForm';
import { FoodEntryList } from '../components/FoodEntry/FoodEntryList';
import { DailySummary } from '../components/Dashboard/DailySummary';
import { HistoryChart } from '../components/Dashboard/HistoryChart';
import type { FoodEntry, MealType } from '../types';
import { format } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { profile, signOut } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<FoodEntry | null>(null);
  const [activeTab, setActiveTab] = useState<'today' | 'history' | 'settings'>('today');

  const { entries, loading: entriesLoading, addEntry, updateEntry, deleteEntry } = useFoodEntries(selectedDate);
  const { totals, loading: totalsLoading } = useDailyTotals(selectedDate);
  const { history, loading: historyLoading } = useHistory(7);

  const handleAddEntry = async (data: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    meal_type: MealType;
    logged_at: string;
  }) => {
    if (editingEntry) {
      await updateEntry(editingEntry.id, data);
      setEditingEntry(null);
    } else {
      await addEntry(data);
    }
    setShowForm(false);
  };

  const handleEditEntry = (entry: FoodEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleDeleteEntry = async (id: string) => {
    await deleteEntry(id);
  };

  const handleCancelEdit = () => {
    setEditingEntry(null);
    setShowForm(false);
  };

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Diet Tracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={signOut}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('today')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'today' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Today
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'history' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              History
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'settings' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Settings
            </button>
          </nav>
        </div>

        {/* Today Tab */}
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* Date Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={goToPreviousDay}
                  className="p-2 rounded-full border border-gray-300 hover:bg-gray-50"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h2 className="text-lg font-semibold text-gray-900">
                  {format(selectedDate, 'EEEE, MMMM do, yyyy')}
                </h2>
                <button
                  onClick={goToNextDay}
                  className="p-2 rounded-full border border-gray-300 hover:bg-gray-50"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button
                  onClick={goToToday}
                  className="px-3 py-1 bg-purple-50 text-purple-600 rounded-md text-sm font-medium hover:bg-purple-100"
                >
                  Today
                </button>
              </div>
              
              <button
                onClick={() => {
                  setEditingEntry(null);
                  setShowForm(!showForm);
                }}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Entry
              </button>
            </div>

            {/* Food Entry Form */}
            {showForm && (
              <div className="bg-white rounded-lg shadow p-6">
                <FoodEntryForm
                  onSubmit={handleAddEntry}
                  initialData={editingEntry ? {
                    name: editingEntry.name,
                    calories: editingEntry.calories,
                    protein: editingEntry.protein,
                    carbs: editingEntry.carbs,
                    fat: editingEntry.fat,
                    meal_type: editingEntry.meal_type,
                    logged_at: editingEntry.logged_at,
                  } : null}
                  onCancel={handleCancelEdit}
                />
              </div>
            )}

            {/* Daily Summary */}
            {entriesLoading || totalsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
              </div>
            ) : (
              <DailySummary
                totals={totals}
                goals={{
                  calories: profile.daily_calorie_goal,
                  protein: profile.protein_goal,
                  carbs: profile.carb_goal,
                  fat: profile.fat_goal,
                }}
              />
            )}

            {/* Food Entry List */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Entries</h3>
              {entriesLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
                </div>
              ) : (
                <FoodEntryList
                  entries={entries}
                  onEdit={handleEditEntry}
                  onDelete={handleDeleteEntry}
                />
              )}
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">7-Day History</h2>
            {historyLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
              </div>
            ) : (
              <HistoryChart data={history} goal={profile.daily_calorie_goal} />
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile</h3>
              <p className="text-gray-600">Email: {profile.email}</p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Daily Goals</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="text-sm text-gray-500">Calories</div>
                  <div className="text-2xl font-bold text-gray-900">{profile.daily_calorie_goal} kcal</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="text-sm text-gray-500">Protein</div>
                  <div className="text-2xl font-bold text-purple-600">{profile.protein_goal} g</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="text-sm text-gray-500">Carbs</div>
                  <div className="text-2xl font-bold text-green-600">{profile.carb_goal} g</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="text-sm text-gray-500">Fat</div>
                  <div className="text-2xl font-bold text-orange-600">{profile.fat_goal} g</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
