import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Video, Phone, Plus, Edit2, Trash2, CheckCircle } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

interface Meeting {
  id: string;
  title: string;
  dprId?: string;
  projectName?: string;
  date: string;
  time: string;
  duration: number; // in minutes
  type: 'In-Person' | 'Virtual' | 'Phone';
  location?: string;
  meetingLink?: string;
  attendees: string[];
  agenda: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

const mockMeetings: Meeting[] = [
  {
    id: 'MTG-001',
    title: 'DPR Review Discussion',
    dprId: 'DPR-2024-001',
    projectName: 'Road Development - Arunachal Pradesh',
    date: '2025-01-05',
    time: '10:00',
    duration: 60,
    type: 'Virtual',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    attendees: ['Pema Khandu', 'Chief Engineer - Roads'],
    agenda: 'Discuss project feasibility and budget allocation for road development project.',
    status: 'Scheduled'
  },
  {
    id: 'MTG-002',
    title: 'Site Visit Coordination',
    dprId: 'DPR-2024-003',
    projectName: 'Water Supply - Meghalaya',
    date: '2025-01-08',
    time: '14:00',
    duration: 120,
    type: 'In-Person',
    location: 'Project Site, Shillong, Meghalaya',
    attendees: ['Conrad Sangma', 'Local PWD Team'],
    agenda: 'On-site inspection and verification of proposed water supply infrastructure.',
    status: 'Scheduled'
  },
  {
    id: 'MTG-003',
    title: 'Budget Clarification Call',
    dprId: 'DPR-2024-002',
    projectName: 'School Building - Nagaland',
    date: '2024-12-28',
    time: '11:30',
    duration: 30,
    type: 'Phone',
    attendees: ['Neiphiu Rio'],
    agenda: 'Clarify budget breakdown and funding sources.',
    status: 'Completed'
  }
];

const MeetingSchedulerPage: React.FC = () => {
  const [showNewMeetingForm, setShowNewMeetingForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredMeetings = mockMeetings.filter(meeting => {
    if (filterStatus === 'all') return true;
    return meeting.status === filterStatus;
  });

  const upcomingMeetings = mockMeetings.filter(m => m.status === 'Scheduled').length;
  const completedMeetings = mockMeetings.filter(m => m.status === 'Completed').length;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getMeetingTypeIcon = (type: string) => {
    switch (type) {
      case 'Virtual':
        return <Video className="h-4 w-4" />;
      case 'Phone':
        return <Phone className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  const handleScheduleMeeting = () => {
    toast.success('Meeting scheduled successfully!');
    setShowNewMeetingForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meeting Scheduler</h1>
          <p className="text-gray-600 mt-1 text-sm">
            Schedule and manage meetings with stakeholders
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowNewMeetingForm(!showNewMeetingForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Meeting
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Upcoming Meetings</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingMeetings}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{completedMeetings}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Meetings</p>
              <p className="text-2xl font-bold text-gray-900">{mockMeetings.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* New Meeting Form */}
      {showNewMeetingForm && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule New Meeting</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Title</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter meeting title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Related DPR (Optional)</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="DPR-2024-XXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                <option value="Virtual">Virtual</option>
                <option value="In-Person">In-Person</option>
                <option value="Phone">Phone</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Attendees (comma separated)</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Name 1, Name 2, Name 3"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Agenda</label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter meeting agenda"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={() => setShowNewMeetingForm(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleScheduleMeeting}>
              Schedule Meeting
            </Button>
          </div>
        </Card>
      )}

      {/* Filter */}
      <Card>
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Meetings</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </Card>

      {/* Meetings List */}
      {filteredMeetings.length === 0 ? (
        <Card>
          <div className="p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No meetings found</h3>
            <p className="text-gray-600">
              {filterStatus !== 'all' ? 'Try adjusting your filter' : 'Schedule your first meeting to get started'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredMeetings.map((meeting) => (
            <Card key={meeting.id} className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(meeting.status)}`}>
                        {meeting.status}
                      </span>
                    </div>
                    {meeting.projectName && (
                      <p className="text-sm text-gray-600">
                        Related to: <span className="font-medium text-primary">{meeting.dprId}</span> - {meeting.projectName}
                      </p>
                    )}
                  </div>
                  {meeting.status === 'Scheduled' && (
                    <div className="flex space-x-2">
                      <Button variant="outline" size="small">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="small">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Meeting Details */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Date & Time</p>
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                      {formatDate(meeting.date)}
                    </div>
                    <div className="flex items-center text-sm text-gray-900 mt-1">
                      <Clock className="h-3 w-3 mr-1 text-gray-400" />
                      {meeting.time} ({meeting.duration} min)
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Meeting Type</p>
                    <div className="flex items-center text-sm text-gray-900">
                      {getMeetingTypeIcon(meeting.type)}
                      <span className="ml-1">{meeting.type}</span>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      {meeting.type === 'Virtual' ? 'Meeting Link' : meeting.type === 'In-Person' ? 'Location' : 'Phone'}
                    </p>
                    {meeting.type === 'Virtual' && meeting.meetingLink && (
                      <a href={meeting.meetingLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                        {meeting.meetingLink}
                      </a>
                    )}
                    {meeting.type === 'In-Person' && meeting.location && (
                      <p className="text-sm text-gray-900">{meeting.location}</p>
                    )}
                    {meeting.type === 'Phone' && (
                      <p className="text-sm text-gray-900">Phone Call Scheduled</p>
                    )}
                  </div>
                </div>

                {/* Attendees */}
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-500 mb-2">Attendees</p>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-900">{meeting.attendees.join(', ')}</p>
                  </div>
                </div>

                {/* Agenda */}
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-500 mb-2">Agenda</p>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700">{meeting.agenda}</p>
                  </div>
                </div>

                {/* Actions for scheduled meetings */}
                {meeting.status === 'Scheduled' && (
                  <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100">
                    {meeting.type === 'Virtual' && meeting.meetingLink && (
                      <Button variant="primary" size="small">
                        <Video className="h-4 w-4 mr-1" />
                        Join Meeting
                      </Button>
                    )}
                    <Button variant="outline" size="small">
                      Mark as Completed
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

export default MeetingSchedulerPage;
