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
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
    <ModernCarousel></ModernCarousel>
    <FormPage></FormPage>
    <Demo3></Demo3>
    <AboutUs></AboutUs>
     
    </div>
  )
}