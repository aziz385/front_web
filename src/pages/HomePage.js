// // // // // src/pages/HomePage.js
// // // // import React from 'react';
// // // // import { BookOpen, Target, BarChart3, ArrowRight } from 'lucide-react';

// // // // export default function HomePage({ setCurrentPage }) {
// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
// // // //       {/* Hero Section */}
// // // //       <div className="max-w-6xl mx-auto px-8 py-20">
// // // //         <div className="text-center mb-16">
// // // //           <div className="flex items-center justify-center gap-4 mb-6">
// // // //             <BookOpen className="w-20 h-20 text-indigo-600" />
// // // //           </div>
// // // //           <h1 className="text-6xl font-bold text-gray-800 mb-6">
// // // //             Book Intelligence Platform
// // // //           </h1>
// // // //           <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
// // // //             Harness the power of Machine Learning to predict book ratings and discover reader segments
// // // //           </p>
// // // //         </div>

// // // //         {/* Feature Cards */}
// // // //         <div className="grid md:grid-cols-2 gap-8 mt-20">
// // // //           {/* Prediction Card */}
// // // //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// // // //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6">
// // // //               <Target className="w-8 h-8 text-white" />
// // // //             </div>
// // // //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// // // //               Book Rating Prediction
// // // //             </h2>
// // // //             <p className="text-gray-600 text-lg mb-6">
// // // //               Predict whether a book will be highly rated using advanced ML models including Naive Bayes and SVM algorithms.
// // // //             </p>
// // // //             <div className="space-y-3 mb-8">
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // // //                 <span>Title-based predictions with Naive Bayes</span>
// // // //               </div>
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // // //                 <span>Author history analysis with SVM</span>
// // // //               </div>
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // // //                 <span>Real-time confidence scores</span>
// // // //               </div>
// // // //             </div>
// // // //             <button
// // // //               onClick={() => setCurrentPage('prediction')}
// // // //               className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2 text-lg"
// // // //             >
// // // //               Start Predicting
// // // //               <ArrowRight className="w-5 h-5" />
// // // //             </button>
// // // //           </div>

// // // //           {/* Segmentation Card */}
// // // //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// // // //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl mb-6">
// // // //               <BarChart3 className="w-8 h-8 text-white" />
// // // //             </div>
// // // //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// // // //               Reader Segmentation
// // // //             </h2>
// // // //             <p className="text-gray-600 text-lg mb-6">
// // // //               Discover and analyze distinct reader segments based on their preferences and behavior patterns using K-Means clustering.
// // // //             </p>
// // // //             <div className="space-y-3 mb-8">
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // // //                 <span>K-Means clustering analysis</span>
// // // //               </div>
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // // //                 <span>Identify reader personas</span>
// // // //               </div>
// // // //               <div className="flex items-center gap-3 text-gray-700">
// // // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // // //                 <span>Behavior pattern insights</span>
// // // //               </div>
// // // //             </div>
// // // //             <button
// // // //               onClick={() => setCurrentPage('segmentation')}
// // // //               className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-700 transition flex items-center justify-center gap-2 text-lg"
// // // //             >
// // // //               Explore Segments
// // // //               <ArrowRight className="w-5 h-5" />
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {/* Stats Section */}
// // // //         <div className="mt-20 grid grid-cols-3 gap-8 text-center">
// // // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // // //             <div className="text-4xl font-bold text-indigo-600 mb-2">3</div>
// // // //             <div className="text-gray-700 font-semibold">ML Models</div>
// // // //           </div>
// // // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // // //             <div className="text-4xl font-bold text-purple-600 mb-2">95%+</div>
// // // //             <div className="text-gray-700 font-semibold">Accuracy</div>
// // // //           </div>
// // // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // // //             <div className="text-4xl font-bold text-pink-600 mb-2">∞</div>
// // // //             <div className="text-gray-700 font-semibold">Predictions</div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // // // src/pages/HomePage.js
// // // import React from 'react';
// // // import { BookOpen, Target, BarChart3, ArrowRight, Users } from 'lucide-react';

// // // export default function HomePage({ setCurrentPage }) {
// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
// // //       {/* Hero Section */}
// // //       <div className="max-w-6xl mx-auto px-8 py-20">
// // //         <div className="text-center mb-16">
// // //           <div className="flex items-center justify-center gap-4 mb-6">
// // //             <BookOpen className="w-20 h-20 text-indigo-600" />
// // //           </div>
// // //           <h1 className="text-6xl font-bold text-gray-800 mb-6">
// // //             Book Intelligence Platform
// // //           </h1>
// // //           <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
// // //             Harness the power of Machine Learning to predict book success, segment readers, and get personalized recommendations
// // //           </p>
// // //         </div>

// // //         {/* Feature Cards */}
// // //         <div className="grid md:grid-cols-3 gap-8 mt-20">
// // //           {/* Random Forest Card */}
// // //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// // //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-6">
// // //               <Target className="w-8 h-8 text-white" />
// // //             </div>
// // //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// // //               Book Success Prediction
// // //             </h2>
// // //             <p className="text-gray-600 text-lg mb-6">
// // //               Predict if a book will be successful based on the author's history using Random Forest with PCA.
// // //             </p>
// // //             <div className="space-y-3 mb-8">
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
// // //                 <span>Random Forest algorithm</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
// // //                 <span>PCA-based features</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
// // //                 <span>Author-based predictions</span>
// // //               </div>
// // //             </div>
// // //             <button
// // //               onClick={() => setCurrentPage('prediction')}
// // //               className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition flex items-center justify-center gap-2 text-lg"
// // //             >
// // //               Start Predicting
// // //               <ArrowRight className="w-5 h-5" />
// // //             </button>
// // //           </div>

// // //           {/* K-Means Segmentation Card */}
// // //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// // //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl mb-6">
// // //               <BarChart3 className="w-8 h-8 text-white" />
// // //             </div>
// // //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// // //               Reader Segmentation
// // //             </h2>
// // //             <p className="text-gray-600 text-lg mb-6">
// // //               Discover reader segments and book categories using K-Means clustering analysis.
// // //             </p>
// // //             <div className="space-y-3 mb-8">
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // //                 <span>K-Means clustering</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // //                 <span>User & Book segmentation</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
// // //                 <span>Behavior pattern insights</span>
// // //               </div>
// // //             </div>
// // //             <button
// // //               onClick={() => setCurrentPage('segmentation')}
// // //               className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-700 transition flex items-center justify-center gap-2 text-lg"
// // //             >
// // //               Explore Segments
// // //               <ArrowRight className="w-5 h-5" />
// // //             </button>
// // //           </div>

// // //           {/* KNN Recommendations Card */}
// // //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// // //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6">
// // //               <Users className="w-8 h-8 text-white" />
// // //             </div>
// // //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// // //               Book Recommendations
// // //             </h2>
// // //             <p className="text-gray-600 text-lg mb-6">
// // //               Get personalized book recommendations using hybrid KNN (user-based + item-based).
// // //             </p>
// // //             <div className="space-y-3 mb-8">
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // //                 <span>Hybrid KNN algorithm</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // //                 <span>User & Item-based filtering</span>
// // //               </div>
// // //               <div className="flex items-center gap-3 text-gray-700">
// // //                 <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
// // //                 <span>Personalized suggestions</span>
// // //               </div>
// // //             </div>
// // //             <button
// // //               onClick={() => setCurrentPage('recommendations')}
// // //               className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2 text-lg"
// // //             >
// // //               Get Recommendations
// // //               <ArrowRight className="w-5 h-5" />
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Stats Section */}
// // //         <div className="mt-20 grid grid-cols-3 gap-8 text-center">
// // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // //             <div className="text-4xl font-bold text-emerald-600 mb-2">6</div>
// // //             <div className="text-gray-700 font-semibold">ML Algorithms</div>
// // //           </div>
// // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // //             <div className="text-4xl font-bold text-pink-600 mb-2">Clustering</div>
// // //             <div className="text-gray-700 font-semibold">K-Means</div>
// // //           </div>
// // //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// // //             <div className="text-4xl font-bold text-indigo-600 mb-2">Hybrid</div>
// // //             <div className="text-gray-700 font-semibold">KNN</div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }
// // // // src/pages/HomePage.js
// // import React from 'react';
// // import { BookOpen, Target, BarChart3, ArrowRight, Users } from 'lucide-react';

