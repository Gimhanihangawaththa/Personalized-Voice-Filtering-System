import React, { useEffect, useState } from 'react';

export const WaveformVisualizer = ({ isRecording = false, bars = 40 }) => {
  const [heights, setHeights] = useState(Array(bars).fill(0.3));
  
  useEffect(() => {
    if (!isRecording) {
      setHeights(Array(bars).fill(0.3));
      return;
    }
    
    const interval = setInterval(() => {
      setHeights(prevHeights => 
        prevHeights.map(() => Math.random() * 0.7 + 0.3)
      );
    }, 100);
    
    return () => clearInterval(interval);
  }, [isRecording, bars]);
  
  return (
    <div className="flex items-center justify-center h-32 gap-1">
      {heights.map((height, index) => (
        <div
          key={index}
          className="w-1 sm:w-1.5 bg-gradient-to-t from-primary to-accent rounded-full transition-all duration-100"
          style={{
            height: `${height * 100}%`,
            animationDelay: `${index * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
};