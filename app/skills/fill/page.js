'use client';
import React, { useState, useRef } from 'react';
import { Download, Eye, ArrowLeft, FileText, Briefcase, GraduationCap, Award, User, Phone, Mail, MapPin, Calendar, Building2, Plus, Trash2 } from 'lucide-react';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState('form'); // 'form', 'templates', 'preview'
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const resumeRef = useRef();

  // Form data state
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    address: '',
    photo: null, // For profile photo
    
    // Professional Summary
    summary: '',
    
    // Skills
    skills: [{ skillName: '', proficiencyLevel: 'Beginner', yearsOfExperience: '' }],
    
    // Work Experience
    workExperience: [{
      jobTitle: '',
      company: '',
      duration: '',
      description: '',
      location: ''
    }],
    
    // Education
    education: [{
      degree: '',
      institution: '',
      graduationYear: '',
      grade: ''
    }],
    
    // Certifications
    certifications: [{ name: '', issuingOrganization: '', dateObtained: '' }]
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      // Handle file upload for photo
      const file = files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFormData(prev => ({
            ...prev,
            photo: e.target.result
          }));
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleArrayFieldChange = (section, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addArrayField = (section, defaultObject) => {
    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], defaultObject]
    }));
  };

  const removeArrayField = (section, index) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    const hasValidSkill = formData.skills.some(skill => skill.skillName.trim());
    if (!hasValidSkill) {
      newErrors.skills = 'At least one skill is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsGenerating(true);
      
      try {
        // Post form data to your API
        const response = await fetch('/api/skills', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalInfo: {
              fullName: formData.fullName,
              email: formData.email,
              phone: formData.phone,
              address: formData.address,
              photo: formData.photo
            },
            summary: formData.summary,
            skills: formData.skills.filter(skill => skill.skillName.trim()),
            workExperience: formData.workExperience.filter(exp => exp.jobTitle.trim() && exp.company.trim()),
            education: formData.education.filter(edu => edu.degree.trim() && edu.institution.trim()),
            certifications: formData.certifications.filter(cert => cert.name.trim())
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Resume data saved successfully:', result);
        
        // Move to templates step after successful API call
        setCurrentStep('templates');
        
      } catch (error) {
        console.error('Error saving resume data:', error);
        // You can add user-friendly error handling here
        alert('Failed to save resume data. Please try again.');
      } finally {
        setIsGenerating(false);
      }
    }
  };

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean, minimalist design perfect for tech roles',
      color: 'from-blue-600 to-purple-600'
    },
    {
      id: 'creative',
      name: 'Creative Designer', 
      description: 'Vibrant and eye-catching for creative positions',
      color: 'from-pink-500 to-orange-500'
    },
    {
      id: 'classic',
      name: 'Classic Business',
      description: 'Traditional format ideal for corporate roles',
      color: 'from-gray-700 to-gray-900'
    },
    {
      id: 'minimal',
      name: 'Minimal Elegance',
      description: 'Simple and elegant, focuses on content',
      color: 'from-green-600 to-teal-600'
    }
  ];

  const generatePDF = async () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const resumeContent = generateResumeContent();
      const blob = new Blob([resumeContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${formData.fullName.replace(/\s+/g, '_')}_Resume_${selectedTemplate}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setIsGenerating(false);
    }, 2000);
  };

  const generateResumeContent = () => {
    const cleanData = {
      ...formData,
      skills: formData.skills.filter(skill => skill.skillName.trim()),
      workExperience: formData.workExperience.filter(exp => exp.jobTitle.trim() && exp.company.trim()),
      education: formData.education.filter(edu => edu.degree.trim() && edu.institution.trim()),
      certifications: formData.certifications.filter(cert => cert.name.trim())
    };

    let content = '';

    // Header based on template
    if (selectedTemplate === 'modern') {
      content += `
======================================
        ${cleanData.fullName.toUpperCase()}
======================================
${cleanData.email} | ${cleanData.phone}
${cleanData.address}

`;
    } else if (selectedTemplate === 'creative') {
      content += `
🌟 ${cleanData.fullName} 🌟
📧 ${cleanData.email} | 📱 ${cleanData.phone}
📍 ${cleanData.address}

`;
    } else if (selectedTemplate === 'classic') {
      content += `
${cleanData.fullName}
${cleanData.email} | ${cleanData.phone}
${cleanData.address}

`;
    } else { // minimal
      content += `
${cleanData.fullName}
${cleanData.email} | ${cleanData.phone}
${cleanData.address}

`;
    }

    // Skills Section
    if (cleanData.skills.length > 0) {
      content += `TECHNICAL SKILLS
${'-'.repeat(50)}
`;
      cleanData.skills.forEach(skill => {
        content += `• ${skill.skillName} - ${skill.proficiencyLevel}`;
        if (skill.yearsOfExperience) {
          content += ` (${skill.yearsOfExperience} years)`;
        }
        content += '\n';
      });
      content += '\n';
    }

    // Work Experience
    if (cleanData.workExperience.length > 0) {
      content += `PROFESSIONAL EXPERIENCE
${'-'.repeat(50)}
`;
      cleanData.workExperience.forEach(exp => {
        content += `${exp.jobTitle}
${exp.company}${exp.location ? ` | ${exp.location}` : ''}
${exp.duration}

${exp.description || 'No description provided.'}

`;
      });
    }

    // Education
    if (cleanData.education.length > 0) {
      content += `EDUCATION
${'-'.repeat(50)}
`;
      cleanData.education.forEach(edu => {
        content += `${edu.degree}
${edu.institution}${edu.graduationYear ? ` | ${edu.graduationYear}` : ''}${edu.grade ? ` | ${edu.grade}` : ''}

`;
      });
    }

    // Certifications
    if (cleanData.certifications.length > 0) {
      content += `CERTIFICATIONS
${'-'.repeat(50)}
`;
      cleanData.certifications.forEach(cert => {
        content += `${cert.name}
${cert.issuingOrganization}${cert.dateObtained ? ` | ${new Date(cert.dateObtained).toLocaleDateString()}` : ''}

`;
      });
    }

    // Professional Summary
    if (cleanData.summary) {
      content = content.replace('TECHNICAL SKILLS', `PROFESSIONAL SUMMARY
${'-'.repeat(50)}
${cleanData.summary}

TECHNICAL SKILLS`);
    }

    return content;
  };

  const ModernTemplate = () => (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 -mx-8 -mt-8 mb-6">
        <div className="flex items-center space-x-6">
          {formData.photo && (
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 flex-shrink-0">
              <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{formData.fullName}</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center"><Mail className="w-4 h-4 mr-1" />{formData.email}</span>
              <span className="flex items-center"><Phone className="w-4 h-4 mr-1" />{formData.phone}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{formData.address}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Professional Summary */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <User className="w-5 h-5 mr-2 text-blue-600" />Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{formData.summary}</p>
        </div>
      )}
      
      {/* Skills */}
      {formData.skills.some(s => s.skillName.trim()) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <Award className="w-5 h-5 mr-2 text-blue-600" />Skills
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {formData.skills.filter(s => s.skillName.trim()).map((skill, idx) => (
              <div key={idx} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                <span className="font-medium">{skill.skillName}</span>
                <span className="text-sm text-blue-600">{skill.proficiencyLevel}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {formData.workExperience.some(w => w.jobTitle.trim()) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <Briefcase className="w-5 h-5 mr-2 text-blue-600" />Experience
          </h2>
          {formData.workExperience.filter(w => w.jobTitle.trim()).map((exp, idx) => (
            <div key={idx} className="mb-4 border-l-4 border-blue-600 pl-4">
              <h3 className="font-bold text-lg">{exp.jobTitle}</h3>
              <p className="text-blue-600 font-medium">{exp.company} | {exp.location}</p>
              <p className="text-sm text-gray-600 mb-2">{exp.duration}</p>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {formData.education.some(e => e.degree.trim()) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <GraduationCap className="w-5 h-5 mr-2 text-blue-600" />Education
          </h2>
          {formData.education.filter(e => e.degree.trim()).map((edu, idx) => (
            <div key={idx} className="mb-3 bg-gray-50 p-3 rounded">
              <h3 className="font-bold text-lg">{edu.degree}</h3>
              <p className="text-blue-600 font-medium">{edu.institution}</p>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{edu.graduationYear}</span>
                {edu.grade && <span>Grade: {edu.grade}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {formData.certifications.some(c => c.name.trim()) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
            <Award className="w-5 h-5 mr-2 text-blue-600" />Certifications
          </h2>
          {formData.certifications.filter(c => c.name.trim()).map((cert, idx) => (
            <div key={idx} className="mb-2 bg-gray-50 p-2 rounded">
              <h3 className="font-semibold">{cert.name}</h3>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{cert.issuingOrganization}</span>
                {cert.dateObtained && <span>{new Date(cert.dateObtained).toLocaleDateString()}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const CreativeTemplate = () => (
    <div className="bg-gradient-to-br from-pink-50 to-orange-50 p-8 shadow-lg max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center items-center space-x-6 mb-4">
          {formData.photo && (
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gradient-to-r from-pink-500 to-orange-500 flex-shrink-0 shadow-lg">
              <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              {formData.fullName}
            </h1>
          </div>
        </div>
        <div className="flex justify-center space-x-6 text-gray-600">
          <span>{formData.email}</span>
          <span>{formData.phone}</span>
          <span>{formData.address}</span>
        </div>
      </div>

      {/* Professional Summary */}
      {formData.summary && (
        <div className="mb-8 text-center">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{formData.summary}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div>
          {/* Skills */}
          {formData.skills.some(s => s.skillName.trim()) && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-pink-600 mb-4">Skills</h2>
              <div className="space-y-2">
                {formData.skills.filter(s => s.skillName.trim()).map((skill, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{skill.skillName}</span>
                      <span className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-2 py-1 rounded text-xs">
                        {skill.proficiencyLevel}
                      </span>
                    </div>
                    {skill.yearsOfExperience && (
                      <p className="text-xs text-gray-500 mt-1">{skill.yearsOfExperience} years experience</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {formData.education.some(e => e.degree.trim()) && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-orange-600 mb-4">Education</h2>
              {formData.education.filter(e => e.degree.trim()).map((edu, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 shadow-sm mb-3">
                  <h3 className="font-bold text-lg text-gray-800">{edu.degree}</h3>
                  <p className="text-pink-600 font-medium">{edu.institution}</p>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>{edu.graduationYear}</span>
                    {edu.grade && <span>Grade: {edu.grade}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Experience */}
          {formData.workExperience.some(w => w.jobTitle.trim()) && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-orange-600 mb-4">Experience</h2>
              {formData.workExperience.filter(w => w.jobTitle.trim()).map((exp, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 shadow-sm mb-4">
                  <h3 className="font-bold text-lg text-gray-800">{exp.jobTitle}</h3>
                  <p className="text-pink-600 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-600 mb-2">{exp.duration} | {exp.location}</p>
                  <p className="text-gray-700 text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {formData.certifications.some(c => c.name.trim()) && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-pink-600 mb-4">Certifications</h2>
              {formData.certifications.filter(c => c.name.trim()).map((cert, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 shadow-sm mb-3">
                  <h3 className="font-semibold text-gray-800">{cert.name}</h3>
                  <p className="text-orange-600 text-sm">{cert.issuingOrganization}</p>
                  {cert.dateObtained && (
                    <p className="text-gray-500 text-xs">{new Date(cert.dateObtained).toLocaleDateString()}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const ClassicTemplate = () => (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto border">
      <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 uppercase tracking-wide">{formData.fullName}</h1>
        <div className="mt-2 text-gray-600">
          {formData.email} | {formData.phone} | {formData.address}
        </div>
      </div>

      {/* Professional Summary */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 mb-3">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed italic">{formData.summary}</p>
        </div>
      )}

      {/* Skills */}
      {formData.skills.some(s => s.skillName.trim()) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 mb-3">
            Technical Skills
          </h2>
          <div className="text-gray-700">
            {formData.skills.filter(s => s.skillName.trim()).map((skill, idx) => (
              <span key={idx}>
                {skill.skillName} ({skill.proficiencyLevel})
                {skill.yearsOfExperience && ` - ${skill.yearsOfExperience} years`}
                {idx < formData.skills.filter(s => s.skillName.trim()).length - 1 ? ' • ' : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {formData.workExperience.some(w => w.jobTitle.trim()) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 mb-3">
            Professional Experience
          </h2>
          {formData.workExperience.filter(w => w.jobTitle.trim()).map((exp, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">{exp.jobTitle}</h3>
                  <p className="text-gray-600 italic">{exp.company}, {exp.location}</p>
                </div>
                <span className="text-gray-600 text-sm">{exp.duration}</span>
              </div>
              <p className="text-gray-700 mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {formData.education.some(e => e.degree.trim()) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 mb-3">
            Education
          </h2>
          {formData.education.filter(e => e.degree.trim()).map((edu, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                  <p className="text-gray-600 italic">{edu.institution}</p>
                </div>
                <div className="text-right text-gray-600 text-sm">
                  <div>{edu.graduationYear}</div>
                  {edu.grade && <div>Grade: {edu.grade}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {formData.certifications.some(c => c.name.trim()) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 mb-3">
            Certifications
          </h2>
          {formData.certifications.filter(c => c.name.trim()).map((cert, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{cert.name}</h3>
                  <p className="text-gray-600 italic">{cert.issuingOrganization}</p>
                </div>
                {cert.dateObtained && (
                  <span className="text-gray-600 text-sm">{new Date(cert.dateObtained).toLocaleDateString()}</span>
                )}
          
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );      



  const MinimalTemplate = () => (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-800 mb-2">{formData.fullName}</h1>
        <div className="text-gray-600 space-x-2">
          <span>{formData.email}</span>
          <span>•</span>
          <span>{formData.phone}</span>
          <span>•</span>
          <span>{formData.address}</span>
        </div>
      </div>

      {/* Professional Summary */}
      {formData.summary && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Summary</h2>
          <p className="text-gray-700 leading-relaxed">{formData.summary}</p>
        </div>
      )}

      {/* Skills */}
      {formData.skills.some(s => s.skillName.trim()) && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {formData.skills.filter(s => s.skillName.trim()).map((skill, idx) => (
              <span key={idx} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                {skill.skillName} ({skill.proficiencyLevel})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {formData.workExperience.some(w => w.jobTitle.trim()) && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Experience</h2>
          {formData.workExperience.filter(w => w.jobTitle.trim()).map((exp, idx) => (
            <div key={idx} className="mb-6">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-gray-800">{exp.jobTitle}</h3>
                <span className="text-sm text-gray-500">{exp.duration}</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{exp.company}, {exp.location}</p>
              <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {formData.education.some(e => e.degree.trim()) && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Education</h2>
          {formData.education.filter(e => e.degree.trim()).map((edu, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-gray-800">{edu.degree}</h3>
                <span className="text-sm text-gray-500">{edu.graduationYear}</span>
              </div>
              <p className="text-gray-600 text-sm">{edu.institution}</p>
              {edu.grade && <p className="text-gray-500 text-sm">Grade: {edu.grade}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {formData.certifications.some(c => c.name.trim()) && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Certifications</h2>
          {formData.certifications.filter(c => c.name.trim()).map((cert, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-gray-800">{cert.name}</h3>
                {cert.dateObtained && (
                  <span className="text-sm text-gray-500">{new Date(cert.dateObtained).toLocaleDateString()}</span>
                )}
              </div>
              <p className="text-gray-600 text-sm">{cert.issuingOrganization}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'modern': return <ModernTemplate />;
      case 'creative': return <CreativeTemplate />;
      case 'classic': return <ClassicTemplate />;
      case 'minimal': return <MinimalTemplate />;
      default: return <ModernTemplate />;
    }
  };

  if (currentStep === 'form') {
    return (
      <div className="min-h-screen bg-base-200">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-base-content mb-4">Create Your Resume</h1>
            <p className="text-base-content/70 text-lg">Fill out your information to generate a professional resume</p>
          </div>

          <form onSubmit={handleFormSubmit}>
            <div className="space-y-8">
              {/* Personal Information */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex items-center space-x-3 mb-6">
                    <User className="w-5 h-5 text-primary" />
                    <h2 className="card-title text-xl">Personal Information</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Full Name *</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={`input input-bordered w-full ${errors.fullName ? 'input-error' : ''}`}
                        required
                      />
                      {errors.fullName && (
                        <label className="label">
                          <span className="label-text-alt text-error">{errors.fullName}</span>
                        </label>
                      )}
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Email Address *</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-base-content/40" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`input input-bordered w-full pl-12 ${errors.email ? 'input-error' : ''}`}
                          required
                        />
                      </div>
                      {errors.email && (
                        <label className="label">
                          <span className="label-text-alt text-error">{errors.email}</span>
                        </label>
                      )}
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Phone Number *</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-5 h-5 text-base-content/40" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`input input-bordered w-full pl-12 ${errors.phone ? 'input-error' : ''}`}
                          required
                        />
                      </div>
                      {errors.phone && (
                        <label className="label">
                          <span className="label-text-alt text-error">{errors.phone}</span>
                        </label>
                      )}
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Address</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-5 h-5 text-base-content/40" />
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="input input-bordered w-full pl-12"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills Section */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-primary" />
                      <h2 className="card-title text-xl">Skills</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => addArrayField('skills', { skillName: '', proficiencyLevel: 'Beginner', yearsOfExperience: '' })}
                      className="btn btn-primary btn-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Skill
                    </button>
                  </div>

                  {errors.skills && (
                    <div className="alert alert-error mb-4">
                      <span>{errors.skills}</span>
                    </div>
                  )}

                  {formData.skills.map((skill, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 p-4 bg-base-200 rounded-lg">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Skill Name</span>
                        </label>
                        <input
                          type="text"
                          value={skill.skillName}
                          onChange={(e) => handleArrayFieldChange('skills', index, 'skillName', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., JavaScript, Data Analysis"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Proficiency Level</span>
                        </label>
                        <select
                          value={skill.proficiencyLevel}
                          onChange={(e) => handleArrayFieldChange('skills', index, 'proficiencyLevel', e.target.value)}
                          className="select select-bordered select-sm"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Years of Experience</span>
                        </label>
                        <input
                          type="number"
                          value={skill.yearsOfExperience}
                          onChange={(e) => handleArrayFieldChange('skills', index, 'yearsOfExperience', e.target.value)}
                          className="input input-bordered input-sm"
                          min="0"
                          step="0.5"
                        />
                      </div>
                      
                      <div className="flex items-end">
                        <button
                          type="button"
                          onClick={() => removeArrayField('skills', index)}
                          className="btn btn-error btn-outline btn-sm w-full"
                          disabled={formData.skills.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <h2 className="card-title text-xl">Work Experience</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => addArrayField('workExperience', { jobTitle: '', company: '', duration: '', description: '', location: '' })}
                      className="btn btn-primary btn-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Experience
                    </button>
                  </div>

                  {formData.workExperience.map((exp, index) => (
                    <div key={index} className="mb-6 p-4 bg-base-200 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="form-control">
                          <label className="label">
                            <span className="label-text">Job Title</span>
                          </label>
                          <input
                            type="text"
                            value={exp.jobTitle}
                            onChange={(e) => handleArrayFieldChange('workExperience', index, 'jobTitle', e.target.value)}
                            className="input input-bordered input-sm"
                          />
                        </div>
                        
                        <div className="form-control">
                          <label className="label">
                            <span className="label-text">Company</span>
                          </label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => handleArrayFieldChange('workExperience', index, 'company', e.target.value)}
                            className="input input-bordered input-sm"
                          />
                        </div>
                        
                        <div className="form-control">
                          <label className="label">
                            <span className="label-text">Duration</span>
                          </label>
                          <input
                            type="text"
                            value={exp.duration}
                            onChange={(e) => handleArrayFieldChange('workExperience', index, 'duration', e.target.value)}
                            className="input input-bordered input-sm"
                            placeholder="e.g., Jan 2020 - Dec 2022"
                          />
                        </div>
                        
                        <div className="form-control">
                          <label className="label">
                            <span className="label-text">Location</span>
                          </label>
                          <input
                            type="text"
                            value={exp.location}
                            onChange={(e) => handleArrayFieldChange('workExperience', index, 'location', e.target.value)}
                            className="input input-bordered input-sm"
                          />
                        </div>
                      </div>
                      
                      <div className="form-control mb-4">
                        <label className="label">
                          <span className="label-text">Job Description</span>
                        </label>
                        <textarea
                          value={exp.description}
                          onChange={(e) => handleArrayFieldChange('workExperience', index, 'description', e.target.value)}
                          rows="3"
                          className="textarea textarea-bordered"
                          placeholder="Describe your key responsibilities and achievements..."
                        />
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => removeArrayField('workExperience', index)}
                        className="btn btn-error btn-outline btn-sm"
                        disabled={formData.workExperience.length === 1}
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      <h2 className="card-title text-xl">Education</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => addArrayField('education', { degree: '', institution: '', graduationYear: '', grade: '' })}
                      className="btn btn-primary btn-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Education
                    </button>
                  </div>

                  {formData.education.map((edu, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-base-200 rounded-lg">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Degree</span>
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleArrayFieldChange('education', index, 'degree', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., Bachelor of Science"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Institution</span>
                        </label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => handleArrayFieldChange('education', index, 'institution', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., University of Technology"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Graduation Year</span>
                        </label>
                        <input
                          type="number"
                          value={edu.graduationYear}
                          onChange={(e) => handleArrayFieldChange('education', index, 'graduationYear', e.target.value)}
                          className="input input-bordered input-sm"
                          min="1950"
                          max={new Date().getFullYear() + 10}
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Grade/GPA</span>
                        </label>
                        <input
                          type="text"
                          value={edu.grade}
                          onChange={(e) => handleArrayFieldChange('education', index, 'grade', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., 3.8/4.0 or First Class"
                        />
                      </div>
                      
                      <div className="md:col-span-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => removeArrayField('education', index)}
                          className="btn btn-error btn-outline btn-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-primary" />
                      <h2 className="card-title text-xl">Certifications</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => addArrayField('certifications', { name: '', issuingOrganization: '', dateObtained: '' })}
                      className="btn btn-primary btn-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Certification
                    </button>
                  </div>

                  {formData.certifications.map((cert, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-base-200 rounded-lg">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Certification Name</span>
                        </label>
                        <input
                          type="text"
                          value={cert.name}
                          onChange={(e) => handleArrayFieldChange('certifications', index, 'name', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., AWS Certified Solutions Architect"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Issuing Organization</span>
                        </label>
                        <input
                          type="text"
                          value={cert.issuingOrganization}
                          onChange={(e) => handleArrayFieldChange('certifications', index, 'issuingOrganization', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., Amazon Web Services"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Date Obtained</span>
                        </label>
                        <input
                          type="date"
                          value={cert.dateObtained}
                          onChange={(e) => handleArrayFieldChange('certifications', index, 'dateObtained', e.target.value)}
                          className="input input-bordered input-sm"
                        />
                      </div>
                      
                      <div className="md:col-span-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() => removeArrayField('certifications', index)}
                          className="btn btn-error btn-outline btn-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                >
                  <FileText className="w-5 h-5" />
                  Continue to Templates
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (currentStep === 'templates') {
    return (
      <div className="min-h-screen bg-base-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => setCurrentStep('form')}
              className="btn btn-outline"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Form
            </button>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-base-content mb-2">Choose Your Template</h1>
              <p className="text-base-content/70">Select a design that matches your style</p>
            </div>
            <div className="w-24"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {templates.map((template) => (
              <div 
                key={template.id}
                className={`card bg-base-100 shadow-xl cursor-pointer hover:shadow-2xl transition-all ${
                  selectedTemplate === template.id ? 'ring-4 ring-primary' : ''
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className={`h-32 bg-gradient-to-br ${template.color} rounded-t-2xl flex items-center justify-center`}>
                  <FileText className="w-12 h-12 text-white" />
                </div>
                <div className="card-body">
                  <h3 className="card-title text-lg">{template.name}</h3>
                  <p className="text-base-content/70 text-sm">{template.description}</p>
                  <div className="card-actions justify-end mt-4">
                    <div className={`badge ${selectedTemplate === template.id ? 'badge-primary' : 'badge-outline'}`}>
                      {selectedTemplate === template.id ? 'Selected' : 'Select'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => setCurrentStep('preview')}
              className="btn btn-primary"
            >
              <Eye className="w-5 h-5" />
              Preview Resume
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'preview') {
    return (
      <div className="min-h-screen bg-base-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => setCurrentStep('templates')}
              className="btn btn-outline"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Templates
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-base-content mb-2">Resume Preview</h1>
              <p className="text-base-content/70">
                Template: {templates.find(t => t.id === selectedTemplate)?.name}
              </p>
            </div>
            <button
              onClick={generatePDF}
              disabled={isGenerating}
              className="btn btn-success"
            >
              {isGenerating ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download Resume
                </>
              )}
            </button>
          </div>

          <div className="flex justify-center mb-8">
            <div ref={resumeRef} className="w-full max-w-4xl">
              {renderTemplate()}
            </div>
          </div>

          <div className="text-center">
            <p className="text-base-content/70 mb-4">
              Happy with your resume? Download it now or go back to make changes.
            </p>
            <div className="space-x-4">
              <button 
                onClick={() => setCurrentStep('templates')}
                className="btn btn-outline"
              >
                Change Template
              </button>
              <button 
                onClick={() => setCurrentStep('form')}
                className="btn btn-outline"
              >
                Edit Information
              </button>
              <button
                onClick={generatePDF}
                disabled={isGenerating}
                className="btn btn-success btn-lg"
              >
                {isGenerating ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Download Resume
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null; 
};

export default ResumeBuilder;