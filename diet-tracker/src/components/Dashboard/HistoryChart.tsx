import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format, parseISO } from 'date-fns';

interface HistoryChartProps {
  data: { date: string; calories: number }[];
  goal: number;
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ data, goal }) => {
  const formattedData = data.map(item => ({
    ...item,
    date: format(parseISO(item.date), 'MMM dd'),
  }));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">7-Day Calorie History</h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
              labelFormatter={(label) => `Date: ${label}`}
              formatter={(value) => [`${value} kcal`, 'Calories']}
            />
            <ReferenceLine y={goal} stroke="#EF4444" strokeDasharray="3 3" label={{ value: `Goal: ${goal}`, fill: '#EF4444' }} />
            <Line
              type="monotone"
              dataKey="calories"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
