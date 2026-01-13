
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "w-8 h-8", size = 32 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-700 group-hover:scale-105"
      >
        {/* The two vertical pillars from the image */}
        <path
          d="M36 24V76M64 24V76"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="square"
          className="opacity-90"
        />
        
        {/* The interlaced zig-zag (W/M hybrid) geometry from the photo */}
        {/* Left side zig-zag */}
        <path
          d="M20 32L50 48L20 64L50 80"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="miter"
          className="transition-all duration-500 group-hover:stroke-black"
        />
        
        {/* Right side zig-zag (Mirroring the left as per the brand image) */}
        <path
          d="M80 32L50 48L80 64L50 80"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="miter"
          className="transition-all duration-500 group-hover:stroke-black"
        />

        {/* Top 'V' shape connection visible in the logo */}
        <path
          d="M20 32L36 24L50 32L64 24L80 32"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          className="opacity-40"
        />

        {/* Playful Luxury Detail: A subtle glowing center point representing precision */}
        <circle 
          cx="50" 
          cy="48" 
          r="1.5" 
          fill="currentColor" 
          className="animate-[pulse_3s_infinite]" 
        />
      </svg>
    </div>
  );
};

export default Logo;
