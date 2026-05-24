import React from 'react';
import { User, Mail, Building, FileBadge, CheckCircle, Bell, Shield } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
       <div className="mb-10">
        <h1 className="text-3xl font-bold text-app-text">My Profile</h1>
      </div>

      {/* Profile Header */}
      <div className="bg-app-surface rounded-3xl p-8 text-white mb-8 shadow-xl relative overflow-hidden border border-app-border">
         <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-yellow-400 to-red-500">
               <div className="w-full h-full rounded-full bg-app-surface flex items-center justify-center overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full bg-app-surface" />
               </div>
            </div>
            <div className="text-center md:text-left flex-1">
               <h2 className="text-3xl font-bold mb-1 text-app-text">CH Ramakrishna</h2>
               <p className="text-app-muted mb-4">admin@deepdiabetic.ai</p>
               <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold rounded-lg border border-blue-500/30 uppercase">Admin</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-lg border border-green-500/30 flex items-center gap-1">
                     <CheckCircle className="w-3 h-3" /> Verified
                  </span>
               </div>
            </div>
            <div className="flex gap-8 border-l border-app-border pl-8 text-app-text">
               <div className="text-center">
                  <div className="text-3xl font-bold">3</div>
                  <div className="text-xs text-app-muted uppercase tracking-wider mt-1">Total Scans</div>
               </div>
               <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">3</div>
                  <div className="text-xs text-app-muted uppercase tracking-wider mt-1">Detections</div>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-app-surface rounded-2xl border border-app-border p-6 shadow-sm">
            <h3 className="text-lg font-bold text-app-text mb-6 flex items-center gap-2">
               <User className="w-5 h-5 text-app-accent" />
               Account Details
            </h3>
            <div className="space-y-4">
               <div>
                  <label className="text-xs font-semibold text-app-muted uppercase">Full Name</label>
                  <div className="p-3 bg-app-bg rounded-lg border border-app-border text-sm font-medium text-app-text mt-1">CH Ramakrishna</div>
               </div>
               <div>
                  <label className="text-xs font-semibold text-app-muted uppercase">Email Address</label>
                  <div className="p-3 bg-app-bg rounded-lg border border-app-border text-sm font-medium text-app-text mt-1">admin@deepdiabetic.ai</div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="text-xs font-semibold text-app-muted uppercase">Location</label>
                     <div className="p-3 bg-app-bg rounded-lg border border-app-border text-sm font-medium text-app-text mt-1">Bangalore, India</div>
                  </div>
                  <div>
                     <label className="text-xs font-semibold text-app-muted uppercase">License Number</label>
                     <div className="p-3 bg-app-bg rounded-lg border border-app-border text-sm font-medium text-app-text mt-1">MED-2024-8892</div>
                  </div>
               </div>
            </div>
            <button className="mt-6 w-full py-2.5 bg-app-accent hover:bg-app-accent-hover text-white rounded-lg font-medium transition-colors">
               Save Changes
            </button>
         </div>

         <div className="bg-app-surface rounded-2xl border border-app-border p-6 shadow-sm h-fit">
            <h3 className="text-lg font-bold text-app-text mb-6 flex items-center gap-2">
               <Shield className="w-5 h-5 text-app-accent" />
               Security & Preferences
            </h3>
            <div className="space-y-6">
               <div className="flex items-center justify-between p-3 rounded-lg hover:bg-app-bg transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-app-accent/10 rounded-full flex items-center justify-center">
                        <Bell className="w-5 h-5 text-app-accent" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-app-text">Email Notifications</div>
                        <div className="text-xs text-app-muted">Receive analysis results via email</div>
                     </div>
                  </div>
                  <div className="w-10 h-5 bg-app-accent rounded-full relative cursor-pointer">
                     <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                  </div>
               </div>

               <div className="flex items-center justify-between p-3 rounded-lg hover:bg-app-bg transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-app-text">Analysis Complete Alerts</div>
                        <div className="text-xs text-app-muted">Browser notifications when ready</div>
                     </div>
                  </div>
                  <div className="w-10 h-5 bg-app-accent rounded-full relative cursor-pointer">
                     <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                  </div>
               </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-app-border">
                <h4 className="text-sm font-bold text-app-text mb-3">Two-Factor Authentication</h4>
                <p className="text-xs text-app-muted mb-3">Add an extra layer of security to your account.</p>
                <button className="text-sm font-medium text-app-accent hover:text-app-accent-hover">Enable 2FA</button>
            </div>
         </div>
      </div>
    </div>
  );
};