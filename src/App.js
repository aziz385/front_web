// // // src/App.js
// // import React, { useState } from 'react';
// // import HomePage from './pages/HomePage';
// // import PredictionPage from './pages/PredictionPage';
// // import SegmentationPage from './pages/SegmentationPage';
// // import RecommendationsPage from './pages/RecommendationsPage';
// // import BookInsightsPage from './pages/BookInsightsPage'; // ADD THIS

// // function App() {
// //   const [currentPage, setCurrentPage] = useState('home');

// //   return (
// //     <>
// //       {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
// //       {currentPage === 'prediction' && <PredictionPage setCurrentPage={setCurrentPage} />}
// //       {currentPage === 'segmentation' && <SegmentationPage setCurrentPage={setCurrentPage} />}
// //       {currentPage === 'recommendations' && <RecommendationsPage setCurrentPage={setCurrentPage} />}
// //       {currentPage === 'insights' && <BookInsightsPage setCurrentPage={setCurrentPage} />} {/* ADD THIS */}
// //     </>
// //   );
// // }

// // export default App;
// // src/App.js
// import React, { useState, useEffect } from 'react';
// import HomePage from './pages/HomePage';
// import LoginPage from './pages/LoginPage';
// import SignupPage from './pages/SignupPage';
// import BookDetailsPage from './pages/BookDetailsPage';
// import PredictionPage from './pages/PredictionPage';
// import SegmentationPage from './pages/SegmentationPage';
// import RecommendationsPage from './pages/RecommendationsPage';
// import BookInsightsPage from './pages/BookInsightsPage';

// function App() {
//   const [currentPage, setCurrentPage] = useState('login');
//   const [selectedBookId, setSelectedBookId] = useState(null);

//   // Check if user is logged in on mount
//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem('isLoggedIn');
//     if (isLoggedIn === 'true') {
//       setCurrentPage('home');
//     }
//   }, []);

//   // Modified setCurrentPage to handle book details with ID
//   const handlePageChange = (page, bookId = null) => {
//     setCurrentPage(page);
//     if (bookId) setSelectedBookId(bookId);
//   };

//   return (
//     <>
//       {currentPage === 'login' && <LoginPage setCurrentPage={handlePageChange} />}
//       {currentPage === 'signup' && <SignupPage setCurrentPage={handlePageChange} />}
//       {currentPage === 'home' && <HomePage setCurrentPage={handlePageChange} />}
//       {currentPage === 'bookDetails' && <BookDetailsPage setCurrentPage={handlePageChange} bookId={selectedBookId} />}
//       {currentPage === 'prediction' && <PredictionPage setCurrentPage={handlePageChange} />}
//       {currentPage === 'segmentation' && <SegmentationPage setCurrentPage={handlePageChange} />}
//       {currentPage === 'recommendations' && <RecommendationsPage setCurrentPage={handlePageChange} />}
//       {currentPage === 'insights' && <BookInsightsPage setCurrentPage={handlePageChange} />}
//     </>
//   );
// }

// export default App;
// src/App.js
import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SearchResultsPage from './pages/SearchResultsPage';
import BookDetailsPage from './pages/BookDetailsPage';
import PredictionPage from './pages/PredictionPage';
import SegmentationPage from './pages/SegmentationPage';
import RecommendationsPage from './pages/RecommendationsPage';
import BookInsightsPage from './pages/BookInsightsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Check if user is logged in on mount
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      setCurrentPage('home');
    }
  }, []);

  // Modified setCurrentPage to handle book details with ID and search with query
  const handlePageChange = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'bookDetails') {
      setSelectedBookId(data);
    } else if (page === 'search') {
      setSearchQuery(data);
    }
  };

  return (
    <>
      {currentPage === 'login' && <LoginPage setCurrentPage={handlePageChange} />}
      {currentPage === 'signup' && <SignupPage setCurrentPage={handlePageChange} />}
      {currentPage === 'home' && <HomePage setCurrentPage={handlePageChange} />}
      {currentPage === 'search' && <SearchResultsPage setCurrentPage={handlePageChange} searchQuery={searchQuery} />}
      {currentPage === 'bookDetails' && <BookDetailsPage setCurrentPage={handlePageChange} bookId={selectedBookId} />}
      {currentPage === 'prediction' && <PredictionPage setCurrentPage={handlePageChange} />}
      {currentPage === 'segmentation' && <SegmentationPage setCurrentPage={handlePageChange} />}
      {currentPage === 'recommendations' && <RecommendationsPage setCurrentPage={handlePageChange} />}
      {currentPage === 'insights' && <BookInsightsPage setCurrentPage={handlePageChange} />}
    </>
  );
}

export default App;