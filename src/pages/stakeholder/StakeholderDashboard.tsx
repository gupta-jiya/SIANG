import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Upload,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { DPRStatus } from '../../types/dpr.types';
import { mockDPRs } from '../../data/mockDPRData';
import { getProfileByEmail } from '../../data/mockStakeholderProfiles';

const StakeholderDashboard: React.FC = () => {
  const { user } = useAuth();

  // Get user profile and filter DPRs by user's email
  const userProfile = useMemo(() => {
    return user?.email ? getProfileByEmail(user.email) : null;
  }, [user?.email]);

  const userDPRs = useMemo(() => {
    if (!user?.email) return [];
    return mockDPRs.filter(dpr => dpr.stakeholderEmail === user.email);
  }, [user?.email]);

  // Calculate stats from user's DPRs
  const stats = useMemo(() => {
    return {
      totalSubmissions: userDPRs.length,
      pending: userDPRs.filter(dpr =>
        dpr.status === DPRStatus.PENDING_AI_REVIEW ||
        dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW ||
        dpr.status === DPRStatus.AI_ACCEPTED
      ).length,
      approved: userDPRs.filter(dpr => dpr.status === DPRStatus.APPROVED).length,
      rejected: userDPRs.filter(dpr =>
        dpr.status === DPRStatus.AI_REJECTED ||
        dpr.status === DPRStatus.ENGINEER_REJECTED
      ).length
    };
  }, [userDPRs]);

  // Get recent 4 submissions
  const recentSubmissions = useMemo(() => {
    return [...userDPRs]
      .sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime())
      .slice(0, 4);
  }, [userDPRs]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome, {user?.name}
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Track and manage your DPR submissions
          </p>
        </div>
        <Link to="/stakeholder/upload">
          <Button variant="primary" size="medium">
            <Upload className="h-4 w-4 mr-2" />
            Upload DPR
          </Button>
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Submissions"
          value={stats.totalSubmissions}
          icon={FileText}
          iconColor="text-blue-600"
        />
        <StatCard
          title="Pending Review"
          value={stats.pending}
          icon={Clock}
          iconColor="text-orange-600"
        />
        <StatCard
          title="Approved"
          value={stats.approved}
          icon={CheckCircle2}
          iconColor="text-green-600"
        />
        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          iconColor="text-red-600"
        />
      </div>

      {/* Recent Submissions */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Submissions
          </h2>
          <Link to="/stakeholder/submissions">
            <Button variant="outline" size="small">
              View All
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  DPR ID
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Project Name
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Budget
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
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
              {recentSubmissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-primary">
                    {submission.id}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-900">
                    {submission.projectName}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-700">
                    {formatCurrency(submission.estimatedBudget)}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {new Date(submission.submissionDate).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge status={submission.status} size="small" />
                  </td>
                  <td className="py-4 px-4">
                    <Link to={`/stakeholder/submissions/${submission.id}`}>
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
      </Card>
    </div>
  );
};

export default StakeholderDashboard;
