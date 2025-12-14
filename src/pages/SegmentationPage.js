// // // src/pages/SegmentationPage.js
// // import React, { useState } from 'react';
// // import { Home, BarChart3, Sparkles, Loader2, Users } from 'lucide-react';

// // const API_URL = 'http://127.0.0.1:8000';

// // export default function SegmentationPage({ setCurrentPage }) {
// //   const [formData, setFormData] = useState({
// //     avg_rating: 3.5,
// //     rating_std: 0.5,
// //     n_books_rated: 20,
// //     weighted_pref_cat0: 0.4,
// //     weighted_pref_cat1: 0.3,
// //     weighted_pref_cat2: 0.3,
// //     avg_rating_cat0: 3.5,
// //     avg_rating_cat1: 3.5,
// //     avg_rating_cat2: 3.5,
// //     diversity_score: 0.5,
// //     preference_strength: 0.5,
// //     // Additional 3 features to reach 14 total
// //     engagement_level: 0.5,
// //     rating_frequency: 0.5,
// //     category_focus: 0.5
// //   });

// //   const [segment, setSegment] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData(prev => ({
// //       ...prev,
// //       [name]: parseFloat(value)
// //     }));
// //   };

// //   const handlePredict = async () => {
// //     setLoading(true);
// //     setError(null);
// //     setSegment(null);

// //     try {
// //       const response = await fetch(`${API_URL}/segment/predict`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(formData)
// //       });

