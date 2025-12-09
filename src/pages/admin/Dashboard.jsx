import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Dashboard.css';
import { 
  Users, 
  Calendar, 
  Briefcase, 
  MessageSquare, 
  DollarSign, 
  Clock, 
  Bell, 
  CheckCircle, 
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAlumni: 0,
    activeEvents: 0,
    pendingJobs: 0,
    totalDonations: 0,
    newRegistrations: 0,
    unreadMessages: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setTimeout(() => {
          setStats({
            totalAlumni: 1250,
            activeEvents: 8,
            pendingJobs: 24,
            totalDonations: 12500,
            newRegistrations: 15,
            unreadMessages: 7
          });

          setRecentActivities([
            { id: 1, type: 'event', title: 'Annual Alumni Meet 2023', date: '2023-10-15T14:30:00', status: 'upcoming' },
            { id: 2, type: 'job', title: 'New job posting: Senior Developer', date: '2023-10-14T10:15:00', status: 'pending' },
            { id: 3, type: 'donation', title: 'New donation received', amount: 1000, date: '2023-10-13T16:45:00', status: 'completed' },
            { id: 4, type: 'registration', title: 'New alumni registration', name: 'John Doe', date: '2023-10-12T09:20:00', status: 'pending' },
            { id: 5, type: 'message', title: 'New message from Sarah Wilson', date: '2023-10-11T11:05:00', status: 'unread' },
          ]);

          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const StatCard = ({ title, value, icon: Icon, color, link }) => (
    <Link to={link} className="stat-card">
      <div className="stat-card-inner">
        <div className="stat-card-icon">
          <Icon className={`stat-icon ${color}`} />
        </div>
        <div className="stat-card-info">
          <p className="stat-title">{title}</p>
          <p className="stat-value">{title.includes('$') ? `$${value.toLocaleString()}` : value.toLocaleString()}</p>
        </div>
      </div>
    </Link>
  );

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = () => {
      switch (activity.type) {
        case 'event': return <Calendar className="activity-icon event" />;
        case 'job': return <Briefcase className="activity-icon job" />;
        case 'donation': return <DollarSign className="activity-icon donation" />;
        case 'registration': return <Users className="activity-icon registration" />;
        case 'message': return <MessageSquare className="activity-icon message" />;
        default: return <Bell className="activity-icon default" />;
      }
    };

    const getStatusBadge = () => {
      switch (activity.status) {
        case 'pending': return <span className="status-badge pending">Pending</span>;
        case 'completed': return <span className="status-badge completed">Completed</span>;
        case 'upcoming': return <span className="status-badge upcoming">Upcoming</span>;
        case 'unread': return <span className="status-badge unread">Unread</span>;
        default: return null;
      }
    };

    return (
      <div className="activity-item">
        <div className="activity-icon-wrapper">{getActivityIcon()}</div>
        <div className="activity-info">
          <p className="activity-title">
            {activity.title}
            {activity.name && <span> - {activity.name}</span>}
            {activity.amount && <span> - ${activity.amount.toLocaleString()}</span>}
          </p>
          <div className="activity-date">
            <Clock className="activity-clock" />
            <span>{new Date(activity.date).toLocaleString()}</span>
          </div>
        </div>
        <div className="activity-status">{getStatusBadge()}</div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <div className="dashboard-action">
            <Link to="/admin/events/new" className="btn-primary">Create New Event</Link>
          </div>
        </div>

        <div className="stats-grid">
          <StatCard title="Total Alumni" value={stats.totalAlumni} icon={Users} color="blue" link="/admin/alumni" />
          <StatCard title="Active Events" value={stats.activeEvents} icon={Calendar} color="green" link="/admin/events" />
          <StatCard title="Pending Jobs" value={stats.pendingJobs} icon={Briefcase} color="yellow" link="/admin/jobs" />
          <StatCard title="Total Donations" value={stats.totalDonations} icon={DollarSign} color="purple" link="/admin/donations" />
          <StatCard title="New Registrations" value={stats.newRegistrations} icon={Users} color="indigo" link="/admin/registrations" />
          <StatCard title="Unread Messages" value={stats.unreadMessages} icon={MessageSquare} color="red" link="/admin/messages" />
        </div>

        <div className="dashboard-main">
          <div className="recent-activities">
            <div className="card">
              <h3>Recent Activities</h3>
              <div className="activities-list">
                {recentActivities.map(activity => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
                <div className="view-all">
                  <Link to="/admin/activities" className="view-all-link">
                    View all activities <ArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="quick-actions">
            <div className="card">
              <h3>Quick Actions</h3>
              <div className="actions-list">
                <Link to="/admin/events/new" className="action-item">
                  <Calendar className="action-icon blue" />
                  <span>Create New Event</span>
                </Link>
                <Link to="/admin/jobs/new" className="action-item">
                  <Briefcase className="action-icon green" />
                  <span>Post New Job</span>
                </Link>
                <Link to="/admin/news/new" className="action-item">
                  <MessageSquare className="action-icon yellow" />
                  <span>Publish News</span>
                </Link>
                <Link to="/admin/settings" className="action-item">
                  <span className="action-icon purple">⚙️</span>
                  <span>System Settings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
