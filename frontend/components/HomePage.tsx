import React from 'react';
import { ArrowRight, Activity, ScanEye } from 'lucide-react';
import { PageType } from '../types';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-full flex flex-col bg-app-bg text-app-text overflow-hidden relative transition-colors duration-300">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-app-accent/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center p-6 lg:p-12 max-w-5xl mx-auto w-full min-h-[80vh]">
        
        {/* Main Content - Centered & Full Focus */}
        <div className="w-full flex flex-col items-center text-center space-y-10 z-10">
           
           <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-app-surface/80 border border-app-border text-sm font-bold text-app-accent uppercase tracking-wider backdrop-blur-sm animate-fade-in shadow-lg">
              <Activity className="w-4 h-4" /> AI-Powered Retinal Analytics
           </div>
           
           <div className="animate-fade-in-up w-full">
             <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-app-accent to-blue-600 mb-6 drop-shadow-sm">
               DeepDiabetic
             </h1>
             <h2 className="hero-subtitle text-2xl sm:text-3xl md:text-4xl font-bold text-app-text/90 leading-snug max-w-4xl mx-auto">
               Eye Disease Identification using Deep Neural Networks
             </h2>
           </div>

           <p className="text-lg sm:text-xl md:text-2xl text-app-muted max-w-3xl leading-relaxed mx-auto animate-fade-in-up delay-100">
              Transforming ophthalmology with precision deep learning. Our system detects diabetic retinopathy instantly, grading severity with clinical accuracy to protect vision for millions.
           </p>

           <div className="flex flex-col sm:flex-row gap-6 justify-center w-full animate-fade-in-up delay-200 pt-4">
              <button 
                 onClick={() => onNavigate('prediction')}
                 className="px-10 py-5 bg-app-accent text-white rounded-2xl font-bold text-xl hover:bg-app-accent-hover transition-all flex items-center justify-center gap-3 shadow-xl shadow-app-accent/20 hover:scale-105 active:scale-95 duration-200 group"
              >
                 <ScanEye className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                 Start Diagnosis
              </button>
              <button 
                 onClick={() => onNavigate('about')}
                 className="px-10 py-5 bg-app-surface text-app-text rounded-2xl font-bold text-xl hover:bg-app-highlight transition-all border border-app-border backdrop-blur-sm flex items-center justify-center gap-3 hover:scale-105 active:scale-95 duration-200"
              >
                 View Technology <ArrowRight className="w-6 h-6" />
              </button>
           </div>
           
           {/* Stats Grid - Centered */}
           <div className="grid grid-cols-3 gap-8 sm:gap-16 pt-12 border-t border-app-border/30 animate-fade-in-up delay-300 w-full max-w-3xl">
              <div className="flex flex-col items-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-app-text mb-2">99%</div>
                <div className="text-xs sm:text-sm text-app-muted uppercase tracking-widest font-semibold">Sensitivity</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-app-text mb-2">&lt;1s</div>
                <div className="text-xs sm:text-sm text-app-muted uppercase tracking-widest font-semibold">Latency</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-app-text mb-2">24/7</div>
                <div className="text-xs sm:text-sm text-app-muted uppercase tracking-widest font-semibold">Availability</div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};