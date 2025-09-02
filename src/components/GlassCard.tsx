"use client";
import React, { useState, useRef } from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  onClick,
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 500;
    const rotateY = (centerX - x) / 500;
    setMousePosition({ x: rotateX, y: rotateY });
  };
  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  return (
    <div
      ref={cardRef}
      className={`h-full relative backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 ease-out hover:shadow-2xl ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${mousePosition.x}deg) rotateY(${mousePosition.y}deg)`,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
    >
      {/* Sliding shine effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/12 to-transparent transform transition-transform duration-700 ${
          isHovered ? "translate-x-full" : "-translate-x-full"
        }`}
        style={{ width: "100px" }}
      />
      {/* Floating elements for depth */}
      <div className="absolute top-3 right-3 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl" />
      <div className="absolute bottom-3 left-3 w-12 h-12 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-xl" />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;
