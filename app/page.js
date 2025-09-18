'use client'

import { useState, useEffect } from 'react';
import { Users, Target, Smartphone, MapPin, GraduationCap, Lightbulb, CheckCircle, ArrowRight, Star, TrendingUp, Globe, Heart, Zap, Award, BookOpen, Briefcase, Map, UserCheck, Brain, Clock, Shield } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import { useVoiceControl } from '@/context/VoiceControlContext';
export default function PMInternshipLanding() {
   const { speak, processVoiceCommand } = useVoiceControl();
  const [activeFeature, setActiveFeature] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
 const { t } = useTranslation()
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Smart AI Matching",
      description: "Our intelligent system analyzes your profile, skills, and aspirations to find the perfect internship matches from hundreds of opportunities."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Personalized Recommendations",
      description: "Get 3-5 carefully curated internship suggestions instead of overwhelming lists, tailored specifically to your background and interests."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile-First Design",
      description: "Access recommendations anywhere, anytime. Our mobile-optimized interface works seamlessly even with limited internet connectivity."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Regional Language Support",
      description: "Navigate in your preferred language with intuitive visual cues, making it accessible for users with varying digital literacy levels."
    }
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Rural Uttar Pradesh",
      text: "As a first-generation learner, I was overwhelmed by all the internship options. This AI tool helped me find the perfect match in just minutes!",
      rating: 5
    },
    {
      name: "Rahul Kumar",
      location: "Tribal District, Jharkhand",
      text: "I never thought an AI could understand my village background so well. Got an amazing internship opportunity that fits my skills perfectly.",
      rating: 5
    },
    {
      name: "Anita Patel",
      location: "Urban Slum, Mumbai",
      text: "The simple interface made it so easy to use. Even my grandmother could navigate this! Found my dream internship in social work.",
      rating: 5
    }
  ]

  const stats = [
    { number: "50,000+", label: "Students Helped", icon: <Users className="w-6 h-6" /> },
    { number: "95%", label: "Match Accuracy", icon: <Target className="w-6 h-6" /> },
    { number: "500+", label: "Partner Organizations", icon: <Briefcase className="w-6 h-6" /> },
    { number: "28", label: "Indian States Covered", icon: <Map className="w-6 h-6" /> }
  ]

  const benefits = [
    { icon: <Clock className="w-6 h-6" />, title: "Save Time", desc: "Find relevant internships in minutes, not hours" },
    { icon: <UserCheck className="w-6 h-6" />, title: "Better Matches", desc: "AI ensures you apply to internships that fit your profile" },
    { icon: <TrendingUp className="w-6 h-6" />, title: "Higher Success Rate", desc: "Increase your chances of getting selected" },
    { icon: <Shield className="w-6 h-6" />, title: "Verified Opportunities", desc: "All internships are pre-vetted and legitimate" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length)
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-300/10"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
           DEMO LANDING PAGE
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500 block">
              
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering India's youth with intelligent internship recommendations. 
            From rural villages to urban centers, we help first-generation learners 
            discover opportunities that match their unique potential.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center">
              Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-yellow-300 hover:bg-yellow-50 transition-all">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center justify-center text-yellow-600 mb-2">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Intelligent Features for 
              <span className="text-yellow-600"> Every Student</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform is designed specifically for India's diverse student population,
              ensuring accessibility and effectiveness across all backgrounds and regions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:scale-105 ${
                  activeFeature === index ? 'ring-4 ring-yellow-300 bg-gradient-to-br from-yellow-50 to-white' : ''
                }`}
                onClick={() => setActiveFeature(index)}
              >
                <div className="flex items-center mb-4">
                  <div className="bg-yellow-100 text-yellow-600 p-3 rounded-xl mr-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all">
                <div className="bg-yellow-100 text-yellow-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Simple Process,
              <span className="text-yellow-600"> Powerful Results</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Getting your personalized internship recommendations is as easy as 1-2-3.
              No complex forms or technical knowledge required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">1</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Share Your Profile</h3>
              <p className="text-gray-600 leading-relaxed">
                Tell us about your education, skills, interests, and location preferences. 
                Our simple form takes just 3-5 minutes to complete.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">2</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">AI Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Our intelligent algorithm analyzes your profile against hundreds of internship opportunities,
                considering factors like skills match, location, and career goals.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">3</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Get Recommendations</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive 3-5 personalized internship suggestions with clear explanations
                of why each opportunity is a great match for your profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">
            Success Stories from 
            <span className="text-yellow-600">Across India</span>
          </h2>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-400"></div>
            
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            
            <blockquote className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed italic">
              "{testimonials[currentTestimonial].text}"
            </blockquote>
            
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="font-semibold text-gray-900 text-lg">{testimonials[currentTestimonial].name}</div>
                <div className="text-gray-600">{testimonials[currentTestimonial].location}</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentTestimonial === index ? 'bg-yellow-500' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Built for 
              <span className="text-yellow-600">India's Diversity</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform specifically addresses the unique challenges faced by students
              from different backgrounds across the country.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 text-center">
              <GraduationCap className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">First-Generation Learners</h3>
              <p className="text-sm text-gray-600">Breaking barriers with accessible guidance and support</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 text-center">
              <MapPin className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Rural Youth</h3>
              <p className="text-sm text-gray-600">Connecting villages to urban opportunities</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 text-center">
              <Users className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Tribal Communities</h3>
              <p className="text-sm text-gray-600">Preserving culture while embracing modern careers</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 text-center">
              <Heart className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Urban Underprivileged</h3>
              <p className="text-sm text-gray-600">Creating pathways from slums to success</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Deep Dive */}
      <section className="py-20 px-4 bg-gradient-to-br from-yellow-100 via-white to-orange-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Our AI is
              <span className="text-yellow-600"> Different</span>
            </h2>
          </div>

          <div className="space-y-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Lightweight & Fast</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Our AI model is specifically optimized for mobile devices and low-bandwidth connections.
                  No complex downloads or high-end hardware required - works seamlessly on any smartphone.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Works on 2G/3G connections</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Loads in under 3 seconds</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Minimal data usage</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2"> 50KB</div>
                  <div className="text-gray-600">Total App Size</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg order-2 md:order-1">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">11</div>
                  <div className="text-gray-600">Regional Languages Supported</div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Language Inclusive</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Navigate in your preferred language with visual icons and simple interfaces.
                  Our system understands regional nuances and cultural contexts to provide
                  more relevant recommendations.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Hindi, English, Tamil, Telugu & more</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Voice input support</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Cultural context awareness</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Perfect Internship?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Join thousands of students who have already discovered their ideal career paths
            through our intelligent recommendation system.
          </p>
          
          <button className="bg-white text-yellow-600 px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center">
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center">
              <Award className="w-8 h-8 mr-3" />
              <div>
                <div className="font-bold">Government Approved</div>
                <div className="opacity-80 text-sm">Official PM Internship Scheme</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Shield className="w-8 h-8 mr-3" />
              <div>
                <div className="font-bold">100% Free</div>
                <div className="opacity-80 text-sm">No hidden charges ever</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Lightbulb className="w-8 h-8 mr-3" />
              <div>
                <div className="font-bold">AI Powered</div>
                <div className="opacity-80 text-sm">Smart recommendations</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}