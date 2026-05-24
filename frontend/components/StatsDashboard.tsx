import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, FileCheck, AlertTriangle, Activity, Settings, RefreshCcw } from 'lucide-react';

const DIAGNOSIS_TRENDS = [
  { month: 'Jan', scans: 65 },
  { month: 'Feb', scans: 59 },
  { month: 'Mar', scans: 80 },
  { month: 'Apr', scans: 81 },
  { month: 'May', scans: 56 },
  { month: 'Jun', scans: 55 },
  { month: 'Jul', scans: 40 },
  { month: 'Aug', scans: 70 },
  { month: 'Sep', scans: 95 },
  { month: 'Oct', scans: 85 },
];

export const StatsDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
           <p className="text-slate-500 mt-1">System analytics and user management</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
           <Settings className="w-4 h-4" /> Settings
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-6 h-6 text-blue-400" />
            <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">+12%</span>
          </div>
          <div className="text-3xl font-bold mb-1">1,248</div>
          <div className="text-xs text-slate-400">Total Scans</div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-4">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">+5%</span>
          </div>
          <div className="text-3xl font-bold mb-1">342</div>
          <div className="text-xs text-slate-400">Disease Detected</div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-6 h-6 text-green-400" />
            <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">+2</span>
          </div>
          <div className="text-3xl font-bold mb-1">56</div>
          <div className="text-xs text-slate-400">Active Doctors</div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-4">
            <FileCheck className="w-6 h-6 text-purple-400" />
            <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">+0.4%</span>
          </div>
          <div className="text-3xl font-bold mb-1">98.2%</div>
          <div className="text-xs text-slate-400">Accuracy Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold flex items-center gap-2">
                 <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                 Diagnosis Trends
              </h3>
              <div className="text-xs text-slate-400">Last 10 Months</div>
           </div>
           <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={DIAGNOSIS_TRENDS}>
                    <XAxis dataKey="month" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                       cursor={{fill: '#1e293b'}} 
                       contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff'}}
                    />
                    <Bar dataKey="scans" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
           <h3 className="font-bold mb-6">Recent Activity</h3>
           <div className="space-y-6">
              {[
                 { action: 'Diagnosed DR', user: 'Dr. Smith', time: '2m ago', color: 'bg-green-500' },
                 { action: 'Updated Model', user: 'Dr. Admin', time: '2h ago', color: 'bg-blue-500' },
                 { action: 'Failed Upload', user: 'Guest', time: '5h ago', color: 'bg-red-500' },
                 { action: 'Exported Report', user: 'Dr. Jane', time: '1d ago', color: 'bg-yellow-500' },
                 { action: 'Daily Backup', user: 'System', time: '1d ago', color: 'bg-purple-500' },
              ].map((item, i) => (
                 <div key={i} className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <div className="flex-1">
                       <div className="font-bold text-sm">{item.action}</div>
                       <div className="text-xs text-slate-400">{item.user}</div>
                    </div>
                    <div className="text-xs text-slate-500">{item.time}</div>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
