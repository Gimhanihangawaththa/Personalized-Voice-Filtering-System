import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Waves, Sparkles, Zap } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/10" />
        
        {/* Animated Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center py-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in border border-primary/20">
              <Sparkles className="w-4 h-4" />
              Real-Time AI Voice Processing
            </div>
            
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-6 animate-slide-up max-w-5xl">
              Personalized Voice{' '}
              <span className="gradient-text">Filtering System</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Remove background noise & extract your voice in real time using deep learning and voice embeddings
            </p>
            
            {/* CTA Button */}
            <Button
              size="lg"
              onClick={() => navigate('/clean-voice')}
              className="btn-primary text-lg px-8 py-6 rounded-xl animate-slide-up group"
              style={{ animationDelay: '0.2s' }}
            >
              Get Started
              <Zap className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-5xl">
              {[
                {
                  icon: Waves,
                  title: 'Clean Voice Enrollment',
                  description: 'Capture your unique voice signature'
                },
                {
                  icon: Sparkles,
                  title: 'Voice Embedding',
                  description: 'Generate personalized voice-print'
                },
                {
                  icon: Zap,
                  title: 'Real-Time Processing',
                  description: 'Extract your voice from noisy audio'
                }
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="card-elevated rounded-2xl p-6 animate-slide-up hover:scale-105 transition-transform"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            How It <span className="gradient-text">Works</span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Provide Clean Voice Sample',
                description: 'Upload or record 5 seconds of your clean voice to create your unique voice-print using ECAPA-TDNN embeddings.'
              },
              {
                step: '02',
                title: 'Generate Voice Embedding',
                description: 'Our AI analyzes your voice characteristics and creates a personalized embedding that captures your unique vocal signature.'
              },
              {
                step: '03',
                title: 'Process Noisy Audio',
                description: 'Upload mixed audio with multiple speakers and background noise. Our system separates and extracts only your voice using advanced speaker diarization.'
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};