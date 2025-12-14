// src/pages/SearchResultsPage.js
import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ArrowLeft, Star, Filter } from 'lucide-react';
import Papa from 'papaparse';

export default function SearchResultsPage({ setCurrentPage, searchQuery }) {
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [filterRating, setFilterRating] = useState(0);

  useEffect(() => {
    searchBooks();
  }, [searchQuery]);

  useEffect(() => {
    applyFilters();
  }, [sortBy, filterRating, results]);

  async function searchBooks() {
    if (!searchQuery || searchQuery.trim() === '') {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/books.csv');
      const fileData = await response.text();
      
      Papa.parse(fileData, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        delimitersToGuess: [',', '\t', '|', ';'],
        complete: (data) => {
          console.log('Total books loaded:', data.data.length);
          console.log('Sample book:', data.data[0]);
          
          const query = searchQuery.toLowerCase().trim();
          console.log('Searching for:', query);
          
          const matches = data.data.filter(book => {
            if (!book) return false;
            
            const title = String(book.title || '').toLowerCase();
            const author = String(book.authors || '').toLowerCase();
            const isbn = String(book.isbn || '');
            const isbn13 = String(book.isbn13 || '');
            const originalTitle = String(book.original_title || '').toLowerCase();
            
            const isMatch = title.includes(query) || 
                   author.includes(query) || 
                   isbn.includes(query) ||
                   isbn13.includes(query) ||
                   originalTitle.includes(query);
            
            return isMatch;
          }).map(book => ({
            id: book.book_id || book.id || book.bookID,
            title: book.title,
            originalTitle: book.original_title,
            author: book.authors,
            rating: parseFloat(book.average_rating) || 0,
            ratingsCount: parseInt(book.ratings_count) || 0,
            year: parseInt(book.original_publication_year) || 0,
            isbn: book.isbn,
            language: book.language_code,
            imageUrl: book.image_url,
            cover: (parseFloat(book.average_rating) || 0) >= 4.5 ? 'from-emerald-600 to-teal-700' :
                   (parseFloat(book.average_rating) || 0) >= 4.0 ? 'from-indigo-900 to-purple-900' :
                   'from-blue-600 to-indigo-700'
          }));

          console.log('Found matches:', matches.length);
          setResults(matches);
          setFilteredResults(matches);
          setLoading(false);
        },
        error: (error) => {
          console.error('Parse error:', error);
          setLoading(false);
        }
      });
    } catch (error) {
      console.error('Error searching books:', error);
      setLoading(false);
    }
  }

  function applyFilters() {
    let filtered = [...results];

    if (filterRating > 0) {
      filtered = filtered.filter(book => book.rating >= filterRating);
    }

    switch(sortBy) {
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.ratingsCount || 0) - (a.ratingsCount || 0));
        break;
      case 'recent':
        filtered.sort((a, b) => (b.year || 0) - (a.year || 0));
        break;
      case 'title':
        filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
        break;
      default:
        break;
    }

    setFilteredResults(filtered);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Searching books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>

            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              <span className="text-xl font-bold text-indigo-600">BookVerse</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Results for "{searchQuery}"
          </h1>
          <p className="text-gray-600">
            Found {filteredResults.length} {filteredResults.length === 1 ? 'book' : 'books'}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-gray-600" />
              <label className="text-sm font-semibold text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
                <option value="recent">Most Recent</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <label className="text-sm font-semibold text-gray-700">Min Rating:</label>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="0">All Ratings</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
                <option value="3.0">3.0+ Stars</option>
              </select>
            </div>
          </div>
        </div>

        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-16 text-center">
            <Search className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No books found</h2>
            <p className="text-gray-600 mb-6">
              Try searching with different keywords or check your spelling
            </p>
            <button
              onClick={() => setCurrentPage('home')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredResults.map((book) => (
              <div
                key={book.id}
                onClick={() => setCurrentPage('bookDetails', book.id)}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105"
              >
                <div 
                  className={`h-64 flex items-center justify-center text-white font-bold text-base p-4 text-center bg-gradient-to-br ${book.cover}`}
                  style={{ lineHeight: '1.3' }}
                >
                  <span className="drop-shadow-lg">{book.title}</span>
                </div>
                
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 text-sm">
                    {book.title}
                  </h3>
                  <p className="text-xs text-gray-600 mb-2 truncate">{book.author}</p>
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-gray-800">
                        {book.rating?.toFixed(1)}
                      </span>
                    </div>
                    {book.year && (
                      <span className="text-xs text-gray-500">
                        {Math.floor(book.year)}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500">
                    {book.ratingsCount?.toLocaleString()} ratings
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}