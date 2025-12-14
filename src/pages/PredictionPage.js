// // // // src/pages/PredictionPage.js
// // // import React, { useState } from 'react';
// // // import { Home, BookMarked, User, Sparkles, Loader2, TrendingUp, TrendingDown, LineChart } from 'lucide-react';

// // // const API_URL = 'http://127.0.0.1:8000';

// // // export default function PredictionPage({ setCurrentPage }) {
// // //   const [activeModel, setActiveModel] = useState('naive-bayes');
// // //   const [formData, setFormData] = useState({
// // //     title: '',
// // //     author: '',
// // //     year: 2020,
// // //     language_code: 'eng',
// // //     ratings_count: 1000,
// // //     review_count: 100,
// // //     rating_5_count: 500,
// // //     rating_1_count: 50,
// // //     // PCA features for polynomial regression
// // //     pc1: 0.0,
// // //     pc2: 0.0,
// // //     pc3: 0.0
// // //   });

// // //   const [prediction, setPrediction] = useState(null);
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState(null);
// // //   const [showAdvanced, setShowAdvanced] = useState(false);

// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData(prev => ({
// // //       ...prev,
// // //       [name]: name === 'title' || name === 'author' || name === 'language_code' ? value : Number(value)
// // //     }));
// // //   };

// // //   const handlePredictNB = async () => {
// // //     if (!formData.title || !formData.author) {
// // //       setError('Please fill in Title and Author fields');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     setError(null);
// // //     setPrediction(null);

// // //     try {
// // //       const response = await fetch(`${API_URL}/predict`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify(formData)
// // //       });

// // //       if (!response.ok) throw new Error('Prediction failed');
// // //       const result = await response.json();
// // //       setPrediction({ ...result, type: 'nb' });
// // //     } catch (err) {
// // //       setError(err.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handlePredictSVM = async () => {
// // //     if (!formData.author) {
// // //       setError('Please fill in Author field');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     setError(null);
// // //     setPrediction(null);

// // //     try {
// // //       const response = await fetch(`${API_URL}/predict/svm`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({
// // //           author: formData.author,
// // //           language_code: formData.language_code
// // //         })
// // //       });

// // //       if (!response.ok) throw new Error('Prediction failed');
// // //       const result = await response.json();
// // //       setPrediction({ ...result, type: 'svm' });
// // //     } catch (err) {
// // //       setError(err.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handlePredictRF = async () => {
// // //     if (!formData.author) {
// // //       setError('Please fill in Author field');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     setError(null);
// // //     setPrediction(null);

// // //     try {
// // //       const response = await fetch(`${API_URL}/predict/random-forest`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({
// // //           author: formData.author
// // //         })
// // //       });

// // //       if (!response.ok) throw new Error('Prediction failed');
// // //       const result = await response.json();
// // //       setPrediction({ ...result, type: 'rf' });
// // //     } catch (err) {
// // //       setError(err.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handlePredictPolyReg = async () => {
// // //     if (!formData.author) {
// // //       setError('Please fill in Author field');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     setError(null);
// // //     setPrediction(null);

// // //     try {
// // //       const response = await fetch(`${API_URL}/predict/polynomial`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({
// // //           author: formData.author
// // //         })
// // //       });

// // //       if (!response.ok) throw new Error('Prediction failed');
// // //       const result = await response.json();
// // //       setPrediction({ ...result, type: 'poly' });
// // //     } catch (err) {
// // //       setError(err.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const quickTest = (title, author, year) => {
// // //     setFormData({ ...formData, title, author, year });
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
// // //       {/* Navigation Bar */}
// // //       <nav className="bg-white shadow-lg sticky top-0 z-50">
// // //         <div className="max-w-6xl mx-auto px-8 py-4">
// // //           <div className="flex items-center justify-between">
// // //             <button
// // //               onClick={() => setCurrentPage('home')}
// // //               className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
// // //             >
// // //               <Home className="w-6 h-6" />
// // //               <span className="font-semibold">Home</span>
// // //             </button>
// // //             <div className="flex gap-3">
// // //               <button
// // //                 onClick={() => { setActiveModel('naive-bayes'); setPrediction(null); setError(null); }}
// // //                 className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 text-sm ${
// // //                   activeModel === 'naive-bayes'
// // //                     ? 'bg-indigo-600 text-white'
// // //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// // //                 }`}
// // //               >
// // //                 <BookMarked className="w-4 h-4" />
// // //                 Naive Bayes
// // //               </button>
// // //               <button
// // //                 onClick={() => { setActiveModel('svm'); setPrediction(null); setError(null); }}
// // //                 className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 text-sm ${
// // //                   activeModel === 'svm'
// // //                     ? 'bg-indigo-600 text-white'
// // //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// // //                 }`}
// // //               >
// // //                 <User className="w-4 h-4" />
// // //                 SVM
// // //               </button>
// // //               <button
// // //                 onClick={() => { setActiveModel('random-forest'); setPrediction(null); setError(null); }}
// // //                 className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 text-sm ${
// // //                   activeModel === 'random-forest'
// // //                     ? 'bg-indigo-600 text-white'
// // //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// // //                 }`}
// // //               >
// // //                 <Sparkles className="w-4 h-4" />
// // //                 Random Forest
// // //               </button>
// // //               <button
// // //                 onClick={() => { setActiveModel('polynomial'); setPrediction(null); setError(null); }}
// // //                 className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 text-sm ${
// // //                   activeModel === 'polynomial'
// // //                     ? 'bg-indigo-600 text-white'
// // //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// // //                 }`}
// // //               >
// // //                 <LineChart className="w-4 h-4" />
// // //                 Poly Regression
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </nav>

// // //       {/* Main Content */}
// // //       <div className="max-w-4xl mx-auto p-8">
// // //         <div className="text-center mb-12 mt-8">
// // //           <h1 className="text-4xl font-bold text-gray-800 mb-4">
// // //             {activeModel === 'naive-bayes' ? 'Title-Based Prediction (Naive Bayes)' : 
// // //              activeModel === 'svm' ? 'Author History Prediction (SVM)' : 
// // //              activeModel === 'random-forest' ? 'Title-Based Prediction (Random Forest)' :
// // //              'Sales Prediction (Polynomial Regression)'}
// // //           </h1>
// // //           <p className="text-gray-600 text-lg">
// // //             {activeModel === 'naive-bayes' 
// // //               ? 'Predict book ratings using Naive Bayes classifier'
// // //               : activeModel === 'svm'
// // //               ? 'Predict success based on author\'s historical performance'
// // //               : activeModel === 'random-forest'
// // //               ? 'Predict book ratings using Random Forest ensemble method'
// // //               : 'Predict book sales count using Polynomial Regression with PCA features'}
// // //           </p>
// // //         </div>

// // //         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
// // //           <div className="space-y-6">
// // //             {activeModel === 'naive-bayes' ? (
// // //               <>
// // //                 <div className="grid md:grid-cols-2 gap-6">
// // //                   <div>
// // //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title *</label>
// // //                     <input
// // //                       type="text"
// // //                       name="title"
// // //                       value={formData.title}
// // //                       onChange={handleInputChange}
// // //                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// // //                       placeholder="Enter book title"
// // //                     />
// // //                   </div>
// // //                   <div>
// // //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Author *</label>
// // //                     <input
// // //                       type="text"
// // //                       name="author"
// // //                       value={formData.author}
// // //                       onChange={handleInputChange}
// // //                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// // //                       placeholder="Enter author name"
// // //                     />
// // //                   </div>
// // //                 </div>

// // //                 <div>
// // //                   <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
// // //                   <input
// // //                     type="number"
// // //                     name="year"
// // //                     value={formData.year}
// // //                     onChange={handleInputChange}
// // //                     min="1800"
// // //                     max="2024"
// // //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// // //                   />
// // //                 </div>

// // //                 <div className="border-t pt-6">
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setShowAdvanced(!showAdvanced)}
// // //                     className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
// // //                   >
// // //                     {showAdvanced ? '− Hide' : '+ Show'} Advanced Settings
// // //                   </button>
// // //                 </div>

// // //                 {showAdvanced && (
// // //                   <div className="grid md:grid-cols-2 gap-6 pt-4 border-t">
// // //                     <div>
// // //                       <label className="block text-sm font-semibold text-gray-700 mb-2">Total Ratings</label>
// // //                       <input 
// // //                         type="number" 
// // //                         name="ratings_count" 
// // //                         value={formData.ratings_count} 
// // //                         onChange={handleInputChange} 
// // //                         min="0"
// // //                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
// // //                       />
// // //                     </div>
// // //                     <div>
// // //                       <label className="block text-sm font-semibold text-gray-700 mb-2">Reviews</label>
// // //                       <input 
// // //                         type="number" 
// // //                         name="review_count" 
// // //                         value={formData.review_count} 
// // //                         onChange={handleInputChange} 
// // //                         min="0"
// // //                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
// // //                       />
// // //                     </div>
// // //                     <div>
// // //                       <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
// // //                       <input 
// // //                         type="number" 
// // //                         name="rating_5_count" 
// // //                         value={formData.rating_5_count} 
// // //                         onChange={handleInputChange} 
// // //                         min="0"
// // //                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
// // //                       />
// // //                     </div>
// // //                     <div>
// // //                       <label className="block text-sm font-semibold text-gray-700 mb-2">1-Star Ratings</label>
// // //                       <input 
// // //                         type="number" 
// // //                         name="rating_1_count" 
// // //                         value={formData.rating_1_count} 
// // //                         onChange={handleInputChange} 
// // //                         min="0"
// // //                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 )}

// // //                 <button 
// // //                   onClick={handlePredictNB} 
// // //                   disabled={loading}
// // //                   className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// // //                 >
// // //                   {loading ? (
// // //                     <>
// // //                       <Loader2 className="w-5 h-5 animate-spin" />
// // //                       Predicting...
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <Sparkles className="w-5 h-5" />
// // //                       Predict with Naive Bayes
// // //                     </>
// // //                   )}
// // //                 </button>

// // //                 <div className="mt-8 pt-8 border-t">
// // //                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
// // //                   <div className="flex flex-wrap gap-2">
// // //                     {[
// // //                       { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', year: 1997 },
// // //                       { title: 'The Hunger Games', author: 'Suzanne Collins', year: 2008 },
// // //                       { title: 'Twilight', author: 'Stephenie Meyer', year: 2005 }
// // //                     ].map((book, idx) => (
// // //                       <button 
// // //                         key={idx} 
// // //                         onClick={() => quickTest(book.title, book.author, book.year)}
// // //                         className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
// // //                       >
// // //                         {book.title}
// // //                       </button>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </>
// // //             ) : activeModel === 'svm' ? (
// // //               <>
// // //                 <div>
// // //                   <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
// // //                   <input 
// // //                     type="text" 
// // //                     name="author" 
// // //                     value={formData.author} 
// // //                     onChange={handleInputChange}
// // //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// // //                     placeholder="e.g., J.K. Rowling, Stephen King" 
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label className="block text-sm font-semibold text-gray-700 mb-2">Language Code</label>
// // //                   <select 
// // //                     name="language_code" 
// // //                     value={formData.language_code} 
// // //                     onChange={handleInputChange}
// // //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// // //                   >
// // //                     <option value="eng">English (eng)</option>
// // //                     <option value="fre">French (fre)</option>
// // //                     <option value="spa">Spanish (spa)</option>
// // //                     <option value="ger">German (ger)</option>
// // //                     <option value="ara">Arabic (ara)</option>
// // //                   </select>
// // //                 </div>

// // //                 <button 
// // //                   onClick={handlePredictSVM} 
// // //                   disabled={loading}
// // //                   className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// // //                 >
// // //                   {loading ? (
// // //                     <>
// // //                       <Loader2 className="w-5 h-5 animate-spin" />
// // //                       Predicting...
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <Sparkles className="w-5 h-5" />
// // //                       Predict with SVM
// // //                     </>
// // //                   )}
// // //                 </button>

