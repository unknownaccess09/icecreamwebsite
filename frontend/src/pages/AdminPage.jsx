import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [feedback, setFeedback] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');

  const handleLogin = (e) => {
    e.preventDefault();
    if (token.trim()) {
      setIsAuthenticated(true);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchData();
  }, [isAuthenticated, sortBy, sortOrder]);

  const fetchData = async () => {
    setLoading(true);
    setError('');

    try {
      const [feedbackRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/feedback?sort=${sortBy}&order=${sortOrder}`, {
          headers: { 'x-admin-token': token },
        }),
        fetch(`${API_URL}/api/feedback/stats`, {
          headers: { 'x-admin-token': token },
        }),
      ]);

      const feedbackData = await feedbackRes.json();
      const statsData = await statsRes.json();

      if (!feedbackRes.ok) {
        setError(feedbackData.message || 'Failed to fetch feedback');
        setIsAuthenticated(false);
        return;
      }

      setFeedback(feedbackData.data || []);
      if (statsRes.ok) {
        setStats(statsData.data || null);
      }
    } catch (err) {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const getSortIcon = (column) => {
    if (sortBy !== column) return '↕️';
    return sortOrder === 'asc' ? '⬆️' : '⬇️';
  };

  const renderStars = (rating) => '⭐'.repeat(rating) + '☆'.repeat(5 - rating);

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="blob-bg min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 md:p-10 w-full max-w-md animate-scale-in">
          <div className="text-center mb-6">
            <span className="text-5xl mb-4 block">🔐</span>
            <h1 className="font-heading text-3xl font-bold text-chocolate-dark mb-2">Admin Access</h1>
            <p className="font-body text-sm text-chocolate/60">Enter your admin token to view feedback</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-red-50 border-2 border-red-200 text-red-700 text-sm font-body animate-fade-in">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              type="password"
              id="admin-token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter admin token..."
              className="fancy-input mb-4"
              required
            />
            <button type="submit" className="btn-primary w-full">
              🍦 Access Dashboard
            </button>
          </form>

          <Link
            to="/"
            className="block text-center mt-4 text-sm text-chocolate/50 hover:text-cherry transition-colors font-body"
          >
            ← Back to feedback form
          </Link>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="blob-bg min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-chocolate-dark">
              🍦 Admin Dashboard
            </h1>
            <p className="font-body text-sm text-chocolate/60 mt-1">
              Viewing all customer feedback
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="btn-secondary text-sm" disabled={loading}>
              🔄 Refresh
            </button>
            <Link to="/" className="btn-secondary text-sm">
              ← Back
            </Link>
          </div>
        </div>
      </div>

      {/* Stats cards */}
      {stats && (
        <div className="max-w-6xl mx-auto mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 text-center">
            <div className="text-3xl mb-1">📝</div>
            <div className="font-heading text-2xl font-bold text-chocolate-dark">{stats.total_feedback || 0}</div>
            <div className="font-body text-xs text-chocolate/50">Total Reviews</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl mb-1">⭐</div>
            <div className="font-heading text-2xl font-bold text-chocolate-dark">{stats.avg_rating || '—'}</div>
            <div className="font-body text-xs text-chocolate/50">Avg Rating</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl mb-1">🏆</div>
            <div className="font-heading text-2xl font-bold text-chocolate-dark">
              {stats.top_flavors?.[0]?.flavor || '—'}
            </div>
            <div className="font-body text-xs text-chocolate/50">Top Flavor</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-3xl mb-1">🕒</div>
            <div className="font-heading text-sm font-bold text-chocolate-dark">
              {stats.latest_feedback
                ? new Date(stats.latest_feedback).toLocaleDateString()
                : '—'}
            </div>
            <div className="font-body text-xs text-chocolate/50">Latest Review</div>
          </div>
        </div>
      )}

      {/* Feedback table */}
      <div className="max-w-6xl mx-auto">
        <div className="glass-card overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="spinner mx-auto mb-3" style={{ borderTopColor: '#FF5C7A', borderColor: 'rgba(255,92,122,0.2)' }} />
              <p className="font-body text-chocolate/50">Loading feedback...</p>
            </div>
          ) : feedback.length === 0 ? (
            <div className="p-12 text-center">
              <span className="text-5xl block mb-3">🍨</span>
              <p className="font-heading text-xl text-chocolate/50">No feedback yet</p>
              <p className="font-body text-sm text-chocolate/40">Feedback submissions will appear here</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-pastel-cream/50 border-b border-pastel-pink/20">
                    <th className="px-4 py-3 font-heading text-sm text-chocolate/70">#</th>
                    <th className="px-4 py-3 font-heading text-sm text-chocolate/70">Name</th>
                    <th className="px-4 py-3 font-heading text-sm text-chocolate/70">Contact</th>
                    <th
                      className="px-4 py-3 font-heading text-sm text-chocolate/70 cursor-pointer hover:text-cherry transition-colors"
                      onClick={() => handleSort('rating')}
                    >
                      Rating {getSortIcon('rating')}
                    </th>
                    <th className="px-4 py-3 font-heading text-sm text-chocolate/70">Flavor</th>
                    <th className="px-4 py-3 font-heading text-sm text-chocolate/70 min-w-[200px]">Comment</th>
                    <th
                      className="px-4 py-3 font-heading text-sm text-chocolate/70 cursor-pointer hover:text-cherry transition-colors"
                      onClick={() => handleSort('created_at')}
                    >
                      Date {getSortIcon('created_at')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {feedback.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-pastel-pink/10 hover:bg-pastel-cream/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-body text-sm text-chocolate/40">{index + 1}</td>
                      <td className="px-4 py-3 font-body text-sm text-chocolate-dark">
                        {item.name || <span className="text-chocolate/30 italic">Anonymous</span>}
                      </td>
                      <td className="px-4 py-3 font-body text-sm text-chocolate/60">
                        {item.contact || <span className="text-chocolate/30">—</span>}
                      </td>
                      <td className="px-4 py-3 font-body text-sm">{renderStars(item.rating)}</td>
                      <td className="px-4 py-3 font-body text-sm text-chocolate-dark">
                        <span className="inline-block px-2 py-1 rounded-xl bg-pastel-mint/50 text-xs font-medium">
                          {item.flavor}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-body text-sm text-chocolate/70 max-w-xs truncate">
                        {item.comment}
                      </td>
                      <td className="px-4 py-3 font-body text-xs text-chocolate/40">
                        {new Date(item.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
