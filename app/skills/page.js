"use client";
import React, { useState, useEffect } from 'react';
import { Edit3, Download, MapPin, Clock, Building2, Users, Calendar, ExternalLink, Star, TrendingUp } from 'lucide-react';

const SkillsDashboard = () => {
  const [userSkills, setUserSkills] = useState([]);
  const [matchingInternships, setMatchingInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  // Demo data - replace with actual API calls
  useEffect(() => {
    // Simulate API call for user skills
    setTimeout(() => {
      setUserSkills([
        { id: 1, name: 'React.js', proficiency: 'Advanced', experience: 3.5 },
        { id: 2, name: 'Node.js', proficiency: 'Intermediate', experience: 2 },
        { id: 3, name: 'Python', proficiency: 'Advanced', experience: 4 },
        { id: 4, name: 'Data Analysis', proficiency: 'Intermediate', experience: 2.5 },
        { id: 5, name: 'Machine Learning', proficiency: 'Beginner', experience: 1 },
        { id: 6, name: 'MongoDB', proficiency: 'Intermediate', experience: 2 },
        { id: 7, name: 'JavaScript', proficiency: 'Expert', experience: 5 },
        { id: 8, name: 'TypeScript', proficiency: 'Advanced', experience: 3 }
      ]);

      setMatchingInternships([
        {
          id: 1,
          title: 'Full Stack Developer Intern',
          company: 'TechCorp Solutions',
          logo: '🏢',
          location: 'Bangalore, India',
          duration: '6 months',
          stipend: '₹25,000/month',
          applicants: 234,
          deadline: '2024-10-15',
          matchingSkills: ['React.js', 'Node.js', 'JavaScript'],
          skillMatch: 85,
          description: 'Work on cutting-edge web applications using modern technologies.',
          requirements: ['React.js', 'Node.js', 'JavaScript', 'MongoDB']
        },
        {
          id: 2,
          title: 'Data Science Intern',
          company: 'Analytics Hub',
          logo: '📊',
          location: 'Mumbai, India',
          duration: '4 months',
          stipend: '₹30,000/month',
          applicants: 156,
          deadline: '2024-10-20',
          matchingSkills: ['Python', 'Data Analysis', 'Machine Learning'],
          skillMatch: 78,
          description: 'Analyze large datasets and build predictive models.',
          requirements: ['Python', 'Data Analysis', 'Machine Learning', 'SQL']
        },
        {
          id: 3,
          title: 'Frontend Developer Intern',
          company: 'Design Studio Pro',
          logo: '🎨',
          location: 'Pune, India',
          duration: '5 months',
          stipend: '₹22,000/month',
          applicants: 189,
          deadline: '2024-10-25',
          matchingSkills: ['React.js', 'JavaScript', 'TypeScript'],
          skillMatch: 92,
          description: 'Create beautiful and responsive user interfaces.',
          requirements: ['React.js', 'JavaScript', 'TypeScript', 'CSS3']
        },
        {
          id: 4,
          title: 'Backend Developer Intern',
          company: 'CloudTech Systems',
          logo: '☁️',
          location: 'Hyderabad, India',
          duration: '6 months',
          stipend: '₹28,000/month',
          applicants: 201,
          deadline: '2024-11-01',
          matchingSkills: ['Node.js', 'Python', 'MongoDB'],
          skillMatch: 75,
          description: 'Build scalable backend systems and APIs.',
          requirements: ['Node.js', 'Python', 'MongoDB', 'AWS']
        },
        {
          id: 5,
          title: 'Full Stack AI Intern',
          company: 'AI Innovations Ltd',
          logo: '🤖',
          location: 'Delhi, India',
          duration: '8 months',
          stipend: '₹35,000/month',
          applicants: 298,
          deadline: '2024-11-05',
          matchingSkills: ['Python', 'React.js', 'Machine Learning'],
          skillMatch: 88,
          description: 'Develop AI-powered web applications.',
          requirements: ['Python', 'React.js', 'Machine Learning', 'TensorFlow']
        }
      ]);
      
      setLoading(false);
    }, 1000);
  }, []);

  const getProficiencyColor = (proficiency) => {
    switch (proficiency) {
      case 'Expert': return 'bg-green-600 text-white';
      case 'Advanced': return 'bg-green-500 text-white';
      case 'Intermediate': return 'bg-yellow-500 text-white';
      case 'Beginner': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getSkillMatchColor = (match) => {
    if (match >= 80) return 'text-green-600';
    if (match >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleEditSkills = () => {
    // Navigate to /skills/fill
    window.location.href = '/skills/fill';
  };

  const handleDownloadResume = () => {
    // Implement resume download logic
    console.log('Downloading resume...');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-green-700 font-medium">Loading your skills dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Skills Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Skills Portfolio</h1>
              <p className="text-green-100 text-lg">Showcase your expertise and discover opportunities</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleEditSkills}
                className="flex items-center space-x-2 bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
              >
                <Edit3 className="w-5 h-5" />
                <span>Edit Skills</span>
              </button>
              <button
                onClick={handleDownloadResume}
                className="flex items-center space-x-2 bg-green-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-800 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {userSkills.map((skill) => (
              <div key={skill.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <h3 className="font-semibold text-white mb-2">{skill.name}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${getProficiencyColor(skill.proficiency)}`}>
                  {skill.proficiency}
                </div>
                <div className="flex items-center text-green-100 text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  {skill.experience}y exp
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Internships Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Internships Matching Your Skills
          </h2>
          <p className="text-gray-600 text-lg">
            Hand-picked opportunities based on your expertise
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {matchingInternships.map((internship) => (
            <div key={internship.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{internship.logo}</div>
                    <div>
                      <h3 className="text-xl font-bold">{internship.title}</h3>
                      <p className="text-green-100">{internship.company}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 ${getSkillMatchColor(internship.skillMatch)}`}>
                    <Star className="w-5 h-5 fill-current" />
                    <span className="font-bold text-white">{internship.skillMatch}%</span>
                  </div>
                </div>
                
                <p className="text-green-100 mb-4">{internship.description}</p>
                
                {/* Matching Skills */}
                <div className="flex flex-wrap gap-2">
                  {internship.matchingSkills.map((skill, index) => (
                    <span key={index} className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{internship.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{internship.duration}</span>
                  </div>
                  <div className="flex items-center text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    <span>{internship.stipend}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{internship.applicants} applicants</span>
                  </div>
                </div>

                {/* Requirements */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {internship.requirements.map((req, index) => (
                      <span 
                        key={index} 
                        className={`px-3 py-1 rounded-full text-sm ${
                          internship.matchingSkills.includes(req)
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>Deadline: {new Date(internship.deadline).toLocaleDateString()}</span>
                  </div>
                  <button className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                    <span>Apply Now</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-green-700 transition-colors">
            View All Matching Opportunities →
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsDashboard;