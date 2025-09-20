'use client'

import { useState, useEffect } from 'react';
import AccessibilityPanel from '@/components/Access';
import { Users, Target, Smartphone, MapPin, GraduationCap, Lightbulb, CheckCircle, ArrowRight, Star, TrendingUp, Globe, Heart, Zap, Award, BookOpen, Briefcase, Map, UserCheck, Brain, Clock, Shield } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import { useVoiceControl } from '@/context/VoiceControlContext';
import ModernCarousel from '@/components/Corosel';
import FormPage from './form/page';
import Demo3 from '@/components/Faq';
import AboutUs from './about/page';
import { useDaisyTheme } from '@/context/DaisyThemeContext';

export default function PMInternshipLanding() {
  const { theme } = useDaisyTheme();
  const { speak, processVoiceCommand } = useVoiceControl();
  const [activeFeature, setActiveFeature] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const { t } = useTranslation()

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Smart AI Matching",
      description: "Our intelligent system analyzes your profile, skills, and aspirations to find the perfect internship matches from hundreds of opportunities.",
      color: "primary"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Personalized Recommendations", 
      description: "Get 3-5 carefully curated internship suggestions instead of overwhelming lists, tailored specifically to your background and interests.",
      color: "secondary"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile-First Design",
      description: "Access recommendations anywhere, anytime. Our mobile-optimized interface works seamlessly even with limited internet connectivity.",
      color: "accent"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Regional Language Support",
      description: "Navigate in your preferred language with intuitive visual cues, making it accessible for users with varying digital literacy levels.",
      color: "info"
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
    { number: "50,000+", label: "Students Helped", icon: <Users className="w-6 h-6" />, color: "primary" },
    { number: "95%", label: "Match Accuracy", icon: <Target className="w-6 h-6" />, color: "secondary" },
    { number: "500+", label: "Partner Organizations", icon: <Briefcase className="w-6 h-6" />, color: "accent" },
    { number: "28", label: "Indian States Covered", icon: <Map className="w-6 h-6" />, color: "info" }
  ]

  const benefits = [
    { icon: <Clock className="w-6 h-6" />, title: "Save Time", desc: "Find relevant internships in minutes, not hours", color: "primary" },
    { icon: <UserCheck className="w-6 h-6" />, title: "Better Matches", desc: "AI ensures you apply to internships that fit your profile", color: "secondary" },
    { icon: <TrendingUp className="w-6 h-6" />, title: "Higher Success Rate", desc: "Increase your chances of getting selected", color: "accent" },
    { icon: <Shield className="w-6 h-6" />, title: "Verified Opportunities", desc: "All internships are pre-vetted and legitimate", color: "success" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length)
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero min-h-screen" style={{ backgroundColor: `oklch(var(--b1))` }}>
        <div className="hero-overlay" style={{ backgroundColor: `oklch(var(--b2))`, opacity: 0.3 }}></div>
        <div className="hero-content text-center relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-8" style={{ color: `oklch(var(--bc))` }}>
              Find Your Perfect{' '}
              <span style={{ color: `oklch(var(--p))` }}>Internship</span>
            </h1>
            <p className="text-xl mb-8" style={{ color: `oklch(var(--bc) / 0.8)` }}>
              AI-powered matching system designed specifically for Indian youth. 
              Get personalized recommendations that fit your unique background and aspirations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-primary btn-lg">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="btn btn-outline btn-lg">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20" style={{ backgroundColor: `oklch(var(--b2))` }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full bg-${stat.color} bg-opacity-20`}>
                    <div style={{ color: `oklch(var(--${stat.color.charAt(0)}))` }}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2" style={{ color: `oklch(var(--bc))` }}>
                  {stat.number}
                </div>
                <div style={{ color: `oklch(var(--bc) / 0.6)` }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20" style={{ backgroundColor: `oklch(var(--b1))` }}>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: `oklch(var(--bc))` }}>
            Why Choose Our Platform?
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`rounded-2xl p-8 transition-all duration-300 ${
                  index === activeFeature ? 'scale-105 shadow-2xl' : 'shadow-lg'
                }`}
                style={{ 
                  backgroundColor: `oklch(var(--b2))`,
                  border: index === activeFeature ? `2px solid oklch(var(--${feature.color.charAt(0)}))` : `1px solid oklch(var(--bc) / 0.1)`
                }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="p-3 rounded-full"
                    style={{ 
                      backgroundColor: `oklch(var(--${feature.color.charAt(0)}) / 0.2)`,
                      color: `oklch(var(--${feature.color.charAt(0)}))`
                    }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold" style={{ color: `oklch(var(--bc))` }}>
                    {feature.title}
                  </h3>
                </div>
                <p className="text-lg" style={{ color: `oklch(var(--bc) / 0.7)` }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20" style={{ backgroundColor: `oklch(var(--b2))` }}>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: `oklch(var(--bc))` }}>
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-6">
                  <div 
                    className="p-6 rounded-full group-hover:scale-110 transition-transform duration-300"
                    style={{ 
                      backgroundColor: `oklch(var(--${benefit.color.charAt(0)}) / 0.2)`,
                      color: `oklch(var(--${benefit.color.charAt(0)}))`
                    }}
                  >
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: `oklch(var(--bc))` }}>
                  {benefit.title}
                </h3>
                <p style={{ color: `oklch(var(--bc) / 0.6)` }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20" style={{ backgroundColor: `oklch(var(--b1))` }}>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: `oklch(var(--bc))` }}>
            Success Stories
          </h2>
          <div className="max-w-4xl mx-auto">
            <div 
              className="rounded-3xl p-12 text-center shadow-2xl"
              style={{ backgroundColor: `oklch(var(--b2))` }}
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-current" style={{ color: `oklch(var(--wa))` }} />
                ))}
              </div>
              <blockquote className="text-2xl mb-8 italic" style={{ color: `oklch(var(--bc))` }}>
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <div className="text-xl font-bold mb-2" style={{ color: `oklch(var(--bc))` }}>
                {testimonials[currentTestimonial].name}
              </div>
              <div style={{ color: `oklch(var(--bc) / 0.6)` }}>
                {testimonials[currentTestimonial].location}
              </div>
            </div>
            
            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-8 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300`}
                  style={{ 
                    backgroundColor: index === currentTestimonial 
                      ? `oklch(var(--p))` 
                      : `oklch(var(--bc) / 0.3)`
                  }}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20" style={{ backgroundColor: `oklch(var(--p))` }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8" style={{ color: `oklch(var(--pc))` }}>
            Ready to Find Your Dream Internship?
          </h2>
          <p className="text-xl mb-12" style={{ color: `oklch(var(--pc) / 0.9)` }}>
            Join thousands of successful students who found their perfect match
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-secondary btn-lg">
              Start Your Journey
              <Zap className="w-5 h-5 ml-2" />
            </button>
            <button className="btn btn-outline btn-lg" style={{ borderColor: `oklch(var(--pc))`, color: `oklch(var(--pc))` }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Other Components */}
      <ModernCarousel />
      <FormPage />
      <Demo3 />
      <AboutUs />

      {/* Current Theme Display */}
      <div 
        className="fixed top-4 right-20 px-4 py-2 rounded-lg shadow-lg z-50"
        style={{ 
          backgroundColor: `oklch(var(--b3))`, 
          color: `oklch(var(--bc))`,
          border: `1px solid oklch(var(--bc) / 0.2)`
        }}
      >
        <span className="text-sm">
          Theme: <span className="font-bold" style={{ color: `oklch(var(--p))` }}>{theme}</span>
        </span>
      </div>
    </div>
  )
}