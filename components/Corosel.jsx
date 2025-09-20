'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Play, Pause, ExternalLink } from 'lucide-react'

const CompactCarousel = () => {
  // Sample images with href links
  const images = [
    {
      id: 1,
      src: 'yo.png',
      alt: 'Modern office space',
      href: '#workspace'
    },
    {
      id: 2,
      src: 'ss5.png',
      alt: 'Green technology',
      href: '#innovation'
    },
    {
      id: 3,
      src: 'https://www.myscheme.gov.in/_next/image?url=https%3A%2F%2Fcdn.myscheme.in%2Fimages%2Fslideshow%2Fbanner4.webp&w=1920&q=75',
      alt: 'Clean solutions',
      href: '#solutions'
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index)
  }, [])

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay)
  }

  const handleImageClick = (href) => {
    window.location.href = href
  }

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay || isHovered) return

    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlay, isHovered, nextSlide])

  return (
    <div className="relative w-full h-136   overflow-hidden rounded-2xl shadow-2xl">
      {/* Main Carousel Container */}
      <div 
        className="relative w-full h-full group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Images Container */}
        <div className="relative w-full h-full">
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out transform ${
                index === currentSlide 
                  ? 'opacity-100 scale-100 translate-x-0' 
                  : index < currentSlide
                  ? 'opacity-0 scale-110 -translate-x-full'
                  : 'opacity-0 scale-110 translate-x-full'
              }`}
              onClick={() => handleImageClick(image.href)}
            >
              {/* Background Image with Enhanced Overlay */}
              <div 
                className="w-full h-full bg-cover bg-center bg-no-repeat relative group-hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url(${image.src})` }}
              >
                <div className="absolute inset-0 " />
                <div className="absolute inset-0 " />
                
                

               
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Navigation Arrows */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            prevSlide()
          }}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:border-cyan-400"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            nextSlide()
          }}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:border-cyan-400"
        >
          <ChevronRight size={20} />
        </button>

        {/* Auto-play Control */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleAutoPlay()
          }}
          className="absolute top-6 right-6 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:border-emerald-400"
        >
          {isAutoPlay ? <Pause size={16} /> : <Play size={16} />}
        </button>

        {/* Enhanced Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation()
                goToSlide(index)
              }}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide 
                  ? 'w-8 h-2 bg-gradient-to-r from-cyan-400 to-blue-500' 
                  : 'w-2 h-2 bg-white/40 hover:bg-white/70 hover:scale-125'
              }`}
            />
          ))}
        </div>

        {/* Enhanced Progress Bar */}
      

        {/* Slide Counter with Enhanced Style */}
        <div className="absolute top-6 left-6 text-white bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full font-medium text-sm">
          <span className="text-cyan-400">{currentSlide + 1}</span>
          <span className="text-white/60 mx-1">/</span>
          <span className="text-white/80">{images.length}</span>
        </div>
      </div>

      {/* Floating Animated Elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  )
}

export default CompactCarousel