// // //                 <div className="mt-8 pt-8 border-t">
// // //                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test Authors:</p>
// // //                   <div className="flex flex-wrap gap-2">
// // //                     {['J.K. Rowling', 'Stephen King', 'Dan Brown', 'Suzanne Collins'].map((author, idx) => (
// // //                       <button 
// // //                         key={idx} 
// // //                         onClick={() => setFormData({ ...formData, author })}
// // //                         className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
// // //                       >
// // //                         {author}
// // //                       </button>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </>
// // //             ) : activeModel === 'random-forest' ? (
// // //               <>
// // //                 <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
// // //                   <p className="text-sm text-emerald-800">
// // //                     <span className="font-semibold">🌲 Random Forest Info:</span> This model uses PCA transformation based on author's book history.
// // //                     Just enter the author name below.
// // //                   </p>
// // //                 </div>

// // //                 <div>
// // //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                     Author Name *
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="author"
// // //                     value={formData.author}
// // //                     onChange={handleInputChange}
// // //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
// // //                     placeholder="e.g., J.K. Rowling, Stephen King"
// // //                   />
// // //                 </div>

// // //                 <button 
// // //                   onClick={handlePredictRF} 
// // //                   disabled={loading}
// // //                   className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// // //                 >
// // //                   {loading ? (
// // //                     <>
// // //                       <Loader2 className="w-5 h-5 animate-spin" />
// // //                       Predicting...
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <Sparkles className="w-5 h-5" />
// // //                       Predict with Random Forest
// // //                     </>
// // //                   )}
// // //                 </button>

// // //                 <div className="mt-8 pt-8 border-t">
// // //                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test Authors:</p>
// // //                   <div className="flex flex-wrap gap-2">
// // //                     {['J.K. Rowling', 'Stephen King', 'Agatha Christie', 'George R.R. Martin'].map((author, idx) => (
// // //                       <button 
// // //                         key={idx} 
// // //                         onClick={() => setFormData({ ...formData, author })}
// // //                         className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
// // //                       >
// // //                         {author}
// // //                       </button>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 {/* Polynomial Regression Form */}
// // //                 <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
// // //                   <p className="text-sm text-blue-800">
// // //                     <span className="font-semibold">📈 Polynomial Regression:</span> This model predicts the number of sales/ratings 
// // //                     using degree-3 polynomial features with PCA transformation and StandardScaler normalization.
// // //                   </p>
// // //                 </div>

// // //                 <div>
// // //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                     Author Name *
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     name="author"
// // //                     value={formData.author}
// // //                     onChange={handleInputChange}
// // //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
// // //                     placeholder="e.g., J.K. Rowling, Stephen King"
// // //                   />
// // //                 </div>

// // //                 <button 
// // //                   onClick={handlePredictPolyReg} 
// // //                   disabled={loading}
// // //                   className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// // //                 >
// // //                   {loading ? (
// // //                     <>
// // //                       <Loader2 className="w-5 h-5 animate-spin" />
// // //                       Predicting Sales...
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <LineChart className="w-5 h-5" />
// // //                       Predict Sales Count
// // //                     </>
// // //                   )}
// // //                 </button>

// // //                 <div className="mt-8 pt-8 border-t">
// // //                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test Authors:</p>
// // //                   <div className="flex flex-wrap gap-2">
// // //                     {['J.K. Rowling', 'Stephen King', 'Dan Brown', 'Agatha Christie'].map((author, idx) => (
// // //                       <button 
// // //                         key={idx} 
// // //                         onClick={() => setFormData({ ...formData, author })}
// // //                         className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
// // //                       >
// // //                         {author}
// // //                       </button>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </>
// // //             )}
// // //           </div>
// // //         </div>

// // //         {error && (
// // //           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
// // //             <p className="text-red-800 font-semibold">Error: {error}</p>
// // //             <p className="text-red-600 text-sm mt-1">
// // //               Make sure the FastAPI server is running at {API_URL}
// // //             </p>
// // //           </div>
// // //         )}

// // //         {prediction && (
// // //           <div className="bg-white rounded-2xl shadow-xl p-8">
// // //             <div className="text-center mb-6">
// // //               <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
// // //                 prediction.type === 'poly' 
// // //                   ? 'bg-gradient-to-br from-blue-500 to-cyan-600'
// // //                   : 'bg-gradient-to-br from-indigo-500 to-purple-600'
// // //               }`}>
// // //                 {prediction.type === 'poly' ? (
// // //                   <LineChart className="w-10 h-10 text-white" />
// // //                 ) : (
// // //                   (prediction.prediction && (prediction.prediction.includes('High') || prediction.prediction.includes('Success'))) ? 
// // //                     <TrendingUp className="w-10 h-10 text-white" /> : 
// // //                     <TrendingDown className="w-10 h-10 text-white" />
// // //                 )}
// // //               </div>
// // //               <h2 className="text-3xl font-bold text-gray-800 mb-2">
// // //                 {prediction.type === 'poly' 
// // //                   ? `Predicted Sales: ${prediction.predicted_sales?.toLocaleString() || 'N/A'}`
// // //                   : prediction.prediction
// // //                 }
// // //               </h2>
// // //               {prediction.type !== 'poly' && (
// // //                 <p className="text-gray-600 text-lg">
// // //                   Confidence: <span className="font-semibold">{(prediction.confidence * 100).toFixed(1)}%</span>
// // //                 </p>
// // //               )}
// // //             </div>

// // //             {prediction.type === 'nb' ? (
// // //               <>
// // //                 <div className="space-y-4">
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>High Rated Probability</span>
// // //                       <span>{(prediction.prob_high * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_high * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>Low Rated Probability</span>
// // //                       <span>{(prediction.prob_low * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-red-500 to-orange-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_low * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //                 <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Book:</span> {prediction.title}
// // //                   </p>
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Author:</span> {prediction.author}
// // //                   </p>
// // //                 </div>
// // //               </>
// // //             ) : prediction.type === 'svm' ? (
// // //               <>
// // //                 <div className="space-y-4">
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>Success Probability</span>
// // //                       <span>{(prediction.prob_success * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_success * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>Failure Probability</span>
// // //                       <span>{(prediction.prob_failure * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-red-500 to-orange-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_failure * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //                 <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-2">
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Author:</span> {prediction.author}
// // //                   </p>
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Status:</span> {prediction.status}
// // //                   </p>
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Language:</span> {prediction.language}
// // //                   </p>
// // //                 </div>
// // //               </>
// // //             ) : prediction.type === 'rf' ? (
// // //               <>
// // //                 <div className="space-y-4">
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>High Rated Probability</span>
// // //                       <span>{(prediction.prob_high * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_high * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                   <div>
// // //                     <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
// // //                       <span>Low Rated Probability</span>
// // //                       <span>{(prediction.prob_low * 100).toFixed(1)}%</span>
// // //                     </div>
// // //                     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
// // //                       <div 
// // //                         className="h-full bg-gradient-to-r from-orange-500 to-amber-600 transition-all duration-500" 
// // //                         style={{ width: `${prediction.prob_low * 100}%` }} 
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //                 <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Author:</span> {prediction.author}
// // //                   </p>
// // //                   <p className="text-sm text-gray-600">
// // //                     <span className="font-semibold">Model:</span> Random Forest (100 estimators with PCA)
// // //                   </p>
// // //                   {prediction.pca_values && (
// // //                     <p className="text-sm text-gray-600">
// // //                       <span className="font-semibold">PCA:</span> PC1={prediction.pca_values.pc1?.toFixed(2)}, PC2={prediction.pca_values.pc2?.toFixed(2)}, PC3={prediction.pca_values.pc3?.toFixed(2)}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               </>
// // //             ) : prediction.type === 'poly' ? (
// // //               <>
// // //                 {/* Polynomial Regression Results */}
// // //                 <div className="space-y-6">
// // //                   <div className="grid grid-cols-2 gap-4">
// // //                     <div className="bg-blue-50 p-4 rounded-lg">
// // //                       <p className="text-sm text-blue-600 font-semibold mb-1">Predicted Sales Count</p>
// // //                       <p className="text-2xl font-bold text-blue-900">
// // //                         {prediction.predicted_sales?.toLocaleString()}
// // //                       </p>
// // //                     </div>
// // //                     <div className="bg-purple-50 p-4 rounded-lg">
// // //                       <p className="text-sm text-purple-600 font-semibold mb-1">Model Type</p>
// // //                       <p className="text-lg font-bold text-purple-900">
// // //                         Polynomial Deg. 3
// // //                       </p>
// // //                     </div>
// // //                   </div>

// // //                   {prediction.pca_values && (
// // //                     <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
// // //                       <p className="text-sm font-semibold text-gray-700 mb-3">PCA Components Used:</p>
// // //                       <div className="grid grid-cols-3 gap-3">
// // //                         <div className="bg-white p-3 rounded-lg shadow-sm">
// // //                           <p className="text-xs text-gray-600">PC1</p>
// // //                           <p className="text-lg font-bold text-blue-700">{prediction.pca_values.pc1?.toFixed(3)}</p>
// // //                         </div>
// // //                         <div className="bg-white p-3 rounded-lg shadow-sm">
// // //                           <p className="text-xs text-gray-600">PC2</p>
// // //                           <p className="text-lg font-bold text-blue-700">{prediction.pca_values.pc2?.toFixed(3)}</p>
// // //                         </div>
// // //                         <div className="bg-white p-3 rounded-lg shadow-sm">
// // //                           <p className="text-xs text-gray-600">PC3</p>
// // //                           <p className="text-lg font-bold text-blue-700">{prediction.pca_values.pc3?.toFixed(3)}</p>
// // //                         </div>
// // //                       </div>
// // //                     </div>
// // //                   )}

// // //                   <div className="mt-6 p-4 bg-gray-50 rounded-lg">
// // //                     <p className="text-sm text-gray-600">
// // //                       <span className="font-semibold">Author:</span> {prediction.author}
// // //                     </p>
// // //                     <p className="text-sm text-gray-600">
// // //                       <span className="font-semibold">Processing:</span> PCA → Polynomial Features (degree=3) → StandardScaler
// // //                     </p>
// // //                     {prediction.model_info && (
// // //                       <p className="text-sm text-gray-600">
// // //                         <span className="font-semibold">Details:</span> {prediction.model_info}
// // //                       </p>
// // //                     )}
// // //                   </div>
// // //                 </div>
// // //               </>
// // //             ) : null}
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }
// // // // src/pages/PredictionPage.js
// // // import React, { useState } from 'react';
// // // import { Home, Sparkles, Loader2, TrendingUp, TrendingDown } from 'lucide-react';

// // // const API_URL = 'http://127.0.0.1:5000'; // Flask backend

// // // export default function PredictionPage({ setCurrentPage }) {
// // //   const [author, setAuthor] = useState('');
// // //   const [prediction, setPrediction] = useState(null);
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState(null);

// // //   const handlePredict = async () => {
// // //     if (!author.trim()) {
// // //       setError('Please enter an author name');
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     setError(null);
// // //     setPrediction(null);

// // //     try {
// // //       const response = await fetch(`${API_URL}/author`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ author: author.trim() })
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }

// // //       const result = await response.json();
      
// // //       if (result.error) {
// // //         setError(result.error);
// // //       } else {
// // //         setPrediction(result);
// // //       }
// // //     } catch (err) {
// // //       console.error('Fetch error:', err);
// // //       setError(`Connection error: ${err.message}. Make sure Flask server is running on port 5000`);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleKeyPress = (e) => {
// // //     if (e.key === 'Enter') {
// // //       handlePredict();
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
// // //       {/* Navigation Bar */}
// // //       <nav className="bg-white shadow-lg sticky top-0 z-50">
// // //         <div className="max-w-6xl mx-auto px-8 py-4">
// // //           <div className="flex items-center justify-between">
// // //             <button
// // //               onClick={() => setCurrentPage('home')}
// // //               className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition"
// // //             >
// // //               <Home className="w-6 h-6" />
// // //               <span className="font-semibold">Home</span>
// // //             </button>
// // //             <div className="flex items-center gap-3">
// // //               <Sparkles className="w-8 h-8 text-emerald-600" />
// // //               <span className="text-2xl font-bold text-gray-800">Book Success Prediction</span>
// // //             </div>
// // //             <div className="w-20"></div>
// // //           </div>
// // //         </div>
// // //       </nav>

