import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WaveformVisualizer } from '@/components/WaveformVisualizer';
import {  Mic, MicOff, ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';

export const CleanVoice = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  // const fileInputRef = useRef(null);

  // ----------------------------------------------------
  // START CLEAN VOICE RECORDING USING BACKEND
  // ----------------------------------------------------
  const startRecording = async () => {
    try {
      setIsRecording(true);
      toast.info("Recording clean voice...");

      const res = await fetch("http://localhost:8000/record-enroll", {
        method: "POST",
      });

      if (!res.ok) {
        throw new Error("Recording failed");
      }

      toast.success("Clean voice recorded!");

      setRecordedAudio({
        name: "enroll.wav",
        duration: 5,
        timestamp: new Date().toISOString(),
      });

    } catch (err) {
      toast.error("Failed to record");
    } finally {
      setIsRecording(false);
    }
  };

  // ----------------------------------------------------
  // NEXT STEP: MOVE TO EMBEDDING PAGE
  // ----------------------------------------------------
  const handleNext = () => {
    if (!recordedAudio) {
      toast.error("Please record your voice first");
      return;
    }

    localStorage.setItem(
      "cleanVoiceSample",
      JSON.stringify({ status: "recorded" })
    );

    navigate("/embedding");
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">

          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Step 1 of 3
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Provide Clean Voice <span className="gradient-text">Sample</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Record 5 seconds of clean voice. This will be used to generate your voice embedding.
            </p>
          </div>

          <Card className="card-elevated p-8 mb-6 animate-slide-up">

            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary" />
              Record Voice Sample
            </h3>

            <div className="bg-muted/50 rounded-xl p-6 mb-4">
              <WaveformVisualizer isRecording={isRecording} />

              {isRecording && (
                <div className="text-center mt-4">
                  <p className="text-xl font-bold text-primary">
                    Recording 5 seconds…
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={startRecording}
                disabled={isRecording}
                className={`rounded-full w-16 h-16 p-0 ${isRecording ? "bg-destructive" : "btn-primary"}`}
              >
                {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </Button>
            </div>

            {recordedAudio && (
              <div className="mt-4 p-4 bg-accent/10 border border-accent rounded-lg flex items-center gap-3">
                <Check className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium">enroll.wav</p>
                  <p className="text-sm text-muted-foreground">Duration: 5 seconds</p>
                </div>
              </div>
            )}
          </Card>

          <div className="flex justify-end">
            <Button size="lg" onClick={handleNext} disabled={!recordedAudio} className="btn-accent">
              Next: Generate Voice Embedding
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};


// import React, { useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { WaveformVisualizer } from '@/components/WaveformVisualizer';
// import { Upload, Mic, MicOff, ArrowRight, Check } from 'lucide-react';
// import { toast } from 'sonner';

// export const CleanVoice = () => {
//   const navigate = useNavigate();
//   const [isRecording, setIsRecording] = useState(false);
//   const [recordedAudio, setRecordedAudio] = useState(null);
//   const [uploadedFile, setUploadedFile] = useState(null);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const fileInputRef = useRef(null);
//   const timerRef = useRef(null);
  
//   const startRecording = () => {
//     setIsRecording(true);
//     setRecordingTime(0);
    
//     // Simulate recording timer
//     timerRef.current = setInterval(() => {
//       setRecordingTime(prev => {
//         if (prev >= 5) {
//           stopRecording();
//           return 5;
//         }
//         return prev + 0.1;
//       });
//     }, 100);
    
//     toast.success('Recording started');
//   };
  
//   const stopRecording = () => {
//     setIsRecording(false);
//     if (timerRef.current) {
//       clearInterval(timerRef.current);
//     }
    
//     // Simulate recorded audio
//     setRecordedAudio({
//       name: 'Recorded Voice Sample',
//       duration: recordingTime.toFixed(1),
//       timestamp: new Date().toISOString()
//     });
    
//     toast.success('Recording completed');
//   };
  
//   const handleFileUpload = (event) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       // Validate file type
//       const validTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3'];
//       if (!validTypes.includes(file.type)) {
//         toast.error('Please upload a valid audio file (.wav or .mp3)');
//         return;
//       }
      
//       setUploadedFile(file);
//       setRecordedAudio(null);
//       toast.success(`File uploaded: ${file.name}`);
//     }
//   };
  
//   const handleNext = () => {
//     if (!recordedAudio && !uploadedFile) {
//       toast.error('Please record or upload a voice sample first');
//       return;
//     }
    
//     // Store the audio data in localStorage for demo purposes
//     // TODO: POST /api/enroll_voice
//     localStorage.setItem('cleanVoiceSample', JSON.stringify({
//       type: recordedAudio ? 'recorded' : 'uploaded',
//       data: recordedAudio || { name: uploadedFile.name, size: uploadedFile.size }
//     }));
    
//     toast.success('Voice sample saved!');
//     navigate('/embedding');
//   };
  
//   return (
//     <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="max-w-3xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-12 animate-fade-in">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
//               Step 1 of 3
//             </div>
//             <h1 className="text-4xl sm:text-5xl font-bold mb-4">
//               Provide Clean Voice{' '}
//               <span className="gradient-text">Sample</span>
//             </h1>
//             <p className="text-lg text-muted-foreground">
//               Upload or record 5 seconds of your clean voice. This will generate your voice-print embedding.
//             </p>
//           </div>
          
//           {/* Main Card */}
//           <Card className="card-elevated p-8 mb-6 animate-slide-up">
//             {/* Recording Section */}
//             <div className="mb-8">
//               <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                 <Mic className="w-5 h-5 text-primary" />
//                 Record Voice Sample
//               </h3>
              
//               <div className="bg-muted/50 rounded-xl p-6 mb-4">
//                 <WaveformVisualizer isRecording={isRecording} />
                
//                 {isRecording && (
//                   <div className="text-center mt-4">
//                     <p className="text-2xl font-bold text-primary">
//                       {recordingTime.toFixed(1)}s / 5.0s
//                     </p>
//                   </div>
//                 )}
//               </div>
              
//               <div className="flex justify-center">
//                 <Button
//                   size="lg"
//                   onClick={isRecording ? stopRecording : startRecording}
//                   className={`
//                     rounded-full w-16 h-16 p-0
//                     ${
//                       isRecording
//                         ? 'bg-destructive hover:bg-destructive/90'
//                         : 'btn-primary'
//                     }
//                   `}
//                 >
//                   {isRecording ? (
//                     <MicOff className="w-6 h-6" />
//                   ) : (
//                     <Mic className="w-6 h-6" />
//                   )}
//                 </Button>
//               </div>
              
//               {recordedAudio && (
//                 <div className="mt-4 p-4 bg-accent/10 border border-accent rounded-lg flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <Check className="w-5 h-5 text-accent" />
//                     <div>
//                       <p className="font-medium">{recordedAudio.name}</p>
//                       <p className="text-sm text-muted-foreground">
//                         Duration: {recordedAudio.duration}s
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
            
//             {/* Divider */}
//             <div className="relative my-8">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="bg-card px-4 text-muted-foreground">OR</span>
//               </div>
//             </div>
            
//             {/* Upload Section */}
//             <div>
//               <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                 <Upload className="w-5 h-5 text-secondary" />
//                 Upload Audio File
//               </h3>
              
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept=".wav,.mp3,audio/wav,audio/mpeg"
//                 onChange={handleFileUpload}
//                 className="hidden"
//               />
              
//               <Button
//                 variant="outline"
//                 size="lg"
//                 onClick={() => fileInputRef.current?.click()}
//                 className="w-full h-32 border-2 border-dashed hover:border-primary hover:bg-primary/5 transition-all"
//               >
//                 <div className="flex flex-col items-center gap-2">
//                   <Upload className="w-8 h-8 text-muted-foreground" />
//                   <p className="text-sm text-muted-foreground">
//                     Click to upload or drag and drop
//                   </p>
//                   <p className="text-xs text-muted-foreground">
//                     WAV or MP3 (MAX. 10MB)
//                   </p>
//                 </div>
//               </Button>
              
//               {uploadedFile && (
//                 <div className="mt-4 p-4 bg-secondary/10 border border-secondary rounded-lg flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <Check className="w-5 h-5 text-secondary" />
//                     <div>
//                       <p className="font-medium">{uploadedFile.name}</p>
//                       <p className="text-sm text-muted-foreground">
//                         Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </Card>
          
//           {/* Next Button */}
//           <div className="flex justify-end animate-slide-up" style={{ animationDelay: '0.1s' }}>
//             <Button
//               size="lg"
//               onClick={handleNext}
//               disabled={!recordedAudio && !uploadedFile}
//               className="btn-accent group"
//             >
//               Next: Generate Voice Embedding
//               <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };


