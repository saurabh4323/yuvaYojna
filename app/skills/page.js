'use client';
import React, { useState, useEffect } from 'react';
import { FileText, Download, MapPin, Clock, Building2, Users, Calendar, ExternalLink, Star, TrendingUp } from 'lucide-react';

const SkillsDashboard = () => {
  const [a, setA] = useState(4);
  const show = () => {
    setA(a+2);
  }
  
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
          title: 'Scheme of Internship of Students to DRDO Labs/Estts',
          company: 'DRDO',
          logo: '🛡',
          location: 'India (DRDO Labs/Establishments)',
          duration: '4 weeks to 6 months',
          stipend: 'Unpaid (only in unclassified areas)',
          applicants: null,
          deadline: '2025-12-31',
          matchingSkills: ['Engineering', 'General Sciences'],
          skillMatch: 75,
          description: 'Internship programme for UG/PG students in engineering and sciences, subject to lab approvals and vacancies.',
          requirements: ['UG/PG in Engineering', 'General Sciences'],
          link: 'https://www.drdo.gov.in/drdo/index.php/scheme-internship-students'
        },
        {
          id: 2,
          title: 'Paid Internship Scheme at ITR Chandipur',
          company: 'DRDO',
          logo: '🛡',
          location: 'ITR Chandipur, India',
          duration: '6 months',
          stipend: 'Paid (as per scheme)',
          applicants: 150,
          deadline: '2025-10-4',
          matchingSkills: ['Engineering', 'Sciences'],
          skillMatch: 68,
          description: 'Paid internship opportunity at ITR Chandipur for students of various disciplines.',
          requirements: ['UG/PG in Engineering or Sciences'],
          link: 'https://timesofindia.indiatimes.com/...'
        },
        {
          id: 3,
          title: 'Internship & Student Project Trainee Schemes',
          company: 'ISRO',
          logo: '🚀',
          location: 'India (ISRO Centres)',
          duration: 'Internship: up to 45 days; Project trainee: longer',
          stipend: 'Unpaid',
          applicants: 500,
          deadline: '2025-12-1',
          matchingSkills: ['Engineering', 'Science', 'Research'],
          skillMatch: 82,
          description: 'ISRO offers internship and project trainee schemes for UG, PG, and PhD students with specific CGPA requirements.',
          requirements: ['UG/PG/PhD in relevant disciplines'],
          link: 'https://www.isro.gov.in/InternshipAndProjects.html'
        },
        {
          id: 4,
          title: 'MCF Student Internships & Projects',
          company: 'ISRO - Master Control Facility',
          logo: '🛰',
          location: 'MCF, India',
          duration: '15 to 45 days',
          stipend: 'Unpaid',
          applicants: 200,
          deadline: '2025-11-3',
          matchingSkills: ['Engineering', 'Science'],
          skillMatch: 71,
          description: 'Short-term internships and projects for UG/PG/PhD students with college permission at ISRO\'s Master Control Facility.',
          requirements: ['UG/PG/PhD in relevant subjects'],
          link: 'https://www.mcf.gov.in/website/Internship'
        },
        {
          id: 5,
          title: 'External Student Internship',
          company: 'ISRO - IIRS',
          logo: '🛰',
          location: 'IIRS, Dehradun, India',
          duration: 'Varies (project-based)',
          stipend: 'Unpaid',
          applicants: 300,
          deadline: '2025-10-20',
          matchingSkills: ['Remote Sensing', 'GIS', 'Science', 'Engineering'],
          skillMatch: 64,
          description: 'Project-based internships for engineering and science students at ISRO\'s Indian Institute of Remote Sensing.',
          requirements: ['UG/PG in Science or Engineering'],
          link: 'https://www.iirs.gov.in/content/external-student-internship'
        },
        {
          id: 6,
          title: 'Internship Programme',
          company: 'CSIR - CFTRI',
          logo: '🥼',
          location: 'CFTRI, India',
          duration: '1-2 months',
          stipend: 'Unpaid',
          applicants: 100,
          deadline: '2025-12-10',
          matchingSkills: ['Food Science', 'Technology'],
          skillMatch: 45,
          description: 'Short-term internships for UG/PG students in food science and technology at CFTRI.',
          requirements: ['UG/PG in relevant disciplines'],
          link: 'https://www.cftri.res.in/internship'
        },
        {
          id: 7,
          title: 'Internship/Training Programme',
          company: 'CSIR - NGRI',
          logo: '🌍',
          location: 'NGRI, Hyderabad, India',
          duration: '6-8 weeks',
          stipend: 'Unpaid',
          applicants: 80,
          deadline: '2025-11-7',
          matchingSkills: ['Earth Sciences'],
          skillMatch: 52,
          description: 'Internship and training opportunities in Earth Sciences for UG/PG students at NGRI.',
          requirements: ['UG/PG in Earth Sciences'],
          link: 'https://www.ngri.res.in/cms/sac.php'
        },
        {
          id: 8,
          title: 'Student Internship/Project Training',
          company: 'CSIR - NCL',
          logo: '⚗',
          location: 'NCL, Pune, India',
          duration: '2-12 months',
          stipend: 'Unpaid',
          applicants: 250,
          deadline: '2025-9-30',
          matchingSkills: ['Chemistry', 'Physics', 'Chemical Engineering'],
          skillMatch: 58,
          description: 'Internship and project training in chemistry, physics, and chemical engineering at NCL.',
          requirements: ['UG/PG in relevant subjects'],
          link: 'https://ncl-intern.ncl.res.in/'
        },
        {
          id: 9,
          title: 'Digital India Internship Scheme',
          company: 'MeitY',
          logo: '💻',
          location: 'New Delhi / Remote',
          duration: 'Varies',
          stipend: 'As per guidelines',
          applicants: 1000,
          deadline: '2025-12-3',
          matchingSkills: ['IT', 'Electronics', 'Digital Technologies'],
          skillMatch: 88,
          description: 'Internship opportunities under the Digital India programme for students in IT and technology domains.',
          requirements: ['UG/PG in IT, Electronics, or related fields'],
          link: 'https://www.meity.gov.in/meity-digital-india-internship-scheme-2023/'
        },
        {
          id: 10,
          title: 'Internships/Training',
          company: 'Bhabha Atomic Research Centre (BARC)',
          logo: '☢',
          location: 'BARC, India',
          duration: 'Varies',
          stipend: 'As per scheme',
          applicants: 400,
          deadline: '2025-10-12',
          matchingSkills: ['Nuclear Science', 'Engineering'],
          skillMatch: 61,
          description: 'Internships and training opportunities in nuclear science, engineering, and technology at BARC.',
          requirements: ['UG/PG in Science or Engineering'],
          link: 'https://www.barc.gov.in/careers/'
        },
        {
          id: 11,
          title: 'Diamond Jubilee Research Interns Awards',
          company: 'CSIR',
          logo: '💎',
          location: 'CSIR Labs, India',
          duration: 'Varies',
          stipend: 'Yes',
          applicants: 600,
          deadline: '2025-12-1',
          matchingSkills: ['Research', 'Science', 'Technology'],
          skillMatch: 79,
          description: 'Research exposure for students through internships at CSIR labs under the Diamond Jubilee Research Interns Awards scheme.',
          requirements: ['Bachelor\'s in Engg/Tech/Architecture/Pharmacy or Master\'s in Science'],
          link: 'https://www.csirhrdg.res.in/Home/Index/1/Default/2700/53'
        },
        {
          id: 12,
          title: 'ISTRAC Student Internship & Project Trainee',
          company: 'ISRO - ISTRAC',
          logo: '📡',
          location: 'ISTRAC, India',
          duration: 'Varies',
          stipend: 'Unpaid',
          applicants: 180,
          deadline: '2025-11-1',
          matchingSkills: ['Engineering', 'Tracking Systems'],
          skillMatch: 73,
          description: 'Student project trainee scheme at ISRO\'s telemetry, tracking, and command centre.',
          requirements: ['Final-year UG/PG students'],
          link: 'https://www.egovtschemes.com/istraci/'
        },
        {
          id: 13,
          title: 'Student Internships & Projects',
          company: 'ISRO Centres (ISAC, SAC, PRL, etc.)',
          logo: '🛰',
          location: 'India (ISRO Centres)',
          duration: 'Varies',
          stipend: 'Unpaid',
          applicants: 750,
          deadline: '2025-11-30',
          matchingSkills: ['Engineering', 'Space Applications'],
          skillMatch: 77,
          description: 'Student internships and projects at ISRO centres including ISAC, SAC, and PRL.',
          requirements: ['UG/PG/PhD in relevant disciplines'],
          link: 'https://www.isro.gov.in/Internship.html'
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

  const handleCreateResume = () => {
    // Navigate to resume builder - you can implement routing here
    console.log('Navigating to resume builder...');
    // For demo purposes, you could show a modal or navigate to a different component
   window.location.href = '/skills/fill'; // Example navigation
  };

  const handleDownloadResume = () => {
    // Implement resume download logic
    console.log('Downloading existing resume...');
    alert('first create your resume!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-base-content font-medium mt-4">Loading your skills dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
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
                onClick={handleCreateResume}
                className="btn btn-outline btn-primary-content"
              >
                <FileText className="w-5 h-5" />
                Create Your Resume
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
          {matchingInternships.slice(0, a).map((internship) => (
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
                    <span className={`font-bold ${getSkillMatchColor(internship.skillMatch)}`}>
                      {internship.skillMatch}%
                    </span>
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
                    <span>{internship.applicants ? `${internship.applicants} applicants` : 'Open applications'}</span>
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
                  <button className="btn btn-primary" onClick={() => window.open(internship.link, '_blank')}>
                    Apply Now
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn btn-primary btn-lg" onClick={show}>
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