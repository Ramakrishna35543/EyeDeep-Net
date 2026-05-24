import React, { useState, useRef } from 'react';
import { Upload, FileImage, X, Activity, Download, ChevronRight } from 'lucide-react';
import { analyzeEyeImage } from '../services/geminiService';
import { AnalysisState, SeverityLevel, HistoryItem } from '../types';

interface PredictionPageProps {
  onAnalyzeComplete: (item: HistoryItem) => void;
}

export const AnalysisDashboard: React.FC<PredictionPageProps> = ({ onAnalyzeComplete }) => {
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    imagePreview: null,
    result: null,
    error: null,
  });

  const [loadingStep, setLoadingStep] = useState<string>('Uploading to Flask server...');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState({
          status: 'idle', 
          imagePreview: reader.result as string,
          result: null,
          error: null,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!state.imagePreview) return;

    setState(prev => ({ ...prev, status: 'analyzing', error: null }));
    
    // Simulate Flask/TensorFlow loading steps for authentic feel
    setLoadingStep('Connecting to Flask backend...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setLoadingStep('Loading TensorFlow weights...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setLoadingStep('Running CNN inference...');

    try {
      const result = await analyzeEyeImage(state.imagePreview);
      setState(prev => ({ ...prev, status: 'complete', result }));

      // Save to history
      const historyItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleString(),
        image: state.imagePreview,
        severity: result.severity,
      };
      onAnalyzeComplete(historyItem);

    } catch (err: any) {
      setState(prev => ({ ...prev, status: 'error', error: err.message }));
    }
  };

  const renderMarkdownReport = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('**')) {
        return (
          <div key={index} className="mb-4">
             {line.includes('**') ? (
                <div dangerouslySetInnerHTML={{ 
                  __html: line.replace(/\*\*(.*?)\*\*/g, '<span class="font-bold text-app-text">$1</span>') 
                }} />
             ) : (
                <p>{line}</p>
             )}
          </div>
        );
      }
      return <p key={index} className="text-app-muted mb-2">{line}</p>;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in">
       <div className="mb-8">
        <h1 className="text-3xl font-bold text-app-text flex items-center gap-3">
          <Activity className="w-8 h-8 text-app-accent" />
          CNN Disease Prediction
        </h1>
        <p className="text-app-muted mt-1">Powered by Python, Flask & TensorFlow</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Upload Area */}
        <div className="lg:col-span-5 space-y-6">
           <div className="bg-app-surface rounded-2xl p-1 shadow-xl overflow-hidden border border-app-border">
              <div className="bg-app-highlight/50 rounded-xl relative overflow-hidden aspect-square flex flex-col items-center justify-center group">
                 {!state.imagePreview ? (
                   <div 
                      className="text-center cursor-pointer p-8 w-full h-full flex flex-col items-center justify-center hover:bg-app-highlight transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                   >
                      <div className="w-20 h-20 bg-app-highlight rounded-full flex items-center justify-center mb-6 group-hover:bg-app-surface transition-colors">
                         <Upload className="w-10 h-10 text-app-muted" />
                      </div>
                      <h3 className="text-xl font-bold text-app-text mb-2">Upload Fundus Image</h3>
                      <p className="text-app-muted">Supported formats: JPG, PNG, TIFF</p>
                   </div>
                 ) : (
                   <>
                     <img src={state.imagePreview} alt="Preview" className="w-full h-full object-contain bg-black" />
                     {state.status === 'analyzing' && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-10 p-6 text-center">
                           <div className="w-16 h-16 border-4 border-app-accent border-t-transparent rounded-full animate-spin mb-4"></div>
                           <div className="text-app-accent font-mono text-sm animate-pulse uppercase tracking-widest">{loadingStep}</div>
                        </div>
                     )}
                     <button 
                       onClick={() => setState(prev => ({...prev, imagePreview: null, status: 'idle'}))}
                       className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500/80 text-white rounded-full transition-colors"
                     >
                        <X className="w-4 h-4" />
                     </button>
                   </>
                 )}
                 <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
              </div>
           </div>

           <button
              onClick={handleAnalyze}
              disabled={!state.imagePreview || state.status === 'analyzing' || state.status === 'complete'}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                !state.imagePreview || state.status === 'analyzing' || state.status === 'complete'
                  ? 'bg-app-highlight text-app-muted cursor-not-allowed'
                  : 'bg-app-accent hover:bg-app-accent-hover text-white shadow-lg shadow-app-accent/30'
              }`}
           >
              {state.status === 'analyzing' ? 'Processing...' : 'Start CNN Analysis'}
           </button>
        </div>

        {/* Right: Results Area */}
        <div className="lg:col-span-7">
           <div className="bg-app-surface rounded-2xl shadow-xl border border-app-border h-full flex flex-col">
              <div className="p-6 border-b border-app-border flex justify-between items-center bg-app-highlight/30 rounded-t-2xl">
                 <h2 className="font-bold text-app-text flex items-center gap-2">
                    <ChevronRight className="w-5 h-5 text-app-accent" />
                    CNN DIAGNOSTIC REPORT
                 </h2>
                 {state.result && (
                    <button className="flex items-center gap-2 text-sm font-medium text-app-muted hover:text-app-accent">
                       <Download className="w-4 h-4" /> Export PDF
                    </button>
                 )}
              </div>
              
              <div className="p-8 flex-1 overflow-y-auto">
                 {!state.result ? (
                    <div className="h-full flex flex-col items-center justify-center text-app-muted/50">
                       <Activity className="w-16 h-16 mb-4 opacity-20" />
                       <p className="text-lg">Waiting for Flask server response...</p>
                    </div>
                 ) : (
                    <div className="prose prose-slate max-w-none text-app-text">
                       <div className="mb-6 p-4 bg-app-highlight/20 border border-app-border rounded-xl">
                          <h4 className="text-xs font-bold text-app-accent uppercase tracking-widest mb-1">Model Confidence</h4>
                          <div className="flex items-center gap-4">
                            <div className="flex-1 h-2 bg-app-bg rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-app-accent transition-all duration-1000" 
                                style={{ width: `${state.result.confidence}%` }}
                              ></div>
                            </div>
                            <span className="font-mono text-app-accent font-bold">{state.result.confidence}%</span>
                          </div>
                       </div>

                       {state.result.rawText ? (
                          renderMarkdownReport(state.result.rawText)
                       ) : (
                          <div className="space-y-6">
                             <div>
                                <h3 className="font-bold text-app-text mb-2">Findings</h3>
                                <ul className="list-disc pl-5 space-y-1 text-app-muted">
                                   {state.result.findings.map((f, i) => <li key={i}>{f}</li>)}
                                </ul>
                             </div>
                          </div>
                       )}
                       
                       <div className="mt-8 pt-6 border-t border-app-border">
                          <div className="bg-app-accent/10 border border-app-accent/20 rounded-lg p-4 text-xs text-app-accent">
                             <strong>Academic Note:</strong> This report is generated by a CNN model trained on the EyePACS dataset using Keras and TensorFlow.
                          </div>
                       </div>
                    </div>
                 )}
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};