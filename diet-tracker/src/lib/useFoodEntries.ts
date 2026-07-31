import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabaseClient';
import type { FoodEntry } from '../types';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';

export const useFoodEntries = (date: Date) => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const dateStr = format(date, 'yyyy-MM-dd');
    
    const { data, error } = await supabase
      .from('food_entries')
      .select('*')
      .eq('user_id', user.id)
      .gte('logged_at', dateStr)
      .lte('logged_at', dateStr + ' 23:59:59')
      .order('logged_at', { ascending: true });

    if (error) {
      console.error('Error fetching entries:', error);
    } else {
      setEntries(data || []);
    }
    setLoading(false);
  }, [user, date]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const addEntry = async (entry: Omit<FoodEntry, 'id' | 'user_id' | 'created_at'>) => {
    if (!user) return { error: new Error('No user logged in') };

    const { data, error } = await supabase
      .from('food_entries')
      .insert([
        {
          ...entry,
          user_id: user.id,
        },
      ])
      .select();

    if (!error && data) {
      setEntries([...entries, data[0]]);
    }

    return { error };
  };

  const updateEntry = async (id: string, updates: Partial<FoodEntry>) => {
    const { data, error } = await supabase
      .from('food_entries')
      .update(updates)
      .eq('id', id)
      .select();

    if (!error && data) {
      setEntries(entries.map(entry => entry.id === id ? data[0] : entry));
    }

    return { error };
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase
      .from('food_entries')
      .delete()
      .eq('id', id);

    if (!error) {
      setEntries(entries.filter(entry => entry.id !== id));
    }

    return { error };
  };

  return { entries, loading, fetchEntries, addEntry, updateEntry, deleteEntry };
};

export const useDailyTotals = (date: Date) => {
  const { entries, loading } = useFoodEntries(date);

  const totals = entries.reduce(
    (acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return { totals, loading };
};

export const useHistory = (days: number = 7) => {
  const { user } = useAuth();
  const [history, setHistory] = useState<{ date: string; calories: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) {
        setHistory([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      const today = new Date();
      const startDate = new Date(today);
      startDate.setDate(startDate.getDate() - days + 1);

      const { data, error } = await supabase
        .from('food_entries')
        .select('logged_at, calories')
        .eq('user_id', user.id)
        .gte('logged_at', format(startDate, 'yyyy-MM-dd'))
        .lte('logged_at', format(today, 'yyyy-MM-dd') + ' 23:59:59')
        .order('logged_at', { ascending: true });

      if (error) {
        console.error('Error fetching history:', error);
        setLoading(false);
        return;
      }

      // Group by date
      const grouped = data?.reduce((acc, entry) => {
        const date = entry.logged_at.split('T')[0];
        const existing = acc.find(item => item.date === date);
        if (existing) {
          existing.calories += entry.calories;
        } else {
          acc.push({ date, calories: entry.calories });
        }
        return acc;
      }, [] as { date: string; calories: number }[]);

      // Fill in missing dates
      const result: { date: string; calories: number }[] = [];
      for (let i = 0; i < days; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(currentDate.getDate() - (days - 1 - i));
        const dateStr = format(currentDate, 'yyyy-MM-dd');
        const existing = grouped?.find(item => item.date === dateStr);
        result.push({
          date: dateStr,
          calories: existing?.calories || 0,
        });
      }

      setHistory(result);
      setLoading(false);
    };

    fetchHistory();
  }, [user, days]);

  return { history, loading };
};