// // //       {/* Main Content */}
// // //       <div className="max-w-4xl mx-auto p-8">
// // //         <div className="text-center mb-12 mt-8">
// // //           <h1 className="text-4xl font-bold text-gray-800 mb-4">
// // //             Random Forest Prediction
// // //           </h1>
// // //           <p className="text-gray-600 text-lg">
// // //             Predict book success based on author's history using Random Forest with PCA
// // //           </p>
// // //         </div>

// // //         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
// // //           <div className="space-y-6">
// // //             {/* Info Box */}
// // //             <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
// // //               <p className="text-sm text-emerald-800">
// // //                 <span className="font-semibold">🌲 Random Forest Info:</span> This model analyzes the author's book history,
// // //                 applies PCA transformation (3 components: PC1, PC2, PC3), and predicts if their books will be successful (average rating ≥ 4.0).
// // //               </p>
// // //             </div>

// // //             {/* Author Input */}
// // //             <div>
// // //               <label className="block text-sm font-semibold text-gray-700 mb-2">
// // //                 Author Name *
// // //               </label>
// // //               <input
// // //                 type="text"
// // //                 value={author}
// // //                 onChange={(e) => setAuthor(e.target.value)}
// // //                 onKeyPress={handleKeyPress}
// // //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
// // //                 placeholder="e.g., J.K. Rowling, Stephen King"
// // //               />
// // //             </div>

// // //             {/* Predict Button */}
// // //             <button 
// // //               onClick={handlePredict} 
// // //               disabled={loading}
// // //               className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// // //             >
// // //               {loading ? (
// // //                 <>
// // //                   <Loader2 className="w-5 h-5 animate-spin" />
// // //                   Analyzing...
// // //                 </>
// // //               ) : (
// // //                 <>
// // //                   <Sparkles className="w-5 h-5" />
// // //                   Predict Success
// // //                 </>
// // //               )}
// // //             </button>

// // //             {/* Quick Test */}
// // //             <div className="mt-8 pt-8 border-t">
// // //               <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test Authors:</p>
// // //               <div className="flex flex-wrap gap-2">
// // //                 {['J.K. Rowling', 'Stephen King', 'Agatha Christie', 'George R.R. Martin', 'Dan Brown', 'Suzanne Collins'].map((name, idx) => (
// // //                   <button 
// // //                     key={idx} 
// // //                     onClick={() => setAuthor(name)}
// // //                     className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
// // //                   >
// // //                     {name}
// // //                   </button>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Error Message */}
// // //         {error && (
// // //           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
// // //             <p className="text-red-800 font-semibold">❌ {error}</p>
// // //             <div className="text-red-600 text-sm mt-2 space-y-1">
// // //               <p>Troubleshooting:</p>
// // //               <ul className="list-disc list-inside ml-2">
// // //                 <li>Check that Flask server is running: <code className="bg-red-100 px-1 rounded">python app.py</code></li>
// // //                 <li>Verify Flask is on port 5000: <code className="bg-red-100 px-1 rounded">http://127.0.0.1:5000</code></li>
// // //                 <li>Ensure Flask-CORS is installed: <code className="bg-red-100 px-1 rounded">pip install flask-cors</code></li>
// // //                 <li>Check author name spelling matches your dataset</li>
// // //               </ul>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* Prediction Result */}
// // //         {prediction && (
// // //           <div className="bg-white rounded-2xl shadow-xl p-8">
// // //             <div className="text-center mb-6">
// // //               <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
// // //                 {prediction.success_pred === 1 ? 
// // //                   <TrendingUp className="w-10 h-10 text-white" /> : 
// // //                   <TrendingDown className="w-10 h-10 text-white" />
// // //                 }
// // //               </div>
// // //               <h2 className="text-3xl font-bold text-gray-800 mb-2">
// // //                 {prediction.success_label}
// // //               </h2>
// // //               <p className="text-gray-600 text-lg">
// // //                 {prediction.success_pred === 1 
// // //                   ? '✅ Books will likely be successful (rating ≥ 4.0)' 
// // //                   : '⚠️ Books may not be highly rated (rating < 4.0)'}
// // //               </p>
// // //             </div>

// // //             <div className="space-y-4">
// // //               <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
// // //                 <div className="flex items-center justify-between mb-4">
// // //                   <span className="text-lg font-semibold text-gray-800">Success Probability</span>
// // //                   <span className="text-2xl font-bold text-emerald-600">
// // //                     {prediction.success_pred === 1 ? '≥ 50%' : '< 50%'}
// // //                   </span>
// // //                 </div>
// // //                 <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
// // //                   <div 
// // //                     className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" 
// // //                     style={{ width: prediction.success_pred === 1 ? '75%' : '25%' }} 
// // //                   />
// // //                 </div>
// // //                 <p className="text-xs text-gray-600 mt-2">
// // //                   Based on average prediction across all author's books
// // //                 </p>
// // //               </div>
// // //             </div>

// // //             <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-2">
// // //               <p className="text-sm text-gray-600">
// // //                 <span className="font-semibold">Author:</span> {prediction.author}
// // //               </p>
// // //               <p className="text-sm text-gray-600">
// // //                 <span className="font-semibold">Model:</span> Random Forest Classifier (100 estimators)
// // //               </p>
// // //               <p className="text-sm text-gray-600">
// // //                 <span className="font-semibold">Features:</span> PCA transformation (3 principal components)
// // //               </p>
// // //               <p className="text-sm text-gray-600">
// // //                 <span className="font-semibold">Threshold:</span> Average Rating ≥ 4.0
// // //               </p>
// // //               <p className="text-sm text-gray-600">
// // //                 <span className="font-semibold">Prediction Logic:</span> If mean(predictions) ≥ 0.5 → Success
// // //               </p>
// // //             </div>

// // //             {/* Additional Info */}
// // //             <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
// // //               <p className="text-xs text-blue-800">
// // //                 <span className="font-semibold">ℹ️ How it works:</span> The model analyzes all books by this author in the dataset,
// // //                 transforms them using PCA (PC1, PC2, PC3), runs predictions through Random Forest, 
// // //                 and averages the results to give a final verdict.
// // //               </p>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }
// // import React, { useState } from 'react';
// // import { Home, Sparkles, Loader2, TrendingUp, TrendingDown, BookOpen, User, Clock, Star } from 'lucide-react';

// // const API_URL = 'http://127.0.0.1:5000';

// // export default function PredictionPage({ setCurrentPage }) {
// //   const [activeTab, setActiveTab] = useState('rf');
  
// //   // Random Forest State
// //   const [rfAuthor, setRfAuthor] = useState('');
// //   const [rfPrediction, setRfPrediction] = useState(null);
// //   const [rfLoading, setRfLoading] = useState(false);
// //   const [rfError, setRfError] = useState(null);

// //   // SVM State
// //   const [svmData, setSvmData] = useState({
// //     ratings_count: 1000,
// //     work_text_reviews_count: 100,
// //     ratings_1: 10,
// //     ratings_2: 20,
// //     ratings_3: 100,
// //     ratings_4: 300,
// //     ratings_5: 570,
// //     books_count: 5,
// //     original_publication_year: 2020
// //   });
// //   const [svmPrediction, setSvmPrediction] = useState(null);
// //   const [svmLoading, setSvmLoading] = useState(false);
// //   const [svmError, setSvmError] = useState(null);

// //   // Decision Tree State
// //   const [dtData, setDtData] = useState({
// //     ratings_count: 5000,
// //     work_text_reviews_count: 500,
// //     average_rating: 4.2,
// //     ratings_5: 2500,
// //     ratings_4: 1500,
// //     ratings_3: 700,
// //     ratings_2: 200,
// //     ratings_1: 100,
// //     books_count: 10,
// //     original_publication_year: 2015
// //   });
// //   const [dtPrediction, setDtPrediction] = useState(null);
// //   const [dtLoading, setDtLoading] = useState(false);
// //   const [dtError, setDtError] = useState(null);

// //   // Naive Bayes State
// //   const [nbData, setNbData] = useState({
// //     title: 'The Great Adventure',
// //     authors: 'John Smith',
// //     original_title: 'The Great Adventure',
// //     ratings_count: 5000,
// //     work_text_reviews_count: 500,
// //     books_count: 5,
// //     ratings_1: 100,
// //     ratings_2: 200,
// //     ratings_3: 700,
// //     ratings_4: 1500,
// //     ratings_5: 2500,
// //     original_publication_year: 2020
// //   });
// //   const [nbPrediction, setNbPrediction] = useState(null);
// //   const [nbLoading, setNbLoading] = useState(false);
// //   const [nbError, setNbError] = useState(null);

// //   // Random Forest Handler
// //   const handleRfPredict = async () => {
// //     if (!rfAuthor.trim()) {
// //       setRfError('Please enter an author name');
// //       return;
// //     }

// //     setRfLoading(true);
// //     setRfError(null);
// //     setRfPrediction(null);

// //     try {
// //       const response = await fetch(`${API_URL}/author`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ author: rfAuthor.trim() })
// //       });

// //       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
// //       const result = await response.json();
      
// //       if (result.error) {
// //         setRfError(result.error);
// //       } else {
// //         setRfPrediction(result);
// //       }
// //     } catch (err) {
// //       setRfError(`Connection error: ${err.message}`);
// //     } finally {
// //       setRfLoading(false);
// //     }
// //   };

// //   // SVM Handler
// //   const handleSvmPredict = async () => {
// //     setSvmLoading(true);
// //     setSvmError(null);
// //     setSvmPrediction(null);

// //     try {
// //       const response = await fetch(`${API_URL}/predict_success_svm`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(svmData)
// //       });

// //       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
// //       const result = await response.json();
// //       setSvmPrediction(result);
// //     } catch (err) {
// //       setSvmError(`Connection error: ${err.message}`);
// //     } finally {
// //       setSvmLoading(false);
// //     }
// //   };

// //   // Decision Tree Handler
// //   const handleDtPredict = async () => {
// //     setDtLoading(true);
// //     setDtError(null);
// //     setDtPrediction(null);

// //     try {
// //       const response = await fetch(`${API_URL}/predict_long_term`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(dtData)
// //       });

// //       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
// //       const result = await response.json();
// //       setDtPrediction(result);
// //     } catch (err) {
// //       setDtError(`Connection error: ${err.message}`);
// //     } finally {
// //       setDtLoading(false);
// //     }
// //   };

// //   // Naive Bayes Handler
// //   const handleNbPredict = async () => {
// //     setNbLoading(true);
// //     setNbError(null);
// //     setNbPrediction(null);

// //     try {
// //       const response = await fetch(`${API_URL}/predict_high_rated_nb`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(nbData)
// //       });

// //       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
// //       const result = await response.json();
// //       setNbPrediction(result);
// //     } catch (err) {
// //       setNbError(`Connection error: ${err.message}`);
// //     } finally {
// //       setNbLoading(false);
// //     }
// //   };

// //   const tabs = [
// //     { id: 'rf', name: 'Random Forest', icon: User },
// //     { id: 'svm', name: 'SVM', icon: TrendingUp },
// //     { id: 'dt', name: 'Decision Tree', icon: Clock },
// //     { id: 'nb', name: 'Naive Bayes', icon: Star }
// //   ];

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
// //       {/* Navigation */}
// //       <nav className="bg-white shadow-lg sticky top-0 z-50">
// //         <div className="max-w-6xl mx-auto px-8 py-4">
// //           <div className="flex items-center justify-between">
// //             <button
// //               onClick={() => setCurrentPage('home')}
// //               className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition"
// //             >
// //               <Home className="w-6 h-6" />
// //               <span className="font-semibold">Home</span>
// //             </button>
// //             <div className="flex items-center gap-3">
// //               <Sparkles className="w-8 h-8 text-emerald-600" />
// //               <span className="text-2xl font-bold text-gray-800">ML Predictions</span>
// //             </div>
// //             <div className="w-20"></div>
// //           </div>
// //         </div>
// //       </nav>

// //       <div className="max-w-6xl mx-auto p-8">
// //         <div className="text-center mb-8 mt-4">
// //           <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Success Prediction Models</h1>
// //           <p className="text-gray-600 text-lg">Compare different ML algorithms for book success prediction</p>
// //         </div>

// //         {/* Tabs */}
// //         <div className="flex gap-2 mb-8 overflow-x-auto">
// //           {tabs.map((tab) => {
// //             const Icon = tab.icon;
// //             return (
// //               <button
// //                 key={tab.id}
// //                 onClick={() => setActiveTab(tab.id)}
// //                 className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
// //                   activeTab === tab.id
// //                     ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
// //                     : 'bg-white text-gray-700 hover:bg-gray-50'
// //                 }`}
// //               >
// //                 <Icon className="w-5 h-5" />
// //                 {tab.name}
// //               </button>
// //             );
// //           })}
// //         </div>

// //         {/* Random Forest Tab */}
// //         {activeTab === 'rf' && (
// //           <div className="space-y-8">
// //             <div className="bg-white rounded-2xl shadow-xl p-8">
// //               <div className="space-y-6">
// //                 <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
// //                   <p className="text-sm text-emerald-800">
// //                     <span className="font-semibold">🌲 Random Forest:</span> Predicts success based on author's history with PCA transformation
// //                   </p>
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
// //                   <input
// //                     type="text"
// //                     value={rfAuthor}
// //                     onChange={(e) => setRfAuthor(e.target.value)}
// //                     onKeyPress={(e) => e.key === 'Enter' && handleRfPredict()}
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
// //                     placeholder="e.g., J.K. Rowling, Stephen King"
// //                   />
// //                 </div>

// //                 <button 
// //                   onClick={handleRfPredict} 
// //                   disabled={rfLoading}
// //                   className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
// //                 >
// //                   {rfLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict</>}
// //                 </button>

// //                 <div className="pt-4 border-t">
// //                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
// //                   <div className="flex flex-wrap gap-2">
// //                     {['J.K. Rowling', 'Stephen King', 'Agatha Christie'].map((name) => (
// //                       <button key={name} onClick={() => setRfAuthor(name)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">{name}</button>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>

// //             {rfError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {rfError}</p></div>}
            
// //             {rfPrediction && (
// //               <div className="bg-white rounded-2xl shadow-xl p-8">
// //                 <div className="text-center mb-6">
// //                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
// //                     {rfPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
// //                   </div>
// //                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{rfPrediction.success_label}</h2>
// //                   <p className="text-gray-600">{rfPrediction.success_pred === 1 ? '✅ Likely successful' : '⚠️ May not be highly rated'}</p>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* SVM Tab */}
// //         {activeTab === 'svm' && (
// //           <div className="space-y-8">
// //             <div className="bg-white rounded-2xl shadow-xl p-8">
// //               <div className="space-y-6">
// //                 <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
// //                   <p className="text-sm text-blue-800">
// //                     <span className="font-semibold">🎯 SVM:</span> Support Vector Machine with PCA for binary success classification
// //                   </p>
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
// //                     <input type="number" value={svmData.ratings_count} onChange={(e) => setSvmData({...svmData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Text Reviews</label>
// //                     <input type="number" value={svmData.work_text_reviews_count} onChange={(e) => setSvmData({...svmData, work_text_reviews_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
// //                     <input type="number" value={svmData.ratings_5} onChange={(e) => setSvmData({...svmData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
// //                     <input type="number" value={svmData.ratings_4} onChange={(e) => setSvmData({...svmData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
// //                     <input type="number" value={svmData.books_count} onChange={(e) => setSvmData({...svmData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
// //                     <input type="number" value={svmData.original_publication_year} onChange={(e) => setSvmData({...svmData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
// //                   </div>
// //                 </div>

// //                 <button onClick={handleSvmPredict} disabled={svmLoading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
// //                   {svmLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict with SVM</>}
// //                 </button>
// //               </div>
// //             </div>

// //             {svmError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {svmError}</p></div>}
            
// //             {svmPrediction && (
// //               <div className="bg-white rounded-2xl shadow-xl p-8">
// //                 <div className="text-center mb-6">
// //                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4">
// //                     {svmPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
// //                   </div>
// //                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{svmPrediction.success_label}</h2>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* Decision Tree Tab */}
// //         {activeTab === 'dt' && (
// //           <div className="space-y-8">
// //             <div className="bg-white rounded-2xl shadow-xl p-8">
// //               <div className="space-y-6">
// //                 <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
// //                   <p className="text-sm text-purple-800">
// //                     <span className="font-semibold">🌳 Decision Tree:</span> Predicts long-term popularity based on rating patterns
// //                   </p>
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
// //                     <input type="number" value={dtData.ratings_count} onChange={(e) => setDtData({...dtData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Average Rating</label>
// //                     <input type="number" step="0.1" value={dtData.average_rating} onChange={(e) => setDtData({...dtData, average_rating: parseFloat(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
// //                     <input type="number" value={dtData.ratings_5} onChange={(e) => setDtData({...dtData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
// //                     <input type="number" value={dtData.ratings_4} onChange={(e) => setDtData({...dtData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
// //                     <input type="number" value={dtData.books_count} onChange={(e) => setDtData({...dtData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
// //                     <input type="number" value={dtData.original_publication_year} onChange={(e) => setDtData({...dtData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
// //                   </div>
// //                 </div>

// //                 <button onClick={handleDtPredict} disabled={dtLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
// //                   {dtLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Clock className="w-5 h-5" />Predict Long-Term</>}
// //                 </button>
// //               </div>
// //             </div>

// //             {dtError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {dtError}</p></div>}
            
// //             {dtPrediction && (
// //               <div className="bg-white rounded-2xl shadow-xl p-8">
// //                 <div className="text-center mb-6">
// //                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mb-4">
// //                     {dtPrediction.is_long_term_popular === 1 ? <Clock className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
// //                   </div>
// //                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{dtPrediction.label}</h2>
// //                   <p className="text-gray-600">{dtPrediction.is_long_term_popular === 1 ? '✅ Long-term popularity expected' : '⚠️ Short-term popularity'}</p>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* Naive Bayes Tab */}
// //         {activeTab === 'nb' && (
// //           <div className="space-y-8">
// //             <div className="bg-white rounded-2xl shadow-xl p-8">
// //               <div className="space-y-6">
// //                 <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
// //                   <p className="text-sm text-orange-800">
// //                     <span className="font-semibold">📊 Naive Bayes:</span> Text + numerical features for high rating prediction
// //                   </p>
// //                 </div>

// //                 <div className="grid grid-cols-1 gap-4">
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
// //                     <input type="text" value={nbData.title} onChange={(e) => setNbData({...nbData, title: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Author(s)</label>
// //                     <input type="text" value={nbData.authors} onChange={(e) => setNbData({...nbData, authors: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
// //                     <input type="number" value={nbData.ratings_count} onChange={(e) => setNbData({...nbData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
// //                     <input type="number" value={nbData.ratings_5} onChange={(e) => setNbData({...nbData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
// //                     <input type="number" value={nbData.books_count} onChange={(e) => setNbData({...nbData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
// //                     <input type="number" value={nbData.original_publication_year} onChange={(e) => setNbData({...nbData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
// //                   </div>
// //                 </div>

// //                 <button onClick={handleNbPredict} disabled={nbLoading} className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
// //                   {nbLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Star className="w-5 h-5" />Predict Rating</>}
// //                 </button>
// //               </div>
// //             </div>

// //             {nbError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {nbError}</p></div>}
            
// //             {nbPrediction && (
// //               <div className="bg-white rounded-2xl shadow-xl p-8">
// //                 <div className="text-center mb-6">
// //                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 mb-4">
// //                     {nbPrediction.high_rated_pred === 1 ? <Star className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
// //                   </div>
// //                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{nbPrediction.high_rated_label}</h2>
// //                   <p className="text-gray-600 text-lg">Probability: {(nbPrediction.probability_high_rated * 100).toFixed(1)}%</p>
// //                 </div>
// //                 <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mt-4">
// //                   <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-500" style={{ width: `${nbPrediction.probability_high_rated * 100}%` }} />
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useState } from 'react';
// import { Home, Sparkles, Loader2, TrendingUp, TrendingDown, BookOpen, User, Clock, Star } from 'lucide-react';

// const API_URL = 'http://127.0.0.1:5000';

// export default function PredictionPage({ setCurrentPage }) {
//   const [activeTab, setActiveTab] = useState('rf');
  
//   // Random Forest State
//   const [rfAuthor, setRfAuthor] = useState('');
//   const [rfPrediction, setRfPrediction] = useState(null);
//   const [rfLoading, setRfLoading] = useState(false);
//   const [rfError, setRfError] = useState(null);

//   // SVM State
//   const [svmData, setSvmData] = useState({
//     ratings_count: 1000,
//     work_text_reviews_count: 100,
//     ratings_1: 10,
//     ratings_2: 20,
//     ratings_3: 100,
//     ratings_4: 300,
//     ratings_5: 570,
//     books_count: 5,
//     original_publication_year: 2020
//   });
//   const [svmPrediction, setSvmPrediction] = useState(null);
//   const [svmLoading, setSvmLoading] = useState(false);
//   const [svmError, setSvmError] = useState(null);

//   // Decision Tree State
//   const [dtData, setDtData] = useState({
//     ratings_count: 5000,
//     work_text_reviews_count: 500,
//     average_rating: 4.2,
//     ratings_5: 2500,
//     ratings_4: 1500,
//     ratings_3: 700,
//     ratings_2: 200,
//     ratings_1: 100,
//     books_count: 10,
//     original_publication_year: 2015
//   });
//   const [dtPrediction, setDtPrediction] = useState(null);
//   const [dtLoading, setDtLoading] = useState(false);
//   const [dtError, setDtError] = useState(null);

//   // Naive Bayes State
//   const [nbData, setNbData] = useState({
//     title: 'The Great Adventure',
//     authors: 'John Smith',
//     original_title: 'The Great Adventure',
//     ratings_count: 5000,
//     work_text_reviews_count: 500,
//     books_count: 5,
//     ratings_1: 100,
//     ratings_2: 200,
//     ratings_3: 700,
//     ratings_4: 1500,
//     ratings_5: 2500,
//     original_publication_year: 2020
//   });
//   const [nbPrediction, setNbPrediction] = useState(null);
//   const [nbLoading, setNbLoading] = useState(false);
//   const [nbError, setNbError] = useState(null);

//   // Random Forest Handler
//   const handleRfPredict = async () => {
//     if (!rfAuthor.trim()) {
//       setRfError('Please enter an author name');
//       return;
//     }

//     setRfLoading(true);
//     setRfError(null);
//     setRfPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/author`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ author: rfAuthor.trim() })
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
      
//       if (result.error) {
//         setRfError(result.error);
//       } else {
//         setRfPrediction(result);
//       }
//     } catch (err) {
//       setRfError(`Connection error: ${err.message}`);
//     } finally {
//       setRfLoading(false);
//     }
//   };

//   // SVM Handler
//   const handleSvmPredict = async () => {
//     setSvmLoading(true);
//     setSvmError(null);
//     setSvmPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_success_svm`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(svmData)
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
//       setSvmPrediction(result);
//     } catch (err) {
//       setSvmError(`Connection error: ${err.message}`);
//     } finally {
//       setSvmLoading(false);
//     }
//   };

//   // Decision Tree Handler
//   const handleDtPredict = async () => {
//     setDtLoading(true);
//     setDtError(null);
//     setDtPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_long_term`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(dtData)
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
//       setDtPrediction(result);
//     } catch (err) {
//       setDtError(`Connection error: ${err.message}`);
//     } finally {
//       setDtLoading(false);
//     }
//   };

//   // Naive Bayes Handler
//   const handleNbPredict = async () => {
//     setNbLoading(true);
//     setNbError(null);
//     setNbPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_high_rated_nb`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(nbData)
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
//       setNbPrediction(result);
//     } catch (err) {
//       setNbError(`Connection error: ${err.message}`);
//     } finally {
//       setNbLoading(false);
//     }
//   };

