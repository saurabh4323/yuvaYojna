'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Minus, ExternalLink, MapPin, Building, Tag, ChevronDown, ChevronRight } from 'lucide-react';

const GovernmentSchemesPortal = () => {
  const skills = ['JavaScript', 'Python', 'React', 'Node.js', 'Django', 'Machine Learning', 'Data Science'];
  const [schemesData, setSchemesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All Schemes');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedCaste, setSelectedCaste] = useState('');
  const [selectedBenefitType, setSelectedBenefitType] = useState('');
  const [selectedMinority, setSelectedMinority] = useState('');
  const [selectedDisability, setSelectedDisability] = useState('');
  const [selectedBpl, setSelectedBpl] = useState('');
  const [selectedEmployment, setSelectedEmployment] = useState('');
  const [fontSize, setFontSize] = useState(16);
  const [sortBy, setSortBy] = useState('Relevance');
  const [itemsToShow, setItemsToShow] = useState(10);
  const [loadMoreCount, setLoadMoreCount] = useState(0);
  const [additionalSchemes, setAdditionalSchemes] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState({
    schemeCategory: true,
    gender: false,
    caste: false,
    benefitType: false,
    residence: false,
    maritalStatus: false,
    employment: false,
    occupation: false
  });

  // Fetch data from gov.json
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/gov.json');
        if (!response.ok) {
          throw new Error('Failed to fetch schemes data');
        }
        const data = await response.json();
        setSchemesData(data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Function to load more schemes from different files
  const loadMoreSchemes = async () => {
    setLoadingMore(true);
    try {
      let fileName = '';
      if (loadMoreCount === 0) {
        fileName = '/schemes_data.json';
      } else if (loadMoreCount === 1) {
        fileName = '/schemes_data3.json';
      } else {
        setLoadingMore(false);
        return;
      }

      const response = await fetch(fileName);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${fileName}`);
      }
      const data = await response.json();
      
      // Add new schemes to additional schemes array
      setAdditionalSchemes(prev => [...prev, ...data.items]);
      setLoadMoreCount(prev => prev + 1);
      setLoadingMore(false);
    } catch (err) {
      console.error('Error loading more schemes:', err);
      setLoadingMore(false);
    }
  };

  // Filter schemes (combine original and additional schemes)
  const filteredSchemes = useMemo(() => {
    let allSchemes = [];
    
    // Add original schemes from gov.json
    if (schemesData?.hits?.items) {
      allSchemes = [...schemesData.hits.items];
    }
    
    // Add additional schemes from other JSON files
    if (additionalSchemes.length > 0) {
      allSchemes = [...allSchemes, ...additionalSchemes];
    }

    let filtered = allSchemes.filter(scheme => {
      const matchesSearch = searchTerm === '' || 
        scheme.fields.schemeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.fields.briefDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.fields.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === '' || 
        scheme.fields.schemeCategory?.includes(selectedCategory);
      
      const matchesState = selectedState === '' || selectedState === 'All' ||
        scheme.fields.beneficiaryState?.includes(selectedState);
      
      const matchesLevel = selectedLevel === 'All Schemes' ||
        (selectedLevel === 'Central Schemes' && scheme.fields.level === 'Central') ||
        (selectedLevel === 'State Schemes' && scheme.fields.level === 'State');

      return matchesSearch && matchesCategory && matchesState && matchesLevel;
    });

    return filtered;
  }, [schemesData, additionalSchemes, searchTerm, selectedCategory, selectedState, selectedLevel]);

  const toggleFilter = (filterName) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  const resetFilters = () => {
    setSelectedCategory('');
    setSelectedState('');
    setSelectedLevel('All Schemes');
    setSelectedGender('');
    setSelectedCaste('');
    setSelectedBenefitType('');
    setSelectedMinority('');
    setSelectedDisability('');
    setSelectedBpl('');
    setSelectedEmployment('');
    setSearchTerm('');
  };

  const handleApplyNow = (slug) => {
    window.open(`https://www.myscheme.gov.in/schemes/${slug}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg">Loading Government Schemes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontSize: `${fontSize}px` }}>
     

      <div className="max-w-full mx-auto px-6 py-6 flex gap-6">
        {/* Sidebar Filters */}
        <aside className="w-80 bg-white rounded-lg shadow-sm h-fit sticky top-6">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Filter By</h2>
              <button 
                onClick={resetFilters}
                className="text-green-600 text-sm hover:underline"
              >
                Reset Filters
              </button>
            </div>

            {/* State Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full text-black p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select State</option>
                {schemesData?.facets?.find(f => f.identifier === 'beneficiaryState')?.entries?.map(entry => (
                  <option key={entry.label} value={entry.label}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Scheme Category Filter */}
            <div className="mb-6">
              <button
                onClick={() => toggleFilter('schemeCategory')}
                className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 mb-2"
              >
                Scheme Category
                {expandedFilters.schemeCategory ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.schemeCategory && (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {schemesData?.facets?.find(f => f.identifier === 'schemeCategory')?.entries?.map(entry => (
                    <label key={entry.label} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={entry.label}
                        checked={selectedCategory === entry.label}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">
                        {entry.label} 
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Gender Filter */}
            <div className="mb-6">
              <button
                onClick={() => toggleFilter('gender')}
                className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 mb-2"
              >
                Gender
                {expandedFilters.gender ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.gender && (
                <div className="space-y-2">
                  {schemesData?.facets?.find(f => f.identifier === 'gender')?.entries?.map(entry => (
                    <label key={entry.label} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value={entry.label}
                        checked={selectedGender === entry.label}
                        onChange={(e) => setSelectedGender(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">
                        {entry.label} ({entry.count})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Caste Filter */}
            <div className="mb-6">
              <button
                onClick={() => toggleFilter('caste')}
                className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 mb-2"
              >
                Caste
                {expandedFilters.caste ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.caste && (
                <div className="space-y-2">
                  {schemesData?.facets?.find(f => f.identifier === 'caste')?.entries?.map(entry => (
                    <label key={entry.label} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="caste"
                        value={entry.label}
                        checked={selectedCaste === entry.label}
                        onChange={(e) => setSelectedCaste(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">
                        {entry.label} ({entry.count})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Special Checkboxes */}
            <div className="space-y-4">
              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedMinority === 'Yes'}
                    onChange={(e) => setSelectedMinority(e.target.checked ? 'Yes' : '')}
                    className="text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-gray-700">
                    Minority (68)
                  </span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedDisability === 'Yes'}
                    onChange={(e) => setSelectedDisability(e.target.checked ? 'Yes' : '')}
                    className="text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-gray-700">
                    Differently Abled (295)
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBpl === 'Yes'}
                    onChange={(e) => setSelectedBpl(e.target.checked ? 'Yes' : '')}
                    className="text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-gray-700">
                    Below Poverty Line (160)
                  </span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Search and Tabs */}
          <div className="bg-white rounded-lg shadow-sm mb-6">
            <div className="p-6 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder='For an exact match, put the words in quotes. For example: "Scheme Name".'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-black pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="absolute right-2 top-2 bg-green-600 text-white p-2 rounded-lg hover:bg-green-700">
                  <Search size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                For an exact match, put the words in quotes. For example: "Scheme Name".
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b">
              {['All Schemes', 'State Schemes', 'Central Schemes'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedLevel(tab)}
                  className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                    selectedLevel === tab
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

       
          </div>

          {/* Schemes List */}
          <div className="space-y-6">
            {filteredSchemes.slice(0, itemsToShow).map((scheme) => (
              <div key={scheme.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-green-600 cursor-pointer">
                    {scheme.fields.schemeName}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center space-x-1">
                      <Building size={14} />
                      <span>{scheme.fields.nodalMinistryName}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin size={14} />
                      <span>{scheme.fields.beneficiaryState?.[0] || 'All States'}</span>
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      scheme.fields.level === 'Central' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {scheme.fields.level}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {scheme.fields.briefDescription}
                  </p>

                  {/* Tags */}
                  {scheme.fields.tags && scheme.fields.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {scheme.fields.tags.slice(0, 8).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded border hover:bg-gray-200 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                      {scheme.fields.tags.length > 8 && (
                        <span className="text-xs text-gray-500">
                          +{scheme.fields.tags.length - 8} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Button */}
                  <button
                    onClick={() => handleApplyNow(scheme.fields.slug)}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View Details
                    <ExternalLink size={14} className="ml-2" />
                  </button>
                  &nbsp;&nbsp;
                   <button  
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    AI Roadmap
                    <ExternalLink size={14} className="ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {(itemsToShow < filteredSchemes.length || loadMoreCount < 2) && (
            <div className="text-center mt-8">
              {itemsToShow >= filteredSchemes.length && loadMoreCount < 2 ? (
                <button
                  onClick={loadMoreSchemes}
                  disabled={loadingMore}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 mx-auto"
                >
                  {loadingMore ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Loading More Schemes...</span>
                    </>
                  ) : (
                    <>
                      <span>Load More Schemes</span>
                      <span className="text-sm opacity-80">
                       
                      </span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={() => setItemsToShow(prev => prev + 10)}
                  className="bg-white border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
                >
                  View More Schemes 
                </button>
              )}
            </div>
          )}

        

          {/* No Results */}
          {filteredSchemes.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No schemes found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default GovernmentSchemesPortal;