// // export default function HomePage({ setCurrentPage }) {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
// //       {/* Hero Section */}
// //       <div className="max-w-6xl mx-auto px-8 py-20">
// //         <div className="text-center mb-16">
// //           <div className="flex items-center justify-center gap-4 mb-6">
// //             <BookOpen className="w-20 h-20 text-indigo-600" />
// //           </div>
// //           <h1 className="text-6xl font-bold text-gray-800 mb-6">
// //             Book Intelligence Platform
// //           </h1>
// //           <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
// //             Harness the power of Machine Learning to predict book success, segment readers, and get personalized recommendations
// //           </p>
// //         </div>

// //         {/* Feature Cards */}
// //         <div className="grid md:grid-cols-3 gap-8 mt-20">
// //           {/* Random Forest Card (Updated List) */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-6">
// //               <Target className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Book Success Prediction
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Predict if a book will be successful based on the author's history using Random Forest with PCA.
// //             </p>
// //             {/* START List Fix */}
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">Random Forest algorithm</span>
// //               </li>
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">PCA-based features</span>
// //               </li>
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">Author-based predictions</span>
// //               </li>
// //             </ul>
// //             {/* END List Fix */}
// //             <button
// //               onClick={() => setCurrentPage('prediction')}
// //               className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Start Predicting
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>

// //           {/* K-Means Segmentation Card (Updated List) */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl mb-6">
// //               <BarChart3 className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Reader Segmentation
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Discover reader segments and book categories using K-Means clustering analysis.
// //             </p>
// //             {/* START List Fix */}
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">K-Means clustering</span>
// //               </li>
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">User & Book segmentation</span>
// //               </li>
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">Behavior pattern insights</span>
// //               </li>
// //             </ul>
// //             {/* END List Fix */}
// //             <button
// //               onClick={() => setCurrentPage('segmentation')}
// //               className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Explore Segments
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>

// //           {/* KNN Recommendations Card (Updated List) */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6">
// //               <Users className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Book Recommendations
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Get personalized book recommendations using hybrid KNN (user-based + item-based).
// //             </p>
// //             {/* START List Fix */}
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">Hybrid KNN algorithm</span>
// //               </li>
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">User & Item-based filtering</span>
// //               </li>
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">Personalized suggestions</span>
// //               </li>
// //             </ul>
// //             {/* END List Fix */}
// //             <button
// //               onClick={() => setCurrentPage('recommendations')}
// //               className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Get Recommendations
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>
// //         </div>


// //         <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //   <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl mb-6">
// //     <BarChart3 className="w-8 h-8 text-white" />
// //   </div>
// //   <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //     Book Insights
// //   </h2>
// //   <p className="text-gray-600 text-lg mb-6">
// //     Explore comprehensive analytics and visualizations of the entire book dataset.
// //   </p>
// //   <button
// //     onClick={() => setCurrentPage('insights')}
// //     className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition flex items-center justify-center gap-2 text-lg"
// //   >
// //     View Insights
// //     <ArrowRight className="w-5 h-5" />
// //   </button>
// // </div>

// //         {/* Stats Section */}
// //         <div className="mt-20 grid grid-cols-3 gap-8 text-center">
// //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //             <div className="text-4xl font-bold text-emerald-600 mb-2">5</div>
// //             <div className="text-gray-700 font-semibold">ML Algorithms</div>
// //           </div>
// //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //             <div className="text-4xl font-bold text-pink-600 mb-2">Clustering</div>
// //             <div className="text-gray-700 font-semibold">K-Means</div>
// //           </div>
// //           <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //             <div className="text-4xl font-bold text-indigo-600 mb-2">Hybrid</div>
// //             <div className="text-gray-700 font-semibold">KNN</div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// // // src/pages/HomePage.js - OPTION 1: With Navigation Bar
// // import React from 'react';
// // import { BookOpen, Target, BarChart3, ArrowRight, Users, TrendingUp } from 'lucide-react';

