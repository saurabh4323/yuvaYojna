'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Minus, ExternalLink, MapPin, Building, Tag, ChevronDown, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

const GovernmentSchemesPortal = () => {
  const { theme } = useDaisyTheme();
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
  const [speechSynthesis, setSpeechSynthesis] = useState(null);
  const [currentSpeaking, setCurrentSpeaking] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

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

  // Initialize Speech Synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
    }
  }, []);

  // Clean up speech on component unmount
  useEffect(() => {
    return () => {
      if (speechSynthesis) {
        speechSynthesis.cancel();
      }
    };
  }, [speechSynthesis]);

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

  const handleReadAloud = (scheme) => {
    if (!speechSynthesis) {
      alert('Speech synthesis not supported in this browser');
      return;
    }

    // If currently speaking this scheme, stop it
    if (currentSpeaking === scheme.id && isSpeaking) {
      speechSynthesis.cancel();
      setCurrentSpeaking(null);
      setIsSpeaking(false);
      return;
    }

    // If speaking something else, stop it first
    if (isSpeaking) {
      speechSynthesis.cancel();
    }

    // Create text to read
    const textToRead = `
      Scheme Name: ${scheme.fields.schemeName}.
      Ministry: ${scheme.fields.nodalMinistryName}.
      State: ${scheme.fields.beneficiaryState?.[0] || 'All States'}.
      Level: ${scheme.fields.level}.
      Description: ${scheme.fields.briefDescription}
    `;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 0.8;

    utterance.onstart = () => {
      setCurrentSpeaking(scheme.id);
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setCurrentSpeaking(null);
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setCurrentSpeaking(null);
      setIsSpeaking(false);
    };

    speechSynthesis.speak(utterance);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center" data-theme={theme}>
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
          <p className="text-base-content text-lg">Loading Government Schemes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center" data-theme={theme}>
        <div className="alert alert-error max-w-md">
          <p className="text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200" style={{ fontSize: `${fontSize}px` }} data-theme={theme}>
      <div className="max-w-full mx-auto px-6 py-6 flex gap-6">
        {/* Sidebar Filters */}
        <aside className="w-80 card bg-base-100 shadow-xl h-fit sticky top-6">
          <div className="card-body">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-base-content">Filter By</h2>
              <button 
                onClick={resetFilters}
                className="btn btn-link btn-sm text-primary p-0"
              >
                Reset Filters
              </button>
            </div>

            {/* State Filter */}
            <div className="mb-6">
              <label className="label">
                <span className="label-text font-medium">State</span>
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="select select-bordered w-full"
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
                className="btn btn-ghost btn-sm justify-between w-full p-0"
              >
                <span className="label-text font-medium">Scheme Category</span>
                {expandedFilters.schemeCategory ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.schemeCategory && (
                <div className="space-y-2 max-h-48 overflow-y-auto mt-2">
                  {schemesData?.facets?.find(f => f.identifier === 'schemeCategory')?.entries?.map(entry => (
                    <label key={entry.label} className="label cursor-pointer justify-start">
                      <input
                        type="radio"
                        name="category"
                        value={entry.label}
                        checked={selectedCategory === entry.label}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="radio radio-primary radio-sm mr-2"
                      />
                      <span className="label-text text-sm">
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
                className="btn btn-ghost btn-sm justify-between w-full p-0"
              >
                <span className="label-text font-medium">Gender</span>
                {expandedFilters.gender ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.gender && (
                <div className="space-y-2 mt-2">
                  {schemesData?.facets?.find(f => f.identifier === 'gender')?.entries?.map(entry => (
                    <label key={entry.label} className="label cursor-pointer justify-start">
                      <input
                        type="radio"
                        name="gender"
                        value={entry.label}
                        checked={selectedGender === entry.label}
                        onChange={(e) => setSelectedGender(e.target.value)}
                        className="radio radio-primary radio-sm mr-2"
                      />
                      <span className="label-text text-sm">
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
                className="btn btn-ghost btn-sm justify-between w-full p-0"
              >
                <span className="label-text font-medium">Caste</span>
                {expandedFilters.caste ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {expandedFilters.caste && (
                <div className="space-y-2 mt-2">
                  {schemesData?.facets?.find(f => f.identifier === 'caste')?.entries?.map(entry => (
                    <label key={entry.label} className="label cursor-pointer justify-start">
                      <input
                        type="radio"
                        name="caste"
                        value={entry.label}
                        checked={selectedCaste === entry.label}
                        onChange={(e) => setSelectedCaste(e.target.value)}
                        className="radio radio-primary radio-sm mr-2"
                      />
                      <span className="label-text text-sm">
                        {entry.label} ({entry.count})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Special Checkboxes */}
            <div className="space-y-4">
              <label className="label cursor-pointer justify-start">
                <input
                  type="checkbox"
                  checked={selectedMinority === 'Yes'}
                  onChange={(e) => setSelectedMinority(e.target.checked ? 'Yes' : '')}
                  className="checkbox checkbox-primary checkbox-sm mr-2"
                />
                <span className="label-text text-sm">
                  Minority (68)
                </span>
              </label>
              
              <label className="label cursor-pointer justify-start">
                <input
                  type="checkbox"
                  checked={selectedDisability === 'Yes'}
                  onChange={(e) => setSelectedDisability(e.target.checked ? 'Yes' : '')}
                  className="checkbox checkbox-primary checkbox-sm mr-2"
                />
                <span className="label-text text-sm">
                  Differently Abled (295)
                </span>
              </label>

              <label className="label cursor-pointer justify-start">
                <input
                  type="checkbox"
                  checked={selectedBpl === 'Yes'}
                  onChange={(e) => setSelectedBpl(e.target.checked ? 'Yes' : '')}
                  className="checkbox checkbox-primary checkbox-sm mr-2"
                />
                <span className="label-text text-sm">
                  Below Poverty Line (160)
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Search and Tabs */}
          <div className="card bg-base-100 shadow-xl mb-6">
            <div className="card-body p-6 border-b border-base-300">
              <div className="form-control">
                <div className="input-group relative">
                 <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder='For an exact match, put the words in quotes. For example: "Scheme Name".'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input input-bordered w-full"
                  />
                  
                  
                  
                </div>
               
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs tabs-bordered">
              {['All Schemes', 'State Schemes', 'Central Schemes'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedLevel(tab)}
                  className={`tab tab-bordered ${
                    selectedLevel === tab ? 'tab-active' : ''
                  }`}
                >
                   &nbsp;&nbsp;   {tab}     &nbsp;&nbsp;
                </button>
              ))}
            </div>
          </div>

          {/* Schemes List */}
          <div className="space-y-6">
            {filteredSchemes.slice(0, itemsToShow).map((scheme) => (
              <div key={scheme.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="card-body">
                  <h3 className="card-title text-lg hover:text-primary cursor-pointer">
                    {scheme.fields.schemeName} 
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm opacity-70 mb-3">
                    <div className="flex items-center gap-1">
                      <Building size={14} />
                      <span>{scheme.fields.nodalMinistryName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{scheme.fields.beneficiaryState?.[0] || 'All States'}</span>
                    </div>
                    <div className={`badge ${
                      scheme.fields.level === 'Central' 
                        ? 'badge-info' 
                        : 'badge-success'
                    }`}>
                      {scheme.fields.level}
                    </div>
                  </div>

                  <p className="text-base-content/80 mb-4 leading-relaxed">
                    {scheme.fields.briefDescription}
                  </p>

                  {/* Tags */}
                  {scheme.fields.tags && scheme.fields.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {scheme.fields.tags.slice(0, 8).map((tag, index) => (
                        <div key={index} className="badge badge-outline badge-sm">
                          {tag}
                        </div>
                      ))}
                      {scheme.fields.tags.length > 8 && (
                        <span className="text-xs opacity-60">
                          +{scheme.fields.tags.length - 8} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="card-actions justify-start">
                    <button
                      onClick={() => handleApplyNow(scheme.fields.slug)}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                      <ExternalLink size={14} />
                    </button>
                    <button className="btn btn-secondary btn-sm">
                      AI Roadmap
                      <ExternalLink size={14} />
                    </button>
                    <button
                      onClick={() => handleReadAloud(scheme)}
                      className={`btn btn-outline btn-sm ${
                        currentSpeaking === scheme.id && isSpeaking 
                          ? 'btn-error' 
                          : 'btn-info'
                      }`}
                      disabled={!speechSynthesis}
                      title={
                        currentSpeaking === scheme.id && isSpeaking 
                          ? 'Stop Reading' 
                          : 'Read Aloud'
                      }
                    >
                      {currentSpeaking === scheme.id && isSpeaking ? (
                        <>
                          <VolumeX size={14} />
                          Stop
                        </>
                      ) : (
                        <>
                          <Volume2 size={14} />
                          Read Aloud
                        </>
                      )}
                    </button>
                  </div>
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
                  className="btn btn-primary btn-lg"
                >
                  {loadingMore ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Loading More Schemes...
                    </>
                  ) : (
                    'Load More Schemes'
                  )}
                </button>
              ) : (
                <button
                  onClick={() => setItemsToShow(prev => prev + 10)}
                  className="btn btn-outline btn-primary btn-lg"
                >
                  View More Schemes 
                </button>
              )}
            </div>
          )}

          {/* No Results */}
          {filteredSchemes.length === 0 && (
            <div className="hero bg-base-100 rounded-lg py-12">
              <div className="hero-content text-center">
                <div>
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-lg font-medium mb-2">No schemes found</h3>
                  <p className="opacity-70">Try adjusting your search criteria or filters</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Floating Animated Elements with theme colors */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  );
};

export default GovernmentSchemesPortal;