// //       if (!response.ok) throw new Error('Segmentation failed');
// //       const result = await response.json();
// //       setSegment(result);
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const resetForm = () => {
// //     setFormData({
// //       avg_rating: 3.5,
// //       rating_std: 0.5,
// //       n_books_rated: 20,
// //       weighted_pref_cat0: 0.4,
// //       weighted_pref_cat1: 0.3,
// //       weighted_pref_cat2: 0.3,
// //       avg_rating_cat0: 3.5,
// //       avg_rating_cat1: 3.5,
// //       avg_rating_cat2: 3.5,
// //       diversity_score: 0.5,
// //       preference_strength: 0.5,
// //       engagement_level: 0.5,
// //       rating_frequency: 0.5,
// //       category_focus: 0.5
// //     });
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
// //       {/* Navigation */}
// //       <nav className="bg-white shadow-lg sticky top-0 z-50">
// //         <div className="max-w-6xl mx-auto px-8 py-4">
// //           <div className="flex items-center justify-between">
// //             <button
// //               onClick={() => setCurrentPage('home')}
// //               className="flex items-center gap-2 text-gray-700 hover:text-pink-600 transition"
// //             >
// //               <Home className="w-6 h-6" />
// //               <span className="font-semibold">Home</span>
// //             </button>
// //             <div className="flex items-center gap-3">
// //               <BarChart3 className="w-8 h-8 text-pink-600" />
// //               <span className="text-2xl font-bold text-gray-800">Reader Segmentation (K-Means)</span>
// //             </div>
// //             <div className="w-20"></div>
// //           </div>
// //         </div>
// //       </nav>

// //       <div className="max-w-5xl mx-auto p-8">
// //         {/* Header */}
// //         <div className="text-center mb-12 mt-8">
// //           <h1 className="text-4xl font-bold text-gray-800 mb-4">
// //             Discover Your Reader Segment
// //           </h1>
// //           <p className="text-gray-600 text-lg">
// //             Enter reader behavior features to identify which segment they belong to
// //           </p>
// //         </div>

// //         {/* Main Form */}
// //         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
// //           <div className="space-y-8">
// //             {/* Rating Behavior Section */}
// //             <div>
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// //                 Rating Behavior
// //               </h3>
// //               <div className="grid md:grid-cols-3 gap-6">
// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Average Rating
// //                     <span className="block text-xs font-normal text-gray-500">Mean rating given (1-5)</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="avg_rating"
// //                     value={formData.avg_rating}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="1"
// //                     max="5"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Rating Std Dev
// //                     <span className="block text-xs font-normal text-gray-500">Variability (0-2)</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="rating_std"
// //                     value={formData.rating_std}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="2"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Books Rated
// //                     <span className="block text-xs font-normal text-gray-500">Activity level</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="n_books_rated"
// //                     value={formData.n_books_rated}
// //                     onChange={handleInputChange}
// //                     min="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
// //                   />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Category Preferences Section */}
// //             <div>
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
// //                 Category Preferences (Weighted)
// //               </h3>
// //               <div className="grid md:grid-cols-3 gap-6">
// //                 {['cat0', 'cat1', 'cat2'].map((cat, idx) => (
// //                   <div key={cat}>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                       Category {idx} Preference
// //                       <span className="block text-xs font-normal text-gray-500">Weight (0-1)</span>
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name={`weighted_pref_${cat}`}
// //                       value={formData[`weighted_pref_${cat}`]}
// //                       onChange={handleInputChange}
// //                       step="0.1"
// //                       min="0"
// //                       max="1"
// //                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
// //                     />
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* Category Ratings Section */}
// //             <div>
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// //                 Average Ratings by Category
// //               </h3>
// //               <div className="grid md:grid-cols-3 gap-6">
// //                 {['cat0', 'cat1', 'cat2'].map((cat, idx) => (
// //                   <div key={cat}>
// //                     <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                       Category {idx} Avg Rating
// //                       <span className="block text-xs font-normal text-gray-500">Mean (1-5)</span>
// //                     </label>
// //                     <input
// //                       type="number"
// //                       name={`avg_rating_${cat}`}
// //                       value={formData[`avg_rating_${cat}`]}
// //                       onChange={handleInputChange}
// //                       step="0.1"
// //                       min="1"
// //                       max="5"
// //                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
// //                     />
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* Behavior Metrics Section */}
// //             <div>
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
// //                 Behavior Metrics
// //               </h3>
// //               <div className="grid md:grid-cols-2 gap-6">
// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Diversity Score
// //                     <span className="block text-xs font-normal text-gray-500">0=focused, 1=diverse</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="diversity_score"
// //                     value={formData.diversity_score}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Preference Strength
// //                     <span className="block text-xs font-normal text-gray-500">0=weak, 1=strong</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="preference_strength"
// //                     value={formData.preference_strength}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
// //                   />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Additional Features Section */}
// //             <div>
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
// //                 Additional Features
// //               </h3>
// //               <div className="grid md:grid-cols-3 gap-6">
// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Engagement Level
// //                     <span className="block text-xs font-normal text-gray-500">0=low, 1=high</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="engagement_level"
// //                     value={formData.engagement_level}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Rating Frequency
// //                     <span className="block text-xs font-normal text-gray-500">0=rare, 1=frequent</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="rating_frequency"
// //                     value={formData.rating_frequency}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                     Category Focus
// //                     <span className="block text-xs font-normal text-gray-500">0=varied, 1=focused</span>
// //                   </label>
// //                   <input
// //                     type="number"
// //                     name="category_focus"
// //                     value={formData.category_focus}
// //                     onChange={handleInputChange}
// //                     step="0.1"
// //                     min="0"
// //                     max="1"
// //                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
// //                   />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Action Buttons */}
// //             <div className="flex gap-4">
// //               <button
// //                 onClick={handlePredict}
// //                 disabled={loading}
// //                 className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-lg font-semibold hover:from-pink-700 hover:to-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// //               >
// //                 {loading ? (
// //                   <>
// //                     <Loader2 className="w-5 h-5 animate-spin" />
// //                     Analyzing...
// //                   </>
// //                 ) : (
// //                   <>
// //                     <Sparkles className="w-5 h-5" />
// //                     Identify Segment
// //                   </>
// //                 )}
// //               </button>
// //               <button
// //                 onClick={resetForm}
// //                 className="px-8 py-4 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition"
// //               >
// //                 Reset
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Error Message */}
// //         {error && (
// //           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
// //             <p className="text-red-800 font-semibold">Error: {error}</p>
// //             <p className="text-red-600 text-sm mt-1">
// //               Make sure the FastAPI server is running with K-Means endpoint
// //             </p>
// //           </div>
// //         )}

// //         {/* Segment Result */}
// //         {segment && (
// //           <div className="bg-white rounded-2xl shadow-xl p-8">
// //             <div className="text-center mb-6">
// //               <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 mb-4">
// //                 <Users className="w-10 h-10 text-white" />
// //               </div>
// //               <h2 className="text-3xl font-bold text-gray-800 mb-2">
// //                 Segment {segment.cluster}
// //               </h2>
// //               <p className="text-gray-600 text-lg">
// //                 {segment.description}
// //               </p>
// //             </div>

// //             <div className="grid md:grid-cols-2 gap-6 mt-8">
// //               <div className="p-4 bg-pink-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-800 mb-2">Segment Characteristics</h3>
// //                 <ul className="space-y-1 text-sm text-gray-600">
// //                   {segment.characteristics && segment.characteristics.map((char, idx) => (
// //                     <li key={idx} className="flex items-center gap-2">
// //                       <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
// //                       {char}
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>

// //               <div className="p-4 bg-rose-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-800 mb-2">Recommended Actions</h3>
// //                 <ul className="space-y-1 text-sm text-gray-600">
// //                   {segment.recommendations && segment.recommendations.map((rec, idx) => (
// //                     <li key={idx} className="flex items-center gap-2">
// //                       <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
// //                       {rec}
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// // src/pages/SegmentationPage.js
// import React, { useState } from 'react';
// import { Home, BarChart3, Sparkles, Loader2, Users, Book } from 'lucide-react';

// const API_URL = 'http://127.0.0.1:5000';

// export default function SegmentationPage({ setCurrentPage }) {
//   const [activeSegment, setActiveSegment] = useState('user'); // 'user' or 'book'
  
//   // User segmentation form
//   const [userFeatures, setUserFeatures] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  
//   // Book segmentation form
//   const [bookData, setBookData] = useState({
//     ratings_count: 1000,
//     work_text_reviews_count: 100,
//     ratings_5: 500,
//     ratings_1: 50
//   });

//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const handleUserSegmentation = async () => {
//     setLoading(true);
//     setError(null);
//     setResult(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_user_group`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ features: userFeatures })
//       });

//       const data = await response.json();
//       setResult({ type: 'user', cluster: data.user_group });
//     } catch (err) {
//       setError('Connection error. Make sure Flask server is running on port 5000');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBookSegmentation = async () => {
//     setLoading(true);
//     setError(null);
//     setResult(null);

//     try {
//       const response = await fetch(`${API_URL}/predict_book_category`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(bookData)
//       });

//       const data = await response.json();
//       setResult({ type: 'book', cluster: data.book_category });
//     } catch (err) {
//       setError('Connection error. Make sure Flask server is running on port 5000');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUserFeatureChange = (index, value) => {
//     const newFeatures = [...userFeatures];
//     newFeatures[index] = parseFloat(value) || 0;
//     setUserFeatures(newFeatures);
//   };

//   const handleBookDataChange = (e) => {
//     const { name, value } = e.target;
//     setBookData(prev => ({
//       ...prev,
//       [name]: parseFloat(value) || 0
//     }));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
//       {/* Navigation */}
//       <nav className="bg-white shadow-lg sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto px-8 py-4">
//           <div className="flex items-center justify-between">
//             <button
//               onClick={() => setCurrentPage('home')}
//               className="flex items-center gap-2 text-gray-700 hover:text-pink-600 transition"
//             >
//               <Home className="w-6 h-6" />
//               <span className="font-semibold">Home</span>
//             </button>
//             <div className="flex items-center gap-3">
//               <BarChart3 className="w-8 h-8 text-pink-600" />
//               <span className="text-2xl font-bold text-gray-800">K-Means Segmentation</span>
//             </div>
//             <div className="w-20"></div>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-5xl mx-auto p-8">
//         {/* Header */}
//         <div className="text-center mb-12 mt-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">
//             Discover Segments
//           </h1>
//           <p className="text-gray-600 text-lg">
//             Segment users and books using K-Means clustering algorithm
//           </p>
//         </div>

