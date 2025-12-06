// import React, { useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { ProcessingPipeline } from '@/components/ProcessingPipeline';
// import { Upload, Mic, MicOff, Play, Download, RotateCcw } from 'lucide-react';
// import { toast } from 'sonner';

// export const ProcessAudio = () => {
//   const navigate = useNavigate();
//   const [isRecording, setIsRecording] = useState(false);
//   const [audioFile, setAudioFile] = useState(null);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [processingStage, setProcessingStage] = useState(-1);
//   const [isComplete, setIsComplete] = useState(false);
//   const [outputAudio, setOutputAudio] = useState(null);
//   const fileInputRef = useRef(null);
  
//   React.useEffect(() => {
//     // Check if embedding exists
//     const embedding = localStorage.getItem('voiceEmbedding');
//     if (!embedding) {
//       toast.error('No voice embedding found. Please complete step 2 first.');
//       navigate('/embedding');
//     }
//   }, [navigate]);
  
//   const handleFileUpload = (event) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const validTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3'];
//       if (!validTypes.includes(file.type)) {
//         toast.error('Please upload a valid audio file (.wav or .mp3)');
//         return;
//       }
//       setAudioFile(file);
//       toast.success(`File uploaded: ${file.name}`);
//     }
//   };
  
//   const startRecording = () => {
//     setIsRecording(true);
//     toast.success('Recording started');
//   };
  
//   const stopRecording = () => {
//     setIsRecording(false);
//     setAudioFile({
//       name: 'Recorded Noisy Audio',
//       type: 'recorded',
//       timestamp: new Date().toISOString()
//     });
//     toast.success('Recording completed');
//   };
  
//   const startProcessing = () => {
//     if (!audioFile) {
//       toast.error('Please upload or record audio first');
//       return;
//     }
    
//     setIsProcessing(true);
//     setProcessingStage(0);
    
//     // Simulate processing pipeline
//     const stages = [0, 1, 2, 3, 4];
//     let delay = 0;
    
//     stages.forEach((stage, index) => {
//       delay += 1500;
//       setTimeout(() => {
//         setProcessingStage(stage);
        
//         if (index === stages.length - 1) {
//           setTimeout(() => {
//             setIsProcessing(false);
//             setIsComplete(true);
//             // TODO: POST /api/separate_audio
//             // TODO: GET /api/clean_output
//             setOutputAudio({
//               name: 'extracted_voice_output.wav',
//               size: '2.4 MB',
//               timestamp: new Date().toISOString()
//             });
//             toast.success('Processing complete! Your clean voice has been extracted.');
//           }, 1000);
//         }
//       }, delay);
//     });
//   };
  
//   const handleRestart = () => {
//     setAudioFile(null);
//     setIsProcessing(false);
//     setProcessingStage(-1);
//     setIsComplete(false);
//     setOutputAudio(null);
//   };
  
//   const handleDownload = () => {
//     toast.success('Download started (mock)');
//     // In real implementation: download the output audio file
//   };
  
//   return (
//     <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="max-w-5xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-12 animate-fade-in">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
//               Step 3 of 3
//             </div>
//             <h1 className="text-4xl sm:text-5xl font-bold mb-4">
//               Provide Noisy{' '}
//               <span className="gradient-text">Audio</span>
//             </h1>
//             <p className="text-lg text-muted-foreground">
//               Upload or record audio that contains multiple speakers and noise
//             </p>
//           </div>
          
//           {!isProcessing && !isComplete && (
//             <>
//               {/* Upload/Record Card */}
//               <Card className="card-elevated p-8 mb-6 animate-slide-up">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   {/* Upload */}
//                   <div>
//                     <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
//                       <Upload className="w-5 h-5 text-primary" />
//                       Upload Audio File
//                     </h3>
                    
//                     <input
//                       ref={fileInputRef}
//                       type="file"
//                       accept=".wav,.mp3,audio/wav,audio/mpeg"
//                       onChange={handleFileUpload}
//                       className="hidden"
//                     />
                    
//                     <Button
//                       variant="outline"
//                       size="lg"
//                       onClick={() => fileInputRef.current?.click()}
//                       className="w-full h-40 border-2 border-dashed hover:border-primary hover:bg-primary/5"
//                     >
//                       <div className="flex flex-col items-center gap-2">
//                         <Upload className="w-8 h-8 text-muted-foreground" />
//                         <p className="text-sm text-muted-foreground">Click to upload</p>
//                         <p className="text-xs text-muted-foreground">WAV or MP3</p>
//                       </div>
//                     </Button>
//                   </div>
                  
//                   {/* Record */}
//                   <div>
//                     <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
//                       <Mic className="w-5 h-5 text-secondary" />
//                       Record Audio
//                     </h3>
                    
//                     <div className="border-2 border-dashed rounded-lg h-40 flex flex-col items-center justify-center gap-4">
//                       <Button
//                         size="lg"
//                         onClick={isRecording ? stopRecording : startRecording}
//                         className={`rounded-full w-16 h-16 p-0 ${
//                           isRecording
//                             ? 'bg-destructive hover:bg-destructive/90'
//                             : 'btn-primary'
//                         }`}
//                       >
//                         {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
//                       </Button>
//                       <p className="text-sm text-muted-foreground">
//                         {isRecording ? 'Recording...' : 'Click to record'}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
                
//                 {audioFile && (
//                   <div className="mt-6 p-4 bg-accent/10 border border-accent rounded-lg">
//                     <p className="font-medium">
//                       {audioFile.name || 'Audio file selected'}
//                     </p>
//                     {audioFile.size && (
//                       <p className="text-sm text-muted-foreground">Size: {(audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
//                     )}
//                   </div>
//                 )}
//               </Card>
              
//               {/* Start Button */}
//               <div className="flex justify-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
//                 <Button
//                   size="lg"
//                   onClick={startProcessing}
//                   disabled={!audioFile}
//                   className="btn-accent px-12"
//                 >
//                   Start Processing
//                 </Button>
//               </div>
//             </>
//           )}
          
//           {/* Processing Pipeline */}
//           {isProcessing && (
//             <Card className="card-elevated p-8 mb-6 animate-fade-in">
//               <h2 className="text-2xl font-bold text-center mb-8">Processing Your Audio</h2>
//               <ProcessingPipeline currentStage={processingStage} />
//             </Card>
//           )}
          
//           {/* Output */}
//           {isComplete && outputAudio && (
//             <div className="animate-fade-in">
//               <Card className="card-elevated p-8 mb-6">
//                 <div className="text-center mb-6">
//                   <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-4">
//                     <Play className="w-10 h-10 text-accent" />
//                   </div>
//                   <h2 className="text-3xl font-bold mb-2">Processing Complete!</h2>
//                   <p className="text-muted-foreground">Your clean voice has been successfully extracted</p>
//                 </div>
                
//                 <div className="max-w-md mx-auto space-y-4">
//                   {/* Output file info */}
//                   <div className="bg-accent/10 border border-accent rounded-lg p-4">
//                     <p className="font-medium mb-1">{outputAudio.name}</p>
//                     <p className="text-sm text-muted-foreground">Size: {outputAudio.size}</p>
//                   </div>
                  
//                   {/* Audio player (mock) */}
//                   <div className="bg-muted/50 rounded-lg p-4">
//                     <div className="flex items-center gap-3 mb-2">
//                       <Button size="sm" className="rounded-full w-10 h-10 p-0 btn-primary">
//                         <Play className="w-4 h-4" />
//                       </Button>
//                       <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
//                         <div className="h-full w-0 bg-primary" />
//                       </div>
//                       <span className="text-sm text-muted-foreground">0:00</span>
//                     </div>
//                   </div>
                  
//                   {/* Action buttons */}
//                   <div className="flex gap-3">
//                     <Button
//                       size="lg"
//                       onClick={handleDownload}
//                       className="flex-1 btn-accent"
//                     >
//                       <Download className="mr-2 w-5 h-5" />
//                       Download Output
//                     </Button>
//                     <Button
//                       size="lg"
//                       variant="outline"
//                       onClick={handleRestart}
//                     >
//                       <RotateCcw className="mr-2 w-5 h-5" />
//                       Process New Audio
//                     </Button>
//                   </div>
//                 </div>
//               </Card>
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
import { ProcessingPipeline } from "@/components/ProcessingPipeline";
import { Play, Download, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export const ProcessAudio = () => {
  const navigate = useNavigate();

  // idle → processing → complete
  const [stage, setStage] = useState("idle");
  const [processingStage, setProcessingStage] = useState(-1);
  const [outputAudio, setOutputAudio] = useState(null);

  useEffect(() => {
    const embedding = localStorage.getItem("voiceEmbedding");
    if (!embedding) {
      toast.error("No voice embedding found. Please complete step 2 first.");
      navigate("/embedding");
    }
  }, [navigate]);

  // -----------------------------------------------------
  // 1) User clicks Start → Show pipeline immediately
  // -----------------------------------------------------
  const startProcessing = () => {
    setStage("processing");
    setProcessingStage(0);

    const steps = [0, 1, 2, 3, 4]; // matches your pipeline
    let delay = 0;

    steps.forEach((s, index) => {
      delay += 1500;

      setTimeout(() => {
        setProcessingStage(s);

        // last stage → finish
        if (index === steps.length - 1) {
          setTimeout(() => {
            finishProcessing();
          }, 700);
        }
      }, delay);
    });
  };

  // -----------------------------------------------------
  // 2) Backend ready → show target speaker voice output
  // -----------------------------------------------------
  const finishProcessing = () => {
    setStage("complete");

    // mock clean audio output
    setOutputAudio({
      name: "clean_target_voice.wav",
      size: "2.4 MB",
      timestamp: new Date().toISOString(),
    });

    toast.success("Clean target speaker voice extracted!");
  };

  // -----------------------------------------------------
  // Restart
  // -----------------------------------------------------
  const handleRestart = () => {
    setStage("idle");
    setProcessingStage(-1);
    setOutputAudio(null);
  };

  // -----------------------------------------------------
  // UI
  // -----------------------------------------------------
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Step 3 of 3
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Processing <span className="gradient-text">Noisy Audio</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your target speaker will be extracted using AI
            </p>
          </div>

          {/* IDLE → Show Start Button */}
          {stage === "idle" && (
            <div className="flex justify-center animate-slide-up">
              <Button size="lg" className="btn-accent px-12" onClick={startProcessing}>
                Start Processing
              </Button>
            </div>
          )}

          {/* PROCESSING → Show pipeline immediately */}
          {stage === "processing" && (
            <Card className="card-elevated p-8 mb-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-center mb-8">
                Separating Target Speaker…
              </h2>
              <ProcessingPipeline currentStage={processingStage} />
            </Card>
          )}

          {/* COMPLETE → Show output */}
          {stage === "complete" && outputAudio && (
            <Card className="card-elevated p-8 animate-fade-in">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-4">
                  <Play className="w-10 h-10 text-accent" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Processing Complete!</h2>
                <p className="text-muted-foreground">
                  Your clean target speaker voice is ready.
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                {/* File Info */}
                <div className="bg-accent/10 border border-accent rounded-lg p-4">
                  <p className="font-medium mb-1">{outputAudio.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Size: {outputAudio.size}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button size="lg" className="flex-1 btn-accent">
                    <Download className="mr-2 w-5 h-5" />
                    Download Output
                  </Button>
                  <Button size="lg" variant="outline" onClick={handleRestart}>
                    <RotateCcw className="mr-2 w-5 h-5" />
                    Process Again
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
