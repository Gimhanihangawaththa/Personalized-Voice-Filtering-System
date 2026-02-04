import React from 'react';
import { Mic, Waves, Brain, Scale, CheckCircle } from 'lucide-react';

const stages = [
  { icon: Mic, label: 'Recording Mixture', color: 'text-primary' },
  { icon: Waves, label: 'Speech Separation', color: 'text-secondary' },
  { icon: Brain, label: 'Voice Embedding', color: 'text-accent' },
  { icon: Scale, label: 'Cosine Similarity', color: 'text-primary' },
  { icon: CheckCircle, label: 'Target Speaker', color: 'text-accent' },
];

export const ProcessingPipeline = ({ currentStage = 0 }) => {
  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index <= currentStage;
          const isCompleted = index < currentStage;
          
          return (
            <React.Fragment key={index}>
              {/* Stage */}
              <div className="flex flex-col items-center relative">
                <div
                  className={`
                    w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center
                    transition-all duration-500 
                    ${
                      isActive
                        ? 'bg-primary text-primary-foreground scale-110 shadow-lg'
                        : 'bg-muted text-muted-foreground'
                    }
                    ${
                      isCompleted
                        ? 'bg-accent'
                        : ''
                    }
                  `}
                  style={{
                    boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
                  }}
                >
                  <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <p className={`
                  mt-2 text-xs sm:text-sm font-medium text-center max-w-[80px] sm:max-w-none
                  ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  }
                `}>
                  {stage.label}
                </p>
              </div>
              
              {/* Connector Line */}
              {index < stages.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 relative">
                  <div className="absolute inset-0 bg-border" />
                  <div
                    className="absolute inset-0 bg-primary transition-all duration-500"
                    style={{
                      width: isCompleted ? '100%' : '0%',
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};