//   const tabs = [
//     { id: 'rf', name: 'Random Forest', icon: User },
//     { id: 'svm', name: 'SVM', icon: TrendingUp },
//     { id: 'dt', name: 'Decision Tree', icon: Clock },
//     { id: 'nb', name: 'Naive Bayes', icon: Star }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
//       {/* Navigation */}
//       <nav className="bg-white shadow-lg sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto px-8 py-4">
//           <div className="flex items-center justify-between">
//             <button
//               onClick={() => setCurrentPage('home')}
//               className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition"
//             >
//               <Home className="w-6 h-6" />
//               <span className="font-semibold">Home</span>
//             </button>
//             <div className="flex items-center gap-3">
//               <Sparkles className="w-8 h-8 text-emerald-600" />
//               <span className="text-2xl font-bold text-gray-800">ML Predictions</span>
//             </div>
//             <div className="w-20"></div>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-6xl mx-auto p-8">
//         <div className="text-center mb-8 mt-4">
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Success Prediction Models</h1>
//           <p className="text-gray-600 text-lg">Compare different ML algorithms for book success prediction</p>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-2 mb-8 overflow-x-auto">
//           {tabs.map((tab) => {
//             const Icon = tab.icon;
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
//                   activeTab === tab.id
//                     ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
//                     : 'bg-white text-gray-700 hover:bg-gray-50'
//                 }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 {tab.name}
//               </button>
//             );
//           })}
//         </div>

//         {/* Random Forest Tab */}
//         {activeTab === 'rf' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
//                   <p className="text-sm text-emerald-800">
//                     <span className="font-semibold">🌲 Random Forest:</span> Predicts success based on author's history with PCA transformation
//                   </p>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
//                   <input
//                     type="text"
//                     value={rfAuthor}
//                     onChange={(e) => setRfAuthor(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleRfPredict()}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
//                     placeholder="e.g., J.K. Rowling, Stephen King"
//                   />
//                 </div>

//                 <button 
//                   onClick={handleRfPredict} 
//                   disabled={rfLoading}
//                   className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
//                 >
//                   {rfLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict</>}
//                 </button>

//                 <div className="pt-4 border-t">
//                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
//                   <div className="flex flex-wrap gap-2">
//                     {['J.K. Rowling', 'Stephen King', 'Agatha Christie'].map((name) => (
//                       <button key={name} onClick={() => setRfAuthor(name)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">{name}</button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {rfError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {rfError}</p></div>}
            
//             {rfPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
//                     {rfPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{rfPrediction.success_label}</h2>
//                   <p className="text-gray-600 text-lg">{rfPrediction.success_pred === 1 ? '✅ Books will likely be successful (rating ≥ 4.0)' : '⚠️ Books may not be highly rated (rating < 4.0)'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Success Probability</span>
//                       <span className="text-2xl font-bold text-emerald-600">{rfPrediction.success_pred === 1 ? '≥ 50%' : '< 50%'}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style={{ width: rfPrediction.success_pred === 1 ? '75%' : '25%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Based on average prediction across all author's books</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Author</p>
//                       <p className="font-semibold text-gray-800">{rfPrediction.author}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Model</p>
//                       <p className="font-semibold text-gray-800">Random Forest</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Features</p>
//                       <p className="font-semibold text-gray-800">PCA (3 components)</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Threshold</p>
//                       <p className="font-semibold text-gray-800">Rating ≥ 4.0</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//                     <p className="text-sm text-blue-800">
//                       <span className="font-semibold">ℹ️ How it works:</span> The model analyzes all books by this author, 
//                       applies PCA transformation (PC1, PC2, PC3), runs predictions through Random Forest (100 estimators), 
//                       and averages results. If mean ≥ 0.5, it predicts success.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* SVM Tab */}
//         {activeTab === 'svm' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//                   <p className="text-sm text-blue-800">
//                     <span className="font-semibold">🎯 SVM:</span> Support Vector Machine with PCA for binary success classification
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
//                     <input type="number" value={svmData.ratings_count} onChange={(e) => setSvmData({...svmData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Text Reviews</label>
//                     <input type="number" value={svmData.work_text_reviews_count} onChange={(e) => setSvmData({...svmData, work_text_reviews_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
//                     <input type="number" value={svmData.ratings_5} onChange={(e) => setSvmData({...svmData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
//                     <input type="number" value={svmData.ratings_4} onChange={(e) => setSvmData({...svmData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
//                     <input type="number" value={svmData.books_count} onChange={(e) => setSvmData({...svmData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
//                     <input type="number" value={svmData.original_publication_year} onChange={(e) => setSvmData({...svmData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
//                   </div>
//                 </div>

//                 <button onClick={handleSvmPredict} disabled={svmLoading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
//                   {svmLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict with SVM</>}
//                 </button>
//               </div>
//             </div>

//             {svmError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {svmError}</p></div>}
            
//             {svmPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4">
//                     {svmPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{svmPrediction.success_label}</h2>
//                   <p className="text-gray-600 text-lg">{svmPrediction.success_pred === 1 ? '✅ Book will likely be successful' : '⚠️ Book may not be highly rated'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">SVM Classification</span>
//                       <span className="text-2xl font-bold text-blue-600">{svmPrediction.success_pred === 1 ? 'SUCCESS' : 'NOT SUCCESS'}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500" style={{ width: svmPrediction.success_pred === 1 ? '80%' : '20%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Binary classification using Support Vector Machine</p>
//                   </div>

//                   <div className="grid grid-cols-3 gap-3">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Ratings Count</p>
//                       <p className="font-semibold text-gray-800">{svmData.ratings_count.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">5-Star Ratings</p>
//                       <p className="font-semibold text-gray-800">{svmData.ratings_5.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Books Count</p>
//                       <p className="font-semibold text-gray-800">{svmData.books_count}</p>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-blue-50 rounded-lg">
//                       <p className="text-xs text-blue-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Support Vector Machine</p>
//                     </div>
//                     <div className="p-4 bg-blue-50 rounded-lg">
//                       <p className="text-xs text-blue-600 mb-1">Feature Engineering</p>
//                       <p className="font-semibold text-gray-800">Scaler + PCA</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
//                     <p className="text-sm text-indigo-800">
//                       <span className="font-semibold">🎯 SVM Workflow:</span> Features are standardized using StandardScaler, 
//                       then dimensionality is reduced with PCA. The SVM classifier uses these transformed features to find 
//                       the optimal hyperplane for binary classification.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Decision Tree Tab */}
//         {activeTab === 'dt' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
//                   <p className="text-sm text-purple-800">
//                     <span className="font-semibold">🌳 Decision Tree:</span> Predicts long-term popularity based on rating patterns
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
//                     <input type="number" value={dtData.ratings_count} onChange={(e) => setDtData({...dtData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Average Rating</label>
//                     <input type="number" step="0.1" value={dtData.average_rating} onChange={(e) => setDtData({...dtData, average_rating: parseFloat(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
//                     <input type="number" value={dtData.ratings_5} onChange={(e) => setDtData({...dtData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
//                     <input type="number" value={dtData.ratings_4} onChange={(e) => setDtData({...dtData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
//                     <input type="number" value={dtData.books_count} onChange={(e) => setDtData({...dtData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
//                     <input type="number" value={dtData.original_publication_year} onChange={(e) => setDtData({...dtData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                 </div>

//                 <button onClick={handleDtPredict} disabled={dtLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
//                   {dtLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Clock className="w-5 h-5" />Predict Long-Term</>}
//                 </button>
//               </div>
//             </div>

//             {dtError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {dtError}</p></div>}
            
//             {dtPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mb-4">
//                     {dtPrediction.is_long_term_popular === 1 ? <Clock className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{dtPrediction.label}</h2>
//                   <p className="text-gray-600 text-lg">{dtPrediction.is_long_term_popular === 1 ? '✅ Book will have lasting popularity' : '⚠️ Book may have short-term appeal only'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Long-Term Popularity</span>
//                       <span className="text-2xl font-bold text-purple-600">{dtPrediction.is_long_term_popular === 1 ? 'YES' : 'NO'}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-purple-500 to-pink-600 transition-all duration-500" style={{ width: dtPrediction.is_long_term_popular === 1 ? '85%' : '15%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Predicted using Decision Tree analysis of rating patterns</p>
//                   </div>

//                   <div className="grid grid-cols-3 gap-3">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Average Rating</p>
//                       <p className="font-semibold text-gray-800 flex items-center gap-1">
//                         <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
//                         {dtData.average_rating}
//                       </p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Total Ratings</p>
//                       <p className="font-semibold text-gray-800">{dtData.ratings_count.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">5-Star %</p>
//                       <p className="font-semibold text-gray-800">{((dtData.ratings_5 / dtData.ratings_count) * 100).toFixed(1)}%</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
//                     <p className="text-sm font-semibold text-gray-700 mb-2">Rating Distribution</p>
//                     <div className="space-y-2">
//                       {[
//                         { stars: 5, count: dtData.ratings_5, color: 'bg-green-500' },
//                         { stars: 4, count: dtData.ratings_4, color: 'bg-blue-500' },
//                         { stars: 3, count: dtData.ratings_3, color: 'bg-yellow-500' },
//                         { stars: 2, count: dtData.ratings_2, color: 'bg-orange-500' },
//                         { stars: 1, count: dtData.ratings_1, color: 'bg-red-500' }
//                       ].map(({ stars, count, color }) => {
//                         const percentage = (count / dtData.ratings_count) * 100;
//                         return (
//                           <div key={stars} className="flex items-center gap-2">
//                             <span className="text-xs text-gray-600 w-12">{stars} ⭐</span>
//                             <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
//                               <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${percentage}%` }} />
//                             </div>
//                             <span className="text-xs text-gray-600 w-12 text-right">{percentage.toFixed(0)}%</span>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-purple-50 rounded-lg">
//                       <p className="text-xs text-purple-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Decision Tree</p>
//                     </div>
//                     <div className="p-4 bg-purple-50 rounded-lg">
//                       <p className="text-xs text-purple-600 mb-1">Prediction Type</p>
//                       <p className="font-semibold text-gray-800">Long-Term Popularity</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
//                     <p className="text-sm text-pink-800">
//                       <span className="font-semibold">🌳 Decision Tree Logic:</span> The model creates decision rules based on 
//                       rating patterns, publication year, and engagement metrics. It splits data hierarchically to classify 
//                       books as having long-term vs short-term popularity.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Naive Bayes Tab */}
//         {activeTab === 'nb' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
//                   <p className="text-sm text-orange-800">
//                     <span className="font-semibold">📊 Naive Bayes:</span> Text + numerical features for high rating prediction
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
//                     <input type="text" value={nbData.title} onChange={(e) => setNbData({...nbData, title: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Author(s)</label>
//                     <input type="text" value={nbData.authors} onChange={(e) => setNbData({...nbData, authors: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
//                     <input type="number" value={nbData.ratings_count} onChange={(e) => setNbData({...nbData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_5} onChange={(e) => setNbData({...nbData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
//                     <input type="number" value={nbData.books_count} onChange={(e) => setNbData({...nbData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
//                     <input type="number" value={nbData.original_publication_year} onChange={(e) => setNbData({...nbData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                 </div>

//                 <button onClick={handleNbPredict} disabled={nbLoading} className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
//                   {nbLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Star className="w-5 h-5" />Predict Rating</>}
//                 </button>
//               </div>
//             </div>

//             {nbError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {nbError}</p></div>}
            