// // export default function HomePage({ setCurrentPage }) {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
// //       {/* Navigation Bar */}
// //       <nav className="bg-white shadow-lg sticky top-0 z-50">
// //         <div className="max-w-6xl mx-auto px-8 py-4">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <BookOpen className="w-8 h-8 text-indigo-600" />
// //               <span className="text-2xl font-bold text-gray-800">Book Intelligence</span>
// //             </div>
// //             <div className="flex gap-6">
// //               <button className="text-gray-700 hover:text-indigo-600 font-semibold transition">
// //                 Home
// //               </button>
// //               <button 
// //                 onClick={() => setCurrentPage('insights')}
// //                 className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 font-semibold transition"
// //               >
// //                 <TrendingUp className="w-4 h-4" />
// //                 Data Insights
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Hero Section */}
// //       <div className="max-w-6xl mx-auto px-8 py-20">
// //         <div className="text-center mb-16">
// //           <h1 className="text-6xl font-bold text-gray-800 mb-6">
// //             Book Intelligence Platform
// //           </h1>
// //           <p className="text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
// //             Harness the power of Machine Learning to predict book success, segment readers, and get personalized recommendations
// //           </p>
          
// //           {/* Quick Insights Button in Hero */}
// //           <button
// //             onClick={() => setCurrentPage('insights')}
// //             className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-indigo-700 transition shadow-lg hover:shadow-xl transform hover:scale-105"
// //           >
// //             <TrendingUp className="w-5 h-5" />
// //             Explore 10K+ Books Dataset
// //           </button>
// //         </div>

// //         {/* Feature Cards - 3 Column Grid */}
// //         <div className="grid md:grid-cols-3 gap-8 mt-20">
// //           {/* Random Forest Card */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-6">
// //               <Target className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Book Success Prediction
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Predict if a book will be successful based on the author's history using Random Forest with PCA.
// //             </p>
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">Random Forest algorithm</span>
// //               </li>
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">PCA-based features</span>
// //               </li>
// //               <li className="text-emerald-500">
// //                 <span className="text-gray-700">Author-based predictions</span>
// //               </li>
// //             </ul>
// //             <button
// //               onClick={() => setCurrentPage('prediction')}
// //               className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Start Predicting
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>

// //           {/* K-Means Segmentation Card */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl mb-6">
// //               <BarChart3 className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Reader Segmentation
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Discover reader segments and book categories using K-Means clustering analysis.
// //             </p>
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">K-Means clustering</span>
// //               </li>
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">User & Book segmentation</span>
// //               </li>
// //               <li className="text-pink-500">
// //                 <span className="text-gray-700">Behavior pattern insights</span>
// //               </li>
// //             </ul>
// //             <button
// //               onClick={() => setCurrentPage('segmentation')}
// //               className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Explore Segments
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>

// //           {/* KNN Recommendations Card */}
// //           <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
// //             <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6">
// //               <Users className="w-8 h-8 text-white" />
// //             </div>
// //             <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //               Book Recommendations
// //             </h2>
// //             <p className="text-gray-600 text-lg mb-6">
// //               Get personalized book recommendations using hybrid KNN (user-based + item-based).
// //             </p>
// //             <ul className="space-y-3 mb-8 list-disc list-inside pl-5 text-gray-700">
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">Hybrid KNN algorithm</span>
// //               </li>
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">User & Item-based filtering</span>
// //               </li>
// //               <li className="text-indigo-500">
// //                 <span className="text-gray-700">Personalized suggestions</span>
// //               </li>
// //             </ul>
// //             <button
// //               onClick={() => setCurrentPage('recommendations')}
// //               className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2 text-lg"
// //             >
// //               Get Recommendations
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Enhanced Stats Section with Insights Link */}
// //         <div className="mt-20">
// //           <div className="grid grid-cols-3 gap-8 text-center mb-6">
// //             <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //               <div className="text-4xl font-bold text-emerald-600 mb-2">10K+</div>
// //               <div className="text-gray-700 font-semibold">Books Analyzed</div>
// //             </div>
// //             <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //               <div className="text-4xl font-bold text-pink-600 mb-2">3</div>
// //               <div className="text-gray-700 font-semibold">ML Models</div>
// //             </div>
// //             <div className="bg-white bg-opacity-70 rounded-2xl p-6 backdrop-blur">
// //               <div className="text-4xl font-bold text-indigo-600 mb-2">Real-Time</div>
// //               <div className="text-gray-700 font-semibold">Predictions</div>
// //             </div>
// //           </div>
          
