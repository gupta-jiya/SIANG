import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { DPRStatus } from '../../types/dpr.types';
import { mockDPRs } from '../../data/mockDPRData';

const EngineerDashboard: React.FC = () => {
  const { user } = useAuth();

  // Get DPRs that need engineer review (AI_ACCEPTED and UNDER_ENGINEER_REVIEW)
  const pendingReviews = useMemo(() => {
    return mockDPRs.filter(
      dpr => dpr.status === DPRStatus.AI_ACCEPTED || dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW
    );
  }, []);

  // Calculate stats from actual data
  const stats = useMemo(() => {
    return {
      pendingReviews: mockDPRs.filter(
        dpr => dpr.status === DPRStatus.AI_ACCEPTED || dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW
      ).length,
      totalReviewed: mockDPRs.filter(
        dpr => dpr.status === DPRStatus.APPROVED ||
              dpr.status === DPRStatus.ENGINEER_REJECTED
      ).length,
      approved: mockDPRs.filter(dpr => dpr.status === DPRStatus.APPROVED).length,
      rejected: mockDPRs.filter(dpr => dpr.status === DPRStatus.ENGINEER_REJECTED).length
    };
  }, []);

  // Get recent DPRs for review (top 4)
  const urgentReviews = useMemo(() => {
    return pendingReviews
      .slice(0, 4)
      .map(dpr => ({
        ...dpr,
        aiRecommendation: dpr.status === DPRStatus.AI_ACCEPTED ? 'Accepted' : 'Under Review'
      }));
  }, [pendingReviews]);

  const recentActivity = [
    {
      type: 'approved',
      dprId: 'DPR-2024-014',
      projectName: 'School Building - Nagaland',
      time: '2 hours ago'
    },
    {
      type: 'reviewed',
      dprId: 'DPR-2024-012',
      projectName: 'Water Treatment Plant - Mizoram',
      time: '4 hours ago'
    },
    {
      type: 'meeting',
      dprId: 'DPR-2024-010',
      projectName: 'Road Development - Arunachal Pradesh',
      time: '1 day ago'
    }
  ];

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
            Review and approve DPR submissions
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Pending Reviews"
          value={stats.pendingReviews}
          icon={Clock}
          iconColor="text-orange-600"
        />
        <StatCard
          title="Total Reviewed"
          value={stats.totalReviewed}
          icon={FileText}
          iconColor="text-blue-600"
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

      {/* Pending Reviews */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Pending Reviews
          </h2>
          <Link to="/engineer/pending-reviews">
            <Button variant="outline" size="small">
              View All
            </Button>
          </Link>
        </div>

        {urgentReviews.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No pending reviews</p>
          </div>
        ) : (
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
                    State
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Budget
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    AI Score
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {urgentReviews.map((dpr) => (
                  <tr key={dpr.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium text-primary">
                      {dpr.id}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-900">
                      {dpr.projectName}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {dpr.state}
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
    </div>
  );
};

export default EngineerDashboard;
