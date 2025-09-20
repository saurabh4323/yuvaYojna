'use client'

import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

export default function FormPage() {
  const [selectedGender, setSelectedGender] = useState('female');
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedMaritalStatus, setSelectedMaritalStatus] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedCommunity, setSelectedCommunity] = useState('');
  const [selectedDisability, setSelectedDisability] = useState('');
  const [selectedDisabilityPercentage, setSelectedDisabilityPercentage] = useState('');
  const [selectedMinority, setSelectedMinority] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedEmployment, setSelectedEmployment] = useState('');
  const [currentStep, setCurrentStep] = useState(1);

  const genderOptions = [
    { id: 'male', label: 'Male', symbol: '♂', htmlEntity: '&#9794;', altSymbol: 'M', textSymbol: '♂' },
    { id: 'female', label: 'Female', symbol: '♀', htmlEntity: '&#9792;', altSymbol: 'F', textSymbol: '♀' }
  ];

  const ageOptions = Array.from({ length: 83 }, (_, i) => i + 18); // Ages 18-100

  const maritalStatusOptions = [
    { id: 'single', label: 'Single' },
    { id: 'married', label: 'Married' },
    { id: 'divorced', label: 'Divorced' },
    { id: 'widowed', label: 'Widowed' }
  ];

  const stateOptions = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const areaOptions = [
    { id: 'urban', label: 'Urban' },
    { id: 'rural', label: 'Rural' }
  ];

  const communityOptions = [
    { id: 'general', label: 'General' },
    { id: 'obc', label: 'Other Backward Class (OBC)', hasInfo: true },
    { id: 'pvtg', label: 'Particularly Vulnerable Tribal Group (PVTG)', hasInfo: true },
    { id: 'sc', label: 'Scheduled Caste (SC)', hasInfo: true },
    { id: 'st', label: 'Scheduled Tribe (ST)', hasInfo: true },
    { id: 'dnt', label: 'De-Notified, Nomadic, and Semi-Nomadic (DNT) communities' }
  ];

  const disabilityPercentageOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  const employmentOptions = [
    { id: 'employed', label: 'Employed' },
    { id: 'unemployed', label: 'Unemployed' },
    { id: 'self-employed', label: 'Self-Employed/ Entrepreneur' }
  ];

  const handleGenderSelect = (gender) => {
    setSelectedGender(gender);
  };

  const handleAgeSelect = (age) => {
    setSelectedAge(age);
  };

  const handleMaritalStatusSelect = (status) => {
    setSelectedMaritalStatus(status);
  };

  const handleStateSelect = (state) => {
    setSelectedState(state);
  };

  const handleAreaSelect = (area) => {
    setSelectedArea(area);
  };

  const handleCommunitySelect = (community) => {
    setSelectedCommunity(community);
  };

  const handleDisabilitySelect = (disability) => {
    setSelectedDisability(disability);
    // Reset minority selection when disability changes
    if (disability === 'yes') {
      setSelectedMinority('');
    } else if (disability === 'no') {
      setSelectedDisabilityPercentage('');
    }
  };

  const handleDisabilityPercentageSelect = (percentage) => {
    setSelectedDisabilityPercentage(percentage);
  };

  const handleMinoritySelect = (minority) => {
    setSelectedMinority(minority);
  };

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    // Reset employment selection when student changes
    if (student === 'yes') {
      setSelectedEmployment('');
    }
  };

  const handleEmploymentSelect = (employment) => {
    setSelectedEmployment(employment);
  };

  const handleSubmit = () => {
    // Collect all form data
    const formData = {
      gender: selectedGender,
      age: selectedAge,
      maritalStatus: selectedMaritalStatus,
      state: selectedState,
      area: selectedArea,
      community: selectedCommunity,
      disability: selectedDisability,
      disabilityPercentage: selectedDisabilityPercentage,
      minority: selectedMinority,
      student: selectedStudent,
      employment: selectedEmployment
    };

    // Log the complete form data
    console.log('Form submitted with data:', formData);
    
    // Here you would typically send the data to your backend API
    // For now, we'll just show an alert
    alert('Form submitted successfully! Check the console for the collected data.');
    
    // You could also redirect to a results page or show a success message
    // window.location.href = '/results';
  };

  const handleNext = () => {
    if (currentStep === 1 && selectedGender && selectedAge && selectedMaritalStatus) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 2 && selectedState && selectedArea) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 3 && selectedCommunity) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 4 && selectedDisability && 
               ((selectedDisability === 'yes' && selectedDisabilityPercentage) || 
                (selectedDisability === 'no' && selectedMinority))) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 5 && selectedStudent && 
               (selectedStudent === 'yes' || selectedEmployment)) {
      setCurrentStep(currentStep + 1);
      // Here you would typically move to the next step or submit the form
      console.log('Form data:', { 
        gender: selectedGender, 
        age: selectedAge, 
        maritalStatus: selectedMaritalStatus,
        state: selectedState,
        area: selectedArea,
        community: selectedCommunity,
        disability: selectedDisability,
        disabilityPercentage: selectedDisabilityPercentage,
        minority: selectedMinority,
        student: selectedStudent,
        employment: selectedEmployment
      });
    }
  };

  const handleReset = () => {
    setSelectedGender('female');
    setSelectedAge('');
    setSelectedMaritalStatus('');
    setSelectedState('');
    setSelectedArea('');
    setSelectedCommunity('');
    setSelectedDisability('');
    setSelectedDisabilityPercentage('');
    setSelectedMinority('');
    setSelectedStudent('');
    setSelectedEmployment('');
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Help us find the best internships for you
        </h1>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step}
              </div>
              {step < 5 && (
                <div
                  className={`w-12 h-1 mx-2 ${
                    step < currentStep ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="space-y-8">
          {currentStep === 1 && (
            <>
              {/* Gender Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> Tell us about yourself, you are a...
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {genderOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleGenderSelect(option.id)}
                      className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                        selectedGender === option.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="unicode-symbol mb-2">
                          {option.textSymbol}
                        </div>
                        <div className="font-medium text-gray-900">{option.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> and your age is
                </label>
                <div className="flex items-center space-x-3">
                  <select
                    value={selectedAge}
                    onChange={(e) => handleAgeSelect(e.target.value)}
                    className="flex-1 p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 bg-white"
                  >
                    <option value="">--</option>
                    {ageOptions.map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                  <span className="text-lg font-medium text-gray-700">years</span>
                </div>
              </div>

              {/* Marital Status Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> What is your marital status?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {maritalStatusOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleMaritalStatusSelect(option.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                        selectedMaritalStatus === option.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium text-gray-900">{option.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              {/* State Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> Please select your state
                </label>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={(e) => handleStateSelect(e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 bg-white appearance-none"
                  >
                    <option value="">-- Select State --</option>
                    {stateOptions.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Area of Residence Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> Please select your area of residence
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {areaOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleAreaSelect(option.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                        selectedArea === option.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium text-gray-900">{option.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              {/* Community Category Selection */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> You belong to...
                </label>
                <div className="space-y-3">
                  {communityOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleCommunitySelect(option.id)}
                      className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        selectedCommunity === option.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{option.label}</span>
                        {option.hasInfo && (
                          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">i</span>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {currentStep === 4 && (
            <>
              {/* Disability Question */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> Do you identify as a person with a disability?
                  <div className="inline-block ml-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleDisabilitySelect('no')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedDisability === 'no'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-medium text-gray-900">No</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleDisabilitySelect('yes')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedDisability === 'yes'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-medium text-gray-900">Yes</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Disability Percentage Question - Only show if disability is "Yes" */}
              {selectedDisability === 'yes' && (
                <div>
                  <label className="block text-lg font-medium text-gray-900 mb-4">
                    <span className="text-red-500">*</span> What is your differently abled percentage?
                  </label>
                  <div className="relative">
                    <select
                      value={selectedDisabilityPercentage}
                      onChange={(e) => handleDisabilityPercentageSelect(e.target.value)}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 bg-white appearance-none"
                    >
                      <option value="">-- Select One --</option>
                      {disabilityPercentageOptions.map((percentage) => (
                        <option key={percentage} value={percentage}>
                          {percentage}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}

              {/* Minority Question - Only show if disability is "No" */}
              {selectedDisability === 'no' && (
                <div>
                  <label className="block text-lg font-medium text-gray-900 mb-4">
                    <span className="text-red-500">*</span> Do you belong to minority?
                    <div className="inline-block ml-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">i</span>
                    </div>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleMinoritySelect('no')}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                        selectedMinority === 'no'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium text-gray-900">No</div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleMinoritySelect('yes')}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                        selectedMinority === 'yes'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium text-gray-900">Yes</div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {currentStep === 5 && (
            <>
              {/* Student Question */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  <span className="text-red-500">*</span> Are you a student?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleStudentSelect('no')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedStudent === 'no'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-medium text-gray-900">No</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleStudentSelect('yes')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedStudent === 'yes'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-medium text-gray-900">Yes</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Employment Status Question - Only show if student is "No" */}
              {selectedStudent === 'no' && (
                <div>
                  <label className="block text-lg font-medium text-gray-900 mb-4">
                    <span className="text-red-500">*</span> What is your current employment status?
                  </label>
                  <div className="space-y-3">
                    {employmentOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleEmploymentSelect(option.id)}
                        className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          selectedEmployment === option.id
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 bg-white hover:border-green-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-12 space-y-4">
          {/* Navigation Buttons */}
          <div className="flex space-x-4">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-200 text-gray-700 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-300 transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
                Back
              </button>
            )}
            <button
              onClick={currentStep === 5 ? handleSubmit : handleNext}
              disabled={
                (currentStep === 1 && (!selectedGender || !selectedAge || !selectedMaritalStatus)) ||
                (currentStep === 2 && (!selectedState || !selectedArea)) ||
                (currentStep === 3 && !selectedCommunity) ||
                (currentStep === 4 && (!selectedDisability || 
                  (selectedDisability === 'yes' && !selectedDisabilityPercentage) ||
                  (selectedDisability === 'no' && !selectedMinority))) ||
                (currentStep === 5 && (!selectedStudent || 
                  (selectedStudent === 'no' && !selectedEmployment)))
              }
              className="flex-1 bg-green-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {currentStep === 5 ? 'Submit' : 'Next'}
              {currentStep === 5 ? (
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <ArrowRight className="ml-2 w-5 h-5" />
              )}
            </button>
          </div>

          {/* Reset Form */}
          <button
            onClick={handleReset}
            className="flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Form
          </button>
        </div>

      </div>
    </div>
  );
}

