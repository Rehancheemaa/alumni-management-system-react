import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle, 
  XCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
  CalendarDays,
  Clock3,
  MapPin as MapPinIcon,
  UserCheck,
  ExternalLink
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../../styles/manageevents.css';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    eventType: 'all',
    dateRange: {
      start: null,
      end: null
    }
  });

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    eventType: 'workshop',
    startDate: new Date(),
    endDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours later
    location: '',
    address: '',
    maxAttendees: 100,
    isVirtual: false,
    meetingLink: '',
    featured: false,
    image: null
  });

  // Sample event types
  const eventTypes = [
    'workshop',
    'conference',
    'networking',
    'seminar',
    'hackathon',
    'career_fair',
    'alumni_meetup',
    'webinar'
  ];

  // Load sample data
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockEvents = Array.from({ length: 24 }, (_, i) => {
            const startDate = new Date();
            startDate.setDate(startDate.getDate() + i);
            const endDate = new Date(startDate);
            endDate.setHours(endDate.getHours() + 2);
            
            return {
              id: `EVT-${1000 + i}`,
              title: [
                'Tech Conference 2023',
                'Alumni Networking Mixer',
                'Career Development Workshop',
                'Startup Pitch Competition',
                'Industry Leaders Panel',
                'Hackathon Finals',
                'Resume Review Session',
                'Mentorship Meetup'
              ][i % 8],
              description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
              eventType: eventTypes[Math.floor(Math.random() * eventTypes.length)],
              startDate,
              endDate,
              location: ['New York', 'San Francisco', 'Chicago', 'Boston', 'Seattle', 'Austin', 'Denver', 'Remote'][i % 8],
              address: `${Math.floor(Math.random() * 1000) + 100} Main St, ${['New York', 'San Francisco', 'Chicago', 'Boston', 'Seattle', 'Austin', 'Denver', 'Remote'][i % 8]}`,
              maxAttendees: [50, 100, 150, 200, 250][Math.floor(Math.random() * 5)],
              registeredAttendees: Math.floor(Math.random() * 200),
              isVirtual: Math.random() > 0.5,
              meetingLink: Math.random() > 0.5 ? 'https://meet.example.com/event' : '',
              featured: Math.random() > 0.7,
              status: ['upcoming', 'ongoing', 'completed', 'cancelled'][Math.floor(Math.random() * 4)],
              image: `https://picsum.photos/800/400?random=${i}`,
              createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000)
            };
          });
          
          setEvents(mockEvents);
          setFilteredEvents(mockEvents);
          setIsLoading(false);
        }, 800);
      } catch (error) {
        console.error('Error fetching events:', error);
        toast.error('Failed to load events');
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...events];

    // Apply search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        event =>
          event.title.toLowerCase().includes(term) ||
          event.description.toLowerCase().includes(term) ||
          event.location.toLowerCase().includes(term) ||
          event.id.toLowerCase().includes(term)
      );
    }

    // Apply status filter
    if (filters.status !== 'all') {
      result = result.filter(event => event.status === filters.status);
    }

    // Apply event type filter
    if (filters.eventType !== 'all') {
      result = result.filter(event => event.eventType === filters.eventType);
    }

    // Apply date range filter
    if (filters.dateRange.start) {
      result = result.filter(
        event => new Date(event.startDate) >= new Date(filters.dateRange.start)
      );
    }
    if (filters.dateRange.end) {
      const endDate = new Date(filters.dateRange.end);
      endDate.setHours(23, 59, 59, 999);
      result = result.filter(event => new Date(event.startDate) <= endDate);
    }

    setFilteredEvents(result);
    setCurrentPage(1);
  }, [events, searchTerm, filters]);

  // Handle input changes for event form
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewEvent(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle date changes
  const handleDateChange = (name, date) => {
    setNewEvent(prev => ({
      ...prev,
      [name]: date
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (currentEvent) {
        // Update existing event
        setEvents(events.map(event => 
          event.id === currentEvent.id ? { ...newEvent, id: currentEvent.id } : event
        ));
        toast.success('Event updated successfully');
      } else {
        // Add new event
        const newEventRecord = {
          ...newEvent,
          id: `EVT-${1000 + events.length}`,
          status: 'upcoming',
          registeredAttendees: 0,
          createdAt: new Date(),
          image: newEvent.image || 'https://picsum.photos/800/400?random=' + Math.floor(Math.random() * 1000)
        };
        setEvents([newEventRecord, ...events]);
        toast.success('Event created successfully');
      }
      
      // Reset form
      setShowEventForm(false);
      setCurrentEvent(null);
      setNewEvent({
        title: '',
        description: '',
        eventType: 'workshop',
        startDate: new Date(),
        endDate: new Date(Date.now() + 2 * 60 * 60 * 1000),
        location: '',
        address: '',
        maxAttendees: 100,
        isVirtual: false,
        meetingLink: '',
        featured: false,
        image: null
      });
      setIsLoading(false);
    }, 1000);
  };

  // Handle edit event
  const handleEditEvent = (event) => {
    setCurrentEvent(event);
    setNewEvent({
      title: event.title,
      description: event.description,
      eventType: event.eventType,
      startDate: new Date(event.startDate),
      endDate: new Date(event.endDate),
      location: event.location,
      address: event.address,
      maxAttendees: event.maxAttendees,
      isVirtual: event.isVirtual,
      meetingLink: event.meetingLink || '',
      featured: event.featured || false,
      image: event.image
    });
    setShowEventForm(true);
  };

  // Handle delete event
  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      setEvents(events.filter(event => event.id !== id));
      toast.success('Event deleted successfully');
    }
  };

  // Toggle event status
  const toggleEventStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    setEvents(events.map(event => 
      event.id === id ? { ...event, status: newStatus } : event
    ));
    toast.success(`Event ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format time
  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status badge style
  const getStatusBadge = (status) => {
    const styles = {
      upcoming: 'bg-blue-100 text-blue-800',
      ongoing: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return styles[status] || 'bg-gray-100 text-gray-800';
  };

  // Get event type badge style
  const getEventTypeBadge = (type) => {
    const formattedType = type.replace('_', ' ');
    const styles = {
      workshop: 'bg-purple-100 text-purple-800',
      conference: 'bg-indigo-100 text-indigo-800',
      networking: 'bg-pink-100 text-pink-800',
      seminar: 'bg-yellow-100 text-yellow-800',
      hackathon: 'bg-green-100 text-green-800',
      career_fair: 'bg-blue-100 text-blue-800',
      alumni_meetup: 'bg-red-100 text-red-800',
      webinar: 'bg-teal-100 text-teal-800'
    };
    return {
      className: styles[type] || 'bg-gray-100 text-gray-800',
      label: formattedType.charAt(0).toUpperCase() + formattedType.slice(1)
    };
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEvents.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Event Management</h1>
          <p className="text-sm text-gray-600 mt-1">
            Create and manage events, workshops, and alumni meetups
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-2">
          <button
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Filter className="h-4 w-4 mr-2" />
            {showFilterPanel ? 'Hide Filters' : 'Filters'}
          </button>
          <button
            onClick={() => {
              setCurrentEvent(null);
              setShowEventForm(true);
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilterPanel && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                Search Events
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="search"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Search by title, description, or location"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="all">All Statuses</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-1">
                Event Type
              </label>
              <select
                id="eventType"
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.eventType}
                onChange={(e) => setFilters({ ...filters, eventType: e.target.value })}
              >
                <option value="all">All Types</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Range
              </label>
              <div className="flex space-x-2">
                <DatePicker
                  selected={filters.dateRange.start}
                  onChange={(date) => setFilters({ ...filters, dateRange: { ...filters.dateRange, start: date } })}
                  selectsStart
                  startDate={filters.dateRange.start}
                  endDate={filters.dateRange.end}
                  placeholderText="Start date"
                  className="block w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                <DatePicker
                  selected={filters.dateRange.end}
                  onChange={(date) => setFilters({ ...filters, dateRange: { ...filters.dateRange, end: date } })}
                  selectsEnd
                  startDate={filters.dateRange.start}
                  endDate={filters.dateRange.end}
                  minDate={filters.dateRange.start}
                  placeholderText="End date"
                  className="block w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setFilters({
                    status: 'all',
                    eventType: 'all',
                    dateRange: { start: null, end: null }
                  });
                  setSearchTerm('');
                }}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Events Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
          <span className="ml-2">Loading events...</span>
        </div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentItems.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              {/* Event Image */}
              <div className="h-48 bg-gray-200 relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(event.status)}`}>
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </span>
                  {event.featured && (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Featured
                    </span>
                  )}
                </div>
              </div>
              
              {/* Event Content */}
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getEventTypeBadge(event.eventType).className} mb-2`}>
                      {getEventTypeBadge(event.eventType).label}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{event.title}</h3>
                  </div>
                  <div className="dropdown relative">
                    <button className="text-gray-400 hover:text-gray-600 focus:outline-none">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                    <div className="dropdown-menu hidden absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                      <button
                        onClick={() => handleEditEvent(event)}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Edit Event
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(event.id)}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        Delete Event
                      </button>
                      <button
                        onClick={() => toggleEventStatus(event.id, event.status === 'active' ? 'active' : 'inactive')}
                        className="block w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100"
                      >
                        {event.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{event.description}</p>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CalendarDays className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{formatDate(event.startDate)}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock3 className="h-4 w-4 mr-2 text-gray-400" />
                    <span>
                      {formatTime(event.startDate)} - {formatTime(event.endDate)}
                      {' '}
                      <span className="text-xs text-gray-400">
                        ({Math.round((new Date(event.endDate) - new Date(event.startDate)) / (1000 * 60 * 60 * 24) * 10) / 10} days)
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    {event.isVirtual ? (
                      <>
                        <ExternalLink className="h-4 w-4 mr-2 text-gray-400" />
                        <a href={event.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          Join Virtual Event
                        </a>
                      </>
                    ) : (
                      <>
                        <MapPinIcon className="h-4 w-4 mr-2 text-gray-400" />
                        <span>{event.location}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-2 border-t border-gray-100">
                    <div className="flex items-center">
                      <UserCheck className="h-4 w-4 mr-1 text-gray-400" />
                      <span>{event.registeredAttendees} / {event.maxAttendees} registered</span>
                    </div>
                    <div className="w-1/2 bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-blue-600 h-2.5 rounded-full" 
                        style={{ width: `${Math.min(100, (event.registeredAttendees / event.maxAttendees) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-500">
                    Created: {new Date(event.createdAt).toLocaleDateString()}
                  </span>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No events found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || Object.values(filters).some(Boolean)
              ? 'Try adjusting your search or filter criteria'
              : 'Get started by creating a new event'}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  status: 'all',
                  eventType: 'all',
                  dateRange: { start: null, end: null }
                });
                setShowEventForm(true);
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="-ml-1 mr-2 h-5 w-5" />
              New Event
            </button>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredEvents.length > 0 && (
        <div className="mt-8 flex items-center justify-between">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min(indexOfLastItem, filteredEvents.length)}
                </span>{' '}
                of <span className="font-medium">{filteredEvents.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                    currentPage === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">First</span>
                  <ChevronsLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium ${
                    currentPage === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" />
                </button>
                
                {/* Page numbers */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => paginate(pageNum)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        currentPage === pageNum
                          ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className={`relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium ${
                    currentPage === totalPages
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                    currentPage === totalPages
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">Last</span>
                  <ChevronsRight className="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Event Form Modal */}
      {showEventForm && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full sm:p-6">
              <div>
                <div className="mt-3 text-center sm:mt-0 sm:text-left">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    {currentEvent ? 'Edit Event' : 'Create New Event'}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                      <div className="sm:col-span-4">
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                          Event Title <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="title"
                            id="title"
                            required
                            value={newEvent.title}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="Enter event title"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="eventType" className="block text-sm font-medium text-gray-700">
                          Event Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          required
                          value={newEvent.eventType}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>
                              {type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                          Description <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <textarea
                            id="description"
                            name="description"
                            rows={4}
                            required
                            value={newEvent.description}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                            placeholder="Enter event description"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-3">
                        <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                          Start Date & Time <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <DatePicker
                            selected={newEvent.startDate}
                            onChange={(date) => handleDateChange('startDate', date)}
                            showTimeSelect
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat="MMMM d, yyyy h:mm aa"
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-3">
                        <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
                          End Date & Time <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <DatePicker
                            selected={newEvent.endDate}
                            onChange={(date) => handleDateChange('endDate', date)}
                            showTimeSelect
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            minDate={newEvent.startDate}
                            dateFormat="MMMM d, yyyy h:mm aa"
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <div className="flex items-center">
                          <input
                            id="isVirtual"
                            name="isVirtual"
                            type="checkbox"
                            checked={newEvent.isVirtual}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="isVirtual" className="ml-2 block text-sm text-gray-700">
                            This is a virtual event
                          </label>
                        </div>
                      </div>

                      {newEvent.isVirtual ? (
                        <div className="sm:col-span-6">
                          <label htmlFor="meetingLink" className="block text-sm font-medium text-gray-700">
                            Meeting Link <span className="text-red-500">*</span>
                          </label>
                          <div className="mt-1">
                            <input
                              type="url"
                              name="meetingLink"
                              id="meetingLink"
                              required={newEvent.isVirtual}
                              value={newEvent.meetingLink}
                              onChange={handleInputChange}
                              className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                              placeholder="https://"
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="sm:col-span-3">
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                              Location <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-1">
                              <input
                                type="text"
                                name="location"
                                id="location"
                                required={!newEvent.isVirtual}
                                value={newEvent.location}
                                onChange={handleInputChange}
                                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                placeholder="e.g., New York, NY"
                              />
                            </div>
                          </div>
                          <div className="sm:col-span-3">
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                              Full Address <span className="text-red-500">*</span>
                            </label>
                            <div className="mt-1">
                              <input
                                type="text"
                                name="address"
                                id="address"
                                required={!newEvent.isVirtual}
                                value={newEvent.address}
                                onChange={handleInputChange}
                                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                placeholder="123 Main St, City, State ZIP"
                              />
                            </div>
                          </div>
                        </>
                      )}

                      <div className="sm:col-span-3">
                        <label htmlFor="maxAttendees" className="block text-sm font-medium text-gray-700">
                          Maximum Attendees <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="number"
                            name="maxAttendees"
                            id="maxAttendees"
                            min="1"
                            required
                            value={newEvent.maxAttendees}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-3">
                        <div className="flex items-center h-full">
                          <input
                            id="featured"
                            name="featured"
                            type="checkbox"
                            checked={newEvent.featured}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                            Feature this event on the homepage
                          </label>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="image" className="block text-sm font-medium text-gray-700">
                          Event Image
                        </label>
                        <div className="mt-1 flex items-center">
                          <span className="h-12 w-12 rounded-full overflow-hidden bg-gray-100">
                            {newEvent.image ? (
                              <img
                                src={typeof newEvent.image === 'string' ? newEvent.image : URL.createObjectURL(newEvent.image)}
                                alt="Event preview"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <svg
                                className="h-full w-full text-gray-300"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                              </svg>
                            )}
                          </span>
                          <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setNewEvent({
                                  ...newEvent,
                                  image: e.target.files[0]
                                });
                              }
                            }}
                            className="ml-5 block text-sm text-gray-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:col-start-2 sm:text-sm"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                            {currentEvent ? 'Updating...' : 'Creating...'}
                          </>
                        ) : currentEvent ? (
                          'Update Event'
                        ) : (
                          'Create Event'
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowEventForm(false);
                          setCurrentEvent(null);
                          setNewEvent({
                            title: '',
                            description: '',
                            eventType: 'workshop',
                            startDate: new Date(),
                            endDate: new Date(Date.now() + 2 * 60 * 60 * 1000),
                            location: '',
                            address: '',
                            maxAttendees: 100,
                            isVirtual: false,
                            meetingLink: '',
                            featured: false,
                            image: null
                          });
                        }}
                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageEvents;