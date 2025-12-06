// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
// import { Brain, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
// import { toast } from 'sonner';

// export const Embedding = () => {
//   const navigate = useNavigate();
//   const [stage, setStage] = useState('idle'); // idle, processing, complete
//   const [progress, setProgress] = useState(0);
//   const [message, setMessage] = useState('');
  
//   useEffect(() => {
//     // Check if clean voice sample exists
//     const sample = localStorage.getItem('cleanVoiceSample');
//     if (!sample) {
//       toast.error('No voice sample found. Please complete step 1 first.');
//       navigate('/clean-voice');
//       return;
//     }
    
//     // Auto-start processing
//     setTimeout(() => startProcessing(), 500);
//   }, [navigate]);
  
//   const startProcessing = () => {
//     setStage('processing');
//     setProgress(0);
    
//     // Simulate embedding generation process
//     const stages = [
//       { progress: 20, message: 'Processing clean voice...', delay: 800 },
//       { progress: 50, message: 'Extracting ECAPA-TDNN features...', delay: 1200 },
//       { progress: 80, message: 'Creating your voice embedding...', delay: 1000 },
//       { progress: 100, message: 'Voice-print successfully created!', delay: 800 }
//     ];
    
//     let currentDelay = 0;
//     stages.forEach((stage) => {
//       currentDelay += stage.delay;
//       setTimeout(() => {
//         setProgress(stage.progress);
//         setMessage(stage.message);
        
//         if (stage.progress === 100) {
//           setTimeout(() => {
//             setStage('complete');
//             // TODO: POST /api/generate_embedding
//             localStorage.setItem('voiceEmbedding', JSON.stringify({
//               timestamp: new Date().toISOString(),
//               status: 'created'
//             }));
//           }, 500);
//         }
//       }, currentDelay);
//     });
//   };
  
//   const handleNext = () => {
//     navigate('/process');
//   };
  
//   return (
//     <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="max-w-3xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-12 animate-fade-in">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
//               Step 2 of 3
//             </div>
//             <h1 className="text-4xl sm:text-5xl font-bold mb-4">
//               Creating Your{' '}
//               <span className="gradient-text">Voice-Print</span>
//             </h1>
//             <p className="text-lg text-muted-foreground">
//               Our AI is analyzing your voice characteristics to create a unique embedding
//             </p>
//           </div>
          
//           {/* Processing Card */}
//           <Card className="card-elevated p-8 sm:p-12 mb-6 animate-slide-up">
//             <div className="flex flex-col items-center">
//               {/* Icon */}
//               <div className="relative mb-8">
//                 {stage === 'processing' && (
//                   <>
//                     <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse-slow" />
//                     <Brain className="w-24 h-24 text-primary relative z-10 animate-pulse" />
//                   </>
//                 )}
//                 {stage === 'complete' && (
//                   <>
//                     <div className="absolute inset-0 bg-accent/30 rounded-full blur-2xl" />
//                     <CheckCircle className="w-24 h-24 text-accent relative z-10" />
//                   </>
//                 )}
//                 {stage === 'idle' && (
//                   <Loader2 className="w-24 h-24 text-muted-foreground animate-spin" />
//                 )}
//               </div>
              
//               {/* Message */}
//               <div className="text-center mb-8">
//                 <h3 className="text-2xl font-bold mb-2">
//                   {stage === 'complete' ? 'Success!' : 'Processing...'}
//                 </h3>
//                 <p className="text-lg text-muted-foreground">{message}</p>
//               </div>
              
//               {/* Progress Bar */}
//               {stage === 'processing' && (
//                 <div className="w-full max-w-md mb-8">
//                   <Progress value={progress} className="h-3" />
//                   <p className="text-center mt-2 text-sm text-muted-foreground">
//                     {progress}% Complete
//                   </p>
//                 </div>
//               )}
              
//               {/* Success Details */}
//               {stage === 'complete' && (
//                 <div className="w-full max-w-md space-y-4">
//                   <div className="bg-accent/10 border border-accent rounded-lg p-4">
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="text-sm font-medium">Embedding Status</span>
//                       <CheckCircle className="w-4 h-4 text-accent" />
//                     </div>
//                     <p className="text-xs text-muted-foreground">Your voice-print has been successfully created and is ready for processing.</p>
//                   </div>
                  
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="bg-muted/50 rounded-lg p-4">
//                       <p className="text-xs text-muted-foreground mb-1">Model Type</p>
//                       <p className="text-sm font-semibold">ECAPA-TDNN</p>
//                     </div>
//                     <div className="bg-muted/50 rounded-lg p-4">
//                       <p className="text-xs text-muted-foreground mb-1">Vector Size</p>
//                       <p className="text-sm font-semibold">192 dimensions</p>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </Card>
          
//           {/* Next Button */}
//           {stage === 'complete' && (
//             <div className="flex justify-end animate-slide-up">
//               <Button
//                 size="lg"
//                 onClick={handleNext}
//                 className="btn-accent group"
//               >
//                 Next: Separate Noisy Audio
//                 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </Button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const Embedding = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState("idle"); // idle, processing, complete
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sample = localStorage.getItem("cleanVoiceSample");
    if (!sample) {
      toast.error("No voice sample found. Please complete step 1 first.");
      navigate("/clean-voice");
      return;
    }

    setMessage('Ready. Click "Create Embedding" to start.');
  }, [navigate]);

  const startProcessing = () => {
    setStage("processing");
    setProgress(0);
    setMessage("Starting embedding generation...");

    const stages = [
      { progress: 20, message: "Processing clean voice...", delay: 800 },
      { progress: 50, message: "Extracting ECAPA-TDNN features...", delay: 1200 },
      { progress: 80, message: "Creating your voice embedding...", delay: 1000 },
      { progress: 100, message: "Voice-print successfully created!", delay: 800 }
    ];

    let currentDelay = 0;
    stages.forEach((s) => {
      currentDelay += s.delay;
      setTimeout(() => {
        setProgress(s.progress);
        setMessage(s.message);

        if (s.progress === 100) {
          setTimeout(() => {
            setStage("complete");

            localStorage.setItem(
              "voiceEmbedding",
              JSON.stringify({
                timestamp: new Date().toISOString(),
                status: "created",
              })
            );
          }, 500);
        }
      }, currentDelay);
    });
  };

  const handleNext = () => {
    navigate("/process");
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Step 2 of 3
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Creating Your{" "}
              <span className="gradient-text">Voice-Print</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Our AI is analyzing your voice characteristics to create a unique embedding
            </p>
          </div>

          {/* Processing Card */}
          <Card className="card-elevated p-8 sm:p-12 mb-6 animate-slide-up">
            <div className="flex flex-col items-center">

              {/* Icon */}
              <div className="relative mb-8">
                {stage === "processing" && (
                  <>
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse-slow" />
                    <Brain className="w-24 h-24 text-primary relative z-10 animate-pulse" />
                  </>
                )}

                {stage === "complete" && (
                  <>
                    <div className="absolute inset-0 bg-accent/30 rounded-full blur-2xl" />
                    <CheckCircle className="w-24 h-24 text-accent relative z-10" />
                  </>
                )}

                {stage === "idle" && (
                  <Brain className="w-24 h-24 text-muted-foreground" />
                )}
              </div>

              {/* Message */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">
                  {stage === "complete"
                    ? "Success!"
                    : stage === "idle"
                    ? "Ready to Start"
                    : "Processing..."}
                </h3>
                <p className="text-lg text-muted-foreground">{message}</p>
              </div>

              {/* Start button */}
              {stage === "idle" && (
                <div className="mb-8">
                  <Button size="lg" onClick={startProcessing} className="btn-primary">
                    Create Embedding
                  </Button>
                </div>
              )}

              {/* Progress bar */}
              {stage === "processing" && (
                <div className="w-full max-w-md mb-8">
                  <Progress value={progress} className="h-3" />
                  <p className="text-center mt-2 text-sm text-muted-foreground">
                    {progress}% Complete
                  </p>
                </div>
              )}

              {/* Success details */}
              {stage === "complete" && (
                <div className="w-full max-w-md space-y-4">
                  <div className="bg-accent/10 border border-accent rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Embedding Status</span>
                      <CheckCircle className="w-4 h-4 text-accent" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Your voice-print has been successfully created and is ready for processing.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-xs text-muted-foreground mb-1">Model Type</p>
                      <p className="text-sm font-semibold">ECAPA-TDNN</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-xs text-muted-foreground mb-1">Vector Size</p>
                      <p className="text-sm font-semibold">192 dimensions</p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </Card>

          {/* Next Button */}
          {stage === "complete" && (
            <div className="flex justify-end animate-slide-up">
              <Button
                size="lg"
                onClick={handleNext}
                className="btn-accent group"
              >
                Next: Separate Noisy Audio
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
