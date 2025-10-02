import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  FileText,
  Calendar,
  MapPin,
  Building2,
  User,
  AlertCircle,
  Download,
  TrendingUp,
  Shield
} from 'lucide-react';
import { getDPRById } from '../../data/mockDPRData';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import toast from 'react-hot-toast';

const DPRReviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dpr = useMemo(() => {
    return id ? getDPRById(id) : null;
  }, [id]);

  if (!dpr) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">DPR Not Found</h2>
          <Button onClick={() => navigate('/engineer/pending-reviews')}>
            Back to Pending Reviews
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

  const handleSubmitReview = async () => {
    if (!decision) {
      toast.error('Please select approve or reject');
      return;
    }

    if (decision === 'reject' && !comments.trim()) {
      toast.error('Please provide comments for rejection');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success(`DPR ${decision === 'approve' ? 'approved' : 'rejected'} successfully!`);
      navigate('/engineer/pending-reviews');
    } catch (error) {
      toast.error('Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/engineer/pending-reviews')}
          className="flex items-center text-primary hover:text-primary-dark mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="text-sm">Back to Pending Reviews</span>
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{dpr.id}</h1>
              <StatusBadge status={dpr.status} size="medium" />
            </div>
            <h2 className="text-xl text-gray-700">{dpr.projectName}</h2>
          </div>
          <Button variant="outline" size="small">
            <Download className="h-4 w-4 mr-2" />
            Download DPR
          </Button>
        </div>
      </div>

      {/* AI Evaluation Alert */}
      {dpr.aiScore && (
        <Card className={`${
          dpr.aiScore >= 80 ? 'bg-green-50 border-green-200' :
          dpr.aiScore >= 60 ? 'bg-yellow-50 border-yellow-200' :
          'bg-red-50 border-red-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <TrendingUp className={`h-6 w-6 ${
                dpr.aiScore >= 80 ? 'text-green-600' :
                dpr.aiScore >= 60 ? 'text-yellow-600' :
                'text-red-600'
              }`} />
              <div>
                <p className="font-semibold text-gray-900">AI Evaluation Score: {dpr.aiScore}/100</p>
                <p className="text-sm text-gray-700">
                  {dpr.aiScore >= 80 ? 'Strong project proposal with minimal risks' :
                   dpr.aiScore >= 60 ? 'Moderate project - review carefully' :
                   'High risk factors identified - thorough review required'}
                </p>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-lg ${
              dpr.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
              dpr.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              <p className="text-sm font-semibold">Risk: {dpr.riskLevel}</p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Information */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Project Name</label>
                <p className="text-gray-900">{dpr.projectName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Project Type</label>
                <p className="text-gray-900">{dpr.projectType}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">State</label>
                <div className="flex items-center text-gray-900">
                  <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                  {dpr.state}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">District</label>
                <p className="text-gray-900">{dpr.district}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Estimated Budget</label>
                <p className="text-xl font-bold text-primary">{formatCurrency(dpr.estimatedBudget)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Submission Date</label>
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
                <label className="block text-sm font-medium text-gray-600 mb-1">Department</label>
                <div className="flex items-center text-gray-900">
                  <Building2 className="h-4 w-4 mr-2 text-gray-500" />
                  {dpr.department}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Implementing Agency</label>
                <p className="text-gray-900">{dpr.implementingAgency}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Submitted By</label>
                <div className="flex items-center text-gray-900">
                  <User className="h-4 w-4 mr-2 text-gray-500" />
                  {dpr.stakeholderName}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Contact Email</label>
                <p className="text-gray-900">{dpr.stakeholderEmail}</p>
              </div>
            </div>
          </Card>

          {/* Engineer Review Section */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Review</h3>

            {/* Decision Buttons */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Decision</label>
              <div className="flex space-x-4">
                <button
                  onClick={() => setDecision('approve')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    decision === 'approve'
                      ? 'border-green-600 bg-green-50 text-green-900'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <CheckCircle2 className={`h-6 w-6 mx-auto mb-1 ${
                    decision === 'approve' ? 'text-green-600' : 'text-gray-400'
                  }`} />
                  <p className="font-semibold">Approve</p>
                </button>
                <button
                  onClick={() => setDecision('reject')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    decision === 'reject'
                      ? 'border-red-600 bg-red-50 text-red-900'
                      : 'border-gray-300 hover:border-red-400'
                  }`}
                >
                  <XCircle className={`h-6 w-6 mx-auto mb-1 ${
                    decision === 'reject' ? 'text-red-600' : 'text-gray-400'
                  }`} />
                  <p className="font-semibold">Reject</p>
                </button>
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments {decision === 'reject' && <span className="text-red-500">*</span>}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder={decision === 'reject'
                  ? 'Please provide detailed reasons for rejection...'
                  : 'Add any comments or recommendations...'}
              />
            </div>

            {/* Submit Button */}
            <div className="mt-6 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/engineer/pending-reviews')}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSubmitReview}
                isLoading={isSubmitting}
                disabled={isSubmitting || !decision}
              >
                {decision === 'approve' ? 'Approve DPR' : 'Reject DPR'}
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* AI Score */}
          {dpr.aiScore && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Evaluation</h3>
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="#E5E7EB" strokeWidth="8" />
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
                <Shield className={`h-12 w-12 mx-auto mb-3 ${
                  dpr.riskLevel === 'Low' ? 'text-green-600' :
                  dpr.riskLevel === 'Medium' ? 'text-yellow-600' :
                  'text-red-600'
                }`} />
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

          {/* Quick Actions */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full" size="small">
                <FileText className="h-4 w-4 mr-2" />
                View AI Report
              </Button>
              <Button variant="outline" className="w-full" size="small">
                <User className="h-4 w-4 mr-2" />
                Contact Stakeholder
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DPRReviewPage;
