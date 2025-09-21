'use client'

import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign, 
  MessageCircle, 
  User, 
  GraduationCap,
  Briefcase,
  Globe,
  ChevronDown,
  X
} from 'lucide-react';
import TranslatedText from '@/app/language/page';
import ContactMentorModal from '@/components/ContactMentorModal';

export default function MentorsPage() {
  const [mentors, setMentors] = useState([]);
  const [filteredMentors, setFilteredMentors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedAvailability, setSelectedAvailability] = useState('');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);

  // Mock mentors data
  
  

  const expertiseOptions = [
    'Technology', 'Business', 'Marketing', 'Design', 'Finance', 'Healthcare',
    'Education', 'Engineering', 'Data Science', 'Product Management',
    'Sales', 'Human Resources', 'Operations', 'Strategy', 'Consulting'
  ];

  const experienceOptions = [
    '0-2 years', '3-5 years', '6-10 years', '11-15 years', '16-20 years', '20+ years'
  ];

  const availabilityOptions = [
    'part-time', 'full-time', 'project-based', 'on-demand'
  ];

  useEffect(() => {
    // Simulate loading mentors data
    setTimeout(() => {
      setMentors(mockMentors);
      setFilteredMentors(mockMentors);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterMentors();
  }, [searchTerm, selectedExpertise, selectedExperience, selectedAvailability, priceRange, sortBy, mentors]);

  const filterMentors = () => {
    let filtered = [...mentors];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(mentor =>
        mentor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Expertise filter
    if (selectedExpertise) {
      filtered = filtered.filter(mentor =>
        mentor.expertise.includes(selectedExpertise)
      );
    }

    // Experience filter
    if (selectedExperience) {
      filtered = filtered.filter(mentor =>
        mentor.experience === selectedExperience
      );
    }

    // Availability filter
    if (selectedAvailability) {
      filtered = filtered.filter(mentor =>
        mentor.availability === selectedAvailability
      );
    }

    // Price range filter
    filtered = filtered.filter(mentor =>
      mentor.hourlyRate >= priceRange[0] && mentor.hourlyRate <= priceRange[1]
    );

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.hourlyRate - b.hourlyRate;
        case 'price-high':
          return b.hourlyRate - a.hourlyRate;
        case 'experience':
          return b.totalSessions - a.totalSessions;
        default:
          return 0;
      }
    });

    setFilteredMentors(filtered);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedExpertise('');
    setSelectedExperience('');
    setSelectedAvailability('');
    setPriceRange([0, 200]);
    setSortBy('rating');
  };

  const handleContactMentor = (mentor) => {
    setSelectedMentor(mentor);
    setShowContactModal(true);
  };

  const handleCloseContactModal = () => {
    setShowContactModal(false);
    setSelectedMentor(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading mentors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              <TranslatedText>Find Your Perfect Mentor</TranslatedText>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              <TranslatedText>Connect with experienced professionals who can guide you on your career journey</TranslatedText>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search mentors by name, expertise, or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-5 h-5 mr-2" />
              <TranslatedText>Filters</TranslatedText>
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="rating">Sort by Rating</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="experience">Most Experienced</option>
            </select>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Expertise Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Expertise</TranslatedText>
                  </label>
                  <select
                    value={selectedExpertise}
                    onChange={(e) => setSelectedExpertise(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Expertise</option>
                    {expertiseOptions.map(expertise => (
                      <option key={expertise} value={expertise}>{expertise}</option>
                    ))}
                  </select>
                </div>

                {/* Experience Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Experience</TranslatedText>
                  </label>
                  <select
                    value={selectedExperience}
                    onChange={(e) => setSelectedExperience(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Experience Levels</option>
                    {experienceOptions.map(exp => (
                      <option key={exp} value={exp}>{exp}</option>
                    ))}
                  </select>
                </div>

                {/* Availability Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Availability</TranslatedText>
                  </label>
                  <select
                    value={selectedAvailability}
                    onChange={(e) => setSelectedAvailability(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Availability</option>
                    {availabilityOptions.map(avail => (
                      <option key={avail} value={avail}>{avail}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Hourly Rate</TranslatedText>
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                    {/* <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div> */}
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  <X className="w-4 h-4 mr-2" />
                  <TranslatedText>Clear All Filters</TranslatedText>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            <TranslatedText>Showing {filteredMentors.length} of {mentors.length} mentors</TranslatedText>
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor) => (
            <div key={mentor.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
              {/* Mentor Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {mentor.firstName[0]}{mentor.lastName[0]}
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h3 className="font-semibold text-gray-900">
                        {mentor.firstName} {mentor.lastName}
                      </h3>
                      {mentor.isVerified && (
                        <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center ml-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{mentor.title}</p>
                    <p className="text-sm text-gray-500">{mentor.company}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center mb-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 font-semibold">{mentor.rating}</span>
                  </div>
                  <p className="text-sm text-gray-600">{mentor.totalSessions} sessions</p>
                </div>
              </div>

              {/* Expertise Tags */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.slice(0, 3).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {mentor.expertise.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{mentor.expertise.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Mentor Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {mentor.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {mentor.experience} experience
                </div>
                {/* <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 mr-2" />
                  ${mentor.hourlyRate}/hour
                </div> */}
                <div className="flex items-center text-sm text-gray-600">
                  <Globe className="w-4 h-4 mr-2" />
                  {mentor.languages.join(', ')}
                </div>
              </div>

              {/* Bio Preview */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {mentor.bio}
              </p>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleContactMentor(mentor)}
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  <TranslatedText>Contact</TranslatedText>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <User className="w-4 h-4" />
                </button>
              </div>

              {/* Response Time */}
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">
                  <TranslatedText>Usually responds within {mentor.responseTime}</TranslatedText>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredMentors.length === 0 && (
          <div className="text-center py-12">
            <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              <TranslatedText>No mentors found</TranslatedText>
            </h3>
            <p className="text-gray-600 mb-4">
              <TranslatedText>Try adjusting your search criteria or filters</TranslatedText>
            </p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <TranslatedText>Clear Filters</TranslatedText>
            </button>
          </div>
        )}

        {/* Contact Modal */}
        <ContactMentorModal
          mentor={selectedMentor}
          isOpen={showContactModal}
          onClose={handleCloseContactModal}
        />
      </div>
    </div>
  );
}
