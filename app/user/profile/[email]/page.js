'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

export default function UserProfile() {
  const { email } = useParams();
  const { theme } = useDaisyTheme();
  const [userProfile, setUserProfile] = useState(null);
  const [userCredentials, setUserCredentials] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!email) return;
      
      try {
        setLoading(true);
        const response = await fetch(`/api/profile/${email}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch user data');
        }
        
        const data = await response.json();
        
        if (data.success) {
          setUserProfile(data.userProfile);
          setUserCredentials(data.userCredentials);
          
          // Save userToken to localStorage
          if (data.userCredentials?.userToken) {
            localStorage.setItem('userToken', data.userCredentials.userToken);
          }
        }
        
      } catch (err) {
        setError(err.message);
        console.error('Error fetching user data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [email]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center" data-theme={theme}>
        <div className="loading loading-spinner loading-lg text-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center" data-theme={theme}>
        <div className="alert alert-error max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Error: {error}</span>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center" data-theme={theme}>
        <div className="alert alert-warning max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.876c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L5.294 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span>User profile not found</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 py-8" data-theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-24 h-24">
                <span className="text-8xl font-bold">
                  {userProfile.fullName?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-base-content mb-2">{userProfile.fullName}</h1>
              <p className="text-lg text-base-content/70 mb-3">{userProfile.email}</p>
              <div className="flex flex-wrap items-center gap-2">
                <div className={`badge badge-lg ${userProfile.isActive ? 'badge-success' : 'badge-error'}`}>
                  {userProfile.isActive ? 'Active' : 'Inactive'}
                </div>
                <div className={`badge badge-lg ${userCredentials?.isVerified ? 'badge-info' : 'badge-warning'}`}>
                  {userCredentials?.isVerified ? 'Verified' : 'Unverified'}
                </div>
                <div className="badge badge-lg badge-accent">{userProfile.profileCompleteness}% Complete</div>
                <div className="badge badge-lg badge-ghost">{userCredentials?.provider || 'N/A'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats stats-vertical lg:stats-horizontal shadow-lg mb-8 w-full">
          <div className="stat">
            <div className="stat-figure text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="stat-title">Profile Completeness</div>
            <div className="stat-value text-primary">{userProfile.profileCompleteness}%</div>
            <div className="stat-desc">
              <progress className="progress progress-primary w-20" value={userProfile.profileCompleteness} max="100"></progress>
            </div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="stat-title">Skills</div>
            <div className="stat-value text-secondary">{userProfile.skills?.length || 0}</div>
            <div className="stat-desc">Technical skills</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
            </div>
            <div className="stat-title">Experience</div>
            <div className="stat-value text-accent">{userProfile.workExperience?.length || 0}</div>
            <div className="stat-desc">Work positions</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="stat-title">Education</div>
            <div className="stat-value text-info">{userProfile.education?.length || 0}</div>
            <div className="stat-desc">Academic records</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Basic Information */}
          <div className="col-span-1 lg:col-span-2">
            <div className="card bg-base-200 shadow-xl mb-6">
              <div className="card-body">
                <h2 className="card-title text-primary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Basic Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Full Name</span>
                    </label>
                    <input type="text" value={userProfile.fullName || ''} className="input input-bordered" readOnly />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Email</span>
                    </label>
                    <input type="email" value={userProfile.email || ''} className="input input-bordered" readOnly />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Phone</span>
                    </label>
                    <input type="text" value={userProfile.phone || ''} className="input input-bordered" readOnly />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Address</span>
                    </label>
                    <input type="text" value={userProfile.address || ''} className="input input-bordered" readOnly />
                  </div>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="card bg-base-200 shadow-xl mb-6">
              <div className="card-body">
                <h2 className="card-title text-secondary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Skills
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userProfile.skills && userProfile.skills.length > 0 ? (
                    userProfile.skills.map((skill, index) => (
                      <div key={skill._id || index} className="card bg-base-100 border border-primary/20">
                        <div className="card-body p-4">
                          <h4 className="card-title text-sm text-primary">{skill.skillName}</h4>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="badge badge-secondary badge-sm">{skill.proficiencyLevel}</div>
                            <div className="badge badge-ghost badge-sm">{skill.yearsOfExperience} years</div>
                          </div>
                          <div className="mt-2">
                            <div className="text-xs text-base-content/60 mb-1">Proficiency</div>
                            <progress 
                              className="progress progress-primary w-full h-2" 
                              value={skill.proficiencyLevel === 'Expert' ? 100 : skill.proficiencyLevel === 'Advanced' ? 80 : skill.proficiencyLevel === 'Intermediate' ? 60 : skill.proficiencyLevel === 'Beginner' ? 40 : 50} 
                              max="100"
                            ></progress>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-base-content/70">No skills added yet</p>
                  )}
                </div>
              </div>
            </div>

            {/* Work Experience Section */}
            <div className="card bg-base-200 shadow-xl mb-6">
              <div className="card-body">
                <h2 className="card-title text-accent mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0H8" />
                  </svg>
                  Work Experience
                </h2>
                
                <div className="space-y-4">
                  {userProfile.workExperience && userProfile.workExperience.length > 0 ? (
                    userProfile.workExperience.map((work, index) => (
                      <div key={work._id || index} className="card bg-base-100 border-l-4 border-accent">
                        <div className="card-body p-4">
                          <h3 className="font-semibold text-lg text-accent">{work.position || work.title || work.jobTitle}</h3>
                          <p className="text-base-content/80 font-medium">{work.company || work.companyName}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <div className="badge badge-outline badge-sm">{work.duration || work.period || work.startDate + ' - ' + (work.endDate || 'Present')}</div>
                            {work.location && <div className="badge badge-ghost badge-sm">{work.location}</div>}
                            {work.employmentType && <div className="badge badge-info badge-sm">{work.employmentType}</div>}
                          </div>
                          {work.description && <p className="text-sm mt-3 text-base-content/70">{work.description}</p>}
                          {work.responsibilities && (
                            <div className="mt-2">
                              <p className="text-sm font-medium">Responsibilities:</p>
                              <ul className="text-sm text-base-content/70 list-disc list-inside mt-1">
                                {Array.isArray(work.responsibilities) ? 
                                  work.responsibilities.map((resp, i) => <li key={i}>{resp}</li>) :
                                  <li>{work.responsibilities}</li>
                                }
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-base-content/70">No work experience added yet</p>
                  )}
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-info mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  </svg>
                  Education
                </h2>
                
                <div className="space-y-4">
                  {userProfile.education && userProfile.education.length > 0 ? (
                    userProfile.education.map((edu, index) => (
                      <div key={edu._id || index} className="card bg-base-100 border-l-4 border-info">
                        <div className="card-body p-4">
                          <h3 className="font-semibold text-lg text-info">{edu.degree || edu.qualification}</h3>
                          <p className="text-base-content/80 font-medium">{edu.institution || edu.school || edu.university}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <div className="badge badge-outline badge-sm">{edu.year || edu.period || edu.startYear + ' - ' + (edu.endYear || 'Present')}</div>
                            {edu.fieldOfStudy && <div className="badge badge-info badge-sm">{edu.fieldOfStudy}</div>}
                            {edu.location && <div className="badge badge-ghost badge-sm">{edu.location}</div>}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {edu.grade && <div className="badge badge-success">Grade: {edu.grade}</div>}
                            {edu.gpa && <div className="badge badge-success">GPA: {edu.gpa}</div>}
                            {edu.percentage && <div className="badge badge-success">{edu.percentage}%</div>}
                          </div>
                          {edu.description && <p className="text-sm mt-3 text-base-content/70">{edu.description}</p>}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-base-content/70">No education records added yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-span-1">
            {/* Account Details */}
            <div className="card bg-base-200 shadow-xl mb-6">
              <div className="card-body">
                <h2 className="card-title text-primary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Account Details
                </h2>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-base-content/60">User ID</p>
                    <p className="font-mono text-xs bg-base-100 p-2 rounded">{userCredentials?._id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-base-content/60">Provider</p>
                    <p className="font-semibold">{userCredentials?.provider || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-base-content/60">Verification Status</p>
                    <div className={`badge ${userCredentials?.isVerified ? 'badge-success' : 'badge-warning'}`}>
                      {userCredentials?.isVerified ? 'Verified' : 'Unverified'}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-base-content/60">Member Since</p>
                    <p className="text-sm">{new Date(userCredentials?.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-warning mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  Certifications
                </h2>
                
                <div className="space-y-3">
                  {userProfile.certifications && userProfile.certifications.length > 0 ? (
                    userProfile.certifications.map((cert, index) => (
                      <div key={cert._id || index} className="card bg-base-100 border border-warning/20">
                        <div className="card-body p-3">
                          <h4 className="font-semibold text-warning">{cert.name || cert.title || cert.certificationName}</h4>
                          <p className="text-sm text-base-content/70">{cert.issuer || cert.organization || cert.issuingOrganization}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {cert.date && <div className="badge badge-outline badge-xs">{cert.date}</div>}
                            {cert.issueDate && <div className="badge badge-outline badge-xs">Issued: {cert.issueDate}</div>}
                            {cert.expiryDate && <div className="badge badge-warning badge-xs">Expires: {cert.expiryDate}</div>}
                            {cert.credentialId && <div className="badge badge-ghost badge-xs">ID: {cert.credentialId}</div>}
                          </div>
                          {cert.description && <p className="text-xs mt-2 text-base-content/60">{cert.description}</p>}
                          {cert.url && (
                            <a href={cert.url} target="_blank" rel="noopener noreferrer" className="link link-primary text-xs mt-1">
                              View Certificate
                            </a>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-base-content/70">No certifications added yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}