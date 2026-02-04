import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProcessingPipeline } from "@/components/ProcessingPipeline";
import { Download, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export const ProcessAudio = () => {
  const navigate = useNavigate();

  const mixtureRef = useRef(null);
  const cleanedRef = useRef(null);

  const [stage, setStage] = useState("idle");
  const [processingStage, setProcessingStage] = useState(-1);

  const [mixtureUrl, setMixtureUrl] = useState(null);
  const [cleanedUrl, setCleanedUrl] = useState(null);

  const [outputAudio, setOutputAudio] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("voiceEmbedding")) {
      toast.error("Please complete Step 2 first.");
      navigate("/embedding");
    }
  }, [navigate]);

  // ------------------------------------------------------------------
  // CALL BACKEND
  // ------------------------------------------------------------------
  const startProcessing = async () => {
    try {
      setStage("processing");
      setProcessingStage(0);

      // Animate 5 stages
      const steps = [0, 1, 2, 3, 4];
      steps.forEach((s, i) => {
        setTimeout(() => setProcessingStage(s), i * 1200);
      });

      // Call backend
      const res = await fetch("http://localhost:8000/separate", {
        method: "POST",
      });

      const data = await res.json();

      const mixture = "http://localhost:8000" + data.mixture_url;
      const cleaned = "http://localhost:8000" + data.cleaned_url;

      setMixtureUrl(mixture);
      setCleanedUrl(cleaned);

      // File info for display
      setOutputAudio({
        name: "clean_target_voice.wav",
        timestamp: new Date().toISOString(),
      });

      // FINAL STEP → AUTO-PLAY CLEANED AUDIO
      
      // setTimeout(() => {
      //   setStage("complete");
      //   toast.success("Target speaker voice extracted!");

      //   if (cleanedRef.current) {
      //     cleanedRef.current.play(); // Safari will ignore autoplay but OK
      //   }
      // }, 5000);

      // FINAL STEP → AUTO-PLAY CLEANED AUDIO
setStage("complete");
toast.success("Target speaker voice extracted!");

if (cleanedRef.current) {
  cleanedRef.current.play();
}


    } catch (err) {
      console.error(err);
      toast.error("Processing failed.");
      setStage("idle");
    }
  };

  // ------------------------------------------------------------------
  // RESET
  // ------------------------------------------------------------------
  const handleRestart = () => {
    setStage("idle");
    setProcessingStage(-1);

    setMixtureUrl(null);
    setCleanedUrl(null);
    setOutputAudio(null);
  };

  // ------------------------------------------------------------------
  // UI
  // ------------------------------------------------------------------
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-4">
              Step 3 of 3
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Processing <span className="gradient-text">Noisy Audio</span>
            </h1>
            <p className="text-muted-foreground">
              Extracting target speaker using AI...
            </p>
          </div>

          {/* IDLE */}
          {stage === "idle" && (
            <div className="flex justify-center">
              <Button size="lg" className="btn-accent px-12" onClick={startProcessing}>
                Start Processing
              </Button>
            </div>
          )}

          {/* PROCESSING ANIMATION */}
          {stage === "processing" && (
            <Card className="card-elevated p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-center mb-8">
                Separating Target Speaker…
              </h2>
              <ProcessingPipeline currentStage={processingStage} />
            </Card>
          )}

          {/* FINAL RESULT */}
          {stage === "complete" && outputAudio && (
            <Card className="card-elevated p-8 animate-fade-in">

              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Processing Complete!</h2>
                <p className="text-muted-foreground">
                  Compare the mixture and the extracted clean voice.
                </p>
              </div>

              {/* ---- AUDIO PLAYERS ---- */}
              <div className="space-y-8">

                {/* MIXTURE AUDIO */}
                <div>
                  <h3 className="text-xl font-semibold mb-2">🎤 Mixture (Original Audio)</h3>
                  <audio controls ref={mixtureRef} src={mixtureUrl} className="w-full" />
                </div>

                {/* CLEANED AUDIO */}
                <div>
                  <h3 className="text-xl font-semibold mb-2">🔊 Clean Target Speaker</h3>
                  <audio controls ref={cleanedRef} src={cleanedUrl} className="w-full" />
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex gap-3">
                <Button
                  size="lg"
                  className="flex-1 btn-accent"
                  onClick={() => {
                    const a = document.createElement("a");
                    a.href = cleanedUrl;
                    a.download = "clean_target_voice.wav";
                    a.click();
                  }}
                >
                  <Download className="mr-2 w-5 h-5" /> Download Clean Audio
                </Button>

                <Button size="lg" variant="outline" onClick={handleRestart}>
                  <RotateCcw className="mr-2 w-5 h-5" /> Process Again
                </Button>
              </div>

            </Card>
          )}

        </div>
      </div>
    </div>
  );
};



// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { ProcessingPipeline } from "@/components/ProcessingPipeline";
// import { Play, Download, RotateCcw } from "lucide-react";
// import { toast } from "sonner";

// export const ProcessAudio = () => {
//   const navigate = useNavigate();
//   const audioRef = useRef(null);

//   const [stage, setStage] = useState("idle");
//   const [processingStage, setProcessingStage] = useState(-1);
//   const [audioUrl, setAudioUrl] = useState(null);
//   const [outputAudio, setOutputAudio] = useState(null);

//   useEffect(() => {
//     if (!localStorage.getItem("voiceEmbedding")) {
//       toast.error("Please complete Step 2 first.");
//       navigate("/embedding");
//     }
//   }, [navigate]);

//   // ----------------------------------------------------
//   // CALL BACKEND TO RUN THE FULL PIPELINE
//   // ----------------------------------------------------
//   const startProcessing = async () => {
//     try {
//       setStage("processing");
//       setProcessingStage(0);

//       // Show pipeline animation first
//       const steps = [0, 1, 2, 3, 4];
//       steps.forEach((s, i) => {
//         setTimeout(() => setProcessingStage(s), i * 1200);
//       });

//       // Backend call now
//       const res = await fetch("http://localhost:8000/separate", {
//         method: "POST",
//       });

//       const blob = await res.blob();
//       const url = URL.createObjectURL(blob);
//       setAudioUrl(url);

//       setOutputAudio({
//         name: "clean_target_voice.wav",
//         size: (blob.size / 1024 / 1024).toFixed(2) + " MB",
//         timestamp: new Date().toISOString(),
//       });

//       // FINAL STEP → auto-play
//       setTimeout(() => {
//         setStage("complete");
//         toast.success("Target speaker voice extracted!");

//         // AUTO-PLAY
//         if (audioRef.current) audioRef.current.play();

//       }, 5000);

//     } catch (err) {
//       toast.error("Processing failed.");
//       setStage("idle");
//     }
//   };

//   // ----------------------------------------------------
//   // RESET
//   // ----------------------------------------------------
//   const handleRestart = () => {
//     setStage("idle");
//     setProcessingStage(-1);
//     setAudioUrl(null);
//     setOutputAudio(null);
//   };

//   return (
//     <div className="min-h-screen pt-16 bg-gradient-to-br from-background to-muted/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="max-w-4xl mx-auto">

//           {/* Header */}
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-4">
//               Step 3 of 3
//             </div>
//             <h1 className="text-4xl font-bold mb-4">
//               Processing <span className="gradient-text">Noisy Audio</span>
//             </h1>
//             <p className="text-muted-foreground">
//               Extracting target speaker using AI...
//             </p>
//           </div>

//           {/* ---- Idle ---- */}
//           {stage === "idle" && (
//             <div className="flex justify-center">
//               <Button size="lg" className="btn-accent px-12" onClick={startProcessing}>
//                 Start Processing
//               </Button>
//             </div>
//           )}

//           {/* ---- Animating ---- */}
//           {stage === "processing" && (
//             <Card className="card-elevated p-8 animate-fade-in">
//               <h2 className="text-2xl font-bold text-center mb-8">
//                 Separating Target Speaker…
//               </h2>
//               <ProcessingPipeline currentStage={processingStage} />
//             </Card>
//           )}

//           {/* ---- Completed ---- */}
//           {stage === "complete" && outputAudio && (
//             <Card className="card-elevated p-8 animate-fade-in">
//               <div className="text-center mb-6">
//                 <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-4">
//                   <Play className="w-10 h-10 text-accent" />
//                 </div>

//                 <h2 className="text-3xl font-bold mb-2">Processing Complete!</h2>
//                 <p className="text-muted-foreground">Your clean target speaker voice is ready.</p>

//                 {/* AUTO-PLAYING audio */}
//                 <audio controls ref={audioRef} src={audioUrl} className="w-full mt-4" />
//               </div>

//               <div className="max-w-md mx-auto space-y-4">

//                 <div className="bg-accent/10 border border-accent rounded-lg p-4">
//                   <p className="font-medium">{outputAudio.name}</p>
//                   <p className="text-sm text-muted-foreground">
//                     Size: {outputAudio.size}
//                   </p>
//                 </div>

//                 <div className="flex gap-3">
//                   <Button
//                     size="lg"
//                     className="flex-1 btn-accent"
//                     onClick={() => {
//                       const a = document.createElement("a");
//                       a.href = audioUrl;
//                       a.download = "clean_target_voice.wav";
//                       a.click();
//                     }}
//                   >
//                     <Download className="mr-2 w-5 h-5" /> Download Output
//                   </Button>

//                   <Button size="lg" variant="outline" onClick={handleRestart}>
//                     <RotateCcw className="mr-2 w-5 h-5" /> Process Again
//                   </Button>
//                 </div>
//               </div>
//             </Card>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// };

