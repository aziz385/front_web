// src/pages/BookInsightsPage.js
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { BookOpen, TrendingUp, Star, Users, ArrowLeft, Globe, Calendar, MessageSquare, Award } from 'lucide-react';
import Papa from 'papaparse';
import './BookInsightsPage.css';

const BookInsightsPage = ({ setCurrentPage }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/books.csv');
        const fileData = await response.text();
        
        Papa.parse(fileData, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            processData(results.data);
          },
          error: (err) => {
            setError('Failed to parse CSV: ' + err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError('Failed to load file: ' + err.message);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const processData = (rawData) => {
    try {
      const cleanData = rawData.filter(row => 
        row && row.average_rating && row.ratings_count
      );

      // Top rated books
      const topBooks = cleanData
        .filter(b => (b.ratings_count || 0) >= 1000)
        .sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0))
        .slice(0, 10)
        .map(b => ({
          title: (b.title || '').substring(0, 30) + '...',
          rating: b.average_rating,
          reviews: b.ratings_count
        }));

      // Rating distribution
      const ratingDist = [
        { rating: '1 Star', count: cleanData.reduce((sum, b) => sum + (b.ratings_1 || 0), 0) },
        { rating: '2 Stars', count: cleanData.reduce((sum, b) => sum + (b.ratings_2 || 0), 0) },
        { rating: '3 Stars', count: cleanData.reduce((sum, b) => sum + (b.ratings_3 || 0), 0) },
        { rating: '4 Stars', count: cleanData.reduce((sum, b) => sum + (b.ratings_4 || 0), 0) },
        { rating: '5 Stars', count: cleanData.reduce((sum, b) => sum + (b.ratings_5 || 0), 0) }
      ];

      // Publication year trends
      const yearData = cleanData
        .filter(b => b.original_publication_year && b.original_publication_year > 1950 && b.original_publication_year < 2024)
        .reduce((acc, book) => {
          const year = Math.floor(book.original_publication_year);
          if (!acc[year]) acc[year] = { year, count: 0, avgRating: 0, totalRating: 0 };
          acc[year].count++;
          acc[year].totalRating += book.average_rating || 0;
          return acc;
        }, {});

      const yearTrends = Object.values(yearData)
        .map(y => ({ ...y, avgRating: y.totalRating / y.count }))
        .sort((a, b) => a.year - b.year)
        .filter((_, i, arr) => i % 3 === 0 || i === arr.length - 1);

      // Top authors
      const authorData = cleanData.reduce((acc, book) => {
        const author = (book.authors || 'Unknown').split(',')[0].trim();
        if (!acc[author]) acc[author] = { author, count: 0, avgRating: 0, totalRating: 0, totalReviews: 0 };
        acc[author].count++;
        acc[author].totalRating += book.average_rating || 0;
        acc[author].totalReviews += book.ratings_count || 0;
        return acc;
      }, {});

      const topAuthors = Object.values(authorData)
        .map(a => ({ ...a, avgRating: a.totalRating / a.count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10)
        .map(a => ({ author: a.author.substring(0, 20), books: a.count, rating: a.avgRating.toFixed(2) }));

      // NEW: Language distribution
      const languageData = cleanData
        .filter(b => b.language_code)
        .reduce((acc, book) => {
          const lang = book.language_code || 'unknown';
          if (!acc[lang]) acc[lang] = { language: lang, count: 0 };
          acc[lang].count++;
          return acc;
        }, {});

      const languageDist = Object.values(languageData)
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)
        .map(l => ({ 
          language: l.language.toUpperCase(), 
          count: l.count 
        }));

      // NEW: Books by decade
      const decadeData = cleanData
        .filter(b => b.original_publication_year && b.original_publication_year >= 1900)
        .reduce((acc, book) => {
          const decade = Math.floor(book.original_publication_year / 10) * 10;
          if (!acc[decade]) acc[decade] = { decade: `${decade}s`, count: 0, avgRating: 0, totalRating: 0 };
          acc[decade].count++;
          acc[decade].totalRating += book.average_rating || 0;
          return acc;
        }, {});

      const booksByDecade = Object.values(decadeData)
        .map(d => ({ ...d, avgRating: (d.totalRating / d.count).toFixed(2) }))
        .sort((a, b) => parseInt(a.decade) - parseInt(b.decade));

      // NEW: Most reviewed books
      const mostReviewed = cleanData
        .sort((a, b) => (b.ratings_count || 0) - (a.ratings_count || 0))
        .slice(0, 10)
        .map(b => ({
          title: (b.title || '').substring(0, 25) + '...',
          reviews: b.ratings_count,
          rating: b.average_rating
        }));

      // NEW: Author rating trends (top 5 authors with most books)
      const topAuthorsForTrends = Object.values(authorData)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      const authorRatingTrends = topAuthorsForTrends.map(author => {
        const authorBooks = cleanData
          .filter(b => (b.authors || '').includes(author.author))
          .sort((a, b) => (a.original_publication_year || 0) - (b.original_publication_year || 0));
        
        return {
          author: author.author.substring(0, 15),
          avgRating: (author.totalRating / author.count).toFixed(2),
          books: author.count,
          trend: authorBooks.length > 1 ? 
            (authorBooks[authorBooks.length - 1].average_rating > authorBooks[0].average_rating ? '↑' : '↓') : '→'
        };
      });

      // Key stats
      const stats = {
        totalBooks: cleanData.length,
        avgRating: (cleanData.reduce((sum, b) => sum + (b.average_rating || 0), 0) / cleanData.length).toFixed(2),
        totalReviews: cleanData.reduce((sum, b) => sum + (b.ratings_count || 0), 0),
        uniqueAuthors: new Set(cleanData.map(b => (b.authors || '').split(',')[0].trim())).size,
        totalLanguages: Object.keys(languageData).length,
        mostReviewedBook: mostReviewed[0]
      };

      setData({ 
        topBooks, 
        ratingDist, 
        yearTrends, 
        topAuthors, 
        stats,
        languageDist,
        booksByDecade,
        mostReviewed,
        authorRatingTrends
      });
      setLoading(false);
    } catch (err) {
      setError('Failed to process data: ' + err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading your book data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <p className="error-title">Error Loading Data</p>
          <p className="error-message">{error}</p>
          <button onClick={() => setCurrentPage('home')} className="back-button">
            <ArrowLeft /> Back to Home
          </button>
        </div>
      </div>
    );
  }

  const COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

  return (
    <div className="insights-container">
      <div className="insights-wrapper">
        <button onClick={() => setCurrentPage('home')} className="back-btn">
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="header">
          <h1 className="title">
            <BookOpen className="title-icon" />
            Book Insights Dashboard
          </h1>
          <p className="subtitle">Analyzing {data.stats.totalBooks.toLocaleString()} books from your Goodreads dataset</p>
        </div>

        {/* Key Stats - Extended */}
        <div className="stats-grid">
          <StatCard 
            icon={<BookOpen size={32} />}
            label="Total Books"
            value={data.stats.totalBooks.toLocaleString()}
            color="purple"
          />
          <StatCard 
            icon={<Star size={32} />}
            label="Avg Rating"
            value={data.stats.avgRating}
            color="yellow"
          />
          <StatCard 
            icon={<Users size={32} />}
            label="Total Reviews"
            value={(data.stats.totalReviews / 1000000).toFixed(1) + 'M'}
            color="blue"
          />
          <StatCard 
            icon={<TrendingUp size={32} />}
            label="Unique Authors"
            value={data.stats.uniqueAuthors.toLocaleString()}
            color="green"
          />
          <StatCard 
            icon={<Globe size={32} />}
            label="Languages"
            value={data.stats.totalLanguages}
            color="orange"
          />
          <StatCard 
            icon={<MessageSquare size={32} />}
            label="Most Reviewed"
            value={data.stats.mostReviewedBook.title.substring(0, 20)}
            color="pink"
          />
        </div>

        {/* Charts Grid - Original */}
        <div className="charts-grid">
          <ChartCard title="Top 10 Highest Rated Books" subtitle="Minimum 1,000 reviews">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.topBooks} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 5]} />
                <YAxis type="category" dataKey="title" width={150} style={{ fontSize: '12px' }} />
                <Tooltip />
                <Bar dataKey="rating" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Overall Rating Distribution" subtitle="Across all books">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.ratingDist}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ rating, percent }) => `${rating}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {data.ratingDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Books Published Over Time" subtitle="1950-2023">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.yearTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} name="Books Published" />
                <Line type="monotone" dataKey="avgRating" stroke="#10b981" strokeWidth={2} name="Avg Rating" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Most Prolific Authors" subtitle="By number of books">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.topAuthors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="author" angle={-45} textAnchor="end" height={100} style={{ fontSize: '11px' }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="books" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* NEW ANALYSES SECTION */}
        <div className="section-divider">
          <h2 className="section-title">Advanced Analytics</h2>
        </div>

        <div className="charts-grid">
          {/* Language Distribution */}
          <ChartCard title="Language Distribution" subtitle="Top 8 languages in dataset">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.languageDist}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ language, percent }) => `${language} (${(percent * 100).toFixed(1)}%)`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {data.languageDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Books by Decade */}
          <ChartCard title="Books by Decade" subtitle="Publication trends since 1900">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.booksByDecade}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="decade" angle={-45} textAnchor="end" height={80} />
                <YAxis yAxisId="left" orientation="left" stroke="#8b5cf6" />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="count" fill="#8b5cf6" name="Books Published" />
                <Bar yAxisId="right" dataKey="avgRating" fill="#10b981" name="Avg Rating" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Most Reviewed Books */}
          <ChartCard title="Most Reviewed Books" subtitle="Top 10 by review count">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.mostReviewed} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="title" width={130} style={{ fontSize: '11px' }} />
                <Tooltip />
                <Bar dataKey="reviews" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Author Rating Trends */}
          <ChartCard title="Top Authors: Rating Analysis" subtitle="Most prolific authors and their ratings">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.authorRatingTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="author" angle={-45} textAnchor="end" height={100} style={{ fontSize: '11px' }} />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" domain={[0, 5]} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="books" fill="#6366f1" name="Number of Books" />
                <Bar yAxisId="right" dataKey="avgRating" fill="#ec4899" name="Avg Rating" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Enhanced Insights */}
        <div className="insights-box">
          <h2 className="insights-title">Key Insights & Discoveries</h2>
          <div className="insights-grid">
            <InsightCard
              icon={<Globe size={24} />}
              title="Global Reach"
              text={`Books are published in ${data.stats.totalLanguages} different languages, with ${data.languageDist[0].language} being the most common (${data.languageDist[0].count.toLocaleString()} books).`}
              color="blue"
            />
            <InsightCard
              icon={<Calendar size={24} />}
              title="Publication Trends"
              text={`The ${data.booksByDecade[data.booksByDecade.length - 1].decade} saw ${data.booksByDecade[data.booksByDecade.length - 1].count} books published, showing ${data.booksByDecade[data.booksByDecade.length - 1].count > data.booksByDecade[data.booksByDecade.length - 2].count ? 'growth' : 'stabilization'} in recent years.`}
              color="purple"
            />
            <InsightCard
              icon={<MessageSquare size={24} />}
              title="Reader Engagement"
              text={`"${data.mostReviewed[0].title}" leads with ${(data.mostReviewed[0].reviews / 1000).toFixed(0)}K reviews, showing exceptional reader engagement.`}
              color="orange"
            />
            <InsightCard
              icon={<Award size={24} />}
              title="Author Excellence"
              text={`Top author ${data.authorRatingTrends[0].author} maintains a ${data.authorRatingTrends[0].avgRating} average rating across ${data.authorRatingTrends[0].books} books.`}
              color="green"
            />
            <InsightCard
              icon={<Star size={24} />}
              title="Quality Bias"
              text={`${((data.ratingDist[3].count + data.ratingDist[4].count) / data.ratingDist.reduce((s, r) => s + r.count, 0) * 100).toFixed(0)}% of all ratings are 4-5 stars, indicating positive reader selection bias.`}
              color="yellow"
            />
            <InsightCard
              icon={<TrendingUp size={24} />}
              title="Historical Quality"
              text={`Books from the ${data.booksByDecade.reduce((max, d) => parseFloat(d.avgRating) > parseFloat(max.avgRating) ? d : max).decade} have the highest average rating (${data.booksByDecade.reduce((max, d) => parseFloat(d.avgRating) > parseFloat(max.avgRating) ? d : max).avgRating} stars).`}
              color="pink"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => {
  return (
    <div className="stat-card">
      <div className={`stat-icon stat-icon-${color}`}>
        {icon}
      </div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
};

const ChartCard = ({ title, subtitle, children }) => (
  <div className="chart-card">
    <h3 className="chart-title">{title}</h3>
    <p className="chart-subtitle">{subtitle}</p>
    {children}
  </div>
);

const InsightCard = ({ icon, title, text, color }) => (
  <div className="insight-card">
    <div className={`insight-icon insight-icon-${color}`}>
      {icon}
    </div>
    <h4 className="insight-card-title">{title}</h4>
    <p className="insight-card-text">{text}</p>
  </div>
);

export default BookInsightsPage;