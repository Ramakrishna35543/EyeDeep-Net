import React, { useState, useRef } from 'react';
import { Upload, Flame, Zap, AlertTriangle } from 'lucide-react';

export const HeatmapPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setShowHeatmap(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateHeatmap = () => {
    if (!image) return;
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowHeatmap(true);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Flame className="w-8 h-8 text-blue-600" />
          AI Attention Heatmap
        </h1>
        <p className="text-slate-500 mt-2">Visualize the regions the AI focuses on for diagnosis (Simulation)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-black rounded-2xl overflow-hidden shadow-xl border border-slate-800 relative min-h-[400px] flex items-center justify-center group">
            
            {!image ? (
               <div className="text-center p-10 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                 <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-700 transition-colors">
                   <Upload className="w-8 h-8 text-slate-400" />
                 </div>
                 <p className="text-slate-400 font-medium">Upload Image for Heatmap</p>
               </div>
            ) : (
              <div className="relative w-full h-full">
                 <img src={image} alt="Source" className="w-full h-full object-contain max-h-[600px]" />
                 
                 {/* Heatmap Overlay */}
                 {showHeatmap && (
                   <div 
                     className="absolute inset-0 opacity-60 mix-blend-color"
                     style={{
                        background: 'radial-gradient(circle at 40% 40%, red 0%, yellow 20%, transparent 60%)'
                     }}
                   ></div>
                 )}

                 {/* Processing Overlay */}
                 {isProcessing && (
                   <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10">
                      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                      <div className="text-blue-400 font-mono text-sm animate-pulse">
                        Initializing neural network...
                      </div>
                      <div className="w-64 h-2 bg-slate-800 rounded-full mt-6 overflow-hidden">
                        <div className="h-full bg-blue-500 animate-[width_2s_ease-in-out_infinite]" style={{ width: '0%' }}></div>
                      </div>
                   </div>
                 )}
              </div>
            )}
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="flex gap-4">
             {image && (
               <button 
                 onClick={() => fileInputRef.current?.click()}
                 className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors"
               >
                 Change Image
               </button>
             )}
             <button 
               onClick={generateHeatmap}
               disabled={!image || isProcessing}
               className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                 !image || isProcessing 
                 ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                 : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
               }`}
             >
               <Zap className="w-5 h-5" />
               Generate Heatmap
             </button>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <h3 className="font-bold text-slate-900 mb-4">How it works</h3>
             <p className="text-sm text-slate-600 leading-relaxed mb-4">
               Class Activation Maps (CAM) highlight the pixels that contributed most to the model's decision.
             </p>
             <div className="space-y-3">
               <div className="flex items-center gap-3 text-sm">
                 <div className="w-4 h-4 rounded-full bg-red-500"></div>
                 <span className="font-medium text-slate-700">High Attention (Pathology)</span>
               </div>
               <div className="flex items-center gap-3 text-sm">
                 <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                 <span className="font-medium text-slate-700">Medium Attention</span>
               </div>
               <div className="flex items-center gap-3 text-sm">
                 <div className="w-4 h-4 rounded-full bg-blue-900"></div>
                 <span className="font-medium text-slate-700">Low Attention (Healthy)</span>
               </div>
             </div>
           </div>

           <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
             <div className="flex items-start gap-3">
               <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0" />
               <div>
                 <h4 className="font-bold text-blue-900 text-sm">Clinical Note</h4>
                 <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                   Heatmaps are interpretability tools and should not be used as the sole basis for localization of lesions. Always correlate with clinical examination.
                 </p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
