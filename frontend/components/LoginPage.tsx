import React, { useState } from 'react';
import { Eye, Lock, Mail, User, ArrowRight, Info, CheckCircle, Shield } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Sign Up specific states
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!isLogin) {
      if (password !== confirmPassword) {
        setLoading(false);
        setError("Passwords do not match.");
        return;
      }
    }

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin(email || 'guest@deepdiabetic.ai');
    }, 1500);
  };

  const fillDemoCredentials = () => {
    setEmail('admin@deepdiabetic.ai');
    setPassword('admin123');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center p-4 overflow-hidden relative font-sans">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Card Container */}
      <div className="relative bg-[#131b2c] rounded-[20px] shadow-[0_0_50px_rgba(6,182,212,0.15)] w-full max-w-[900px] min-h-[550px] overflow-hidden flex flex-col md:flex-row border border-slate-800/50">
        
        {/* --- SIGN IN FORM (LEFT SIDE) --- */}
        <div className={`absolute top-0 left-0 h-full w-full md:w-1/2 flex flex-col justify-center px-8 sm:px-12 transition-all duration-700 ease-in-out z-20 ${isLogin ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}`}>
          <div className="w-full">
            <h1 className="text-[2.1rem] font-bold text-white mb-2 text-center">Login</h1>
            <p className="text-slate-400 text-[1.2rem] text-center mb-6">Sign in to DeepDiabetic AI</p>
            
            {/* Social Icons Placeholder */}
            <div className="flex justify-center gap-4 mb-6">
               <button className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all bg-[#0f1623]">
                  <span className="sr-only">Google</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
               </button>
               <button className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all bg-[#0f1623]">
                   <span className="sr-only">Github</span>
                   <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
               </button>
            </div>

            <p className="text-xs text-center text-slate-500 mb-6 relative">
              <span className="bg-[#131b2c] px-2 relative z-10">or use your email account</span>
              <span className="absolute left-0 top-1/2 w-full h-[1px] bg-slate-800 -z-0"></span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <User className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email / Username" 
                  className="w-full bg-[#0f1623] border border-slate-700 text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all"
                  required 
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password" 
                  className="w-full bg-[#0f1623] border border-slate-700 text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all"
                  required 
                />
              </div>

              {/* Demo Credentials Helper - Enhanced Visibility */}
              <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-lg p-3 flex justify-between items-center group cursor-pointer hover:bg-cyan-900/20 transition-colors" onClick={fillDemoCredentials}>
                 <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-cyan-400" />
                    <div className="text-xs text-slate-300">
                       <span className="text-cyan-400 font-bold">Demo:</span> admin@deepdiabetic.ai
                    </div>
                 </div>
                 <div className="text-xs text-cyan-400 font-bold underline decoration-dashed">
                    Auto-fill
                 </div>
              </div>

              <div className="flex justify-end">
                 <a href="#" className="text-xs text-slate-400 hover:text-white transition-colors">Forgot your password?</a>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full mt-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-full shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                 {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'LOGIN'}
              </button>
            </form>

            <div className="mt-8 text-center md:hidden">
               <p className="text-sm text-slate-400">Don't have an account? <button onClick={() => setIsLogin(false)} className="text-cyan-400 font-bold ml-1">Sign up</button></p>
            </div>
          </div>
        </div>

        {/* --- SIGN UP FORM (RIGHT SIDE) --- */}
        <div className={`absolute top-0 left-0 h-full w-full md:w-1/2 flex flex-col justify-center px-8 sm:px-12 transition-all duration-700 ease-in-out z-20 ${!isLogin ? 'md:translate-x-full opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}>
          <div className="w-full">
            <h1 className="text-[2.1rem] font-bold text-white mb-2 text-center">Create Account</h1>
            <p className="text-slate-400 text-[1.2rem] text-center mb-6">Join the medical AI revolution</p>
            
            <div className="flex justify-center gap-4 mb-6">
               <button className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all bg-[#0f1623]">
                  <span className="sr-only">Google</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
               </button>
               <button className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all bg-[#0f1623]">
                   <span className="sr-only">Github</span>
                   <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
               </button>
            </div>

            <p className="text-xs text-center text-slate-500 mb-4 relative">
              <span className="bg-[#131b2c] px-2 relative z-10">or use your email for registration</span>
              <span className="absolute left-0 top-1/2 w-full h-[1px] bg-slate-800 -z-0"></span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <User className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name" 
                  className="w-full bg-[#0f1623] border border-slate-700 text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all"
                  required 
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email" 
                  className="w-full bg-[#0f1623] border border-slate-700 text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all"
                  required 
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password" 
                  className="w-full bg-[#0f1623] border border-slate-700 text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all"
                  required 
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Shield className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password" 
                  className={`w-full bg-[#0f1623] border text-white text-sm rounded-lg focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 block p-3 pl-10 placeholder-slate-500 outline-none transition-all ${error ? 'border-red-500' : 'border-slate-700'}`}
                  required 
                />
              </div>

              {error && <p className="text-xs text-red-500 text-center">{error}</p>}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-full shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                 {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'REGISTER'}
              </button>
            </form>

            <div className="mt-8 text-center md:hidden">
               <p className="text-sm text-slate-400">Already have an account? <button onClick={() => setIsLogin(true)} className="text-cyan-400 font-bold ml-1">Sign In</button></p>
            </div>
          </div>
        </div>

        {/* --- SLIDING OVERLAY CONTAINER (DESKTOP ONLY) --- */}
        <div className={`hidden md:block absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-50 ${isLogin ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className={`bg-gradient-to-br from-[#0c4a6e] to-[#0f172a] text-white relative -left-full h-full w-[200%] transform transition-transform duration-700 ease-in-out ${isLogin ? 'translate-x-0' : 'translate-x-1/2'}`}>
            
            {/* OVERLAY: LEFT PANEL (Visible when Registering -> Shows 'Welcome Back') */}
            <div className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center px-12 text-center transition-opacity duration-500 ${!isLogin ? 'opacity-100 delay-200' : 'opacity-0'}`}>
               {/* Background Decorative Element */}
               <div className="absolute inset-0 bg-cyan-500/10 backdrop-blur-sm"></div>
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
               
               <div className="relative z-10">
                 <h2 className="text-[2.2rem] font-bold mb-4">Welcome Back!</h2>
                 <p className="text-slate-300 mb-8 leading-relaxed text-[1.2rem]">
                   To keep connected with us please login with your personal info
                 </p>
                 <button 
                   onClick={() => setIsLogin(true)}
                   className="bg-transparent border-2 border-white text-white font-bold py-3 px-12 rounded-full hover:bg-white hover:text-[#0f172a] transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                 >
                   SIGN IN
                 </button>
               </div>
            </div>

            {/* OVERLAY: RIGHT PANEL (Visible when Logging in -> Shows 'Hello Friend') */}
            <div className={`absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center px-12 text-center transition-opacity duration-500 ${isLogin ? 'opacity-100 delay-200' : 'opacity-0'}`}>
               {/* Background Decorative Element */}
               <div className="absolute inset-0 bg-cyan-600/20 backdrop-blur-sm"></div>
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
               
               <div className="relative z-10">
                 <h2 className="text-[2.2rem] font-bold mb-4">Hello, Friend!</h2>
                 <p className="text-slate-300 mb-8 leading-relaxed text-[1.2rem]">
                   Enter your personal details and start journey with us
                 </p>
                 <button 
                   onClick={() => {
                     setIsLogin(false);
                     setError(null);
                     // Clear fields when switching
                     setName('');
                     setConfirmPassword('');
                   }}
                   className="bg-transparent border-2 border-white text-white font-bold py-3 px-12 rounded-full hover:bg-white hover:text-[#0f172a] transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                 >
                   SIGN UP
                 </button>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};