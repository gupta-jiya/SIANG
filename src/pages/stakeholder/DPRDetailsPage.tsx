import React, { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  Calendar,
  MapPin,
  DollarSign,
  Building2,
  User,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  MessageSquare
} from 'lucide-react';
import { getDPRById } from '../../data/mockDPRData';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { DPRStatus } from '../../types/dpr.types';

const DPRDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const dpr = useMemo(() => {
    return id ? getDPRById(id) : null;
  }, [id]);

  if (!dpr) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">DPR Not Found</h2>
          <p className="text-gray-600 mb-4">The requested DPR could not be found.</p>
          <Button onClick={() => navigate('/stakeholder/submissions')}>
            Back to Submissions
          </Button>
        </div>
      </div>
    );
  }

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
      month: 'long',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: DPRStatus) => {
    switch (status) {
      case DPRStatus.APPROVED:
        return 'bg-green-50 border-green-200';
      case DPRStatus.AI_REJECTED:
      case DPRStatus.ENGINEER_REJECTED:
        return 'bg-red-50 border-red-200';
      case DPRStatus.UNDER_ENGINEER_REVIEW:
      case DPRStatus.AI_ACCEPTED:
        return 'bg-blue-50 border-blue-200';
      case DPRStatus.PENDING_AI_REVIEW:
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/stakeholder/submissions')}
          className="flex items-center text-primary hover:text-primary-dark mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="text-sm">Back to Submissions</span>
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{dpr.id}</h1>
              <StatusBadge status={dpr.status} size="medium" />
            </div>
            <h2 className="text-xl text-gray-700">{dpr.projectName}</h2>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="small">
              <Download className="h-4 w-4 mr-2" />
              Download DPR
            </Button>
            {dpr.status === DPRStatus.AI_REJECTED && (
              <Link to={`/stakeholder/appeal/${dpr.id}`}>
                <Button variant="primary" size="small">
                  Submit Appeal
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <Card className={getStatusColor(dpr.status)}>
        <div className="flex items-center space-x-3">
          {dpr.status === DPRStatus.APPROVED && (
            <>
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">Project Approved</p>
                <p className="text-sm text-green-700">
                  Your DPR has been approved and is ready for implementation.
                </p>
              </div>
            </>
          )}
          {dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW && (
            <>
              <Clock className="h-6 w-6 text-blue-600" />
              <div>
                <p className="font-semibold text-blue-900">Under Engineer Review</p>
                <p className="text-sm text-blue-700">
                  Your DPR is currently being reviewed by a qualified engineer.
                </p>
              </div>
            </>
          )}
          {dpr.status === DPRStatus.PENDING_AI_REVIEW && (
            <>
              <Clock className="h-6 w-6 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-900">Pending AI Review</p>
                <p className="text-sm text-yellow-700">
                  Your DPR is queued for AI evaluation. Expected completion within 24 hours.
                </p>
              </div>
            </>
          )}
          {dpr.status === DPRStatus.AI_ACCEPTED && (
            <>
              <CheckCircle2 className="h-6 w-6 text-blue-600" />
              <div>
                <p className="font-semibold text-blue-900">AI Review Passed</p>
                <p className="text-sm text-blue-700">
                  Your DPR passed AI evaluation. Awaiting engineer assignment.
                </p>
              </div>
            </>
          )}
          {(dpr.status === DPRStatus.AI_REJECTED || dpr.status === DPRStatus.ENGINEER_REJECTED) && (
            <>
              <AlertCircle className="h-6 w-6 text-red-600" />
              <div>
                <p className="font-semibold text-red-900">Revision Required</p>
                <p className="text-sm text-red-700">
                  Your DPR requires revision. You can submit an appeal or resubmit with corrections.
                </p>
              </div>
            </>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Information */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Project Name
                </label>
                <p className="text-gray-900">{dpr.projectName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Project Type
                </label>
                <p className="text-gray-900">{dpr.projectType}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  State
                </label>
                <div className="flex items-center text-gray-900">
                  <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                  {dpr.state}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  District
                </label>
                <p className="text-gray-900">{dpr.district}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Estimated Budget
                </label>
                <p className="text-xl font-bold text-primary">{formatCurrency(dpr.estimatedBudget)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Submission Date
                </label>
                <div className="flex items-center text-gray-900">
                  <Calendar className="h-4 w-4 mr-1 text-gray-500" />
                  {formatDate(dpr.submissionDate)}
                </div>
              </div>
            </div>
          </Card>

          {/* Project Description */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Description</h3>
            <p className="text-gray-700 leading-relaxed">{dpr.description}</p>
          </Card>

          {/* Organization Details */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Organization Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Department
                </label>
                <div className="flex items-center text-gray-900">
                  <Building2 className="h-4 w-4 mr-2 text-gray-500" />
                  {dpr.department}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Implementing Agency
                </label>
                <p className="text-gray-900">{dpr.implementingAgency}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Submitted By
                </label>
                <div className="flex items-center text-gray-900">
                  <User className="h-4 w-4 mr-2 text-gray-500" />
                  {dpr.stakeholderName}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Contact Email
                </label>
                <p className="text-gray-900">{dpr.stakeholderEmail}</p>
              </div>
            </div>
          </Card>

          {/* Comments Section */}
          {dpr.engineerComments && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Engineer Feedback</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <MessageSquare className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-gray-700">{dpr.engineerComments}</p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* AI Evaluation Score */}
          {dpr.aiScore && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Evaluation</h3>
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="8"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke={dpr.aiScore >= 80 ? '#10B981' : dpr.aiScore >= 60 ? '#F59E0B' : '#EF4444'}
                      strokeWidth="8"
                      strokeDasharray={`${(dpr.aiScore / 100) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">{dpr.aiScore}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">AI Score (out of 100)</p>
              </div>
            </Card>
          )}

          {/* Risk Level */}
          {dpr.riskLevel && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h3>
              <div className="text-center">
                <div className={`inline-block px-6 py-3 rounded-lg ${
                  dpr.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                  dpr.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  <p className="text-2xl font-bold">{dpr.riskLevel}</p>
                  <p className="text-sm">Risk Level</p>
                </div>
              </div>
            </Card>
          )}

          {/* Timeline */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Submitted</p>
                <p className="text-sm text-gray-900">{formatDate(dpr.submissionDate)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Last Updated</p>
                <p className="text-sm text-gray-900">{formatDate(dpr.lastUpdated)}</p>
              </div>
            </div>
          </Card>

          {/* Appeal Status */}
          {dpr.appealStatus && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Appeal Status</h3>
              <div className="bg-orange-50 p-3 rounded-lg">
                <p className="text-sm font-medium text-orange-900">{dpr.appealStatus}</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DPRDetailsPage;