//         {/* Segmentation Type Selector */}
//         <div className="flex gap-4 mb-8">
//           <button
//             onClick={() => { setActiveSegment('user'); setResult(null); setError(null); }}
//             className={`flex-1 py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
//               activeSegment === 'user'
//                 ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
//                 : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-pink-300'
//             }`}
//           >
//             <Users className="w-5 h-5" />
//             User Segmentation
//           </button>
//           <button
//             onClick={() => { setActiveSegment('book'); setResult(null); setError(null); }}
//             className={`flex-1 py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
//               activeSegment === 'book'
//                 ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
//                 : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-pink-300'
//             }`}
//           >
//             <Book className="w-5 h-5" />
//             Book Categorization
//           </button>
//         </div>

//         {/* Main Form */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
//           {activeSegment === 'user' ? (
//             <div className="space-y-6">
//               <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
//                 <p className="text-sm text-pink-800">
//                   <span className="font-semibold">👥 User Segmentation:</span> Enter 11 feature values (PCA-transformed) to identify which user group segment.
//                 </p>
//               </div>

//               <div className="grid md:grid-cols-3 gap-4">
//                 {userFeatures.map((value, idx) => (
//                   <div key={idx}>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Feature {idx + 1}
//                     </label>
//                     <input
//                       type="number"
//                       value={value}
//                       onChange={(e) => handleUserFeatureChange(idx, e.target.value)}
//                       step="0.1"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
//                     />
//                   </div>
//                 ))}
//               </div>

//               <button 
//                 onClick={handleUserSegmentation} 
//                 disabled={loading}
//                 className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-lg font-semibold hover:from-pink-700 hover:to-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 className="w-5 h-5 animate-spin" />
//                     Analyzing...
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles className="w-5 h-5" />
//                     Identify User Group
//                   </>
//                 )}
//               </button>
//             </div>
//           ) : (
//             <div className="space-y-6">
//               <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
//                 <p className="text-sm text-rose-800">
//                   <span className="font-semibold">📚 Book Categorization:</span> Enter book rating statistics to categorize the book.
//                 </p>
//               </div>

//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Total Ratings Count
//                   </label>
//                   <input
//                     type="number"
//                     name="ratings_count"
//                     value={bookData.ratings_count}
//                     onChange={handleBookDataChange}
//                     min="0"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Text Reviews Count
//                   </label>
//                   <input
//                     type="number"
//                     name="work_text_reviews_count"
//                     value={bookData.work_text_reviews_count}
//                     onChange={handleBookDataChange}
//                     min="0"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     5-Star Ratings
//                   </label>
//                   <input
//                     type="number"
//                     name="ratings_5"
//                     value={bookData.ratings_5}
//                     onChange={handleBookDataChange}
//                     min="0"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     1-Star Ratings
//                   </label>
//                   <input
//                     type="number"
//                     name="ratings_1"
//                     value={bookData.ratings_1}
//                     onChange={handleBookDataChange}
//                     min="0"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>

//               <button 
//                 onClick={handleBookSegmentation} 
//                 disabled={loading}
//                 className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-lg font-semibold hover:from-pink-700 hover:to-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 className="w-5 h-5 animate-spin" />
//                     Analyzing...
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles className="w-5 h-5" />
//                     Categorize Book
//                   </>
//                 )}
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
//             <p className="text-red-800 font-semibold">Error: {error}</p>
//             <p className="text-red-600 text-sm mt-1">
//               Make sure the Flask server is running on {API_URL}
//             </p>
//           </div>
//         )}

