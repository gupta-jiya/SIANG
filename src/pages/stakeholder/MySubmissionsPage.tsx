import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { mockDPRs } from '../../data/mockDPRData';
import { DPRStatus } from '../../types/dpr.types';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';

const MySubmissionsPage: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Get DPRs for current user by email
  const userDPRs = useMemo(() => {
    if (!user?.email) return [];
    return mockDPRs.filter(dpr => dpr.stakeholderEmail === user.email);
  }, [user?.email]);

  // Filter DPRs based on search and status
  const filteredDPRs = useMemo(() => {
    let filtered = userDPRs;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (dpr) =>
          dpr.projectName.toLowerCase().includes(query) ||
          dpr.id.toLowerCase().includes(query) ||
          dpr.projectType.toLowerCase().includes(query) ||
          dpr.state.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((dpr) => dpr.status === statusFilter);
    }

    return filtered;
  }, [userDPRs, searchQuery, statusFilter]);

  // Format currency in INR
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Get unique statuses for filter dropdown
  const availableStatuses = useMemo(() => {
    const statuses = new Set(userDPRs.map((dpr) => dpr.status));
    return Array.from(statuses);
  }, [userDPRs]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-dark">My Submissions</h1>
        <p className="text-gray-600 mt-1">
          View and manage all your DPR submissions
        </p>
      </div>

      {/* Search and Filter Section */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by DPR ID, Project Name, Category, or Location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white cursor-pointer min-w-[200px]"
            >
              <option value="all">All Statuses</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {status
                    .split('_')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredDPRs.length} of {userDPRs.length} submissions
        </div>
      </Card>

      {/* DPR Submissions Table */}
      <Card padding="none">
        {filteredDPRs.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No submissions found
            </h3>
            <p className="text-gray-600">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'You have not submitted any DPRs yet'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    DPR ID
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Project Name
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Type
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Budget (₹)
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Submission Date
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDPRs.map((dpr) => (
                  <tr
                    key={dpr.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6 text-sm font-medium text-primary">
                      {dpr.id}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-700 max-w-xs">
                      <div className="truncate" title={dpr.projectName}>
                        {dpr.projectName}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-700">
                      {dpr.projectType}
                    </td>
                    <td className="py-4 px-6 text-sm font-medium text-gray-700">
                      {formatCurrency(dpr.estimatedBudget)}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {formatDate(dpr.submissionDate)}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={dpr.status} size="small" />
                    </td>
                    <td className="py-4 px-6">
                      <Link to={`/stakeholder/submissions/${dpr.id}`}>
                        <Button variant="outline" size="small">
                          View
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

      {/* Statistics Summary */}
      {userDPRs.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold text-secondary-dark mb-4">
            Submission Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {Object.values(DPRStatus).map((status) => {
              const count = userDPRs.filter((dpr) => dpr.status === status).length;
              if (count === 0) return null;
              return (
                <div
                  key={status}
                  className="text-center p-3 bg-gray-50 rounded-lg"
                >
                  <div className="text-2xl font-bold text-primary">{count}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {status
                      .split('_')
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
};

export default MySubmissionsPage;
