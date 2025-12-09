import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Filter, BarChart2, PieChart as PieChartIcon } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('alumni');
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
    endDate: new Date()
  });
  const [filters, setFilters] = useState({
    program: '',
    graduationYear: '',
    department: ''
  });
  const [reportData, setReportData] = useState({
    alumni: { data: [], summary: {} },
    engagement: { data: [], summary: {} },
    donations: { data: [], summary: {}}
  });
  const [chartType, setChartType] = useState('bar');

  // Mock filter options - replace with API call in real implementation
  const filterOptions = {
    programs: ['Computer Science', 'Business Administration', 'Engineering', 'Arts', 'Science'],
    graduationYears: Array.from({length: 20}, (_, i) => new Date().getFullYear() - i),
    departments: ['Computer Science', 'Business', 'Engineering', 'Arts', 'Science', 'Mathematics']
  };

  useEffect(() => {
    fetchReportData();
  }, [activeTab, dateRange, filters]);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      // In a real app, you would make API calls here
      // For now, we'll use mock data
      const mockData = {
        alumni: {
          data: [
            { name: 'Computer Science', count: 400 },
            { name: 'Business', count: 300 },
            { name: 'Engineering', count: 200 },
            { name: 'Arts', count: 150 },
            { name: 'Science', count: 100 },
          ],
          summary: {
            total: 1150,
            newThisYear: 150,
            averageGradYear: 2018
          }
        },
        engagement: {
          data: [
            { name: 'Events Attended', value: 400 },
            { name: 'Mentorship', value: 300 },
            { name: 'Donations', value: 200 },
            { name: 'Volunteering', value: 150 },
          ],
          summary: {
            totalEngagement: 1050,
            activeUsers: 320,
            avgEventsPerUser: 3.2
          }
        },
        donations: {
          data: [
            { name: 'Q1', amount: 4000 },
            { name: 'Q2', amount: 3000 },
            { name: 'Q3', amount: 2000 },
            { name: 'Q4', amount: 2780 },
          ],
          summary: {
            totalAmount: 11780,
            donorsCount: 245,
            avgDonation: 48.08
          }
        }
      };
      
      setReportData(mockData);
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (dates) => {
    const [start, end] = dates;
    setDateRange({
      startDate: start,
      endDate: end
    });
  };

  const handleExport = (format) => {
    // In a real app, this would trigger a download
    console.log(`Exporting ${activeTab} report as ${format}`);
    alert(`Exporting ${activeTab} report as ${format}`);
  };

  const renderChart = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    const data = reportData[activeTab]?.data || [];
    const summary = reportData[activeTab]?.summary || {};

    if (chartType === 'pie' && activeTab !== 'donations') {
      return (
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="#8884d8"
                dataKey={activeTab === 'engagement' ? 'value' : 'count'}
                nameKey="name"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );
    }

    return (
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar 
              dataKey={activeTab === 'donations' ? 'amount' : (activeTab === 'engagement' ? 'value' : 'count')} 
              fill="#3b82f6" 
              name={activeTab === 'donations' ? 'Amount ($)' : (activeTab === 'engagement' ? 'Engagement' : 'Count')}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderSummaryCards = () => {
    const summary = reportData[activeTab]?.summary || {};
    
    if (activeTab === 'alumni') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Alumni</h3>
            <p className="text-2xl font-semibold">{summary.total?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">New This Year</h3>
            <p className="text-2xl font-semibold">{summary.newThisYear?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Avg. Grad Year</h3>
            <p className="text-2xl font-semibold">{summary.averageGradYear || 'N/A'}</p>
          </div>
        </div>
      );
    }
    
    if (activeTab === 'engagement') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Engagement</h3>
            <p className="text-2xl font-semibold">{summary.totalEngagement?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Active Users</h3>
            <p className="text-2xl font-semibold">{summary.activeUsers?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Avg. Events per User</h3>
            <p className="text-2xl font-semibold">{summary.avgEventsPerUser?.toFixed(1) || '0'}</p>
          </div>
        </div>
      );
    }
    
    if (activeTab === 'donations') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Donations</h3>
            <p className="text-2xl font-semibold">${summary.totalAmount?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Donors</h3>
            <p className="text-2xl font-semibold">{summary.donorsCount?.toLocaleString() || '0'}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Avg. Donation</h3>
            <p className="text-2xl font-semibold">${summary.avgDonation?.toFixed(2) || '0'}</p>
          </div>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">Generate and analyze reports on alumni data, engagement, and donations.</p>
      </div>
      
      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-medium">Filters</h2>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Date Range:</label>
              <DatePicker
                selected={dateRange.startDate}
                onChange={handleDateChange}
                startDate={dateRange.startDate}
                endDate={dateRange.endDate}
                selectsRange
                className="border border-gray-300 rounded-md px-3 py-1 text-sm"
              />
            </div>
            
            <select
              name="program"
              value={filters.program}
              onChange={handleFilterChange}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm"
            >
              <option value="">All Programs</option>
              {filterOptions.programs.map(program => (
                <option key={program} value={program}>{program}</option>
              ))}
            </select>
            
            <select
              name="graduationYear"
              value={filters.graduationYear}
              onChange={handleFilterChange}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm"
            >
              <option value="">All Years</option>
              {filterOptions.graduationYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('alumni')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'alumni' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Alumni Overview
            </button>
            <button
              onClick={() => setActiveTab('engagement')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'engagement' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Engagement
            </button>
            <button
              onClick={() => setActiveTab('donations')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'donations' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Donations
            </button>
          </nav>
        </div>
      </div>
      
      {/* Chart Controls */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-900">
          {activeTab === 'alumni' && 'Alumni Distribution'}
          {activeTab === 'engagement' && 'Engagement Metrics'}
          {activeTab === 'donations' && 'Donation Trends'}
        </h2>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setChartType('bar')}
            className={`p-2 rounded-md ${chartType === 'bar' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            title="Bar Chart"
          >
            <BarChart2 className="h-5 w-5" />
          </button>
          <button
            onClick={() => setChartType('pie')}
            disabled={activeTab === 'donations'}
            className={`p-2 rounded-md ${activeTab === 'donations' ? 'opacity-50 cursor-not-allowed' : ''} ${chartType === 'pie' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            title={activeTab === 'donations' ? 'Pie chart not available for this view' : 'Pie Chart'}
          >
            <PieChartIcon className="h-5 w-5" />
          </button>
          <div className="relative">
            <button
              onClick={() => document.getElementById('exportDropdown').classList.toggle('hidden')}
              className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
            <div id="exportDropdown" className="hidden absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button
                  onClick={() => handleExport('pdf')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Export as PDF
                </button>
                <button
                  onClick={() => handleExport('csv')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Export as CSV
                </button>
                <button
                  onClick={() => handleExport('excel')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Export as Excel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Summary Cards */}
      {renderSummaryCards()}
      
      {/* Chart */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        {renderChart()}
      </div>
      
      {/* Data Table (Placeholder) */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            {activeTab === 'alumni' && 'Alumni Data'}
            {activeTab === 'engagement' && 'Engagement Data'}
            {activeTab === 'donations' && 'Donation Records'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Detailed records based on current filters
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="text-center text-gray-500">
            <p>Data table would be displayed here with pagination and sorting.</p>
            <p className="text-sm mt-2">In a full implementation, this would show the raw data from the selected report.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;