//         {/* Result */}
//         {result && (
//           <div className="bg-white rounded-2xl shadow-xl p-8">
//             <div className="text-center mb-6">
//               <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 mb-4">
//                 {result.type === 'user' ? (
//                   <Users className="w-10 h-10 text-white" />
//                 ) : (
//                   <Book className="w-10 h-10 text-white" />
//                 )}
//               </div>
//               <h2 className="text-3xl font-bold text-gray-800 mb-2">
//                 {result.type === 'user' ? 'User Group' : 'Book Category'} {result.cluster}
//               </h2>
//               <p className="text-gray-600 text-lg">
//                 Successfully clustered using K-Means algorithm
//               </p>
//             </div>

//             <div className="p-6 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-200">
//               <h3 className="font-bold text-gray-800 mb-3">Cluster Information</h3>
//               <div className="space-y-2 text-sm text-gray-600">
//                 <p>
//                   <span className="font-semibold">Type:</span> {result.type === 'user' ? 'User Segmentation' : 'Book Categorization'}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Algorithm:</span> K-Means Clustering
//                 </p>
//                 <p>
//                   <span className="font-semibold">Cluster ID:</span> {result.cluster}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Features:</span> {result.type === 'user' ? 'PCA-transformed (11 features)' : 'Rating statistics (4 features + engineered)'}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// src/pages/SegmentationPage.js
import React, { useState } from 'react';
import { Home, BarChart3, Sparkles, Loader2, Users, Book } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';

