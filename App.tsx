
import React, { useState, useCallback } from 'react';
import { type Recipe } from './types';
import { generateRecipes } from './services/geminiService';
import Header from './components/Header';
import IngredientInput from './components/IngredientInput';
import RecipeCard from './components/RecipeCard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(['Chicken breast', 'Broccoli', 'Rice']);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipes = useCallback(async () => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const generatedRecipes = await generateRecipes(ingredients);
      setRecipes(generatedRecipes);
    } catch (err) {
      console.error(err);
      setError('Failed to generate recipes. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);
  
  const handleStartOver = () => {
    setIngredients([]);
    setRecipes([]);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          {recipes.length === 0 && !isLoading && (
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg transition-all duration-300">
              <h2 className="text-2xl font-bold text-gray-700 mb-2">What's in your kitchen?</h2>
              <p className="text-gray-500 mb-6">Enter the ingredients you have, and we'll whip up some recipe ideas for you.</p>
              <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />
              <button
                onClick={handleGenerateRecipes}
                disabled={isLoading || ingredients.length === 0}
                className="w-full mt-6 bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300 transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? <Spinner /> : 'Generate Recipes'}
              </button>
            </div>
          )}
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-lg">
                <Spinner />
                <p className="mt-4 text-lg font-medium text-gray-600">Generating delicious ideas...</p>
                <p className="text-gray-500">This might take a moment.</p>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mt-8" role="alert">
              <p className="font-bold">An Error Occurred</p>
              <p>{error}</p>
            </div>
          )}

          {recipes.length > 0 && !isLoading && (
            <div className="space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-800">Your Recipe Suggestions</h2>
                    <p className="mt-2 text-gray-500">Here are some ideas based on your ingredients.</p>
                </div>
              {recipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} availableIngredients={ingredients} />
              ))}
              <button
                onClick={handleStartOver}
                className="w-full mt-6 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V4a1 1 0 011-1zm10 8a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 111.885-.666A5.002 5.002 0 0014.001 13H11a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Start Over
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