// //           {/* View Full Analytics Link */}
// //           <div className="text-center">
// //             <button
// //               onClick={() => setCurrentPage('insights')}
// //               className="text-indigo-600 hover:text-indigo-700 font-semibold text-lg inline-flex items-center gap-2 hover:gap-3 transition-all"
// //             >
// //               View Full Dataset Analytics
// //               <ArrowRight className="w-5 h-5" />
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// // src/pages/HomePage.js - Real Library Website Design
// import React, { useState } from 'react';
// import { BookOpen, Search, TrendingUp, Star, Heart, Clock, ArrowRight, Menu, User, LogOut } from 'lucide-react';

// export default function HomePage({ setCurrentPage }) {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showUserMenu, setShowUserMenu] = useState(false);

//   // Featured books with real-looking data
//   const featuredBooks = [
//     { id: 1, title: "The Midnight Library", author: "Matt Haig", rating: 4.2, cover: "bg-gradient-to-br from-indigo-900 to-purple-900", reviews: "234K" },
//     { id: 2, title: "Project Hail Mary", author: "Andy Weir", rating: 4.6, cover: "bg-gradient-to-br from-orange-600 to-red-700", reviews: "189K" },
//     { id: 3, title: "The Seven Husbands", author: "Taylor Jenkins Reid", rating: 4.4, cover: "bg-gradient-to-br from-pink-500 to-rose-600", reviews: "312K" },
//     { id: 4, title: "Atomic Habits", author: "James Clear", rating: 4.8, cover: "bg-gradient-to-br from-emerald-600 to-teal-700", reviews: "567K" },
//     { id: 5, title: "The Silent Patient", author: "Alex Michaelides", rating: 4.1, cover: "bg-gradient-to-br from-gray-800 to-gray-900", reviews: "423K" },
//   ];

//   const categories = [
//     { name: "Fiction", icon: "📚", color: "from-blue-500 to-indigo-600" },
//     { name: "Science", icon: "🔬", color: "from-green-500 to-emerald-600" },
//     { name: "History", icon: "📜", color: "from-amber-500 to-orange-600" },
//     { name: "Biography", icon: "👤", color: "from-purple-500 to-pink-600" },
//     { name: "Self-Help", icon: "💡", color: "from-cyan-500 to-blue-600" },
//     { name: "Mystery", icon: "🔍", color: "from-red-500 to-rose-600" },
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     // Navigate to search/insights page
//     setCurrentPage('insights');
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation Bar */}
//       <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             {/* Logo */}
//             <div className="flex items-center gap-3">
//               <BookOpen className="w-8 h-8 text-indigo-600" />
//               <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 BookVerse
//               </span>
//             </div>

//             {/* Search Bar */}
//             <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
//               <div className="relative w-full">
//                 <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search for books, authors, or ISBN..."
//                   className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="ml-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
//               >
//                 Search
//               </button>
//             </form>

//             {/* Right Menu */}
//             <div className="flex items-center gap-6">
//               <button 
//                 onClick={() => setCurrentPage('bookshelf')}
//                 className="hidden md:flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
//               >
//                 <Heart className="w-5 h-5" />
//                 <span className="font-medium">My Books</span>
//               </button>
              
//               <button 
//                 onClick={() => setCurrentPage('history')}
//                 className="hidden md:flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
//               >
//                 <Clock className="w-5 h-5" />
//                 <span className="font-medium">History</span>
//               </button>

//               {/* User Menu */}
//               <div className="relative">
//                 <button
//                   onClick={() => setShowUserMenu(!showUserMenu)}
//                   className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition"
//                 >
//                   <User className="w-5 h-5 text-gray-700" />
//                   <span className="hidden md:inline text-gray-700 font-medium">Account</span>
//                 </button>

//                 {showUserMenu && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
//                     <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700">
//                       Profile
//                     </button>
//                     <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700">
//                       Settings
//                     </button>
//                     <hr className="my-2" />
//                     <button className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2">
//                       <LogOut className="w-4 h-4" />
//                       Sign Out
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Mobile Search */}
//           <form onSubmit={handleSearch} className="md:hidden mt-4">
//             <div className="relative">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search books..."
//                 className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>
//           </form>
//         </div>
//       </nav>

//       {/* Hero Banner */}
//       <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
//         <div className="max-w-7xl mx-auto px-6 py-16">
//           <div className="max-w-3xl">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6">
//               Discover Your Next Favorite Book
//             </h1>
//             <p className="text-xl md:text-2xl mb-8 text-white/90">
//               Explore 10,000+ books with AI-powered recommendations and smart predictions
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <button
//                 onClick={() => setCurrentPage('insights')}
//                 className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center gap-2"
//               >
//                 <TrendingUp className="w-5 h-5" />
//                 Browse Collection
//               </button>
//               <button
//                 onClick={() => setCurrentPage('prediction')}
//                 className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition"
//               >
//                 Try ML Predictions
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 py-12">
//         {/* Categories Section */}
//         <section className="mb-16">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">Browse by Category</h2>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//             {categories.map((category) => (
//               <button
//                 key={category.name}
//                 className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-105 text-center"
//               >
//                 <div className="text-4xl mb-3">{category.icon}</div>
//                 <div className="font-semibold text-gray-800">{category.name}</div>
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* Featured Books Section */}
//         <section className="mb-16">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-3xl font-bold text-gray-800">Trending This Week</h2>
//             <button 
//               onClick={() => setCurrentPage('insights')}
//               className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2"
//             >
//               View All
//               <ArrowRight className="w-5 h-5" />
//             </button>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//             {featuredBooks.map((book) => (
//               <div
//                 key={book.id}
//                 className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105"
//               >
//                 {/* Book Cover */}
//                 <div className={`${book.cover} h-64 flex items-center justify-center text-white font-bold text-xl p-4 text-center`}>
//                   {book.title}
//                 </div>
                
//                 {/* Book Info */}
//                 <div className="p-4">
//                   <h3 className="font-bold text-gray-800 mb-1 truncate">{book.title}</h3>
//                   <p className="text-sm text-gray-600 mb-3 truncate">{book.author}</p>
                  
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-1">
//                       <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
//                       <span className="text-sm font-semibold text-gray-700">{book.rating}</span>
//                     </div>
//                     <span className="text-xs text-gray-500">{book.reviews} reviews</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* ML Features Section */}
//         <section className="mb-16">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">AI-Powered Tools</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {/* Prediction Card */}
//             <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 hover:shadow-xl transition-all">
//               <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
//                 <TrendingUp className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-3">Success Predictor</h3>
//               <p className="text-gray-600 mb-6">
//                 Use Random Forest ML to predict if a book will be successful based on author history
//               </p>
//               <button
//                 onClick={() => setCurrentPage('prediction')}
//                 className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition w-full"
//               >
//                 Try Predictor
//               </button>
//             </div>

//             {/* Segmentation Card */}
//             <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-200 hover:shadow-xl transition-all">
//               <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center mb-4">
//                 <Menu className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-3">Reader Insights</h3>
//               <p className="text-gray-600 mb-6">
//                 Discover reader segments and book categories using K-Means clustering
//               </p>
//               <button
//                 onClick={() => setCurrentPage('segmentation')}
//                 className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition w-full"
//               >
//                 View Insights
//               </button>
//             </div>

//             {/* Recommendations Card */}
//             <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-200 hover:shadow-xl transition-all">
//               <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
//                 <Heart className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-3">Smart Recommendations</h3>
//               <p className="text-gray-600 mb-6">
//                 Get personalized book suggestions using hybrid KNN algorithm
//               </p>
//               <button
//                 onClick={() => setCurrentPage('recommendations')}
//                 className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition w-full"
//               >
//                 Get Suggestions
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* Stats Banner */}
//         <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-12 text-white text-center">
//           <h2 className="text-3xl font-bold mb-8">Join Our Reading Community</h2>
//           <div className="grid md:grid-cols-4 gap-8">
//             <div>
//               <div className="text-5xl font-bold mb-2">10K+</div>
//               <div className="text-white/80">Books Available</div>
//             </div>
//             <div>
//               <div className="text-5xl font-bold mb-2">50K+</div>
//               <div className="text-white/80">Active Readers</div>
//             </div>
//             <div>
//               <div className="text-5xl font-bold mb-2">4.8★</div>
//               <div className="text-white/80">Avg Rating</div>
//             </div>
//             <div>
//               <div className="text-5xl font-bold mb-2">AI</div>
//               <div className="text-white/80">Powered Tools</div>
//             </div>
//           </div>
//         </section>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-300 mt-20">
//         <div className="max-w-7xl mx-auto px-6 py-12">
//           <div className="grid md:grid-cols-4 gap-8 mb-8">
//             <div>
//               <div className="flex items-center gap-2 mb-4">
//                 <BookOpen className="w-6 h-6 text-indigo-400" />
//                 <span className="text-xl font-bold text-white">BookVerse</span>
//               </div>
//               <p className="text-sm text-gray-400">
//                 Your AI-powered book discovery platform with smart recommendations.
//               </p>
//             </div>
//             <div>
//               <h4 className="font-bold text-white mb-4">Discover</h4>
//               <ul className="space-y-2 text-sm">
//                 <li><button className="hover:text-white transition">Popular Books</button></li>
//                 <li><button className="hover:text-white transition">New Releases</button></li>
//                 <li><button className="hover:text-white transition">Categories</button></li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-bold text-white mb-4">Tools</h4>
//               <ul className="space-y-2 text-sm">
//                 <li><button onClick={() => setCurrentPage('prediction')} className="hover:text-white transition">ML Predictions</button></li>
//                 <li><button onClick={() => setCurrentPage('insights')} className="hover:text-white transition">Data Insights</button></li>
//                 <li><button onClick={() => setCurrentPage('recommendations')} className="hover:text-white transition">Recommendations</button></li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-bold text-white mb-4">Account</h4>
//               <ul className="space-y-2 text-sm">
//                 <li><button onClick={() => setCurrentPage('bookshelf')} className="hover:text-white transition">My Bookshelf</button></li>
//                 <li><button onClick={() => setCurrentPage('history')} className="hover:text-white transition">Reading History</button></li>
//                 <li><button className="hover:text-white transition">Settings</button></li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
//             © 2024 BookVerse. Powered by Machine Learning.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { BookOpen, Search, TrendingUp, Star, Menu, ArrowRight, User, LogOut } from 'lucide-react';
import Papa from 'papaparse';

export default function HomePage({ setCurrentPage }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [userName, setUserName] = useState('Guest');
  
  useEffect(() => {
    loadFeaturedBooks();
    
    // Get user name from storage
    const storedName = sessionStorage.getItem('userName');
    const storedEmail = sessionStorage.getItem('userEmail');
    if (storedName) {
      setUserName(storedName);
    } else if (storedEmail) {
      setUserName(storedEmail.split('@')[0]);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userName');
    setCurrentPage('login');
  };

  async function loadFeaturedBooks() {
    try {
      const response = await fetch('/books.csv');
      const fileData = await response.text();
      
      Papa.parse(fileData, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          // Get top rated books with high review counts
          const books = results.data
            .filter(b => b.ratings_count > 10000)
            .sort((a, b) => b.average_rating - a.average_rating)
            .slice(0, 10)
            .map(b => ({
              id: b.book_id || b.id,
              title: b.title,
              author: b.authors,
              rating: b.average_rating,
              reviews: b.ratings_count > 1000000 ? `${(b.ratings_count/1000000).toFixed(1)}M` : `${(b.ratings_count/1000).toFixed(0)}K`,
              cover: b.average_rating >= 4.5 ? 'from-emerald-600 to-teal-700' :
                     b.average_rating >= 4.0 ? 'from-indigo-900 to-purple-900' :
                     'from-blue-600 to-indigo-700'
            }));
          setFeaturedBooks(books);
        }
      });
    } catch (error) {
      console.error('Error loading books:', error);
    }
  }

  const categories = [
    { name: "Fiction", icon: "📚" },
    { name: "Science", icon: "🔬" },
    { name: "History", icon: "📜" },
    { name: "Biography", icon: "👤" },
    { name: "Self-Help", icon: "💡" },
    { name: "Mystery", icon: "🔍" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage('search', searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold text-indigo-600">
                BookVerse
              </span>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for books, authors, or ISBN..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="ml-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Search
              </button>
            </form>

            {/* Right Menu */}
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setCurrentPage('insights')}
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
              >
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Insights</span>
              </button>

              {/* Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg transition hover:bg-indigo-700"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden md:inline font-medium">{userName}</span>
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {sessionStorage.getItem('userEmail') || 'Guest'}
                      </p>
                    </div>
                    <button 
                      onClick={() => { setCurrentPage('insights'); setShowMenu(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      📊 Data Insights
                    </button>
                    <button 
                      onClick={() => { setCurrentPage('prediction'); setShowMenu(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      🎯 Predict Success
                    </button>
                    <button 
                      onClick={() => { setCurrentPage('recommendations'); setShowMenu(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      💡 Recommendations
                    </button>
                    <button 
                      onClick={() => { setCurrentPage('segmentation'); setShowMenu(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      📈 Segmentation
                    </button>
                    <hr className="my-2" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </form>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Your Next Favorite Book
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Explore 10,000+ books with AI-powered recommendations and smart predictions
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage('insights')}
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center gap-2"
              >
                <TrendingUp className="w-5 h-5" />
                Browse Collection
              </button>
              <button
                onClick={() => setCurrentPage('prediction')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Try ML Predictions
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Categories Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setCurrentPage('insights')}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-105 text-center"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <div className="font-semibold text-gray-800">{category.name}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Books Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Trending This Week</h2>
            <button 
              onClick={() => setCurrentPage('insights')}
              className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2"
            >
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {featuredBooks.map((book) => (
              <div
                key={book.id}
                onClick={() => setCurrentPage('bookDetails', book.id)}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105"
              >
                {/* Book Cover with Gradient Background */}
                <div 
                  className={`h-64 flex items-center justify-center text-white font-bold text-base p-4 text-center bg-gradient-to-br ${book.cover}`}
                  style={{ lineHeight: '1.3' }}
                >
                  <span className="drop-shadow-lg">{book.title}</span>
                </div>
                
                {/* Book Info - White Background with Dark Text */}
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-gray-900 mb-1 truncate">{book.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 truncate">{book.author}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-gray-800">{book.rating?.toFixed(1)}</span>
                    </div>
                    <span className="text-xs text-gray-500">{book.reviews} reviews</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ML Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">AI-Powered Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Prediction Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Success Predictor</h3>
              <p className="text-gray-600 mb-6">
                Use Random Forest ML to predict if a book will be successful based on author history
              </p>
              <button
                onClick={() => setCurrentPage('prediction')}
                className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition w-full"
              >
                Try Predictor
              </button>
            </div>

            {/* Segmentation Card */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Menu className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Reader Insights</h3>
              <p className="text-gray-600 mb-6">
                Discover reader segments and book categories using K-Means clustering
              </p>
              <button
                onClick={() => setCurrentPage('segmentation')}
                className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition w-full"
              >
                View Insights
              </button>
            </div>

            {/* Recommendations Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Smart Recommendations</h3>
              <p className="text-gray-600 mb-6">
                Get personalized book suggestions using hybrid KNN algorithm
              </p>
              <button
                onClick={() => setCurrentPage('recommendations')}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition w-full"
              >
                Get Suggestions
              </button>
            </div>
          </div>
        </section>

        {/* Stats Banner */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-8">Join Our Reading Community</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-5xl font-bold mb-2">10K+</div>
              <div className="text-white/80">Books Available</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50K+</div>
              <div className="text-white/80">Active Readers</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.8★</div>
              <div className="text-white/80">Avg Rating</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">AI</div>
              <div className="text-white/80">Powered Tools</div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-6 h-6 text-indigo-400" />
                <span className="text-xl font-bold text-white">BookVerse</span>
              </div>
              <p className="text-sm text-gray-400">
                Your AI-powered book discovery platform with smart recommendations.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Discover</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentPage('insights')} className="hover:text-white transition">Popular Books</button></li>
                <li><button onClick={() => setCurrentPage('insights')} className="hover:text-white transition">New Releases</button></li>
                <li><button onClick={() => setCurrentPage('insights')} className="hover:text-white transition">Categories</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentPage('prediction')} className="hover:text-white transition">ML Predictions</button></li>
                <li><button onClick={() => setCurrentPage('insights')} className="hover:text-white transition">Data Insights</button></li>
                <li><button onClick={() => setCurrentPage('recommendations')} className="hover:text-white transition">Recommendations</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">About</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition">About Us</button></li>
                <li><button className="hover:text-white transition">Contact</button></li>
                <li><button className="hover:text-white transition">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            © 2024 BookVerse. Powered by Machine Learning.
          </div>
        </div>
      </footer>
    </div>
  );
}