'use client'

import React, { useEffect } from 'react';
import { ArrowRight, Users, Award, Calendar, MapPin } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import { useVoiceControl } from '@/context/VoiceControlContext';

export default function PMSchemesPage() {
  const { t } = useTranslation();
  const { speak, processVoiceCommand } = useVoiceControl();

 

  const handleCardClick = (scheme) => {
    if (scheme === 'PM Internship Scheme') {
      navigateToScheme('internship', 'PM Internship Scheme');
    } else if (scheme === 'PM Development Yojana') {
      navigateToScheme('yojana', 'PM Development Yojana');
    }
  };

  const navigateToScheme = (scheme, schemeName) => {
    let route = '';
    
    if (scheme === 'internship') {
      route = '/dashboard/internship';
    } else if (scheme === 'yojana') {
      route = '/dashboard/yojana';
    }
    
    // speak(`Navigating to ${schemeName}`);
    console.log(`Navigating to ${route}`);
    
    // Navigate to the route
    if (typeof window !== 'undefined') {
      window.location.href = route;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Empowering India Through Innovation & Development
          </h2>
          
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* PM Internship Scheme Card */}
          <div 
            onClick={() => handleCardClick('PM Internship Scheme')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-l-4 border-green-500 cursor-pointer transform hover:-translate-y-2"
          >
            <div className="relative">
              <div className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-orange-200 shadow-lg flex-shrink-0">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/2/2e/Prime_Minister%2C_Shri_Narendra_Modi%2C_in_New_Delhi_on_August_08%2C_2019_%28cropped%29.jpg" 
                      alt="Prime Minister" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-green-700 transition-colors">
                      PM Internship Scheme
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Bridging the gap between education and employment through hands-on industry experience for India's youth.
                    </p>
                    <div className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full inline-block">
                      💬 Say "internship"
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-green-500" />
                    <span>10 Lakh+ Interns</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span>12 Month Duration</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Award className="w-4 h-4 text-green-500" />
                    <span>₹5,000 Stipend</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    <span>Pan India</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Skills Development
                    </span>
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                      Employment
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-green-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* PM Yojana Card */}
          <div 
            onClick={() => handleCardClick('PM Development Yojana')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-l-4 border-orange-500 cursor-pointer transform hover:-translate-y-2"
          >
            <div className="relative">
              <div className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-green-200 shadow-lg flex-shrink-0">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/2/2e/Prime_Minister%2C_Shri_Narendra_Modi%2C_in_New_Delhi_on_August_08%2C_2019_%28cropped%29.jpg" 
                      alt="Prime Minister" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-700 transition-colors">
                      PM Development Yojana
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Comprehensive development initiatives focused on rural empowerment, infrastructure, and sustainable growth.
                    </p>
                    <div className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full inline-block">
                      💬 Say "yojana"
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-orange-500" />
                    <span>5 Crore+ Beneficiaries</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-green-500" />
                    <span>Ongoing</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Award className="w-4 h-4 text-orange-500" />
                    <span>₹2 Lakh Crore Fund</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <span>All States</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                      Rural Development
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Infrastructure
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-orange-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>

       

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-gradient-to-r from-green-500 to-orange-500">
            <p className="text-gray-600 mb-6">
              Together for development, with everyone's trust - Building a New India
            </p>
            <button className="bg-gradient-to-r from-green-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:from-green-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Explore More Schemes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}