//             {nbPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 mb-4">
//                     {nbPrediction.high_rated_pred === 1 ? <Star className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{nbPrediction.high_rated_label}</h2>
//                   <p className="text-gray-600 text-lg">{nbPrediction.high_rated_pred === 1 ? '✅ Book will likely receive high ratings' : '⚠️ Book may receive moderate ratings'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Confidence Score</span>
//                       <span className="text-2xl font-bold text-orange-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-500" style={{ width: `${nbPrediction.probability_high_rated * 100}%` }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Probability of receiving high ratings (≥ 4.0)</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Book Title</p>
//                       <p className="font-semibold text-gray-800 truncate">{nbData.title}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Author(s)</p>
//                       <p className="font-semibold text-gray-800 truncate">{nbData.authors}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Expected Ratings</p>
//                       <p className="font-semibold text-gray-800">{nbData.ratings_count.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">5-Star %</p>
//                       <p className="font-semibold text-gray-800">{((nbData.ratings_5 / nbData.ratings_count) * 100).toFixed(1)}%</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
//                     <p className="text-sm font-semibold text-gray-700 mb-3">Prediction Confidence Breakdown</p>
//                     <div className="space-y-2">
//                       <div className="flex items-center justify-between">
//                         <span className="text-sm text-gray-600">High Rated (≥ 4.0)</span>
//                         <span className="font-semibold text-green-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
//                       </div>
//                       <div className="flex items-center justify-between">
//                         <span className="text-sm text-gray-600">Low/Moderate Rated (&lt; 4.0)</span>
//                         <span className="font-semibold text-red-600">{((1 - nbPrediction.probability_high_rated) * 100).toFixed(1)}%</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-orange-50 rounded-lg">
//                       <p className="text-xs text-orange-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Naive Bayes</p>
//                     </div>
//                     <div className="p-4 bg-orange-50 rounded-lg">
//                       <p className="text-xs text-orange-600 mb-1">Features Used</p>
//                       <p className="font-semibold text-gray-800">Text + Numerical</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
//                     <p className="text-sm text-red-800">
//                       <span className="font-semibold">📊 Naive Bayes Approach:</span> This model combines text features 
//                       (title, author) using TF-IDF vectorization with numerical features (ratings, reviews, publication year). 
//                       It applies probabilistic classification to predict if a book will be highly rated.
//                     </p>
//                   </div>

//                   <div className="p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
//                     <p className="text-xs font-semibold text-gray-700 mb-2">Key Insights:</p>
//                     <ul className="text-xs text-gray-700 space-y-1">
//                       <li>• Rating ratio: {((nbData.ratings_5 / nbData.ratings_count) * 100).toFixed(0)}% are 5-star</li>
//                       <li>• Review engagement: {((nbData.work_text_reviews_count / nbData.ratings_count) * 100).toFixed(1)}% wrote reviews</li>
//                       <li>• Years since publication: {2024 - nbData.original_publication_year} years</li>
//                       <li>• Books by author: {nbData.books_count} titles</li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// import React, { useState } from 'react';
// import { Home, Sparkles, Loader2, TrendingUp, TrendingDown, BookOpen, User, Clock, Star } from 'lucide-react';

// const API_URL = 'http://127.0.0.1:5000';

// export default function PredictionPage({ setCurrentPage }) {
//   const [activeTab, setActiveTab] = useState('rf');
  
//   // Random Forest State
//   const [rfAuthor, setRfAuthor] = useState('');
//   const [rfPrediction, setRfPrediction] = useState(null);
//   const [rfLoading, setRfLoading] = useState(false);
//   const [rfError, setRfError] = useState(null);

//   // SVM State (for author prediction)
//   const [svmAuthor, setSvmAuthor] = useState('');
//   const [svmLanguage, setSvmLanguage] = useState('eng');
//   const [svmPrediction, setSvmPrediction] = useState(null);
//   const [svmLoading, setSvmLoading] = useState(false);
//   const [svmError, setSvmError] = useState(null);

//   // Decision Tree State
//   const [dtData, setDtData] = useState({
//     ratings_count: 5000,
//     work_text_reviews_count: 500,
//     average_rating: 4.2,
//     ratings_5: 2500,
//     ratings_4: 1500,
//     ratings_3: 700,
//     ratings_2: 200,
//     ratings_1: 100,
//     books_count: 10,
//     original_publication_year: 2015
//   });
//   const [dtPrediction, setDtPrediction] = useState(null);
//   const [dtLoading, setDtLoading] = useState(false);
//   const [dtError, setDtError] = useState(null);

//   // Naive Bayes State
//   const [nbData, setNbData] = useState({
//     title: 'The Great Adventure',
//     authors: 'John Smith',
//     original_title: 'The Great Adventure',
//     ratings_count: 5000,
//     work_text_reviews_count: 500,
//     books_count: 5,
//     ratings_1: 100,
//     ratings_2: 200,
//     ratings_3: 700,
//     ratings_4: 1500,
//     ratings_5: 2500,
//     original_publication_year: 2020
//   });
//   const [nbPrediction, setNbPrediction] = useState(null);
//   const [nbLoading, setNbLoading] = useState(false);
//   const [nbError, setNbError] = useState(null);

//   // Random Forest Handler
//   const handleRfPredict = async () => {
//     if (!rfAuthor.trim()) {
//       setRfError('Please enter an author name');
//       return;
//     }

//     setRfLoading(true);
//     setRfError(null);
//     setRfPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/author`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ author: rfAuthor.trim(), model: 'rf' })
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
      
//       if (result.error) {
//         setRfError(result.error);
//       } else {
//         setRfPrediction(result);
//       }
//     } catch (err) {
//       setRfError(`Connection error: ${err.message}`);
//     } finally {
//       setRfLoading(false);
//     }
//   };

//   // SVM Handler (for author with language)
//   const handleSvmPredict = async () => {
//     if (!svmAuthor.trim()) {
//       setSvmError('Please enter an author name');
//       return;
//     }

//     setSvmLoading(true);
//     setSvmError(null);
//     setSvmPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_success_svm`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ 
//           author: svmAuthor.trim(),
//           language_code: svmLanguage
//         })
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
      
//       if (result.error) {
//         setSvmError(result.error);
//       } else {
//         setSvmPrediction(result);
//       }
//     } catch (err) {
//       setSvmError(`Connection error: ${err.message}`);
//     } finally {
//       setSvmLoading(false);
//     }
//   };

//   // Decision Tree Handler
//   const handleDtPredict = async () => {
//     setDtLoading(true);
//     setDtError(null);
//     setDtPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_long_term`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(dtData)
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
//       setDtPrediction(result);
//     } catch (err) {
//       setDtError(`Connection error: ${err.message}`);
//     } finally {
//       setDtLoading(false);
//     }
//   };

//   // Naive Bayes Handler
//   const handleNbPredict = async () => {
//     setNbLoading(true);
//     setNbError(null);
//     setNbPrediction(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_high_rated_nb`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(nbData)
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const result = await response.json();
//       setNbPrediction(result);
//     } catch (err) {
//       setNbError(`Connection error: ${err.message}`);
//     } finally {
//       setNbLoading(false);
//     }
//   };

//   const tabs = [
//     { id: 'rf', name: 'Random Forest', icon: User },
//     { id: 'svm', name: 'SVM', icon: TrendingUp },
//     { id: 'dt', name: 'Decision Tree', icon: Clock },
//     { id: 'nb', name: 'Naive Bayes', icon: Star }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
//       {/* Navigation */}
//       <nav className="bg-white shadow-lg sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto px-8 py-4">
//           <div className="flex items-center justify-between">
//             <button
//               onClick={() => setCurrentPage('home')}
//               className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition"
//             >
//               <Home className="w-6 h-6" />
//               <span className="font-semibold">Home</span>
//             </button>
//             <div className="flex items-center gap-3">
//               <Sparkles className="w-8 h-8 text-emerald-600" />
//               <span className="text-2xl font-bold text-gray-800">ML Predictions</span>
//             </div>
//             <div className="w-20"></div>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-6xl mx-auto p-8">
//         <div className="text-center mb-8 mt-4">
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Success Prediction Models</h1>
//           <p className="text-gray-600 text-lg">Compare different ML algorithms for book success prediction</p>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-2 mb-8 overflow-x-auto">
//           {tabs.map((tab) => {
//             const Icon = tab.icon;
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
//                   activeTab === tab.id
//                     ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
//                     : 'bg-white text-gray-700 hover:bg-gray-50'
//                 }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 {tab.name}
//               </button>
//             );
//           })}
//         </div>

//         {/* Random Forest Tab */}
//         {activeTab === 'rf' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
//                   <p className="text-sm text-emerald-800">
//                     <span className="font-semibold">🌲 Random Forest:</span> Predicts success based on author's history with 3-component PCA transformation
//                   </p>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
//                   <input
//                     type="text"
//                     value={rfAuthor}
//                     onChange={(e) => setRfAuthor(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleRfPredict()}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
//                     placeholder="e.g., J.K. Rowling, Stephen King"
//                   />
//                 </div>

//                 <button 
//                   onClick={handleRfPredict} 
//                   disabled={rfLoading}
//                   className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
//                 >
//                   {rfLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict</>}
//                 </button>

//                 <div className="pt-4 border-t">
//                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
//                   <div className="flex flex-wrap gap-2">
//                     {['J.K. Rowling', 'Stephen King', 'Agatha Christie'].map((name) => (
//                       <button key={name} onClick={() => setRfAuthor(name)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">{name}</button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {rfError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {rfError}</p></div>}
            
//             {rfPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
//                     {rfPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{rfPrediction.success_label}</h2>
//                   <p className="text-gray-600 text-lg">{rfPrediction.success_pred === 1 ? '✅ Books will likely be successful (rating ≥ 4.0)' : '⚠️ Books may not be highly rated (rating < 4.0)'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Success Probability</span>
//                       <span className="text-2xl font-bold text-emerald-600">{rfPrediction.success_pred === 1 ? '≥ 50%' : '< 50%'}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style={{ width: rfPrediction.success_pred === 1 ? '75%' : '25%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Based on average prediction across all author's books</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Author</p>
//                       <p className="font-semibold text-gray-800">{rfPrediction.author}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Model</p>
//                       <p className="font-semibold text-gray-800">{rfPrediction.model}</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//                     <p className="text-sm text-blue-800">
//                       <span className="font-semibold">ℹ️ How it works:</span> The model analyzes all books by this author, 
//                       applies PCA transformation (3 components), runs predictions through Random Forest, 
//                       and averages results. If mean ≥ 0.5, it predicts success.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* SVM Tab */}
//         {activeTab === 'svm' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//                   <p className="text-sm text-blue-800">
//                     <span className="font-semibold">🎯 SVM:</span> Predicts new book success based on author history and language with 95% PCA variance
//                   </p>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
//                   <input
//                     type="text"
//                     value={svmAuthor}
//                     onChange={(e) => setSvmAuthor(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleSvmPredict()}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                     placeholder="e.g., J.K. Rowling, Stephen King"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Language Code</label>
//                   <select
//                     value={svmLanguage}
//                     onChange={(e) => setSvmLanguage(e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="eng">English (eng)</option>
//                     <option value="spa">Spanish (spa)</option>
//                     <option value="fre">French (fre)</option>
//                     <option value="ger">German (ger)</option>
//                     <option value="ita">Italian (ita)</option>
//                   </select>
//                 </div>

//                 <button 
//                   onClick={handleSvmPredict} 
//                   disabled={svmLoading}
//                   className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
//                 >
//                   {svmLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict with SVM</>}
//                 </button>

//                 <div className="pt-4 border-t">
//                   <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
//                   <div className="flex flex-wrap gap-2">
//                     {['J.K. Rowling', 'Stephen King', 'Dan Brown'].map((name) => (
//                       <button key={name} onClick={() => setSvmAuthor(name)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">{name}</button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {svmError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {svmError}</p></div>}
            
