// src/pages/RecommendationsPage.js
import React, { useState } from 'react';
import { Home, Users, Sparkles, Loader2, Book, Star, TrendingUp } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';

export default function RecommendationsPage({ setCurrentPage }) {
  const [userId, setUserId] = useState('');
  const [nRecommendations, setNRecommendations] = useState(5);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGetRecommendations = async () => {
    if (!userId) {
      setError('Please enter a User ID');
      return;
    }

    setLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const response = await fetch(`${API_URL}/recommend_knn_hybrid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: parseInt(userId),
          n_recommendations: nRecommendations
        })
      });

      const result = await response.json();
      
      if (result.recommendations && result.recommendations.length > 0) {
        setRecommendations(result.recommendations);
      } else {
        setError('No recommendations found for this user');
      }
    } catch (err) {
      setError('Connection error. Make sure Flask server is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <Home className="w-6 h-6" />
              <span className="font-semibold">Home</span>
            </button>
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold text-gray-800">Book Recommendations</span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto p-8">
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Hybrid KNN Recommendations
          </h1>
          <p className="text-gray-600 text-lg">
            Get personalized book recommendations using User-based + Item-based collaborative filtering
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="space-y-6">
            {/* Info Box */}
            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
              <p className="text-sm text-indigo-800">
                <span className="font-semibold">💡 How it works:</span> This hybrid KNN algorithm combines user-based
                collaborative filtering (finding similar users) with item-based filtering (finding similar books) to
                provide highly personalized recommendations.
              </p>
            </div>

            {/* User Input */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  User ID *
                </label>
                <input
                  type="number"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleGetRecommendations()}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter user ID"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Recommendations
                </label>
                <select
                  value={nRecommendations}
                  onChange={(e) => setNRecommendations(parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value={3}>3 recommendations</option>
                  <option value={5}>5 recommendations</option>
                  <option value={10}>10 recommendations</option>
                </select>
              </div>
            </div>

            {/* Get Recommendations Button */}
            <button 
              onClick={handleGetRecommendations} 
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Finding Recommendations...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Get Recommendations
                </>
              )}
            </button>

            {/* Quick Test */}
            <div className="mt-8 pt-8 border-t">
              <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test Users:</p>
              <div className="flex flex-wrap gap-2">
                {[1, 10, 25, 50, 100].map((id) => (
                  <button 
                    key={id} 
                    onClick={() => setUserId(id.toString())}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
                  >
                    User {id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-800 font-semibold">Error: {error}</p>
            <p className="text-red-600 text-sm mt-1">
              Make sure the Flask server is running on {API_URL}
            </p>
          </div>
        )}

        {/* Recommendations Results */}
        {recommendations && recommendations.length > 0 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Book className="w-6 h-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Recommended for User {userId}
                </h2>
              </div>

              <div className="space-y-4">
                {recommendations.map((book, idx) => (
                  <div 
                    key={idx}
                    className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-indigo-600">
                            #{idx + 1}
                          </span>
                          <h3 className="text-xl font-bold text-gray-800">
                            {book.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 mb-2">
                          by <span className="font-semibold">{book.authors}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500 mb-1">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="font-bold text-gray-800">{book.average_rating.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {book.ratings_count.toLocaleString()} ratings
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-indigo-600" />
                        <span className="text-gray-600">
                          Score: <span className="font-semibold text-indigo-600">
                            {book.recommendation_score.toFixed(3)}
                          </span>
                        </span>
                      </div>
                      <div className="px-3 py-1 bg-white rounded-full text-xs font-semibold text-indigo-600 border border-indigo-200">
                        {book.category}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Algorithm Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-3">Algorithm Details</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <p className="font-semibold text-gray-700 mb-1">User-Based Filtering:</p>
                  <p>Finds users with similar reading preferences</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Item-Based Filtering:</p>
                  <p>Finds books similar to user's liked books</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Category Boost:</p>
                  <p>Prioritizes user's favorite genres</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Group Weight:</p>
                  <p>Considers user group preferences</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}