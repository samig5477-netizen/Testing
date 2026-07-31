import React from 'react';
import { SignUp } from '../components/Auth/SignUp';

export const SignUpPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-600">Diet Tracker</h1>
          <p className="mt-2 text-sm text-gray-600">Create your account to start tracking</p>
        </div>
        <SignUp />
      </div>
    </div>
  );
};