//             {svmPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4">
//                     {svmPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{svmPrediction.success_label}</h2>
//                   <p className="text-gray-600 text-lg">{svmPrediction.success_pred === 1 ? '✅ New book will likely be successful' : '⚠️ New book may not be highly rated'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">SVM Decision Score</span>
//                       <span className="text-2xl font-bold text-blue-600">{svmPrediction.svm_score?.toFixed(3)}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500" style={{ width: svmPrediction.success_pred === 1 ? '80%' : '20%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Classification based on author history and language code</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Author</p>
//                       <p className="font-semibold text-gray-800">{svmPrediction.author}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Language</p>
//                       <p className="font-semibold text-gray-800">{svmPrediction.language || 'Default'}</p>
//                     </div>
//                     <div className="p-4 bg-blue-50 rounded-lg">
//                       <p className="text-xs text-blue-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Support Vector Machine</p>
//                     </div>
//                     <div className="p-4 bg-blue-50 rounded-lg">
//                       <p className="text-xs text-blue-600 mb-1">Feature Engineering</p>
//                       <p className="font-semibold text-gray-800">PCA (95% variance)</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
//                     <p className="text-sm text-indigo-800">
//                       <span className="font-semibold">🎯 SVM Workflow:</span> Uses author's historical data (books count, 
//                       average rating, review count) and language code. Features are standardized, transformed with PCA (95% variance), 
//                       then classified by SVM. For unknown authors, uses global averages.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Decision Tree Tab */}
//         {activeTab === 'dt' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
//                   <p className="text-sm text-purple-800">
//                     <span className="font-semibold">🌳 Decision Tree:</span> Predicts long-term popularity based on rating patterns and engagement
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
//                     <input type="number" value={dtData.ratings_count} onChange={(e) => setDtData({...dtData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Average Rating</label>
//                     <input type="number" step="0.1" value={dtData.average_rating} onChange={(e) => setDtData({...dtData, average_rating: parseFloat(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
//                     <input type="number" value={dtData.ratings_5} onChange={(e) => setDtData({...dtData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
//                     <input type="number" value={dtData.ratings_4} onChange={(e) => setDtData({...dtData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">3-Star Ratings</label>
//                     <input type="number" value={dtData.ratings_3} onChange={(e) => setDtData({...dtData, ratings_3: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Text Reviews</label>
//                     <input type="number" value={dtData.work_text_reviews_count} onChange={(e) => setDtData({...dtData, work_text_reviews_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
//                     <input type="number" value={dtData.books_count} onChange={(e) => setDtData({...dtData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
//                     <input type="number" value={dtData.original_publication_year} onChange={(e) => setDtData({...dtData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
//                   </div>
//                 </div>

//                 <button onClick={handleDtPredict} disabled={dtLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
//                   {dtLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Clock className="w-5 h-5" />Predict Long-Term</>}
//                 </button>
//               </div>
//             </div>

//             {dtError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {dtError}</p></div>}
            
//             {dtPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mb-4">
//                     {dtPrediction.is_long_term_popular === 1 ? <Clock className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{dtPrediction.label}</h2>
//                   <p className="text-gray-600 text-lg">{dtPrediction.is_long_term_popular === 1 ? '✅ Book will have lasting popularity' : '⚠️ Book may have short-term appeal only'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Long-Term Popularity</span>
//                       <span className="text-2xl font-bold text-purple-600">{dtPrediction.is_long_term_popular === 1 ? 'YES' : 'NO'}</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-purple-500 to-pink-600 transition-all duration-500" style={{ width: dtPrediction.is_long_term_popular === 1 ? '85%' : '15%' }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Predicted using Decision Tree analysis of rating patterns</p>
//                   </div>

//                   <div className="grid grid-cols-3 gap-3">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Average Rating</p>
//                       <p className="font-semibold text-gray-800 flex items-center gap-1">
//                         <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
//                         {dtData.average_rating}
//                       </p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Total Ratings</p>
//                       <p className="font-semibold text-gray-800">{dtData.ratings_count.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">5-Star %</p>
//                       <p className="font-semibold text-gray-800">{((dtData.ratings_5 / dtData.ratings_count) * 100).toFixed(1)}%</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
//                     <p className="text-sm font-semibold text-gray-700 mb-2">Rating Distribution</p>
//                     <div className="space-y-2">
//                       {[
//                         { stars: 5, count: dtData.ratings_5, color: 'bg-green-500' },
//                         { stars: 4, count: dtData.ratings_4, color: 'bg-blue-500' },
//                         { stars: 3, count: dtData.ratings_3, color: 'bg-yellow-500' },
//                         { stars: 2, count: dtData.ratings_2, color: 'bg-orange-500' },
//                         { stars: 1, count: dtData.ratings_1, color: 'bg-red-500' }
//                       ].map(({ stars, count, color }) => {
//                         const percentage = (count / dtData.ratings_count) * 100;
//                         return (
//                           <div key={stars} className="flex items-center gap-2">
//                             <span className="text-xs text-gray-600 w-12">{stars} ⭐</span>
//                             <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
//                               <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${percentage}%` }} />
//                             </div>
//                             <span className="text-xs text-gray-600 w-12 text-right">{percentage.toFixed(0)}%</span>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-purple-50 rounded-lg">
//                       <p className="text-xs text-purple-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Decision Tree</p>
//                     </div>
//                     <div className="p-4 bg-purple-50 rounded-lg">
//                       <p className="text-xs text-purple-600 mb-1">Prediction Type</p>
//                       <p className="font-semibold text-gray-800">Long-Term Popularity</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
//                     <p className="text-sm text-pink-800">
//                       <span className="font-semibold">🌳 Decision Tree Logic:</span> The model creates decision rules based on 
//                       rating patterns, publication year, and engagement metrics. It splits data hierarchically to classify 
//                       books as having long-term vs short-term popularity.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Naive Bayes Tab */}
//         {activeTab === 'nb' && (
//           <div className="space-y-8">
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
//                   <p className="text-sm text-orange-800">
//                     <span className="font-semibold">📊 Naive Bayes:</span> Text + numerical features for high rating prediction (TF-IDF + engineered features)
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
//                     <input type="text" value={nbData.title} onChange={(e) => setNbData({...nbData, title: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="e.g., The Great Adventure" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Author(s)</label>
//                     <input type="text" value={nbData.authors} onChange={(e) => setNbData({...nbData, authors: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="e.g., John Smith" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Original Title</label>
//                     <input type="text" value={nbData.original_title} onChange={(e) => setNbData({...nbData, original_title: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="e.g., The Great Adventure" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
//                     <input type="number" value={nbData.ratings_count} onChange={(e) => setNbData({...nbData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Text Reviews</label>
//                     <input type="number" value={nbData.work_text_reviews_count} onChange={(e) => setNbData({...nbData, work_text_reviews_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_5} onChange={(e) => setNbData({...nbData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_4} onChange={(e) => setNbData({...nbData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">3-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_3} onChange={(e) => setNbData({...nbData, ratings_3: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">2-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_2} onChange={(e) => setNbData({...nbData, ratings_2: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">1-Star Ratings</label>
//                     <input type="number" value={nbData.ratings_1} onChange={(e) => setNbData({...nbData, ratings_1: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
//                     <input type="number" value={nbData.books_count} onChange={(e) => setNbData({...nbData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
//                     <input type="number" value={nbData.original_publication_year} onChange={(e) => setNbData({...nbData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" />
//                   </div>
//                 </div>

//                 <button onClick={handleNbPredict} disabled={nbLoading} className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
//                   {nbLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Star className="w-5 h-5" />Predict Rating</>}
//                 </button>
//               </div>
//             </div>

//             {nbError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {nbError}</p></div>}
            
//             {nbPrediction && (
//               <div className="bg-white rounded-2xl shadow-xl p-8">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 mb-4">
//                     {nbPrediction.high_rated_pred === 1 ? <Star className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">{nbPrediction.high_rated_label}</h2>
//                   <p className="text-gray-600 text-lg">{nbPrediction.high_rated_pred === 1 ? '✅ Book will likely receive high ratings (≥ 4.0)' : '⚠️ Book may receive moderate ratings (< 4.0)'}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
//                     <div className="flex items-center justify-between mb-4">
//                       <span className="text-lg font-semibold text-gray-800">Confidence Score</span>
//                       <span className="text-2xl font-bold text-orange-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//                       <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-500" style={{ width: `${nbPrediction.probability_high_rated * 100}%` }} />
//                     </div>
//                     <p className="text-xs text-gray-600 mt-2">Probability of receiving high ratings (≥ 4.0)</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3">
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Book Title</p>
//                       <p className="font-semibold text-gray-800 truncate">{nbData.title}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Author(s)</p>
//                       <p className="font-semibold text-gray-800 truncate">{nbData.authors}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">Expected Ratings</p>
//                       <p className="font-semibold text-gray-800">{nbData.ratings_count.toLocaleString()}</p>
//                     </div>
//                     <div className="p-4 bg-gray-50 rounded-lg">
//                       <p className="text-xs text-gray-500 mb-1">5-Star %</p>
//                       <p className="font-semibold text-gray-800">{((nbData.ratings_5 / nbData.ratings_count) * 100).toFixed(1)}%</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
//                     <p className="text-sm font-semibold text-gray-700 mb-3">Prediction Confidence Breakdown</p>
//                     <div className="space-y-2">
//                       <div className="flex items-center justify-between">
//                         <span className="text-sm text-gray-600">High Rated (≥ 4.0)</span>
//                         <span className="font-semibold text-green-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
//                       </div>
//                       <div className="flex items-center justify-between">
//                         <span className="text-sm text-gray-600">Low/Moderate Rated (&lt; 4.0)</span>
//                         <span className="font-semibold text-red-600">{((1 - nbPrediction.probability_high_rated) * 100).toFixed(1)}%</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 bg-orange-50 rounded-lg">
//                       <p className="text-xs text-orange-600 mb-1">Algorithm</p>
//                       <p className="font-semibold text-gray-800">Naive Bayes</p>
//                     </div>
//                     <div className="p-4 bg-orange-50 rounded-lg">
//                       <p className="text-xs text-orange-600 mb-1">Features Used</p>
//                       <p className="font-semibold text-gray-800">Text + Numerical</p>
//                     </div>
//                   </div>

//                   <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
//                     <p className="text-sm text-red-800">
//                       <span className="font-semibold">📊 Naive Bayes Approach:</span> This model combines text features 
//                       (title, author, original title) using TF-IDF vectorization with numerical features (ratings, reviews, 
//                       publication year, engineered ratios). It applies probabilistic classification to predict if a book will be highly rated.
//                     </p>
//                   </div>

//                   <div className="p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
//                     <p className="text-xs font-semibold text-gray-700 mb-2">Key Insights:</p>
//                     <ul className="text-xs text-gray-700 space-y-1">
//                       <li>• 5-Star ratio: {((nbData.ratings_5 / nbData.ratings_count) * 100).toFixed(0)}%</li>
//                       <li>• Review engagement: {((nbData.work_text_reviews_count / nbData.ratings_count) * 100).toFixed(1)}%</li>
//                       <li>• Years since publication: {2024 - nbData.original_publication_year} years</li>
//                       <li>• Books by author: {nbData.books_count} titles</li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import { Home, Sparkles, Loader2, TrendingUp, TrendingDown, BookOpen, User, Clock, Star } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';

