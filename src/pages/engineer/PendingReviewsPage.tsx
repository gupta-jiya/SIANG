import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, AlertCircle } from 'lucide-react';
import { mockDPRs } from '../../data/mockDPRData';
import { DPRStatus } from '../../types/dpr.types';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';

type SortField = 'date' | 'budget' | 'aiScore' | 'state';
type SortOrder = 'asc' | 'desc';

const PendingReviewsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [projectTypeFilter, setProjectTypeFilter] = useState<string>('all');
  const [aiScoreFilter, setAiScoreFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Get pending reviews (AI_ACCEPTED and UNDER_ENGINEER_REVIEW)
  const pendingReviews = useMemo(() => {
    return mockDPRs.filter(
      dpr => dpr.status === DPRStatus.AI_ACCEPTED || dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW
    );
  }, []);

  // Get unique values for filters
  const uniqueStates = useMemo(() => {
    return Array.from(new Set(pendingReviews.map(dpr => dpr.state))).sort();
  }, [pendingReviews]);

  const uniqueProjectTypes = useMemo(() => {
    return Array.from(new Set(pendingReviews.map(dpr => dpr.projectType))).sort();
  }, [pendingReviews]);

  // Apply filters and search
  const filteredReviews = useMemo(() => {
    let filtered = [...pendingReviews];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        dpr =>
          dpr.id.toLowerCase().includes(query) ||
          dpr.projectName.toLowerCase().includes(query) ||
          dpr.state.toLowerCase().includes(query) ||
          dpr.district.toLowerCase().includes(query)
      );
    }

    // State filter
    if (stateFilter !== 'all') {
      filtered = filtered.filter(dpr => dpr.state === stateFilter);
    }

    // Project type filter
    if (projectTypeFilter !== 'all') {
      filtered = filtered.filter(dpr => dpr.projectType === projectTypeFilter);
    }

    // AI score filter
    if (aiScoreFilter !== 'all') {
      filtered = filtered.filter(dpr => {
        if (!dpr.aiScore) return false;
        if (aiScoreFilter === 'high') return dpr.aiScore >= 80;
        if (aiScoreFilter === 'medium') return dpr.aiScore >= 60 && dpr.aiScore < 80;
        if (aiScoreFilter === 'low') return dpr.aiScore < 60;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'date':
          comparison = new Date(a.submissionDate).getTime() - new Date(b.submissionDate).getTime();
          break;
        case 'budget':
          comparison = a.estimatedBudget - b.estimatedBudget;
          break;
        case 'aiScore':
          comparison = (a.aiScore || 0) - (b.aiScore || 0);
          break;
        case 'state':
          comparison = a.state.localeCompare(b.state);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [pendingReviews, searchQuery, stateFilter, projectTypeFilter, aiScoreFilter, sortField, sortOrder]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setStateFilter('all');
    setProjectTypeFilter('all');
    setAiScoreFilter('all');
    setSortField('date');
    setSortOrder('desc');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pending Reviews</h1>
        <p className="text-gray-600 mt-1 text-sm">
          Review and evaluate DPRs awaiting engineer approval
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by DPR ID, Project Name, State, or District..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* State Filter */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">State</label>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              >
                <option value="all">All States</option>
                {uniqueStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Project Type Filter */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Project Type</label>
              <select
                value={projectTypeFilter}
                onChange={(e) => setProjectTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              >
                <option value="all">All Types</option>
                {uniqueProjectTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* AI Score Filter */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">AI Score Range</label>
              <select
                value={aiScoreFilter}
                onChange={(e) => setAiScoreFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              >
                <option value="all">All Scores</option>
                <option value="high">High (80-100)</option>
                <option value="medium">Medium (60-79)</option>
                <option value="low">Low (&lt;60)</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <Button variant="outline" onClick={resetFilters} className="w-full">
                <Filter className="h-4 w-4 mr-2" />
                Reset Filters
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-sm text-gray-600 border-t border-gray-200 pt-3">
            Showing {filteredReviews.length} of {pendingReviews.length} pending reviews
          </div>
        </div>
      </Card>

      {/* Reviews Table */}
      <Card padding="none">
        {filteredReviews.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No pending reviews found
            </h3>
            <p className="text-gray-600">
              {searchQuery || stateFilter !== 'all' || projectTypeFilter !== 'all' || aiScoreFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'All DPRs have been reviewed'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    DPR ID
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Project Name
                  </th>
                  <th
                    className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => toggleSort('state')}
                  >
                    <div className="flex items-center">
                      State
                      <ArrowUpDown className="h-3 w-3 ml-1" />
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Type
                  </th>
                  <th
                    className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => toggleSort('budget')}
                  >
                    <div className="flex items-center">
                      Budget
                      <ArrowUpDown className="h-3 w-3 ml-1" />
                    </div>
                  </th>
                  <th
                    className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => toggleSort('aiScore')}
                  >
                    <div className="flex items-center">
                      AI Score
                      <ArrowUpDown className="h-3 w-3 ml-1" />
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Risk
                  </th>
                  <th
                    className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => toggleSort('date')}
                  >
                    <div className="flex items-center">
                      Submitted
                      <ArrowUpDown className="h-3 w-3 ml-1" />
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredReviews.map((dpr) => (
                  <tr key={dpr.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium text-primary">
                      {dpr.id}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-900 max-w-xs">
                      <div className="truncate" title={dpr.projectName}>
                        {dpr.projectName}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {dpr.state}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {dpr.projectType}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {formatCurrency(dpr.estimatedBudget)}
                    </td>
                    <td className="py-4 px-4">
                      {dpr.aiScore && (
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          dpr.aiScore >= 80
                            ? 'bg-green-100 text-green-800'
                            : dpr.aiScore >= 60
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {dpr.aiScore}/100
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {dpr.riskLevel && (
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          dpr.riskLevel === 'Low'
                            ? 'bg-green-100 text-green-800'
                            : dpr.riskLevel === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {dpr.riskLevel}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {formatDate(dpr.submissionDate)}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge status={dpr.status} size="small" />
                    </td>
                    <td className="py-4 px-4">
                      <Link to={`/engineer/review/${dpr.id}`}>
                        <Button variant="outline" size="small">
                          Review
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Quick Stats */}
      {pendingReviews.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Quick Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary">{pendingReviews.length}</div>
              <div className="text-xs text-gray-600 mt-1">Total Pending</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-700">
                {pendingReviews.filter(d => d.aiScore && d.aiScore >= 80).length}
              </div>
              <div className="text-xs text-gray-600 mt-1">High AI Score</div>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-700">
                {pendingReviews.filter(d => d.aiScore && d.aiScore >= 60 && d.aiScore < 80).length}
              </div>
              <div className="text-xs text-gray-600 mt-1">Medium AI Score</div>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-700">
                {pendingReviews.filter(d => d.riskLevel === 'High').length}
              </div>
              <div className="text-xs text-gray-600 mt-1">High Risk</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default PendingReviewsPage;
