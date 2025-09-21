"use client";
import React, { useState, useEffect } from 'react';
import { Edit3, Download, MapPin, Clock, Building2, Users, Calendar, ExternalLink, Star, TrendingUp } from 'lucide-react';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

const SkillsDashboard = () => {
  const { theme } = useDaisyTheme();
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

  const getProficiencyBadge = (proficiency) => {
    switch (proficiency) {
      case 'Expert': return 'badge-success';
      case 'Advanced': return 'badge-info';
      case 'Intermediate': return 'badge-warning';
      case 'Beginner': return 'badge-primary';
      default: return 'badge-neutral';
    }
  };

  const getSkillMatchColor = (match) => {
    if (match >= 80) return 'text-success';
    if (match >= 60) return 'text-warning';
    return 'text-error';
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
      <div className="min-h-screen bg-base-200 flex items-center justify-center" data-theme={theme}>
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-base-content font-medium mt-4">Loading your skills dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200" data-theme={theme}>
      {/* Skills Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-primary-content">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Skills Portfolio</h1>
              <p className="text-primary-content/80 text-lg">Showcase your expertise and discover opportunities</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleEditSkills}
                className="btn btn-outline btn-primary-content"
              >
                <Edit3 className="w-5 h-5" />
                Edit Skills
              </button>
              <button
                onClick={handleDownloadResume}
                className="btn btn-secondary"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </button>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {userSkills.map((skill) => (
              <div key={skill.id} className="card bg-base-100/10 backdrop-blur-sm border border-base-100/20">
                <div className="card-body p-4">
                  <h3 className="font-semibold text-primary-content mb-2">{skill.name}</h3>
                  <div className={`badge ${getProficiencyBadge(skill.proficiency)} badge-sm mb-2`}>
                    {skill.proficiency}
                  </div>
                  <div className="flex items-center text-primary-content/70 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {skill.experience}y exp
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Internships Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-base-content mb-4">
            Internships Matching Your Skills
          </h2>
          <p className="text-base-content/70 text-lg">
            Hand-picked opportunities based on your expertise
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {matchingInternships.map((internship) => (
            <div key={internship.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-secondary text-primary-content p-6 rounded-t-2xl">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{internship.logo}</div>
                    <div>
                      <h3 className="text-xl font-bold">{internship.title}</h3>
                      <p className="text-primary-content/80">{internship.company}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1`}>
                    <div className="rating rating-sm">
                      <input type="radio" className="mask mask-star-2 bg-warning" />
                    </div>
                    <span className="font-bold text-primary-content">{internship.skillMatch}%</span>
                  </div>
                </div>
                
                <p className="text-primary-content/80 mb-4">{internship.description}</p>
                
                {/* Matching Skills */}
                <div className="flex flex-wrap gap-2">
                  {internship.matchingSkills.map((skill, index) => (
                    <div key={index} className="badge badge-outline badge-primary-content">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="card-body">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-base-content/70">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{internship.location}</span>
                  </div>
                  <div className="flex items-center text-base-content/70">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{internship.duration}</span>
                  </div>
                  <div className="flex items-center text-success font-semibold">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    <span>{internship.stipend}</span>
                  </div>
                  <div className="flex items-center text-base-content/70">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{internship.applicants} applicants</span>
                  </div>
                </div>

                {/* Requirements */}
                <div className="mb-6">
                  <h4 className="font-semibold text-base-content mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {internship.requirements.map((req, index) => (
                      <div 
                        key={index} 
                        className={`badge ${
                          internship.matchingSkills.includes(req)
                            ? 'badge-success'
                            : 'badge-neutral badge-outline'
                        }`}
                      >
                        {req}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="card-actions justify-between items-center pt-4 border-t border-base-300">
                  <div className="flex items-center text-base-content/60 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>Deadline: {new Date(internship.deadline).toLocaleDateString()}</span>
                  </div>
                  <button className="btn btn-primary">
                    Apply Now
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="btn btn-primary btn-lg">
            View All Matching Opportunities →
          </button>
        </div>
      </div>

      {/* Floating Animated Elements with theme colors */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  );
};

export default SkillsDashboard;