"use client";
import React, { useState, useEffect, useRef } from "react";
import { X, Sparkles, ArrowRight, Bot } from "lucide-react";

const POPUP_TIMEOUT = 5000; // 5 seconds in ms

const ShikshaAIPopup: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showPulse, setShowPulse] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const autoHideRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide popup after 5 seconds
  useEffect(() => {
    if (visible && !minimized) {
      autoHideRef.current = setTimeout(() => {
        setVisible(false);
        setMinimized(true);
      }, POPUP_TIMEOUT);
    }
    return () => {
      if (autoHideRef.current) clearTimeout(autoHideRef.current);
    };
  }, [visible, minimized]);

  // Show popup again after 5 minutes if closed (not minimized)
  useEffect(() => {
    if (!visible && !minimized) {
      timerRef.current = setTimeout(() => {
        setVisible(true);
        setShowPulse(true);
      }, 5 * 60 * 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, minimized]);

  // Hide pulse after 3 seconds
  useEffect(() => {
    const pulseTimer = setTimeout(() => {
      setShowPulse(false);
    }, 3000);
    return () => clearTimeout(pulseTimer);
  }, [visible]);

  // If minimized, show only the round robot icon button
  if (minimized) {
    return (
      <div className="fixed bottom-6 left-6 z-50">
        <button
          aria-label="Open Shiksha AI popup"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 shadow-2xl hover:scale-110 transition-all duration-200 border-2 border-white/30 relative"
          onClick={() => {
            setVisible(true);
            setMinimized(false);
            setShowPulse(true);
          }}
        >
          <div className="absolute inset-0 bg-yellow-300 rounded-full blur-lg opacity-40 animate-glow"></div>
          <Bot className="relative w-7 h-7 text-yellow-300 drop-shadow-lg animate-bounce-subtle" />
        </button>
      </div>
    );
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50" style={{borderRadius: '10px'}}>
      {/* Pulse Ring Animation */}
      {showPulse && (
        <div className="absolute inset-0 rounded-2xl animate-ping bg-gradient-to-br from-blue-400 to-purple-400 opacity-75"></div>
      )}
      
      {/* Main Popup */}
      <div 
        className={`relative max-w-[68vw] w-full p-4 sm:max-w-xs sm:p-5 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 ${
          isHovered ? 'scale-105 shadow-3xl' : 'scale-100'
        } animate-slide-in-left`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 animate-gradient-shift"></div>
        
        {/* Glass Overlay */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-2 right-8 w-1 h-1 bg-yellow-300 rounded-full animate-float-1"></div>
        <div className="absolute top-6 right-4 w-0.5 h-0.5 bg-blue-200 rounded-full animate-float-2"></div>
        <div className="absolute bottom-8 left-12 w-0.5 h-0.5 bg-pink-200 rounded-full animate-float-3"></div>
        
        {/* Content */}
        <div className="relative p-0 sm:p-5 flex items-start gap-2 sm:gap-4 flex-wrap">
          {/* Robot Icon with Glow */}
          <div className="flex-shrink-0 mt-1 relative">
            <div className="absolute inset-0 bg-yellow-300 rounded-full blur-lg opacity-50 animate-glow"></div>
            <Bot className="relative w-6 h-6 sm:w-9 sm:h-9 text-yellow-300 drop-shadow-lg animate-bounce-subtle" />
          </div>
          
          {/* Text Content */}
          <div className="flex-1 min-w-0 break-words">
            <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2 flex-wrap">
              <h3 className="font-bold text-lg sm:text-2xl bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent animate-text-shimmer break-words">
                Shiksha AI
              </h3>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-twinkle" />
            </div>
            <p className="text-sm sm:text-sm opacity-90 leading-relaxed mb-2 sm:mb-3 break-words">
              Your personalised AI support is{" "}
              <span className="font-semibold text-yellow-200 animate-pulse">
                coming soon
              </span>
              !
            </p>
            
            {/* CTA Button */}
            <div className={`transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <button className="flex flex-wrap items-center gap-2 text-xs bg-white/20 hover:bg-white/30 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full transition-all duration-200 hover:scale-105 backdrop-blur-sm break-words">
                <span className="break-words">Get Notified</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
          
          {/* Close Button */}
          <button
            onClick={() => {
              setVisible(false);
              setMinimized(true);
            }}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 text-white/60 hover:text-white focus:outline-none transition-all duration-200 hover:scale-110 hover:bg-white/20 rounded-full p-1"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-300 to-transparent animate-shimmer"></div>
      </div>
      
      {/* Custom Styles */}
      <style jsx>{`
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-100px) translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(0);
          }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        
        @keyframes text-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-10px) translateX(5px); }
          66% { transform: translateY(-5px) translateX(-3px); }
        }
        
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-8px) translateX(-4px); }
        }
        
        @keyframes float-3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          40% { transform: translateY(-6px) translateX(3px); }
          80% { transform: translateY(-12px) translateX(-2px); }
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .animate-gradient-shift {
          animation: gradient-shift 6s ease infinite;
          background-size: 400% 400%;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
        }
        
        .animate-text-shimmer {
          background-size: 200% 100%;
          animation: text-shimmer 3s ease-in-out infinite;
        }
        
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        
        .animate-float-1 {
          animation: float-1 4s ease-in-out infinite;
        }
        
        .animate-float-2 {
          animation: float-2 3s ease-in-out infinite 0.5s;
        }
        
        .animate-float-3 {
          animation: float-3 5s ease-in-out infinite 1s;
        }
        
        .shadow-3xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 50px rgba(147, 51, 234, 0.3);
        }
      `}</style>
    </div>
  );
};

export default ShikshaAIPopup;