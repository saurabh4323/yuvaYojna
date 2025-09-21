'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Minus, ExternalLink, MapPin, Building, Tag, ChevronDown, ChevronRight, Volume2, VolumeX, X, Sparkles, Clock, Target, BookOpen, TrendingUp } from 'lucide-react';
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
  const [showRoadmapModal, setShowRoadmapModal] = useState(false);
  const [currentScheme, setCurrentScheme] = useState(null);
  const [roadmapData, setRoadmapData] = useState(null);
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);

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

  const generateAIRoadmap = async (scheme) => {
    setCurrentScheme(scheme);
    setShowRoadmapModal(true);
    setLoadingRoadmap(true);
    
    try {
      const prompt = `Create a detailed roadmap for the government scheme "${scheme.fields.schemeName}". 
      
      Scheme Description: ${scheme.fields.briefDescription}
      Ministry: ${scheme.fields.nodalMinistryName}
      Level: ${scheme.fields.level}
      State: ${scheme.fields.beneficiaryState?.[0] || 'All States'}
      
      Based on this scheme, provide:
      1. Skills required to benefit from or work with this scheme
      2. Step-by-step roadmap to develop these skills
      3. Timeline for each step
      4. Resources and platforms to learn these skills
      5. Career opportunities after mastering these skills
      
      Current user skills (assume basic level): Frontend Development (HTML, CSS, JavaScript, React)
      
      Format the response in a structured way with clear sections and actionable steps.`;

      // Direct Gemini API call
      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const roadmapText = response.text();

      // Parse the AI response
      const roadmap = parseAIResponse(roadmapText, scheme.fields.schemeName);
      setRoadmapData(roadmap);
      setLoadingRoadmap(false);
    } catch (error) {
      console.error('Error generating roadmap:', error);
      // Fallback roadmap data
      const fallbackRoadmap = generateFallbackRoadmap(scheme);
      setRoadmapData(fallbackRoadmap);
      setLoadingRoadmap(false);
    }
  };

  const generateFallbackRoadmap = (scheme) => {
    const schemeCategory = scheme.fields.schemeCategory?.[0] || '';
    const schemeName = scheme.fields.schemeName;
    
    // Generate skills based on scheme type
    let requiredSkills = [];
    let careerPaths = [];
    let timeline = [];
    
    if (schemeCategory.includes('Education') || schemeName.includes('Education') || schemeName.includes('Skill')) {
      requiredSkills = [
        'Digital Literacy',
        'Communication Skills',
        'Project Management',
        'Data Analysis',
        'Online Learning Platforms'
      ];
      careerPaths = [
        'Educational Technology Specialist',
        'Training Coordinator',
        'Academic Consultant',
        'E-learning Developer'
      ];
      timeline = [
        { phase: 'Foundation', duration: '2-3 months', skills: ['Digital Literacy', 'Basic Communication'] },
        { phase: 'Intermediate', duration: '3-4 months', skills: ['Project Management', 'Data Analysis'] },
        { phase: 'Advanced', duration: '4-6 months', skills: ['E-learning Development', 'Training Design'] }
      ];
    } else if (schemeCategory.includes('Health') || schemeName.includes('Health')) {
      requiredSkills = [
        'Healthcare Management',
        'Medical Records Systems',
        'Patient Care Coordination',
        'Health Data Analysis',
        'Digital Health Tools'
      ];
      careerPaths = [
        'Healthcare Administrator',
        'Health Data Analyst',
        'Medical Records Specialist',
        'Public Health Coordinator'
      ];
      timeline = [
        { phase: 'Foundation', duration: '3-4 months', skills: ['Healthcare Basics', 'Medical Terminology'] },
        { phase: 'Intermediate', duration: '4-5 months', skills: ['Healthcare Management', 'Data Systems'] },
        { phase: 'Advanced', duration: '5-7 months', skills: ['Health Analytics', 'Policy Implementation'] }
      ];
    } else if (schemeCategory.includes('Agriculture') || schemeName.includes('Agriculture')) {
      requiredSkills = [
        'Agricultural Technology',
        'Farm Management Systems',
        'Crop Analysis',
        'Supply Chain Management',
        'Digital Marketing for Agriculture'
      ];
      careerPaths = [
        'Agricultural Technology Specialist',
        'Farm Management Consultant',
        'Agricultural Data Analyst',
        'Agri-business Developer'
      ];
      timeline = [
        { phase: 'Foundation', duration: '2-3 months', skills: ['Agricultural Basics', 'Technology Adoption'] },
        { phase: 'Intermediate', duration: '3-4 months', skills: ['Farm Management', 'Data Collection'] },
        { phase: 'Advanced', duration: '4-6 months', skills: ['Advanced Analytics', 'Business Development'] }
      ];
    } else {
      // General scheme roadmap
      requiredSkills = [
        'Government Portal Navigation',
        'Documentation Management',
        'Digital Application Process',
        'Compliance Understanding',
        'Beneficiary Support'
      ];
      careerPaths = [
        'Government Liaison Officer',
        'Scheme Implementation Specialist',
        'Public Service Coordinator',
        'Community Outreach Manager'
      ];
      timeline = [
        { phase: 'Foundation', duration: '1-2 months', skills: ['Portal Navigation', 'Basic Documentation'] },
        { phase: 'Intermediate', duration: '2-3 months', skills: ['Application Process', 'Compliance'] },
        { phase: 'Advanced', duration: '3-4 months', skills: ['Implementation', 'Community Support'] }
      ];
    }

    return {
      schemeName: schemeName,
      requiredSkills,
      timeline,
      careerPaths,
      resources: [
        'Government Official Portals',
        'Online Certification Courses',
        'YouTube Educational Channels',
        'Industry-specific Training Programs',
        'Professional Networking Platforms'
      ]
    };
  };

  // Function to parse AI response into structured format
  const parseAIResponse = (text, schemeName) => {
    try {
      const skillsMatch = text.match(/(?:Required Skills|Skills Required|Key Skills)[:\n]([\s\S]*?)(?=\n(?:Learning Timeline|Timeline|Career|Resources)|$)/i);
      const timelineMatch = text.match(/(?:Learning Timeline|Timeline|Phases)[:\n]([\s\S]*?)(?=\n(?:Career|Resources|Opportunities)|$)/i);
      const careerMatch = text.match(/(?:Career Opportunities|Career Paths|Job Roles)[:\n]([\s\S]*?)(?=\n(?:Resources|Learning Resources)|$)/i);
      const resourcesMatch = text.match(/(?:Learning Resources|Resources|Platforms)[:\n]([\s\S]*?)$/i);

      // Parse skills
      const requiredSkills = skillsMatch 
        ? skillsMatch[1].split(/\n/).filter(line => line.trim()).map(skill => 
            skill.replace(/^\d+\.\s*|-\s*|\*\s*/, '').trim()
          ).filter(skill => skill.length > 0).slice(0, 6)
        : ['Digital Literacy', 'Communication Skills', 'Project Management', 'Data Analysis'];

      // Parse timeline
      let timeline = [];
      if (timelineMatch) {
        const timelineText = timelineMatch[1];
        const phases = timelineText.split(/(?=Foundation|Intermediate|Advanced|Phase \d)/i);
        
        phases.forEach(phase => {
          if (phase.trim()) {
            const phaseMatch = phase.match(/(Foundation|Intermediate|Advanced|Phase \d)[:\s]*([^:]*?)(?:Duration[:\s]*([^:]*?))?(?:Skills[:\s]*([\s\S]*?))?$/i);
            if (phaseMatch) {
              const phaseName = phaseMatch[1];
              const duration = phaseMatch[3] || '2-3 months';
              const skills = phaseMatch[4] 
                ? phaseMatch[4].split(/\n/).filter(line => line.trim()).map(skill => 
                    skill.replace(/^\d+\.\s*|-\s*|\*\s*/, '').trim()
                  ).filter(skill => skill.length > 0).slice(0, 3)
                : ['Basic Skills'];
              
              timeline.push({
                phase: phaseName,
                duration: duration.trim(),
                skills: skills
              });
            }
          }
        });
      }

      if (timeline.length === 0) {
        timeline = [
          { phase: 'Foundation', duration: '2-3 months', skills: ['Basic Understanding', 'Core Concepts'] },
          { phase: 'Intermediate', duration: '3-4 months', skills: ['Practical Application', 'Advanced Concepts'] },
          { phase: 'Advanced', duration: '4-6 months', skills: ['Expert Level', 'Implementation'] }
        ];
      }

      const careerPaths = careerMatch
        ? careerMatch[1].split(/\n/).filter(line => line.trim()).map(career => 
            career.replace(/^\d+\.\s*|-\s*|\*\s*/, '').trim()
          ).filter(career => career.length > 0).slice(0, 5)
        : ['Specialist', 'Coordinator', 'Analyst', 'Consultant'];

      const resources = resourcesMatch
        ? resourcesMatch[1].split(/\n/).filter(line => line.trim()).map(resource => 
            resource.replace(/^\d+\.\s*|-\s*|\*\s*/, '').trim()
          ).filter(resource => resource.length > 0).slice(0, 6)
        : ['Online Courses', 'YouTube Tutorials', 'Official Documentation', 'Professional Networks'];

      return {
        schemeName,
        requiredSkills,
        timeline,
        careerPaths,
        resources
      };
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return {
        schemeName,
        requiredSkills: ['Digital Literacy', 'Communication Skills', 'Project Management', 'Data Analysis'],
        timeline: [
          { phase: 'Foundation', duration: '2-3 months', skills: ['Basic Understanding'] },
          { phase: 'Intermediate', duration: '3-4 months', skills: ['Practical Application'] },
          { phase: 'Advanced', duration: '4-6 months', skills: ['Expert Level'] }
        ],
        careerPaths: ['Specialist', 'Coordinator', 'Analyst', 'Consultant'],
        resources: ['Online Courses', 'YouTube Tutorials', 'Official Documentation']
      };
    }
  };

  const closeRoadmapModal = () => {
    setShowRoadmapModal(false);
    setCurrentScheme(null);
    setRoadmapData(null);
    setLoadingRoadmap(false);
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
                    <button 
                      onClick={() => generateAIRoadmap(scheme)}
                      className="btn btn-secondary btn-sm"
                    >
                      <Sparkles size={14} />
                      AI Roadmap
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

      {/* AI Roadmap Modal */}
      {showRoadmapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-base-100 rounded-lg shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-base-300 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="text-primary" size={24} />
                <h2 className="text-xl font-bold">AI Generated Roadmap</h2>
              </div>
              <button
                onClick={closeRoadmapModal}
                className="btn btn-ghost btn-sm"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {loadingRoadmap ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
                    <p className="text-lg">Generating AI Roadmap...</p>
                    <p className="text-sm opacity-70">Analyzing scheme requirements and creating personalized roadmap</p>
                  </div>
                </div>
              ) : roadmapData ? (
                <div className="space-y-8">
                  {/* Scheme Info */}
                  <div className="alert alert-info">
                    <Sparkles size={20} />
                    <div>
                      <h3 className="font-bold">Roadmap for: {roadmapData.schemeName}</h3>
                      <p className="text-sm opacity-70">Based on your current skills: Frontend Development (HTML, CSS, JavaScript, React)</p>
                    </div>
                  </div>

                  {/* Required Skills */}
                  <div className="card bg-base-200">
                    <div className="card-body">
                      <h4 className="card-title flex items-center gap-2">
                        <Target className="text-primary" size={20} />
                        Required Skills
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {roadmapData.requiredSkills.map((skill, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 bg-base-100 rounded-lg">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="font-medium">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Learning Timeline */}
                  <div className="card bg-base-200">
                    <div className="card-body">
                      <h4 className="card-title flex items-center gap-2">
                        <Clock className="text-secondary" size={20} />
                        Learning Timeline
                      </h4>
                      <div className="space-y-4">
                        {roadmapData.timeline.map((phase, index) => (
                          <div key={index} className="flex items-start gap-4 p-4 bg-base-100 rounded-lg">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 bg-secondary text-secondary-content rounded-full flex items-center justify-center font-bold text-sm">
                                {index + 1}
                              </div>
                              {index < roadmapData.timeline.length - 1 && (
                                <div className="w-0.5 h-8 bg-secondary/30 mt-2"></div>
                              )}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold text-lg">{phase.phase} Phase</h5>
                              <p className="text-sm opacity-70 mb-2">Duration: {phase.duration}</p>
                              <div className="flex flex-wrap gap-2">
                                {phase.skills.map((skill, skillIndex) => (
                                  <div key={skillIndex} className="badge badge-secondary badge-sm">
                                    {skill}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Career Opportunities */}
                  <div className="card bg-base-200">
                    <div className="card-body">
                      <h4 className="card-title flex items-center gap-2">
                        <TrendingUp className="text-success" size={20} />
                        Career Opportunities
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {roadmapData.careerPaths.map((career, index) => (
                          <div key={index} className="p-4 bg-base-100 rounded-lg border-l-4 border-success">
                            <h5 className="font-semibold text-success">{career}</h5>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Learning Resources */}
                  <div className="card bg-base-200">
                    <div className="card-body">
                      <h4 className="card-title flex items-center gap-2">
                        <BookOpen className="text-info" size={20} />
                        Recommended Learning Resources
                      </h4>
                      <div className="space-y-2">
                        {roadmapData.resources.map((resource, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
                            <BookOpen className="text-info" size={16} />
                            <span>{resource}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 justify-center pt-4">
                    <button 
                      onClick={() => handleApplyNow(currentScheme?.fields?.slug)}
                      className="btn btn-primary"
                    >
                      Apply for Scheme
                      <ExternalLink size={16} />
                    </button>
                    <button 
                      onClick={closeRoadmapModal}
                      className="btn btn-outline"
                    >
                      Close Roadmap
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">❌</div>
                  <h3 className="text-lg font-medium mb-2">Failed to generate roadmap</h3>
                  <p className="opacity-70 mb-4">Please try again later</p>
                  <button 
                    onClick={closeRoadmapModal}
                    className="btn btn-primary"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Animated Elements with theme colors */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  );
};

export default GovernmentSchemesPortal;