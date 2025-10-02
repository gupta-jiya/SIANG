import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, CheckCircle2, MapPin, Calendar, TrendingUp, FileText } from 'lucide-react';
import { mockDPRs } from '../../data/mockDPRData';
import { DPRStatus } from '../../types/dpr.types';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';

const ApprovedProjectsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [projectTypeFilter, setProjectTypeFilter] = useState<string>('all');

  // Get approved projects
  const approvedProjects = useMemo(() => {
    return mockDPRs.filter(dpr => dpr.status === DPRStatus.APPROVED);
  }, []);

  // Get unique values for filters
  const uniqueStates = useMemo(() => {
    return Array.from(new Set(approvedProjects.map(dpr => dpr.state))).sort();
  }, [approvedProjects]);

  const uniqueProjectTypes = useMemo(() => {
    return Array.from(new Set(approvedProjects.map(dpr => dpr.projectType))).sort();
  }, [approvedProjects]);

  // Apply filters and search
  const filteredProjects = useMemo(() => {
    let filtered = [...approvedProjects];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        dpr =>
          dpr.id.toLowerCase().includes(query) ||
          dpr.projectName.toLowerCase().includes(query) ||
          dpr.state.toLowerCase().includes(query) ||
          dpr.district.toLowerCase().includes(query) ||
          dpr.department.toLowerCase().includes(query)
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

    // Sort by approval date (most recent first)
    filtered.sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());

    return filtered;
  }, [approvedProjects, searchQuery, stateFilter, projectTypeFilter]);

  // Calculate total budget
  const totalBudget = useMemo(() => {
    return filteredProjects.reduce((sum, dpr) => sum + dpr.estimatedBudget, 0);
  }, [filteredProjects]);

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

  const resetFilters = () => {
    setSearchQuery('');
    setStateFilter('all');
    setProjectTypeFilter('all');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Approved Projects</h1>
        <p className="text-gray-600 mt-1 text-sm">
          View all approved DPRs ready for implementation
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Approved</p>
              <p className="text-2xl font-bold text-gray-900">{approvedProjects.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <MapPin className="h-8 w-8 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">States Covered</p>
              <p className="text-2xl font-bold text-gray-900">{uniqueStates.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by DPR ID, Project Name, State, District, or Department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            Showing {filteredProjects.length} of {approvedProjects.length} approved projects
          </div>
        </div>
      </Card>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <Card>
          <div className="p-12 text-center">
            <CheckCircle2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No approved projects found
            </h3>
            <p className="text-gray-600">
              {searchQuery || stateFilter !== 'all' || projectTypeFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No projects have been approved yet'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{project.id}</h3>
                      <StatusBadge status={project.status} size="small" />
                    </div>
                    <p className="text-sm text-gray-700 font-medium">{project.projectName}</p>
                  </div>
                  <Link to={`/engineer/review/${project.id}`}>
                    <Button variant="outline" size="small">
                      <FileText className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </Link>
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Location</p>
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                      {project.state}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">District</p>
                    <p className="text-sm text-gray-900">{project.district}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Project Type</p>
                    <p className="text-sm text-gray-900">{project.projectType}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Budget</p>
                    <p className="text-sm font-semibold text-primary">{formatCurrency(project.estimatedBudget)}</p>
                  </div>
                </div>

                {/* Department */}
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-500 mb-1">Department</p>
                  <p className="text-sm text-gray-900">{project.department}</p>
                </div>

                {/* AI Score & Risk */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">AI Score</p>
                    {project.aiScore && (
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        project.aiScore >= 80
                          ? 'bg-green-100 text-green-800'
                          : project.aiScore >= 60
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {project.aiScore}/100
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Risk Level</p>
                    {project.riskLevel && (
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        project.riskLevel === 'Low'
                          ? 'bg-green-100 text-green-800'
                          : project.riskLevel === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {project.riskLevel}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Approved On</p>
                    <div className="flex items-center text-xs text-gray-900">
                      <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                      {formatDate(project.lastUpdated)}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Category Breakdown */}
      {approvedProjects.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Project Type Distribution</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {uniqueProjectTypes.map((type) => {
              const count = approvedProjects.filter(p => p.projectType === type).length;
              const budget = approvedProjects
                .filter(p => p.projectType === type)
                .reduce((sum, p) => sum + p.estimatedBudget, 0);

              return (
                <div key={type} className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{count}</div>
                  <div className="text-xs text-gray-600 mt-1">{type}</div>
                  <div className="text-xs text-gray-500 mt-1">{formatCurrency(budget)}</div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
};

export default ApprovedProjectsPage;
