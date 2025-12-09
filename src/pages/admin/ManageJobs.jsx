import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  Briefcase, 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  MapPin, 
  DollarSign, 
  Clock, 
  Building, 
  CheckCircle, 
  XCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
  CalendarDays,
  ExternalLink,
  FileText,
  UserCheck,
  Users
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../../styles/managejobs.css';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showJobForm, setShowJobForm] = useState(false);
  const [currentJob, setCurrentJob] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    jobType: 'all',
    experienceLevel: 'all',
    dateRange: {
      start: null,
      end: null
    }
  });

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'full_time',
    experienceLevel: 'entry',
    salaryRange: {
      min: '',
      max: '',
      currency: 'USD',
      period: 'year'
    },
    description: '',
    requirements: [],
    responsibilities: [],
    benefits: [],
    applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    isRemote: false,
    applicationLink: '',
    status: 'active',
    featured: false,
    companyLogo: null
  });

  // Sample job types and experience levels
  const jobTypes = [
    { value: 'full_time', label: 'Full-time' },
    { value: 'part_time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'temporary', label: 'Temporary' },
    { value: 'internship', label: 'Internship' },
    { value: 'freelance', label: 'Freelance' }
  ];

  const experienceLevels = [
    { value: 'internship', label: 'Internship' },
    { value: 'entry', label: 'Entry Level' },
    { value: 'associate', label: 'Associate' },
    { value: 'mid_senior', label: 'Mid-Senior' },
    { value: 'director', label: 'Director' },
    { value: 'executive', label: 'Executive' }
  ];

  const currencies = [
    { value: 'USD', label: '$' },
    { value: 'EUR', label: '€' },
    { value: 'GBP', label: '£' },
    { value: 'JPY', label: '¥' },
    { value: 'INR', label: '₹' }
  ];

  const salaryPeriods = [
    { value: 'hour', label: 'per hour' },
    { value: 'day', label: 'per day' },
    { value: 'week', label: 'per week' },
    { value: 'month', label: 'per month' },
    { value: 'year', label: 'per year' }
  ];

  // Load sample data
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const companies = [
            'TechCorp', 'WebSolutions', 'DataSystems', 'CloudNine', 'InnovateX',
            'DigitalLabs', 'SoftWorks', 'ByteForge', 'NexusTech', 'QuantumLeap'
          ];
          
          const jobTitles = [
            'Software Engineer', 'Product Manager', 'UX Designer', 'Data Scientist',
            'DevOps Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
            'Mobile App Developer', 'QA Engineer', 'Project Manager', 'Scrum Master'
          ];
          
          const locations = [
            'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Seattle, WA',
            'Boston, MA', 'Chicago, IL', 'Remote', 'London, UK', 'Berlin, Germany', 'Bangalore, India'
          ];
          
          const mockJobs = Array.from({ length: 24 }, (_, i) => {
            const jobType = jobTypes[Math.floor(Math.random() * jobTypes.length)];
            const experience = experienceLevels[Math.floor(Math.random() * experienceLevels.length)];
            const isRemote = Math.random() > 0.5;
            const minSalary = [40000, 60000, 80000, 100000, 120000][Math.floor(Math.random() * 5)];
            const maxSalary = minSalary + [10000, 30000, 50000][Math.floor(Math.random() * 3)];
            
            return {
              id: `JOB-${1000 + i}`,
              title: jobTitles[Math.floor(Math.random() * jobTitles.length)],
              company: companies[Math.floor(Math.random() * companies.length)],
              location: isRemote ? 'Remote' : locations[Math.floor(Math.random() * locations.length)],
              jobType: jobType.value,
              jobTypeLabel: jobType.label,
              experienceLevel: experience.value,
              experienceLabel: experience.label,
              salaryRange: {
                min: minSalary,
                max: maxSalary,
                currency: currencies[Math.floor(Math.random() * currencies.length)].value,
                period: salaryPeriods[Math.floor(Math.random() * salaryPeriods.length)].value
              },
              description: 'We are looking for a skilled professional to join our team. The ideal candidate will have experience in the field and a passion for technology and innovation.',
              requirements: [
                `Bachelor's degree in Computer Science or related field`,
                `${Math.floor(Math.random() * 5) + 1}+ years of experience`,
                'Strong problem-solving skills',
                'Excellent communication skills'
              ],
              responsibilities: [
                'Develop and maintain web applications',
                'Collaborate with cross-functional teams',
                'Write clean, maintainable, and efficient code',
                'Participate in code reviews'
              ],
              benefits: [
                'Competitive salary',
                'Health insurance',
                'Flexible working hours',
                'Remote work options'
              ],
              applicationDeadline: new Date(Date.now() + (Math.floor(Math.random() * 30) + 1) * 24 * 60 * 60 * 1000),
              isRemote,
              applicationLink: 'https://example.com/apply',
              status: ['active', 'inactive', 'closed', 'draft'][Math.floor(Math.random() * 4)],
              featured: Math.random() > 0.7,
              companyLogo: `https://picsum.photos/200/200?random=${i}`,
              postedDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
              applications: Math.floor(Math.random() * 50)
            };
          });
          
          setJobs(mockJobs);
          setFilteredJobs(mockJobs);
          setIsLoading(false);
        }, 800);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        toast.error('Failed to load jobs');
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...jobs];

    // Apply search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        job =>
          job.title.toLowerCase().includes(term) ||
          job.company.toLowerCase().includes(term) ||
          job.description.toLowerCase().includes(term) ||
          job.location.toLowerCase().includes(term) ||
          job.id.toLowerCase().includes(term)
      );
    }

    // Apply status filter
    if (filters.status !== 'all') {
      result = result.filter(job => job.status === filters.status);
    }

    // Apply job type filter
    if (filters.jobType !== 'all') {
      result = result.filter(job => job.jobType === filters.jobType);
    }

    // Apply experience level filter
    if (filters.experienceLevel !== 'all') {
      result = result.filter(job => job.experienceLevel === filters.experienceLevel);
    }

    // Apply date range filter
    if (filters.dateRange.start) {
      result = result.filter(
        job => new Date(job.postedDate) >= new Date(filters.dateRange.start)
      );
    }
    if (filters.dateRange.end) {
      const endDate = new Date(filters.dateRange.end);
      endDate.setHours(23, 59, 59, 999);
      result = result.filter(job => new Date(job.postedDate) <= endDate);
    }

    setFilteredJobs(result);
    setCurrentPage(1);
  }, [jobs, searchTerm, filters]);

  // Handle input changes for job form
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('salaryRange.')) {
      const salaryField = name.split('.')[1];
      setNewJob(prev => ({
        ...prev,
        salaryRange: {
          ...prev.salaryRange,
          [salaryField]: type === 'number' ? parseInt(value) || '' : value
        }
      }));
    } else if (type === 'checkbox') {
      setNewJob(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setNewJob(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle array field changes (requirements, responsibilities, benefits)
  const handleArrayFieldChange = (field, index, value) => {
    const updatedArray = [...newJob[field]];
    updatedArray[index] = value;
    setNewJob(prev => ({
      ...prev,
      [field]: updatedArray
    }));
  };

  // Add new item to array field
  const addArrayFieldItem = (field) => {
    setNewJob(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  // Remove item from array field
  const removeArrayFieldItem = (field, index) => {
    const updatedArray = newJob[field].filter((_, i) => i !== index);
    setNewJob(prev => ({
      ...prev,
      [field]: updatedArray
    }));
  };

  // Handle date changes
  const handleDateChange = (name, date) => {
    setNewJob(prev => ({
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
      if (currentJob) {
        // Update existing job
        setJobs(jobs.map(job => 
          job.id === currentJob.id ? { ...newJob, id: currentJob.id } : job
        ));
        toast.success('Job updated successfully');
      } else {
        // Add new job
        const newJobRecord = {
          ...newJob,
          id: `JOB-${1000 + jobs.length}`,
          status: 'active',
          postedDate: new Date(),
          applications: 0,
          companyLogo: newJob.companyLogo || 'https://picsum.photos/200/200?random=' + Math.floor(Math.random() * 1000)
        };
        setJobs([newJobRecord, ...jobs]);
        toast.success('Job posted successfully');
      }
      
      // Reset form
      setShowJobForm(false);
      setCurrentJob(null);
      setNewJob({
        title: '',
        company: '',
        location: '',
        jobType: 'full_time',
        experienceLevel: 'entry',
        salaryRange: {
          min: '',
          max: '',
          currency: 'USD',
          period: 'year'
        },
        description: '',
        requirements: [],
        responsibilities: [],
        benefits: [],
        applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        isRemote: false,
        applicationLink: '',
        status: 'active',
        featured: false,
        companyLogo: null
      });
      setIsLoading(false);
    }, 1000);
  };

  // Handle edit job
  const handleEditJob = (job) => {
    setCurrentJob(job);
    setNewJob({
      ...job,
      salaryRange: {
        min: job.salaryRange?.min || '',
        max: job.salaryRange?.max || '',
        currency: job.salaryRange?.currency || 'USD',
        period: job.salaryRange?.period || 'year'
      },
      requirements: job.requirements || [],
      responsibilities: job.responsibilities || [],
      benefits: job.benefits || []
    });
    setShowJobForm(true);
  };

  // Handle delete job
  const handleDeleteJob = (id) => {
    if (window.confirm('Are you sure you want to delete this job posting? This action cannot be undone.')) {
      setJobs(jobs.filter(job => job.id !== id));
      toast.success('Job deleted successfully');
    }
  };

  // Toggle job status
  const toggleJobStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    setJobs(jobs.map(job => 
      job.id === id ? { ...job, status: newStatus } : job
    ));
    toast.success(`Job ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format currency
  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Get status badge style
  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      closed: 'bg-red-100 text-red-800',
      draft: 'bg-yellow-100 text-yellow-800'
    };
    return styles[status] || 'bg-gray-100 text-gray-800';
  };

  // Get job type badge style
  const getJobTypeBadge = (type) => {
    const jobType = jobTypes.find(t => t.value === type) || { label: type };
    const styles = {
      full_time: 'bg-blue-100 text-blue-800',
      part_time: 'bg-purple-100 text-purple-800',
      contract: 'bg-green-100 text-green-800',
      temporary: 'bg-yellow-100 text-yellow-800',
      internship: 'bg-indigo-100 text-indigo-800',
      freelance: 'bg-pink-100 text-pink-800'
    };
    return {
      className: styles[type] || 'bg-gray-100 text-gray-800',
      label: jobType.label || type
    };
  };

  // Get experience level badge style
  const getExperienceBadge = (level) => {
    const exp = experienceLevels.find(e => e.value === level) || { label: level };
    const styles = {
      internship: 'bg-blue-100 text-blue-800',
      entry: 'bg-green-100 text-green-800',
      associate: 'bg-purple-100 text-purple-800',
      mid_senior: 'bg-yellow-100 text-yellow-800',
      director: 'bg-indigo-100 text-indigo-800',
      executive: 'bg-pink-100 text-pink-800'
    };
    return {
      className: styles[level] || 'bg-gray-100 text-gray-800',
      label: exp.label || level
    };
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Job Postings</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage job postings and applications from alumni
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
              setCurrentJob(null);
              setShowJobForm(true);
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilterPanel && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                Search Jobs
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="search"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Search by title, company, or location"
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
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="closed">Closed</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div>
              <label htmlFor="jobType" className="block text-sm font-medium text-gray-700 mb-1">
                Job Type
              </label>
              <select
                id="jobType"
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.jobType}
                onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
              >
                <option value="all">All Types</option>
                {jobTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="experienceLevel" className="block text-sm font-medium text-gray-700 mb-1">
                Experience Level
              </label>
              <select
                id="experienceLevel"
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.experienceLevel}
                onChange={(e) => setFilters({ ...filters, experienceLevel: e.target.value })}
              >
                <option value="all">All Levels</option>
                {experienceLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Posted Date Range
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
                    jobType: 'all',
                    experienceLevel: 'all',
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

      {/* Jobs List */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
          <span className="ml-2">Loading jobs...</span>
        </div>
      ) : filteredJobs.length > 0 ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {currentItems.map((job) => (
              <li key={job.id} className="hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12 rounded-full overflow-hidden bg-gray-200">
                        <img
                          className="h-full w-full object-cover"
                          src={job.companyLogo}
                          alt={`${job.company} logo`}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
                          <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {job.featured ? 'Featured' : ''}
                          </span>
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                          <span className="font-medium">{job.company}</span>
                          <span className="mx-1">•</span>
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0 flex">
                      <div className="dropdown relative">
                        <button className="text-gray-400 hover:text-gray-600 focus:outline-none">
                          <MoreHorizontal className="h-5 w-5" />
                        </button>
                        <div className="dropdown-menu hidden absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                          <button
                            onClick={() => handleEditJob(job)}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Edit Job
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                          >
                            Delete Job
                          </button>
                          <button
                            onClick={() => toggleJobStatus(job.id, job.status)}
                            className="block w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100"
                          >
                            {job.status === 'active' ? 'Deactivate' : 'Activate'}
                          </button>
                          <a
                            href={`/admin/jobs/${job.id}/applications`}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            View Applications
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <div className="flex items-center text-sm text-gray-500">
                        <Briefcase className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        <span className="capitalize">{job.jobType.replace('_', ' ')}</span>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        <MapPin className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {job.isRemote ? 'Remote' : job.location}
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        <DollarSign className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {job.salaryRange.min && job.salaryRange.max ? (
                          <span>
                            {formatCurrency(job.salaryRange.min, job.salaryRange.currency)} - 
                            {formatCurrency(job.salaryRange.max, job.salaryRange.currency)} 
                            <span className="text-xs text-gray-400 ml-1">
                              {job.salaryRange.period === 'year' ? 'per year' : `per ${job.salaryRange.period}`}
                            </span>
                          </span>
                        ) : 'Salary not specified'}
                      </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <Clock className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      <p>
                        Posted on <time dateTime={job.postedDate}>{formatDate(job.postedDate)}</time>
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(job.status)}`}>
                      {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getJobTypeBadge(job.jobType).className}`}>
                      {getJobTypeBadge(job.jobType).label}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getExperienceBadge(job.experienceLevel).className}`}>
                      {getExperienceBadge(job.experienceLevel).label}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      <span>{job.applications} {job.applications === 1 ? 'application' : 'applications'}</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      <span>Apply by: </span>
                      <time dateTime={job.applicationDeadline}>
                        {formatDate(job.applicationDeadline)}
                      </time>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No jobs found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || Object.values(filters).some(Boolean)
              ? 'Try adjusting your search or filter criteria'
              : 'Get started by posting a new job'}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  status: 'all',
                  jobType: 'all',
                  experienceLevel: 'all',
                  dateRange: { start: null, end: null }
                });
                setShowJobForm(true);
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="-ml-1 mr-2 h-5 w-5" />
              Post New Job
            </button>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredJobs.length > 0 && (
        <div className="mt-8 flex items-center justify-between">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min(indexOfLastItem, filteredJobs.length)}
                </span>{' '}
                of <span className="font-medium">{filteredJobs.length}</span> results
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

      {/* Job Form Modal */}
      {showJobForm && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full sm:p-6">
              <div>
                <div className="mt-3 text-center sm:mt-0 sm:text-left">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    {currentJob ? 'Edit Job Posting' : 'Create New Job Posting'}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                      <div className="sm:col-span-4">
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                          Job Title <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="title"
                            id="title"
                            required
                            value={newJob.title}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="e.g., Senior Software Engineer"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                          Status <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="status"
                          name="status"
                          required
                          value={newJob.status}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                          <option value="draft">Draft</option>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>

                      <div className="sm:col-span-3">
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                          Company <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="company"
                            id="company"
                            required
                            value={newJob.company}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="Company name"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-3">
                        <label htmlFor="jobType" className="block text-sm font-medium text-gray-700">
                          Job Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="jobType"
                          name="jobType"
                          required
                          value={newJob.jobType}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                          {jobTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-3">
                        <label htmlFor="experienceLevel" className="block text-sm font-medium text-gray-700">
                          Experience Level <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="experienceLevel"
                          name="experienceLevel"
                          required
                          value={newJob.experienceLevel}
                          onChange={handleInputChange}
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                          {experienceLevels.map((level) => (
                            <option key={level.value} value={level.value}>
                              {level.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-3">
                        <div className="flex items-center h-full">
                          <input
                            id="isRemote"
                            name="isRemote"
                            type="checkbox"
                            checked={newJob.isRemote}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="isRemote" className="ml-2 block text-sm text-gray-700">
                            This is a remote position
                          </label>
                        </div>
                      </div>

                      {!newJob.isRemote && (
                        <div className="sm:col-span-6">
                          <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                            Location <span className="text-red-500">*</span>
                          </label>
                          <div className="mt-1">
                            <input
                              type="text"
                              name="location"
                              id="location"
                              required={!newJob.isRemote}
                              value={newJob.location}
                              onChange={handleInputChange}
                              className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                              placeholder="e.g., New York, NY"
                            />
                          </div>
                        </div>
                      )}

                      <div className="sm:col-span-6 border-t border-gray-200 pt-4">
                        <h4 className="text-md font-medium text-gray-900">Salary Information</h4>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="salaryRange.min" className="block text-sm font-medium text-gray-700">
                          Minimum Salary
                        </label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                          <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                            {
                              currencies.find(c => c.value === newJob.salaryRange.currency)?.label || '?'
                            }
                          </span>
                          <input
                            type="number"
                            name="salaryRange.min"
                            id="salaryRange.min"
                            min="0"
                            value={newJob.salaryRange.min}
                            onChange={handleInputChange}
                            className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="Min"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="salaryRange.max" className="block text-sm font-medium text-gray-700">
                          Maximum Salary
                        </label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                          <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                            {
                              currencies.find(c => c.value === newJob.salaryRange.currency)?.label || '?'
                            }
                          </span>
                          <input
                            type="number"
                            name="salaryRange.max"
                            id="salaryRange.max"
                            min={newJob.salaryRange.min || '0'}
                            value={newJob.salaryRange.max}
                            onChange={handleInputChange}
                            className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none border-l-0 border-r-0 border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="Max"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="salaryRange.currency" className="block text-sm font-medium text-gray-700">
                          Currency & Period
                        </label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                          <select
                            name="salaryRange.currency"
                            value={newJob.salaryRange.currency}
                            onChange={handleInputChange}
                            className="focus:ring-blue-500 focus:border-blue-500 h-full py-0 pl-2 pr-7 border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l-md"
                          >
                            {currencies.map((currency) => (
                              <option key={currency.value} value={currency.value}>
                                {currency.value} ({currency.label})
                              </option>
                            ))}
                          </select>
                          <select
                            name="salaryRange.period"
                            value={newJob.salaryRange.period}
                            onChange={handleInputChange}
                            className="focus:ring-blue-500 focus:border-blue-500 h-full py-0 pl-2 pr-7 border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-r-md"
                          >
                            {salaryPeriods.map((period) => (
                              <option key={period.value} value={period.value}>
                                {period.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                          Job Description <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <textarea
                            id="description"
                            name="description"
                            rows={4}
                            required
                            value={newJob.description}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                            placeholder="Detailed job description..."
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Requirements <span className="text-red-500">*</span>
                        </label>
                        <div className="space-y-2">
                          {newJob.requirements.map((req, index) => (
                            <div key={index} className="flex items-center">
                              <input
                                type="text"
                                value={req}
                                onChange={(e) => handleArrayFieldChange('requirements', index, e.target.value)}
                                className="flex-1 shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                placeholder="Requirement"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayFieldItem('requirements', index)}
                                className="ml-2 p-1 text-red-500 hover:text-red-700 focus:outline-none"
                              >
                                <XCircle className="h-5 w-5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayFieldItem('requirements')}
                            className="mt-1 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add Requirement
                          </button>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Responsibilities
                        </label>
                        <div className="space-y-2">
                          {newJob.responsibilities.map((resp, index) => (
                            <div key={index} className="flex items-center">
                              <input
                                type="text"
                                value={resp}
                                onChange={(e) => handleArrayFieldChange('responsibilities', index, e.target.value)}
                                className="flex-1 shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                placeholder="Responsibility"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayFieldItem('responsibilities', index)}
                                className="ml-2 p-1 text-red-500 hover:text-red-700 focus:outline-none"
                              >
                                <XCircle className="h-5 w-5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayFieldItem('responsibilities')}
                            className="mt-1 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add Responsibility
                          </button>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Benefits
                        </label>
                        <div className="space-y-2">
                          {newJob.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center">
                              <input
                                type="text"
                                value={benefit}
                                onChange={(e) => handleArrayFieldChange('benefits', index, e.target.value)}
                                className="flex-1 shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                placeholder="Benefit"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayFieldItem('benefits', index)}
                                className="ml-2 p-1 text-red-500 hover:text-red-700 focus:outline-none"
                              >
                                <XCircle className="h-5 w-5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayFieldItem('benefits')}
                            className="mt-1 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add Benefit
                          </button>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="applicationDeadline" className="block text-sm font-medium text-gray-700">
                          Application Deadline <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <DatePicker
                            selected={newJob.applicationDeadline}
                            onChange={(date) => handleDateChange('applicationDeadline', date)}
                            minDate={new Date()}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="applicationLink" className="block text-sm font-medium text-gray-700">
                          Application Link/Email <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="applicationLink"
                            id="applicationLink"
                            required
                            value={newJob.applicationLink}
                            onChange={handleInputChange}
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="https://example.com/apply or email@example.com"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <div className="flex items-center">
                          <input
                            id="featured"
                            name="featured"
                            type="checkbox"
                            checked={newJob.featured}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                            Feature this job posting (will be highlighted)
                          </label>
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="companyLogo" className="block text-sm font-medium text-gray-700">
                          Company Logo
                        </label>
                        <div className="mt-1 flex items-center">
                          <span className="h-12 w-12 rounded-full overflow-hidden bg-gray-100">
                            {newJob.companyLogo ? (
                              <img
                                src={typeof newJob.companyLogo === 'string' ? newJob.companyLogo : URL.createObjectURL(newJob.companyLogo)}
                                alt="Company logo preview"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Building className="h-full w-full text-gray-300 p-2" />
                            )}
                          </span>
                          <input
                            type="file"
                            id="companyLogo"
                            name="companyLogo"
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setNewJob({
                                  ...newJob,
                                  companyLogo: e.target.files[0]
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
                            {currentJob ? 'Updating...' : 'Posting...'}
                          </>
                        ) : currentJob ? (
                          'Update Job'
                        ) : (
                          'Post Job'
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowJobForm(false);
                          setCurrentJob(null);
                          setNewJob({
                            title: '',
                            company: '',
                            location: '',
                            jobType: 'full_time',
                            experienceLevel: 'entry',
                            salaryRange: {
                              min: '',
                              max: '',
                              currency: 'USD',
                              period: 'year'
                            },
                            description: '',
                            requirements: [],
                            responsibilities: [],
                            benefits: [],
                            applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                            isRemote: false,
                            applicationLink: '',
                            status: 'active',
                            featured: false,
                            companyLogo: null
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

export default ManageJobs;