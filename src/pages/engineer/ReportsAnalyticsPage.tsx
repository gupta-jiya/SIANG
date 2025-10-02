import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, PieChart, Download, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { mockDPRs } from '../../data/mockDPRData';
import { DPRStatus } from '../../types/dpr.types';

const ReportsAnalyticsPage: React.FC = () => {
  // Calculate statistics
  const stats = useMemo(() => {
    const total = mockDPRs.length;
    const approved = mockDPRs.filter(d => d.status === DPRStatus.APPROVED).length;
    const rejected = mockDPRs.filter(
      d => d.status === DPRStatus.AI_REJECTED || d.status === DPRStatus.ENGINEER_REJECTED
    ).length;
    const pending = mockDPRs.filter(
      d => d.status === DPRStatus.AI_ACCEPTED || d.status === DPRStatus.UNDER_ENGINEER_REVIEW
    ).length;
    const totalBudget = mockDPRs.reduce((sum, d) => sum + d.estimatedBudget, 0);
    const approvedBudget = mockDPRs
      .filter(d => d.status === DPRStatus.APPROVED)
      .reduce((sum, d) => sum + d.estimatedBudget, 0);

    return {
      total,
      approved,
      rejected,
      pending,
      approvalRate: total > 0 ? ((approved / total) * 100).toFixed(1) : '0',
      totalBudget,
      approvedBudget
    };
  }, []);

  // State-wise breakdown
  const stateBreakdown = useMemo(() => {
    const breakdown = new Map<string, { total: number; approved: number; pending: number; rejected: number; budget: number }>();

    mockDPRs.forEach(dpr => {
      const current = breakdown.get(dpr.state) || { total: 0, approved: 0, pending: 0, rejected: 0, budget: 0 };
      current.total++;
      current.budget += dpr.estimatedBudget;

      if (dpr.status === DPRStatus.APPROVED) current.approved++;
      else if (dpr.status === DPRStatus.AI_REJECTED || dpr.status === DPRStatus.ENGINEER_REJECTED) current.rejected++;
      else current.pending++;

      breakdown.set(dpr.state, current);
    });

    return Array.from(breakdown.entries())
      .map(([state, data]) => ({ state, ...data }))
      .sort((a, b) => b.total - a.total);
  }, []);

  // Project type breakdown
  const projectTypeBreakdown = useMemo(() => {
    const breakdown = new Map<string, { count: number; budget: number; avgAiScore: number }>();

    mockDPRs.forEach(dpr => {
      const current = breakdown.get(dpr.projectType) || { count: 0, budget: 0, avgAiScore: 0 };
      current.count++;
      current.budget += dpr.estimatedBudget;
      if (dpr.aiScore) current.avgAiScore += dpr.aiScore;

      breakdown.set(dpr.projectType, current);
    });

    return Array.from(breakdown.entries())
      .map(([type, data]) => ({
        type,
        count: data.count,
        budget: data.budget,
        avgAiScore: data.count > 0 ? (data.avgAiScore / data.count).toFixed(1) : '0'
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  // AI Score distribution
  const aiScoreDistribution = useMemo(() => {
    const high = mockDPRs.filter(d => d.aiScore && d.aiScore >= 80).length;
    const medium = mockDPRs.filter(d => d.aiScore && d.aiScore >= 60 && d.aiScore < 80).length;
    const low = mockDPRs.filter(d => d.aiScore && d.aiScore < 60).length;

    return { high, medium, low };
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const downloadReport = () => {
    // Placeholder for report download functionality
    alert('Report download functionality will be implemented');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1 text-sm">
            Comprehensive insights and statistics on DPR submissions
          </p>
        </div>
        <Button variant="primary" onClick={downloadReport}>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total DPRs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
              <p className="text-xs text-gray-500">{stats.approvalRate}% approval rate</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Budget Overview</h3>
            <TrendingUp className="h-5 w-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Submitted Budget</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(stats.totalBudget)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Approved Budget</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(stats.approvedBudget)}</p>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                {stats.totalBudget > 0
                  ? `${((stats.approvedBudget / stats.totalBudget) * 100).toFixed(1)}% of total budget approved`
                  : 'No budget data available'}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">AI Score Distribution</h3>
            <PieChart className="h-5 w-5 text-gray-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm text-gray-700">High (80-100)</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{aiScoreDistribution.high}</p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? `${((aiScoreDistribution.high / stats.total) * 100).toFixed(0)}%` : '0%'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm text-gray-700">Medium (60-79)</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{aiScoreDistribution.medium}</p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? `${((aiScoreDistribution.medium / stats.total) * 100).toFixed(0)}%` : '0%'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">Low (&lt;60)</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{aiScoreDistribution.low}</p>
                <p className="text-xs text-gray-500">
                  {stats.total > 0 ? `${((aiScoreDistribution.low / stats.total) * 100).toFixed(0)}%` : '0%'}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* State-wise Analysis */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">State-wise DPR Analysis</h3>
          <BarChart3 className="h-5 w-5 text-gray-500" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  State
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total DPRs
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Approved
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Pending
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Rejected
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total Budget
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Approval Rate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stateBreakdown.map((state) => (
                <tr key={state.state} className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{state.state}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{state.total}</td>
                  <td className="py-3 px-4 text-sm text-green-700 font-medium">{state.approved}</td>
                  <td className="py-3 px-4 text-sm text-yellow-700 font-medium">{state.pending}</td>
                  <td className="py-3 px-4 text-sm text-red-700 font-medium">{state.rejected}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{formatCurrency(state.budget)}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {state.total > 0 ? `${((state.approved / state.total) * 100).toFixed(0)}%` : '0%'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Project Type Analysis */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Project Type Analysis</h3>
          <BarChart3 className="h-5 w-5 text-gray-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projectTypeBreakdown.map((type) => (
            <div key={type.type} className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-600 mb-2">{type.type}</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500">Count</p>
                  <p className="text-lg font-bold text-gray-900">{type.count}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Budget</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(type.budget)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Avg AI Score</p>
                  <p className="text-sm font-semibold text-gray-700">{type.avgAiScore}/100</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance Insights */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">Processing Efficiency:</span> {stats.pending} DPRs are currently pending review.
            </p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-900">
              <span className="font-semibold">Approval Rate:</span> {stats.approvalRate}% of submitted DPRs have been approved.
            </p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-900">
              <span className="font-semibold">Geographic Coverage:</span> DPRs received from {stateBreakdown.length} North Eastern states.
            </p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <p className="text-sm text-orange-900">
              <span className="font-semibold">Budget Allocation:</span> {formatCurrency(stats.approvedBudget)} approved out of {formatCurrency(stats.totalBudget)} total submitted.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReportsAnalyticsPage;