export default function PredictionPage({ setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('rf');
  
  // Random Forest State
  const [rfAuthor, setRfAuthor] = useState('');
  const [rfPrediction, setRfPrediction] = useState(null);
  const [rfLoading, setRfLoading] = useState(false);
  const [rfError, setRfError] = useState(null);

  

  // Decision Tree State
  const [dtData, setDtData] = useState({
    ratings_count: 5000,
    work_text_reviews_count: 500,
    average_rating: 4.2,
    ratings_5: 2500,
    ratings_4: 1500,
    ratings_3: 700,
    ratings_2: 200,
    ratings_1: 100,
    books_count: 10,
    original_publication_year: 2015
  });
  const [dtPrediction, setDtPrediction] = useState(null);
  const [dtLoading, setDtLoading] = useState(false);
  const [dtError, setDtError] = useState(null);

  // Naive Bayes State - UPDATED to only text fields
  const [nbData, setNbData] = useState({
    title: 'The Great Adventure',
    authors: 'John Smith',
    original_title: 'The Great Adventure'
  });
  const [nbPrediction, setNbPrediction] = useState(null);
  const [nbLoading, setNbLoading] = useState(false);
  const [nbError, setNbError] = useState(null);

  // Random Forest Handler
  const handleRfPredict = async () => {
    if (!rfAuthor.trim()) {
      setRfError('Please enter an author name');
      return;
    }

    setRfLoading(true);
    setRfError(null);
    setRfPrediction(null);

    try {
      const response = await fetch(`${API_URL}/author`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author: rfAuthor.trim(), model: 'rf' })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      
      if (result.error) {
        setRfError(result.error);
      } else {
        setRfPrediction(result);
      }
    } catch (err) {
      setRfError(`Connection error: ${err.message}`);
    } finally {
      setRfLoading(false);
    }
  };

  
  // Decision Tree Handler
  const handleDtPredict = async () => {
    setDtLoading(true);
    setDtError(null);
    setDtPrediction(null);

    try {
      const response = await fetch(`${API_URL}/predict_long_term`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dtData)
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      setDtPrediction(result);
    } catch (err) {
      setDtError(`Connection error: ${err.message}`);
    } finally {
      setDtLoading(false);
    }
  };

  // Naive Bayes Handler - UPDATED
  const handleNbPredict = async () => {
    if (!nbData.title.trim() || !nbData.authors.trim()) {
      setNbError('Please enter both title and author');
      return;
    }

    setNbLoading(true);
    setNbError(null);
    setNbPrediction(null);

    try {
      const response = await fetch(`${API_URL}/predict_high_rated_nb`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: nbData.title.trim(),
          authors: nbData.authors.trim(),
          original_title: nbData.original_title.trim() || nbData.title.trim()
        })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      setNbPrediction(result);
    } catch (err) {
      setNbError(`Connection error: ${err.message}`);
    } finally {
      setNbLoading(false);
    }
  };

  const tabs = [
    { id: 'rf', name: 'Random Forest', icon: User },
    { id: 'dt', name: 'Decision Tree', icon: Clock },
    { id: 'nb', name: 'Naive Bayes', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition"
            >
              <Home className="w-6 h-6" />
              <span className="font-semibold">Home</span>
            </button>
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-800">ML Predictions</span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="text-center mb-8 mt-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Success Prediction Models</h1>
          <p className="text-gray-600 text-lg">Compare different ML algorithms for book success prediction</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Random Forest Tab */}
        {activeTab === 'rf' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="space-y-6">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-sm text-emerald-800">
                    <span className="font-semibold">🌲 Random Forest:</span> Predicts success based on author's history with 3-component PCA transformation
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Author Name *</label>
                  <input
                    type="text"
                    value={rfAuthor}
                    onChange={(e) => setRfAuthor(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleRfPredict()}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g., J.K. Rowling, Stephen King"
                  />
                </div>

                <button 
                  onClick={handleRfPredict} 
                  disabled={rfLoading}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
                >
                  {rfLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5" />Predict</>}
                </button>

                <div className="pt-4 border-t">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
                  <div className="flex flex-wrap gap-2">
                    {['J.K. Rowling', 'Stephen King', 'Agatha Christie'].map((name) => (
                      <button key={name} onClick={() => setRfAuthor(name)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">{name}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {rfError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {rfError}</p></div>}
            
            {rfPrediction && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
                    {rfPrediction.success_pred === 1 ? <TrendingUp className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{rfPrediction.success_label}</h2>
                  <p className="text-gray-600 text-lg">{rfPrediction.success_pred === 1 ? '✅ Books will likely be successful (rating ≥ 4.0)' : '⚠️ Books may not be highly rated (rating < 4.0)'}</p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-gray-800">Success Probability</span>
                      <span className="text-2xl font-bold text-emerald-600">{rfPrediction.success_pred === 1 ? '≥ 50%' : '< 50%'}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style={{ width: rfPrediction.success_pred === 1 ? '75%' : '25%' }} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Based on average prediction across all author's books</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Author</p>
                      <p className="font-semibold text-gray-800">{rfPrediction.author}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Model</p>
                      <p className="font-semibold text-gray-800">{rfPrediction.model}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <span className="font-semibold">ℹ️ How it works:</span> The model analyzes all books by this author, 
                      applies PCA transformation (3 components), runs predictions through Random Forest, 
                      and averages results. If mean ≥ 0.5, it predicts success.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

       
        {/* Decision Tree Tab */}
        {activeTab === 'dt' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="space-y-6">
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-sm text-purple-800">
                    <span className="font-semibold">🌳 Decision Tree:</span> Predicts long-term popularity based on rating patterns and engagement
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ratings Count</label>
                    <input type="number" value={dtData.ratings_count} onChange={(e) => setDtData({...dtData, ratings_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Average Rating</label>
                    <input type="number" step="0.1" value={dtData.average_rating} onChange={(e) => setDtData({...dtData, average_rating: parseFloat(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">5-Star Ratings</label>
                    <input type="number" value={dtData.ratings_5} onChange={(e) => setDtData({...dtData, ratings_5: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">4-Star Ratings</label>
                    <input type="number" value={dtData.ratings_4} onChange={(e) => setDtData({...dtData, ratings_4: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">3-Star Ratings</label>
                    <input type="number" value={dtData.ratings_3} onChange={(e) => setDtData({...dtData, ratings_3: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Text Reviews</label>
                    <input type="number" value={dtData.work_text_reviews_count} onChange={(e) => setDtData({...dtData, work_text_reviews_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Books Count</label>
                    <input type="number" value={dtData.books_count} onChange={(e) => setDtData({...dtData, books_count: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Publication Year</label>
                    <input type="number" value={dtData.original_publication_year} onChange={(e) => setDtData({...dtData, original_publication_year: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" />
                  </div>
                </div>

                <button onClick={handleDtPredict} disabled={dtLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2">
                  {dtLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Clock className="w-5 h-5" />Predict Long-Term</>}
                </button>
              </div>
            </div>

            {dtError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {dtError}</p></div>}
            
            {dtPrediction && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mb-4">
                    {dtPrediction.is_long_term_popular === 1 ? <Clock className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{dtPrediction.label}</h2>
                  <p className="text-gray-600 text-lg">{dtPrediction.is_long_term_popular === 1 ? '✅ Book will have lasting popularity' : '⚠️ Book may have short-term appeal only'}</p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-gray-800">Long-Term Popularity</span>
                      <span className="text-2xl font-bold text-purple-600">{dtPrediction.is_long_term_popular === 1 ? 'YES' : 'NO'}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-600 transition-all duration-500" style={{ width: dtPrediction.is_long_term_popular === 1 ? '85%' : '15%' }} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Predicted using Decision Tree analysis of rating patterns</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Average Rating</p>
                      <p className="font-semibold text-gray-800 flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {dtData.average_rating}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Total Ratings</p>
                      <p className="font-semibold text-gray-800">{dtData.ratings_count.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">5-Star %</p>
                      <p className="font-semibold text-gray-800">{((dtData.ratings_5 / dtData.ratings_count) * 100).toFixed(1)}%</p>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Rating Distribution</p>
                    <div className="space-y-2">
                      {[
                        { stars: 5, count: dtData.ratings_5, color: 'bg-green-500' },
                        { stars: 4, count: dtData.ratings_4, color: 'bg-blue-500' },
                        { stars: 3, count: dtData.ratings_3, color: 'bg-yellow-500' },
                        { stars: 2, count: dtData.ratings_2, color: 'bg-orange-500' },
                        { stars: 1, count: dtData.ratings_1, color: 'bg-red-500' }
                      ].map(({ stars, count, color }) => {
                        const percentage = (count / dtData.ratings_count) * 100;
                        return (
                          <div key={stars} className="flex items-center gap-2">
                            <span className="text-xs text-gray-600 w-12">{stars} ⭐</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${percentage}%` }} />
                            </div>
                            <span className="text-xs text-gray-600 w-12 text-right">{percentage.toFixed(0)}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-xs text-purple-600 mb-1">Algorithm</p>
                      <p className="font-semibold text-gray-800">Decision Tree</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-xs text-purple-600 mb-1">Prediction Type</p>
                      <p className="font-semibold text-gray-800">Long-Term Popularity</p>
                    </div>
                  </div>

                  <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                    <p className="text-sm text-pink-800">
                      <span className="font-semibold">🌳 Decision Tree Logic:</span> The model creates decision rules based on 
                      rating patterns, publication year, and engagement metrics. It splits data hierarchically to classify 
                      books as having long-term vs short-term popularity.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Naive Bayes Tab - COMPLETELY UPDATED */}
        {activeTab === 'nb' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="space-y-6">
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <span className="font-semibold">📊 Naive Bayes:</span> Text-based high rating prediction using TF-IDF on title and author information
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title *</label>
                    <input 
                      type="text" 
                      value={nbData.title} 
                      onChange={(e) => setNbData({...nbData, title: e.target.value})} 
                      onKeyPress={(e) => e.key === 'Enter' && handleNbPredict()}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" 
                      placeholder="e.g., Harry Potter and the Sorcerer's Stone" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Author(s) *</label>
                    <input 
                      type="text" 
                      value={nbData.authors} 
                      onChange={(e) => setNbData({...nbData, authors: e.target.value})} 
                      onKeyPress={(e) => e.key === 'Enter' && handleNbPredict()}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" 
                      placeholder="e.g., J.K. Rowling" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Original Title</label>
                    <input 
                      type="text" 
                      value={nbData.original_title} 
                      onChange={(e) => setNbData({...nbData, original_title: e.target.value})} 
                      onKeyPress={(e) => e.key === 'Enter' && handleNbPredict()}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" 
                      placeholder="e.g., Harry Potter and the Philosopher's Stone" 
                    />
                    <p className="text-xs text-gray-500 mt-1">Leave empty if same as title</p>
                  </div>
                </div>

                <button 
                  onClick={handleNbPredict} 
                  disabled={nbLoading} 
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
                >
                  {nbLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</> : <><Star className="w-5 h-5" />Predict Rating</>}
                </button>

                <div className="pt-4 border-t">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Quick Test:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', original: 'Harry Potter and the Philosopher\'s Stone' },
                      { title: 'The Hobbit', author: 'J.R.R. Tolkien', original: 'The Hobbit' },
                      { title: 'To Kill a Mockingbird', author: 'Harper Lee', original: 'To Kill a Mockingbird' }
                    ].map((book, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setNbData({ title: book.title, authors: book.author, original_title: book.original })} 
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm"
                      >
                        {book.title.length > 25 ? book.title.substring(0, 25) + '...' : book.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {nbError && <div className="bg-red-50 border border-red-200 rounded-lg p-4"><p className="text-red-800 font-semibold">❌ {nbError}</p></div>}
            
            {nbPrediction && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 mb-4">
                    {nbPrediction.high_rated_pred === 1 ? <Star className="w-10 h-10 text-white" /> : <TrendingDown className="w-10 h-10 text-white" />}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{nbPrediction.high_rated_label}</h2>
                  <p className="text-gray-600 text-lg">{nbPrediction.high_rated_pred === 1 ? '✅ Book will likely receive high ratings (≥ 4.0)' : '⚠️ Book may receive moderate ratings (< 4.0)'}</p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-gray-800">Confidence Score</span>
                      <span className="text-2xl font-bold text-orange-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-500" style={{ width: `${nbPrediction.probability_high_rated * 100}%` }} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Probability of receiving high ratings (≥ 4.0)</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Book Title</p>
                      <p className="font-semibold text-gray-800 truncate">{nbData.title}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Author(s)</p>
                      <p className="font-semibold text-gray-800 truncate">{nbData.authors}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg col-span-2">
                      <p className="text-xs text-gray-500 mb-1">Original Title</p>
                      <p className="font-semibold text-gray-800 truncate">{nbData.original_title || 'Same as title'}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <p className="text-sm font-semibold text-gray-700 mb-3">Prediction Confidence Breakdown</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">High Rated (≥ 4.0)</span>
                        <span className="font-semibold text-green-600">{(nbPrediction.probability_high_rated * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Low/Moderate Rated (&lt; 4.0)</span>
                        <span className="font-semibold text-red-600">{((1 - nbPrediction.probability_high_rated) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-xs text-orange-600 mb-1">Algorithm</p>
                      <p className="font-semibold text-gray-800">Naive Bayes</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-xs text-orange-600 mb-1">Features Used</p>
                      <p className="font-semibold text-gray-800">Text (TF-IDF)</p>
                    </div>
                  </div>

                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      <span className="font-semibold">📊 Naive Bayes Approach:</span> This text-based model uses TF-IDF 
                      vectorization on the combined title, author, and original title fields. It applies Naive Bayes 
                      probabilistic classification to predict if a book will receive high ratings (≥ 4.0) based purely 
                      on textual patterns learned from the training data.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}