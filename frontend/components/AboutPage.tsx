import React from 'react';
import { Info, Code, Database, Cpu, User, Layers, Palette, Globe, Server, Activity } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 animate-fade-in">
      <div className="mb-10 text-center lg:text-left">
        <h1 className="text-3xl font-bold text-app-text flex items-center justify-center lg:justify-start gap-3">
          <Info className="w-8 h-8 text-app-accent" />
          About The Project
        </h1>
        <p className="text-app-muted mt-2">Eye Disease Identification using Deep Neural Networks</p>
      </div>

      <div className="bg-app-surface rounded-2xl p-8 mb-8 text-app-text relative overflow-hidden shadow-xl border border-app-border">
         {/* Background Decor */}
         <div className="absolute top-0 right-0 p-32 bg-app-accent/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
         <div className="absolute bottom-0 left-0 p-20 bg-purple-600/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
         
         <div className="relative z-10 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-app-accent" />
                Project Abstract
              </h2>
              <p className="text-app-muted leading-relaxed text-base">
                "I used Python along with TensorFlow and Keras for building and training the CNN model. The front end is created using HTML, CSS, and a bit of JavaScript, and I connected the front end to the machine learning model using a Flask backend."
              </p>
            </div>

            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 pt-4 border-t border-app-border">
                <Code className="w-5 h-5 text-app-accent" />
                Technology Stack (HOD Specification)
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* AI / Backend Tech */}
                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-yellow-500/20 rounded-lg">
                        <Database className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div className="text-app-text font-bold">Python</div>
                  </div>
                  <div className="text-xs text-app-muted">Logic & Backend Scripting</div>
                </div>

                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-orange-500/20 rounded-lg">
                        <Cpu className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="text-app-text font-bold">TensorFlow</div>
                  </div>
                  <div className="text-xs text-app-muted">Deep Learning Framework</div>
                </div>

                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-red-500/20 rounded-lg">
                        <Layers className="w-4 h-4 text-red-400" />
                      </div>
                      <div className="text-app-text font-bold">Keras</div>
                  </div>
                  <div className="text-xs text-app-muted">CNN Model Architecture</div>
                </div>

                {/* Integration Tech */}
                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Server className="w-4 h-4 text-green-400" />
                      </div>
                      <div className="text-app-text font-bold">Flask</div>
                  </div>
                  <div className="text-xs text-app-muted">Web Framework / REST API</div>
                </div>

                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-cyan-500/20 rounded-lg">
                        <Globe className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div className="text-app-text font-bold">Web Tech</div>
                  </div>
                  <div className="text-xs text-app-muted">HTML, CSS, JavaScript (React)</div>
                </div>

                <div className="bg-app-highlight/30 p-4 rounded-xl border border-app-border hover:bg-app-highlight/50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Activity className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="text-app-text font-bold">CNN Inference</div>
                      </div>
                  <div className="text-xs text-app-muted">Automated Fundus Analysis</div>
                </div>
            </div>
         </div>
      </div>

      <div className="bg-app-surface rounded-2xl border border-app-border p-8 shadow-sm">
         <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-app-text">
            <User className="w-5 h-5 text-app-accent" />
            Developer Information
         </h2>
         <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-app-highlight rounded-full flex items-center justify-center flex-shrink-0 border-4 border-app-border shadow-lg overflow-hidden">
               <User className="w-12 h-12 text-app-muted" />
            </div>
            <div>
               <h3 className="text-2xl font-bold text-app-text">CH Ramakrishna</h3>
               <div className="flex flex-wrap gap-2 mt-2">
                  <span className="inline-block bg-app-accent/10 text-app-accent text-xs px-2.5 py-1 rounded-md border border-app-accent/20 font-bold uppercase">MCA Scholar</span>
                  <span className="inline-block bg-purple-500/10 text-purple-400 text-xs px-2.5 py-1 rounded-md border border-purple-500/20 font-bold uppercase">Deep Learning Specialization</span>
               </div>
               <p className="text-sm text-app-muted mt-4 max-w-lg leading-relaxed">
                  Focusing on the intersection of healthcare and Artificial Intelligence. This system utilizes a custom-trained Convolutional Neural Network (CNN) architecture to achieve high sensitivity in diabetic retinopathy detection.
               </p>
            </div>
         </div>
      </div>

      <div className="mt-12 text-center text-xs text-app-muted">
         Deep Learning Project &copy; {new Date().getFullYear()} • Academic Research Demo
      </div>
    </div>
  );
};