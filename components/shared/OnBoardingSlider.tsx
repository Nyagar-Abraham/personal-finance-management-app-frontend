"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from "motion/react"

const OnBoardingSlider = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const illustrations = [
    '/illustrations/calling.svg',
    '/illustrations/concept-of-data-analysis-and-maintenance.svg',
    '/illustrations/career-planning-checklist-personal-goal-achievement.svg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % illustrations.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [illustrations.length]);

  return (
    <div className="flex bg-primary flex-col justify-between h-screen px-4 sm:px-6 py-6 sm:py-8 md:py-12">
      {/* Logo and Brand */}
      <div className="flex items-center gap-3 mb-4 sm:mb-6 flex-shrink-0">
        <Image 
          src="/fintrack-logo.svg" 
          alt="FinTrack Logo" 
          width={48} 
          height={48}
          className="drop-shadow-lg"
        />
        <span className="text-3xl font-bold text-white tracking-tight">FinTrack</span>
      </div>

      {/* Illustration Slider */}
      <motion.div className="relative w-full flex-1 min-h-0 mb-4 sm:mb-6 mx-auto flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-full h-full max-w-sm md:max-w-md lg:max-w-lg mx-auto">
              <Image
                src={illustrations[activeSlide]}
                alt={`Onboarding illustration ${activeSlide + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 90vw, (max-width: 768px) 70vw, (max-width: 1024px) 50vw, 400px"
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Content */}
      <div className="flex-shrink-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Welcome to FinTrack! 💰</h2>
        <p className="text-sm sm:text-base text-gray-300 max-w-lg mb-4 sm:mb-6">
        Take control of your money — track expenses, set budgets, and reach your financial goals with ease.
        Let`s start building your path to financial freedom. 🚀
      </p>

        {/* Indicator Dots */}
        <div className="flex gap-2">
        {illustrations.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`size-3 rounded-full transition-all bg-gray-300 duration-300 ${
              index === activeSlide 
                ? ' w-8' 
                : ' hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
        </div>
      </div>
    </div>
  );
};

export default OnBoardingSlider;
