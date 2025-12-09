import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MessageSquare, 
  Check, 
  X, 
  Trash2, 
  Mail, 
  AlertCircle, 
  ThumbsUp, 
  Star, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { format } from 'date-fns';
import '../../styles/managefeedback.css';

const statusClasses = {
  open: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800'
};

const typeIcons = {
  general: <MessageSquare className="h-4 w-4 text-gray-500" />,
  bug: <AlertCircle className="h-4 w-4 text-red-500" />,
  feature: <Star className="h-4 w-4 text-yellow-500" />,
  complaint: <AlertCircle className="h-4 w-4 text-orange-500" />,
  praise: <ThumbsUp className="h-4 w-4 text-green-500" />
};

const typeLabels = {
  general: 'General',
  bug: 'Bug Report',
  feature: 'Feature Request',
  complaint: 'Complaint',
  praise: 'Praise'
};

const ManageFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    type: '',
    search: '',
    sort: 'newest'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    totalItems: 0
  });
  const [adminNotes, setAdminNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchFeedback();
  }, [filters, pagination.page]);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      // In a real app, this would be an API call with filters and pagination
      // const response = await getFeedback({
      //   ...filters,
      //   page: pagination.page,
      //   pageSize: pagination.pageSize
      // });
      
      // Mock data for demonstration
      const mockFeedback = Array.from({ length: 25 }, (_, i) => ({
        id: `feedback-${i + 1}`,
        userId: `user-${Math.floor(Math.random() * 10) + 1}`,
        userName: `User ${i + 1}`,
        userEmail: `user${i + 1}@example.com`,
        type: ['general', 'bug', 'feature', 'complaint', 'praise'][Math.floor(Math.random() * 5)],
        subject: `Feedback subject ${i + 1}`,
        message: `This is a detailed feedback message ${i + 1}. It includes user's thoughts and suggestions about the platform.`,
        rating: Math.floor(Math.random() * 5) + 1,
        status: ['open', 'in_progress', 'resolved', 'closed'][Math.floor(Math.random() * 4)],
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000).toISOString(),
        adminNotes: Math.random() > 0.7 ? 'This is an admin note about the feedback.' : undefined
      }));

      // Apply filters
      let filteredFeedback = [...mockFeedback];
      
      if (filters.status) {
        filteredFeedback = filteredFeedback.filter(f => f.status === filters.status);
      }
      
      if (filters.type) {
        filteredFeedback = filteredFeedback.filter(f => f.type === filters.type);
      }
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredFeedback = filteredFeedback.filter(
          f => 
            f.subject.toLowerCase().includes(searchLower) || 
            f.message.toLowerCase().includes(searchLower) ||
            f.userName.toLowerCase().includes(searchLower) ||
            f.userEmail.toLowerCase().includes(searchLower)
        );
      }
      
      // Apply sorting
      if (filters.sort === 'newest') {
        filteredFeedback.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      } else if (filters.sort === 'oldest') {
        filteredFeedback.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      } else if (filters.sort === 'recently_updated') {
        filteredFeedback.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      }
      
      // Apply pagination
      const startIndex = (pagination.page - 1) * pagination.pageSize;
      const paginatedFeedback = filteredFeedback.slice(startIndex, startIndex + pagination.pageSize);
      
      setFeedback(paginatedFeedback);
      setPagination(prev => ({
        ...prev,
        totalItems: filteredFeedback.length
      }));
      
      // If the selected feedback is no longer in the filtered list, clear it
      if (selectedFeedback && !filteredFeedback.some(f => f.id === selectedFeedback.id)) {
        setSelectedFeedback(null);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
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
    
    // Reset to first page when filters change
    if (name !== 'search') {
      setPagination(prev => ({
        ...prev,
        page: 1
      }));
    }
  };

  const handleStatusChange = async (feedbackId, newStatus) => {
    try {
      // In a real app, this would be an API call
      // await updateFeedbackStatus(feedbackId, newStatus);
      
      // Update local state
      setFeedback(prev => prev.map(f => f.id === feedbackId ? { ...f, status: newStatus, updatedAt: new Date().toISOString() } : f));
      
      if (selectedFeedback && selectedFeedback.id === feedbackId) {
        setSelectedFeedback(prev => prev ? { ...prev, status: newStatus, updatedAt: new Date().toISOString() } : null);
      }
    } catch (error) {
      console.error('Error updating feedback status:', error);
    }
  };

  const handleDeleteFeedback = async (feedbackId) => {
    if (!window.confirm('Are you sure you want to delete this feedback? This action cannot be undone.')) {
      return;
    }
    
    try {
      // In a real app, this would be an API call
      // await deleteFeedback(feedbackId);
      
      // Update local state
      setFeedback(prev => prev.filter(f => f.id !== feedbackId));
      
      if (selectedFeedback && selectedFeedback.id === feedbackId) {
        setSelectedFeedback(null);
      }
      
      // Show success message
      alert('Feedback deleted successfully');
    } catch (error) {
      console.error('Error deleting feedback:', error);
      alert('Failed to delete feedback');
    }
  };

  const handleSaveAdminNotes = async () => {
    if (!selectedFeedback) return;
    
    setIsSaving(true);
    try {
      // In a real app, this would be an API call
      // await updateFeedback(selectedFeedback.id, { adminNotes });
      
      // Update local state
      setFeedback(prev =>
        prev.map(f =>
          f.id === selectedFeedback.id
            ? { ...f, adminNotes, updatedAt: new Date().toISOString() }
            : f
        )
      );
      
      setSelectedFeedback(prev =>
        prev ? { ...prev, adminNotes, updatedAt: new Date().toISOString() } : null
      );
      
      // Show success message
      alert('Notes saved successfully');
    } catch (error) {
      console.error('Error saving admin notes:', error);
      alert('Failed to save notes');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(pagination.totalItems / pagination.pageSize);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Manage Feedback</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage user feedback, feature requests, and bug reports.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Feedback list */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search feedback..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              
              <select
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              
              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="">All Types</option>
                <option value="general">General</option>
                <option value="bug">Bug Report</option>
                <option value="feature">Feature Request</option>
                <option value="complaint">Complaint</option>
                <option value="praise">Praise</option>
              </select>
              
              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="recently_updated">Recently Updated</option>
              </select>
            </div>
          </div>
          
          {/* Feedback list */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {loading ? (
              <div className="flex justify-center items-center p-12">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : feedback.length === 0 ? (
              <div className="text-center p-8 text-gray-500">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No feedback found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {filters.search || filters.status || filters.type
                    ? 'Try adjusting your filters.'
                    : 'No feedback has been submitted yet.'}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {feedback.map((item) => (
                  <li 
                    key={item.id}
                    className={`px-4 py-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedFeedback?.id === item.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => {
                      setSelectedFeedback(item);
                      setAdminNotes(item.adminNotes || '');
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          {typeIcons[item.type]}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.subject}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {item.userName} • {format(new Date(item.createdAt), 'MMM d, yyyy')}
                            {item.rating && (
                              <span className="ml-2 inline-flex items-center">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-3.5 w-3.5 ${
                                      i < item.rating ? 'text-yellow-400' : 'text-gray-300'
                                    }`}
                                    fill={i < item.rating ? 'currentColor' : 'none'}
                                  />
                                ))}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            statusClasses[item.status]
                          }`}
                        >
                          {item.status.replace('_', ' ').replace(/^\w/, c => c.toUpperCase())}
                        </span>
                        {selectedFeedback?.id !== item.id && (
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            
            {/* Pagination */}
            {pagination.totalItems > pagination.pageSize && (
              <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                      pagination.page === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === totalPages}
                    className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                      pagination.page === totalPages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing <span className="font-medium">
                        {Math.min((pagination.page - 1) * pagination.pageSize + 1, pagination.totalItems)}
                      </span> to{' '}
                      <span className="font-medium">
                        {Math.min(pagination.page * pagination.pageSize, pagination.totalItems)}
                      </span>{' '}
                      of <span className="font-medium">{pagination.totalItems}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                      <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page === 1}
                        className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                          pagination.page === 1
                            ? 'text-gray-300 cursor-not-allowed'
                            : 'text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <span className="sr-only">Previous</span>
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      
                      {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                        // Show pages around current page
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (pagination.page <= 3) {
                          pageNum = i + 1;
                        } else if (pagination.page >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = pagination.page - 2 + i;
                        }
                        
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                              pagination.page === pageNum
                                ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page === totalPages}
                        className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                          pagination.page === totalPages
                            ? 'text-gray-300 cursor-not-allowed'
                            : 'text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <span className="sr-only">Next</span>
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Right column - Feedback details */}
        <div className="lg:col-span-1">
          {selectedFeedback ? (
            <div className="bg-white rounded-lg shadow overflow-hidden h-full flex flex-col">
              <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {selectedFeedback.subject}
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDeleteFeedback(selectedFeedback.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                      title="Delete feedback"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-6">
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <span className="mr-1.5">{typeIcons[selectedFeedback.type]}</span>
                    {typeLabels[selectedFeedback.type]}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${
                      selectedFeedback.status === 'open' ? 'bg-blue-400' :
                      selectedFeedback.status === 'in_progress' ? 'bg-yellow-400' :
                      selectedFeedback.status === 'resolved' ? 'bg-green-400' : 'bg-gray-400'
                    }`}></span>
                    {selectedFeedback.status.replace('_', ' ').replace(/^\w/, c => c.toUpperCase())}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    {format(new Date(selectedFeedback.createdAt), 'MMM d, yyyy')}
                  </div>
                </div>
              </div>
              
              <div className="px-4 py-5 sm:p-6 flex-1 overflow-y-auto">
                <div className="mb-6">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                        {selectedFeedback.userName.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-900">
                          {selectedFeedback.userName}
                        </p>
                        {selectedFeedback.rating > 0 && (
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < selectedFeedback.rating ? 'text-yellow-400' : 'text-gray-300'
                                }`}
                                fill={i < selectedFeedback.rating ? 'currentColor' : 'none'}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        <a href={`mailto:${selectedFeedback.userEmail}`} className="hover:underline flex items-center">
                          <Mail className="h-3.5 w-3.5 mr-1" />
                          {selectedFeedback.userEmail}
                        </a>
                      </p>
                      <div className="mt-2 text-sm text-gray-700 whitespace-pre-line">
                        {selectedFeedback.message}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <label htmlFor="admin-notes" className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Notes
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={4}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                    placeholder="Add internal notes about this feedback..."
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveAdminNotes}
                      disabled={isSaving}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSaving ? 'Saving...' : 'Save Notes'}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-4 py-4 sm:px-6 flex flex-wrap justify-between">
                <div className="flex space-x-2">
                  <span className="text-sm text-gray-500">Update status:</span>
                  <span className="inline-flex rounded-md shadow-sm">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selectedFeedback.id, 'open')}
                      className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded ${
                        selectedFeedback.status === 'open'
                          ? 'bg-blue-50 border-blue-300 text-blue-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {selectedFeedback.status === 'open' && <Check className="h-3 w-3 mr-1" />}
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selectedFeedback.id, 'in_progress')}
                      className={`-ml-px inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded ${
                        selectedFeedback.status === 'in_progress'
                          ? 'bg-yellow-50 border-yellow-300 text-yellow-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {selectedFeedback.status === 'in_progress' && <Check className="h-3 w-3 mr-1" />}
                      In Progress
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selectedFeedback.id, 'resolved')}
                      className={`-ml-px inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded ${
                        selectedFeedback.status === 'resolved'
                          ? 'bg-green-50 border-green-300 text-green-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {selectedFeedback.status === 'resolved' && <Check className="h-3 w-3 mr-1" />}
                      Resolved
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selectedFeedback.id, 'closed')}
                      className={`-ml-px inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded ${
                        selectedFeedback.status === 'closed'
                          ? 'bg-gray-100 border-gray-300 text-gray-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {selectedFeedback.status === 'closed' && <X className="h-3 w-3 mr-1" />}
                      Close
                    </button>
                  </span>
                </div>
                
                <div className="mt-2 sm:mt-0">
                  <a
                    href={`mailto:${selectedFeedback.userEmail}?subject=Re: ${encodeURIComponent(selectedFeedback.subject)}`}
                    className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Mail className="h-4 w-4 mr-1.5" />
                    Reply
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden h-full flex items-center justify-center p-8 text-center">
              <div>
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No feedback selected</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Select a feedback item from the list to view details
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageFeedback;