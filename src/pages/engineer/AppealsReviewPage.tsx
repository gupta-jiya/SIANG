import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, AlertTriangle, CheckCircle2, XCircle, FileText, Calendar, User, MessageSquare } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { DPRStatus } from '../../types/dpr.types';

// Mock appeals data
interface Appeal {
  id: string;
  dprId: string;
  projectName: string;
  stakeholderName: string;
  stakeholderEmail: string;
  state: string;
  appealDate: string;
  appealReason: string;
  originalDecision: 'AI_REJECTED' | 'ENGINEER_REJECTED';
  status: 'Pending' | 'Under Review' | 'Accepted' | 'Rejected';
  aiScore?: number;
  engineerComments?: string;
}

const mockAppeals: Appeal[] = [
  {
    id: 'APP-2024-001',
    dprId: 'DPR-2024-005',
    projectName: 'Healthcare Center - Manipur',
    stakeholderName: 'Dr. Biren Singh',
    stakeholderEmail: 'biren.singh@manipur.gov.in',
    state: 'Manipur',
    appealDate: '2024-12-18',
    appealReason: 'The AI evaluation did not account for the critical healthcare needs in the remote areas of Manipur. We have additional documentation showing community demand and local government support.',
    originalDecision: 'AI_REJECTED',
    status: 'Pending',
    aiScore: 58,
    engineerComments: 'Budget estimation appears incomplete'
  },
  {
    id: 'APP-2024-002',
    dprId: 'DPR-2024-008',
    projectName: 'Agricultural Training Center - Sikkim',
    stakeholderName: 'Prem Singh Tamang',
    stakeholderEmail: 'prem.tamang@sikkim.gov.in',
    state: 'Sikkim',
    appealDate: '2024-12-20',
    appealReason: 'Request for reconsideration based on revised project scope and updated feasibility study with environmental clearance certificates.',
    originalDecision: 'ENGINEER_REJECTED',
    status: 'Under Review',
    aiScore: 72,
    engineerComments: 'Environmental impact assessment needed'
  }
];

const AppealsReviewPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredAppeals = mockAppeals.filter(appeal => {
    const matchesSearch = !searchQuery ||
      appeal.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appeal.dprId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appeal.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appeal.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || appeal.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Under Review':
        return 'bg-blue-100 text-blue-800';
      case 'Accepted':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getOriginalDecisionColor = (decision: string) => {
    return decision === 'AI_REJECTED' ? 'text-orange-700' : 'text-red-700';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Appeals Review</h1>
        <p className="text-gray-600 mt-1 text-sm">
          Review and evaluate stakeholder appeals for rejected DPRs
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Appeals</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockAppeals.filter(a => a.status === 'Pending').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Under Review</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockAppeals.filter(a => a.status === 'Under Review').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Accepted</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockAppeals.filter(a => a.status === 'Accepted').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-red-100 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockAppeals.filter(a => a.status === 'Rejected').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Appeal ID, DPR ID, Project Name, or State..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-3 text-sm text-gray-600">
          Showing {filteredAppeals.length} of {mockAppeals.length} appeals
        </div>
      </Card>

      {/* Appeals List */}
      {filteredAppeals.length === 0 ? (
        <Card>
          <div className="p-12 text-center">
            <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No appeals found</h3>
            <p className="text-gray-600">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No appeals have been submitted'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAppeals.map((appeal) => (
            <Card key={appeal.id} className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{appeal.id}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(appeal.status)}`}>
                        {appeal.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 font-medium">{appeal.projectName}</p>
                    <p className="text-xs text-gray-500 mt-1">Related DPR: {appeal.dprId}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Link to={`/engineer/review/${appeal.dprId}`}>
                      <Button variant="outline" size="small">
                        <FileText className="h-4 w-4 mr-1" />
                        View DPR
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Appeal Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Submitted By</p>
                    <div className="flex items-center text-sm text-gray-900">
                      <User className="h-3 w-3 mr-1 text-gray-400" />
                      {appeal.stakeholderName}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">State</p>
                    <p className="text-sm text-gray-900">{appeal.state}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Appeal Date</p>
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                      {formatDate(appeal.appealDate)}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Original Decision</p>
                    <p className={`text-sm font-medium ${getOriginalDecisionColor(appeal.originalDecision)}`}>
                      {appeal.originalDecision === 'AI_REJECTED' ? 'AI Rejected' : 'Engineer Rejected'}
                    </p>
                  </div>
                </div>

                {/* AI Score & Original Comments */}
                {appeal.aiScore && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">Original AI Score</p>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        appeal.aiScore >= 80
                          ? 'bg-green-100 text-green-800'
                          : appeal.aiScore >= 60
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {appeal.aiScore}/100
                      </span>
                    </div>
                    {appeal.engineerComments && (
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-1">Original Engineer Comments</p>
                        <p className="text-sm text-gray-700">{appeal.engineerComments}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Appeal Reason */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-start space-x-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-gray-500 mt-0.5" />
                    <p className="text-xs font-medium text-gray-700">Appeal Reason:</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700 leading-relaxed">{appeal.appealReason}</p>
                  </div>
                </div>

                {/* Actions */}
                {appeal.status === 'Pending' && (
                  <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100">
                    <Button variant="outline" size="small">
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject Appeal
                    </Button>
                    <Button variant="primary" size="small">
                      <CheckCircle2 className="h-4 w-4 mr-1" />
                      Accept Appeal
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppealsReviewPage;