export default function SegmentationPage({ setCurrentPage }) {
  const [activeSegment, setActiveSegment] = useState('user');
  
  // User segmentation form with named features
  const [userFeatures, setUserFeatures] = useState({
    avg_rating: 3.5,
    rating_std: 0.5,
    n_books_rated: 20,
    weighted_pref_cat0: 0.4,
    weighted_pref_cat1: 0.3,
    weighted_pref_cat2: 0.3,
    avg_rating_cat0: 3.5,
    avg_rating_cat1: 3.5,
    avg_rating_cat2: 3.5,
    diversity_score: 0.5,
    preference_strength: 0.5
  });
  
  // Book segmentation form
  const [bookData, setBookData] = useState({
    ratings_count: 1000,
    work_text_reviews_count: 100,
    ratings_5: 500,
    ratings_1: 50
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const userFeatureLabels = [
    { key: 'avg_rating', label: 'Average Rating', desc: 'Mean rating given by user (0-5)' },
    { key: 'rating_std', label: 'Rating Std Dev', desc: 'Standard deviation of ratings' },
    { key: 'n_books_rated', label: 'Books Rated', desc: 'Total number of books rated' },
    { key: 'weighted_pref_cat0', label: 'Pref: Hidden Classics', desc: 'Preference for Category 0' },
    { key: 'weighted_pref_cat1', label: 'Pref: Global Phenomena', desc: 'Preference for Category 1' },
    { key: 'weighted_pref_cat2', label: 'Pref: Mainstream', desc: 'Preference for Category 2' },
    { key: 'avg_rating_cat0', label: 'Avg Rating Cat 0', desc: 'Average rating for Category 0' },
    { key: 'avg_rating_cat1', label: 'Avg Rating Cat 1', desc: 'Average rating for Category 1' },
    { key: 'avg_rating_cat2', label: 'Avg Rating Cat 2', desc: 'Average rating for Category 2' },
    { key: 'diversity_score', label: 'Diversity Score', desc: 'Reading diversity (0-1)' },
    { key: 'preference_strength', label: 'Preference Strength', desc: 'How strong the preference is (0-1)' }
  ];

  const handleUserSegmentation = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Convert object to array in the correct order
      const featuresArray = Object.values(userFeatures);
      
      const response = await fetch(`${API_URL}/predict_user_group`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: featuresArray })
      });

      const data = await response.json();
      setResult({ type: 'user', cluster: data.user_group });
    } catch (err) {
      setError('Connection error. Make sure Flask server is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  const handleBookSegmentation = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/predict_book_category`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      });

      const data = await response.json();
      setResult({ type: 'book', cluster: data.book_category });
    } catch (err) {
      setError('Connection error. Make sure Flask server is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  const handleUserFeatureChange = (key, value) => {
    setUserFeatures(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0
    }));
  };

  const handleBookDataChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const resetUserForm = () => {
    setUserFeatures({
      avg_rating: 3.5,
      rating_std: 0.5,
      n_books_rated: 20,
      weighted_pref_cat0: 0.4,
      weighted_pref_cat1: 0.3,
      weighted_pref_cat2: 0.3,
      avg_rating_cat0: 3.5,
      avg_rating_cat1: 3.5,
      avg_rating_cat2: 3.5,
      diversity_score: 0.5,
      preference_strength: 0.5
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-gray-700 hover:text-pink-600 transition"
            >
              <Home className="w-6 h-6" />
              <span className="font-semibold">Home</span>
            </button>
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-pink-600" />
              <span className="text-2xl font-bold text-gray-800">K-Means Segmentation</span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto p-8">
        {/* Header */}
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Discover Segments
          </h1>
          <p className="text-gray-600 text-lg">
            Segment users and books using K-Means clustering algorithm
          </p>
        </div>

        {/* Segmentation Type Selector */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => { setActiveSegment('user'); setResult(null); setError(null); }}
            className={`flex-1 py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
              activeSegment === 'user'
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-pink-300'
            }`}
          >
            <Users className="w-5 h-5" />
            User Segmentation
          </button>
          <button
            onClick={() => { setActiveSegment('book'); setResult(null); setError(null); }}
            className={`flex-1 py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
              activeSegment === 'book'
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-pink-300'
            }`}
          >
            <Book className="w-5 h-5" />
            Book Categorization
          </button>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {activeSegment === 'user' ? (
            <div className="space-y-6">
              <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                <p className="text-sm text-pink-800">
                  <span className="font-semibold">👥 User Segmentation:</span> Enter user reading behavior features to identify which user group they belong to.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {userFeatureLabels.map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {field.label}
                    </label>
                    <p className="text-xs text-gray-500 mb-2">{field.desc}</p>
                    <input
                      type="number"
                      value={userFeatures[field.key]}
                      onChange={(e) => handleUserFeatureChange(field.key, e.target.value)}
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleUserSegmentation} 
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-lg font-semibold hover:from-pink-700 hover:to-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Identify User Group
                    </>
                  )}
                </button>

                <button
                  onClick={resetUserForm}
                  className="px-6 py-4 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
                <p className="text-sm text-rose-800">
                  <span className="font-semibold">📚 Book Categorization:</span> Enter book rating statistics to categorize the book.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Total Ratings Count
                  </label>
                  <input
                    type="number"
                    name="ratings_count"
                    value={bookData.ratings_count}
                    onChange={handleBookDataChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Text Reviews Count
                  </label>
                  <input
                    type="number"
                    name="work_text_reviews_count"
                    value={bookData.work_text_reviews_count}
                    onChange={handleBookDataChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    5-Star Ratings
                  </label>
                  <input
                    type="number"
                    name="ratings_5"
                    value={bookData.ratings_5}
                    onChange={handleBookDataChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    1-Star Ratings
                  </label>
                  <input
                    type="number"
                    name="ratings_1"
                    value={bookData.ratings_1}
                    onChange={handleBookDataChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button 
                onClick={handleBookSegmentation} 
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-lg font-semibold hover:from-pink-700 hover:to-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Categorize Book
                  </>
                )}
              </button>
            </div>
          )}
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

        {/* Result */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 mb-4">
                {result.type === 'user' ? (
                  <Users className="w-10 h-10 text-white" />
                ) : (
                  <Book className="w-10 h-10 text-white" />
                )}
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {result.type === 'user' ? (
                  result.cluster === 0 ? '📘 User Group 0' :
                  result.cluster === 1 ? '📕 User Group 1' :
                  result.cluster === 2 ? '📗 User Group 2' :
                  '📙 User Group 3'
                ) : (
                  result.cluster === 0 ? '📚 Hidden Classics & Cult Favorites' :
                  result.cluster === 1 ? '🌟 Global Phenomena (Mega Blockbusters)' :
                  '📖 Mainstream Favorites'
                )}
              </h2>
              <p className="text-gray-600 text-lg font-semibold">
                {result.type === 'user' ? (
                  result.cluster === 0 ? 'Eclectic Hidden Classics & Cult Favorites Readers' :
                  result.cluster === 1 ? 'Selective Mainstream Favorites Readers' :
                  result.cluster === 2 ? 'Selective Hidden Classics & Cult Favorites Readers' :
                  'Selective Mainstream Favorites Readers (Regular)'
                ) : (
                  result.cluster === 0 ? 'Quality books known by fewer people' :
                  result.cluster === 1 ? 'Universally known mega-hits' :
                  'Popular and accessible books'
                )}
              </p>
            </div>

            {/* User Group Details */}
            {result.type === 'user' && (
              <div className="space-y-6">
                {result.cluster === 0 && (
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">🔍 Profile Overview</h3>
                    <div className="space-y-3 text-gray-700">
                      <p><span className="font-semibold">📊 Population:</span> ~4.4% of users</p>
                      <p><span className="font-semibold">⭐ Average Rating:</span> 3.88 stars</p>
                      <p><span className="font-semibold">📚 Books Read:</span> ~77 books (High engagement!)</p>
                      <p><span className="font-semibold">🎨 Diversity:</span> 82.9% - They read multiple genres</p>
                      <p><span className="font-semibold">❤️ Strong Preference:</span> Hidden Classics & Cult Favorites</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-blue-300">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-semibold">💡 Interpretation:</span> These are passionate and eclectic readers who explore multiple genres but have a clear preference for classic or lesser-known works. They appreciate literary quality, unique styles, and original stories. <span className="font-semibold">Profile type:</span> Literature enthusiasts, curious minds, cultured readers.
                      </p>
                    </div>
                  </div>
                )}

                {result.cluster === 1 && (
                  <div className="p-6 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg border border-red-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">🔍 Profile Overview</h3>
                    <div className="space-y-3 text-gray-700">
                      <p><span className="font-semibold">📊 Population:</span> ~40.4% of users (Largest group!)</p>
                      <p><span className="font-semibold">⭐ Average Rating:</span> 3.86 stars</p>
                      <p><span className="font-semibold">📚 Books Read:</span> ~8 books (Casual readers)</p>
                      <p><span className="font-semibold">🎨 Diversity:</span> 1.4% - Low genre diversity</p>
                      <p><span className="font-semibold">❤️ Preferences:</span> Mainstream & Hidden Classics (weak/unclear)</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-red-300">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-semibold">💡 Interpretation:</span> These are casual readers who read sparingly, often choosing popular successes of the moment without specializing. They give moderate ratings and don't engage deeply with reading. <span className="font-semibold">Profile type:</span> General public, reading a few bestsellers per year (e.g., "Harry Potter", "The Great Gatsby").
                      </p>
                    </div>
                  </div>
                )}

                {result.cluster === 2 && (
                  <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">🔍 Profile Overview</h3>
                    <div className="space-y-3 text-gray-700">
                      <p><span className="font-semibold">📊 Population:</span> ~36.2% of users</p>
                      <p><span className="font-semibold">⭐ Average Rating:</span> 3.88 stars</p>
                      <p><span className="font-semibold">📚 Books Read:</span> ~20 books</p>
                      <p><span className="font-semibold">🎨 Diversity:</span> 33.3% - Moderate diversity</p>
                      <p><span className="font-semibold">❤️ Clear Preference:</span> Hidden Classics & Cult Favorites</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-green-300">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-semibold">💡 Interpretation:</span> These readers are loyal to a specific literary niche. They primarily read less popular works or classics and appreciate them (high average rating). <span className="font-semibold">Profile type:</span> Connoisseurs, fans of specific styles (classic literature, psychological novels, etc.).
                      </p>
                    </div>
                  </div>
                )}

                {result.cluster === 3 && (
                  <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">🔍 Profile Overview</h3>
                    <div className="space-y-3 text-gray-700">
                      <p><span className="font-semibold">📊 Population:</span> ~18.9% of users</p>
                      <p><span className="font-semibold">⭐ Average Rating:</span> 3.87 stars</p>
                      <p><span className="font-semibold">📚 Books Read:</span> ~40 books (Regular readers)</p>
                      <p><span className="font-semibold">🎨 Diversity:</span> 60% - Good genre variety</p>
                      <p><span className="font-semibold">❤️ Dominant Preference:</span> Mainstream Favorites</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-amber-300">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-semibold">💡 Interpretation:</span> These are regular readers who love major popular successes but also explore other genres. They often give good ratings to bestselling books. <span className="font-semibold">Profile type:</span> Regular general public readers, fans of modern novels, successful trilogies, etc.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Book Category Details */}
            {result.type === 'book' && (
              <div className="space-y-6">
                {result.cluster === 0 && (
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">📖 Category Details</h3>
                    <div className="space-y-3 text-gray-700">
                      <p className="text-lg"><span className="font-semibold">Category:</span> Hidden Classics & Cult Favorites</p>
                      <p className="leading-relaxed">
                        These are books that are read by fewer people but are highly appreciated by those who discover them. Often includes classic literary works, niche cult favorites, or hidden gems that haven't achieved mainstream recognition but maintain devoted followings.
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg">
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Typical characteristics:</span> Lower total ratings count, high quality scores, strong engagement from dedicated readers, often timeless appeal.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {result.cluster === 1 && (
                  <div className="p-6 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">🌟 Category Details</h3>
                    <div className="space-y-3 text-gray-700">
                      <p className="text-lg"><span className="font-semibold">Category:</span> Global Phenomena (Mega Blockbusters)</p>
                      <p className="leading-relaxed">
                        These are worldwide literary phenomena with millions of ratings and reviews. These books have transcended their genre to become cultural touchstones known across the globe. Think massive franchises and books that dominate bestseller lists for years.
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg">
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Typical characteristics:</span> Millions of ratings, extensive media coverage, film/TV adaptations, massive commercial success, household name recognition.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {result.cluster === 2 && (
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                    <h3 className="font-bold text-gray-800 mb-4 text-xl">📚 Category Details</h3>
                    <div className="space-y-3 text-gray-700">
                      <p className="text-lg"><span className="font-semibold">Category:</span> Mainstream Favorites</p>
                      <p className="leading-relaxed">
                        These are popular and accessible books that are well-known to the general public but haven't reached mega-blockbuster status. They're widely read, highly rated, and enjoy strong commercial success within their categories.
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg">
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Typical characteristics:</span> Strong ratings count, broad appeal, good balance of quality and popularity, often appear on recommended reading lists.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Technical Details */}
            <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-3">Technical Information</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-semibold">Algorithm:</span> K-Means Clustering
                </p>
                <p>
                  <span className="font-semibold">Cluster ID:</span> {result.cluster}
                </p>
                <p>
                  <span className="font-semibold">Features Used:</span> {result.type === 'user' ? 'PCA-transformed features (11 dimensions)' : 'Rating statistics (ratings_count, work_text_reviews_count, ratings_5, ratings_1 + engineered features)'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}