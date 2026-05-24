import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in">
       <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Mail className="w-8 h-8 text-blue-600" />
          Contact & Feedback
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Contact Info Card */}
        <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden flex flex-col justify-between min-h-[500px]">
           <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                 Have questions about the model accuracy? Found a bug? Or just want to say hi? We'd love to hear from you.
              </p>

              <div className="space-y-8">
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                       <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                       <div className="text-xs font-bold text-slate-500 uppercase mb-1">Email Us</div>
                       <div className="text-lg font-medium">support@deepdiabetic.ai</div>
                    </div>
                 </div>

                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                       <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                       <div className="text-xs font-bold text-slate-500 uppercase mb-1">Location</div>
                       <div className="text-lg font-medium">Bangalore, India</div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Decor */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-900 rounded-3xl p-10 text-white">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
               <label className="block text-sm font-bold text-slate-300 mb-2">Name</label>
               <input 
                 type="text" 
                 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                 placeholder="Dr. Name" 
               />
            </div>
            <div>
               <label className="block text-sm font-bold text-slate-300 mb-2">Email</label>
               <input 
                 type="email" 
                 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                 placeholder="email@example.com" 
               />
            </div>
            <div>
               <label className="block text-sm font-bold text-slate-300 mb-2">Message</label>
               <textarea 
                 rows={4}
                 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                 placeholder="Your feedback..." 
               />
            </div>

            <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-600/20">
               Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};