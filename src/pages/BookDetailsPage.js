// src/pages/BookDetailsPage.js
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, Star, Heart, Share2, BookOpen, User, Calendar, Globe, TrendingUp, Users, Hash } from 'lucide-react';
import Papa from 'papaparse';

export default function BookDetailsPage({ setCurrentPage, bookId }) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadBookDetails();
  }, [bookId]);

  async function loadBookDetails() {
    try {
      const response = await fetch('/books.csv');
      const fileData = await response.text();
      
      Papa.parse(fileData, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          // Find the book by ID
          const foundBook = results.data.find(b => b.book_id === bookId || b.id === bookId);
          if (foundBook) {
            setBook(foundBook);
          }
          setLoading(false);
        },
        error: () => {
          setLoading(false);
        }
      });
    } catch (error) {
      console.error('Error loading book:', error);
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Book Not Found</h2>
          <button
            onClick={() => setCurrentPage('home')}
            className="text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Calculate ratings distribution for chart
  const ratingsData = [
    { rating: '5★', count: book.ratings_5 || 0, percentage: ((book.ratings_5 || 0) / book.ratings_count * 100).toFixed(1) },
    { rating: '4★', count: book.ratings_4 || 0, percentage: ((book.ratings_4 || 0) / book.ratings_count * 100).toFixed(1) },
    { rating: '3★', count: book.ratings_3 || 0, percentage: ((book.ratings_3 || 0) / book.ratings_count * 100).toFixed(1) },
    { rating: '2★', count: book.ratings_2 || 0, percentage: ((book.ratings_2 || 0) / book.ratings_count * 100).toFixed(1) },
    { rating: '1★', count: book.ratings_1 || 0, percentage: ((book.ratings_1 || 0) / book.ratings_count * 100).toFixed(1) }
  ];

  // Generate dynamic description based on book data
  const generateDescription = () => {
    const rating = book.average_rating?.toFixed(1);
    const reviews = book.ratings_count?.toLocaleString();
    const year = book.original_publication_year ? Math.floor(book.original_publication_year) : 'Unknown';
    
    return `"${book.original_title || book.title}" by ${book.authors} is a ${
      book.average_rating >= 4.5 ? 'highly acclaimed' :
      book.average_rating >= 4.0 ? 'well-received' :
      book.average_rating >= 3.5 ? 'popular' : 'notable'
    } work published in ${year}.

With an impressive rating of ${rating} stars from ${reviews} readers worldwide, this book has captured the attention of the literary community. ${
      book.ratings_count > 100000 ? 'Its widespread popularity and extensive reader engagement make it a significant contribution to contemporary literature.' :
      book.ratings_count > 10000 ? 'It has garnered substantial reader interest and positive reception.' :
      'It continues to find its audience among discerning readers.'
    }

The work is available in ${book.books_count || 1} edition${book.books_count !== 1 ? 's' : ''} and has received ${book.work_text_reviews_count?.toLocaleString()} written reviews, demonstrating strong reader engagement and discussion.`;
  };

  const handleAddToFavorites = async () => {
    alert('Bookshelf feature coming soon! 📚');
    setIsFavorite(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: book.title,
        text: `Check out "${book.title}" by ${book.authors}`,
        url: window.location.href
      });
    } else {
      alert('Link copied to clipboard!');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  // Determine book cover color based on rating
  const getCoverGradient = () => {
    if (book.average_rating >= 4.5) return 'from-emerald-600 to-teal-700';
    if (book.average_rating >= 4.0) return 'from-indigo-900 to-purple-900';
    if (book.average_rating >= 3.5) return 'from-blue-600 to-indigo-700';
    return 'from-gray-700 to-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Book Cover & Actions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Book Cover */}
              <div className="bg-white rounded-2xl shadow-2xl mb-6 overflow-hidden">
                {book.image_url ? (
                  <div className="flex items-center justify-center p-4 bg-gray-50" style={{ height: '500px' }}>
                    <img 
                      src={book.image_url} 
                      alt={book.title}
                      className="max-h-full max-w-full object-contain"
                      style={{ maxHeight: '480px' }}
                    />
                  </div>
                ) : (
                  <div className={`bg-gradient-to-br ${getCoverGradient()} flex items-center justify-center text-white p-8`} style={{ height: '500px' }}>
                    <div className="text-center">
                      <BookOpen className="w-20 h-20 mx-auto mb-4 opacity-50" />
                      <p className="text-xl font-bold leading-tight">{book.title}</p>
                      <p className="text-sm opacity-75 mt-2">{book.authors}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToFavorites}
                  disabled={isFavorite}
                  className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
                  {isFavorite ? 'Added to Favorites' : 'Add to Favorites'}
                </button>

                <button
                  onClick={handleShare}
                  className="w-full bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share Book
                </button>

                <button
                  onClick={() => setCurrentPage('prediction')}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2"
                >
                  <TrendingUp className="w-5 h-5" />
                  Predict Success
                </button>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-xl p-6 mt-6 shadow-md">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Hash className="w-5 h-5 text-indigo-600" />
                  Quick Stats
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Ratings</span>
                    <span className="font-semibold text-indigo-600">
                      {book.ratings_count?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Work Ratings</span>
                    <span className="font-semibold text-purple-600">
                      {book.work_ratings_count?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Text Reviews</span>
                    <span className="font-semibold text-pink-600">
                      {book.work_text_reviews_count?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Editions</span>
                    <span className="font-semibold text-emerald-600">
                      {book.books_count || 1}
                    </span>
                  </div>
                  {book.isbn && (
                    <>
                      <hr className="my-2" />
                      <div className="flex justify-between items-start">
                        <span className="text-gray-600">ISBN</span>
                        <span className="font-mono text-xs text-gray-800 text-right break-all">
                          {book.isbn}
                        </span>
                      </div>
                    </>
                  )}
                  {book.isbn13 && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-600">ISBN-13</span>
                      <span className="font-mono text-xs text-gray-800 text-right">
                        {book.isbn13}
                      </span>
                    </div>
                  )}
                  <hr className="my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Book ID</span>
                    <span className="font-mono text-xs text-gray-800">
                      {book.book_id || book.id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Book Details */}
          <div className="lg:col-span-2">
            {/* Title & Author */}
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">
                {book.title}
              </h1>
              {book.original_title && book.original_title !== book.title && (
                <p className="text-lg text-gray-500 mb-2 italic">
                  Original: {book.original_title}
                </p>
              )}
              <p className="text-xl text-gray-600 mb-4">
                by <span className="text-indigo-600 font-semibold hover:text-indigo-700 cursor-pointer">{book.authors}</span>
              </p>

              {/* Rating Summary */}
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-6 h-6 ${
                          i < Math.floor(book.average_rating)
                            ? 'text-yellow-500 fill-yellow-500'
                            : i < Math.ceil(book.average_rating) && book.average_rating % 1 >= 0.5
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-3xl font-bold text-gray-900">
                    {book.average_rating?.toFixed(2)}
                  </span>
                </div>
                <div className="text-gray-600">
                  <span className="font-semibold">{book.ratings_count?.toLocaleString()}</span> ratings
                  {' • '}
                  <span className="font-semibold">{book.work_text_reviews_count?.toLocaleString()}</span> reviews
                </div>
              </div>
            </div>

            {/* Book Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 shadow-md text-center hover:shadow-lg transition">
                <Calendar className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600 mb-1">Published</p>
                <p className="font-bold text-gray-900">
                  {book.original_publication_year ? Math.floor(book.original_publication_year) : 'N/A'}
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-md text-center hover:shadow-lg transition">
                <Globe className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600 mb-1">Language</p>
                <p className="font-bold text-gray-900 uppercase">
                  {book.language_code || 'ENG'}
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-md text-center hover:shadow-lg transition">
                <BookOpen className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600 mb-1">Editions</p>
                <p className="font-bold text-gray-900">{book.books_count || 1}</p>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-md text-center hover:shadow-lg transition">
                <Users className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600 mb-1">Popularity</p>
                <p className="font-bold text-gray-900 text-sm">
                  {book.ratings_count > 100000 ? 'Very High' : 
                   book.ratings_count > 50000 ? 'High' : 
                   book.ratings_count > 10000 ? 'Medium' : 
                   book.ratings_count > 1000 ? 'Growing' : 'Emerging'}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this book</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {generateDescription()}
              </p>
            </div>

            {/* Ratings Distribution */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Ratings Distribution</h2>
              
              {/* Ratings Bars */}
              <div className="space-y-3 mb-6">
                {ratingsData.map((item) => (
                  <div key={item.rating} className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-700 w-8">
                      {item.rating}
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-full flex items-center justify-end pr-2 transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      >
                        {parseFloat(item.percentage) > 5 && (
                          <span className="text-xs font-semibold text-white">
                            {item.percentage}%
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-sm text-gray-600 w-20 text-right">
                      {item.count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ratings Chart */}
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={ratingsData.slice().reverse()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="rating" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value) => value.toLocaleString()}
                    contentStyle={{ borderRadius: '8px' }}
                  />
                  <Bar dataKey="count" fill="#eab308" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Author Info */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">About the Author</h3>
                  <p className="text-lg font-semibold text-indigo-600 mb-2">{book.authors}</p>
                  <p className="text-gray-700 leading-relaxed">
                    {book.authors} has {book.books_count > 1 ? `${book.books_count} editions` : 'this work'} available 
                    with an average rating of{' '}
                    <span className="font-semibold">{book.average_rating?.toFixed(2)}★</span>.
                    {' '}This title has received{' '}
                    <span className="font-semibold">{book.ratings_count?.toLocaleString()}</span> ratings
                    {' '}and{' '}
                    <span className="font-semibold">{book.work_text_reviews_count?.toLocaleString()}</span> written reviews
                    {' '}from readers worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}