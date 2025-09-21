"use client"
import React, { useState } from 'react';
import { User, Briefcase, GraduationCap, Award, MapPin, Phone, Mail, Plus, Trash2, Save } from 'lucide-react';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

const SkillsExperienceForm = () => {
  const { theme } = useDaisyTheme();
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    address: '',
    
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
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
    
    // Required field validation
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
    
    // Validate skills
    const hasValidSkill = formData.skills.some(skill => skill.skillName.trim());
    if (!hasValidSkill) {
      newErrors.skills = 'At least one skill is required';
    }
    
    // Validate work experience
    const hasValidExperience = formData.workExperience.some(exp => 
      exp.jobTitle.trim() && exp.company.trim()
    );
    if (!hasValidExperience) {
      newErrors.workExperience = 'At least one work experience with job title and company is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setSubmitStatus('validation_error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Filter out empty entries
      const cleanedData = {
        ...formData,
        skills: formData.skills.filter(skill => skill.skillName.trim()),
        workExperience: formData.workExperience.filter(exp => 
          exp.jobTitle.trim() && exp.company.trim()
        ),
        education: formData.education.filter(edu => 
          edu.degree.trim() && edu.institution.trim()
        ),
        certifications: formData.certifications.filter(cert => 
          cert.name.trim() && cert.issuingOrganization.trim()
        )
      };
      
      const response = await fetch('/api/skills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanedData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setSubmitStatus('success');
        console.log('Profile created:', result);
        
        // Reset form after successful submission
        setTimeout(() => {
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            address: '',
            skills: [{ skillName: '', proficiencyLevel: 'Beginner', yearsOfExperience: '' }],
            workExperience: [{
              jobTitle: '',
              company: '',
              duration: '',
              description: '',
              location: ''
            }],
            education: [{
              degree: '',
              institution: '',
              graduationYear: '',
              grade: ''
            }],
            certifications: [{ name: '', issuingOrganization: '', dateObtained: '' }]
          });
          setSubmitStatus('');
        }, 3000);
        
      } else {
        setSubmitStatus('error');
        console.error('Submission failed:', result);
        
        // Handle specific error types
        if (response.status === 409) {
          setErrors({ email: 'An account with this email already exists' });
        } else if (response.status === 400) {
          if (result.details) {
            // Handle validation errors from server
            const serverErrors = {};
            Object.keys(result.details).forEach(key => {
              serverErrors[key] = result.details[key].message;
            });
            setErrors(serverErrors);
          }
        }
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Network error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200" data-theme={theme}>
      <form onSubmit={handleSubmit}>
        <div className="max-w-4xl mx-auto px-6 py-8">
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
                      className={`input input-bordered w-full ${
                        errors.fullName ? 'input-error' : ''
                      }`}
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
                        className={`input input-bordered w-full pl-12 ${
                          errors.email ? 'input-error' : ''
                        }`}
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
                        className={`input input-bordered w-full pl-12 ${
                          errors.phone ? 'input-error' : ''
                        }`}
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

                {errors.workExperience && (
                  <div className="alert alert-error mb-4">
                    <span>{errors.workExperience}</span>
                  </div>
                )}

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
                disabled={isSubmitting}
                className="btn btn-primary btn-lg"
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Submit Profile
                  </>
                )}
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="alert alert-success">
                <span>Profile submitted successfully! Thank you for registering with us.</span>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="alert alert-error">
                <span>There was an error submitting your profile. Please check the form and try again.</span>
              </div>
            )}
            
            {submitStatus === 'validation_error' && (
              <div className="alert alert-warning">
                <span>Please fix the validation errors above and try again.</span>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Floating Animated Elements with theme colors */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  );
};

export default SkillsExperienceForm;