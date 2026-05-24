import React from 'react';
import { HistoryItem, SeverityLevel } from '../types';
import { Clock, Calendar, Trash2, History } from 'lucide-react';

interface HistoryPageProps {
  history: HistoryItem[];
  onClear: () => void;
}

const SEVERITY_COLORS = {
  [SeverityLevel.NoDR]: 'bg-green-100 text-green-800 border-green-200',
  [SeverityLevel.Mild]: 'bg-lime-100 text-lime-800 border-lime-200',
  [SeverityLevel.Moderate]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [SeverityLevel.Severe]: 'bg-orange-100 text-orange-800 border-orange-200',
  [SeverityLevel.Proliferative]: 'bg-red-100 text-red-800 border-red-200',
};

const SEVERITY_LABELS = {
  [SeverityLevel.NoDR]: 'No DR',
  [SeverityLevel.Mild]: 'Mild DR',
  [SeverityLevel.Moderate]: 'Moderate DR',
  [SeverityLevel.Severe]: 'Severe DR',
  [SeverityLevel.Proliferative]: 'Proliferative DR',
};

export const HistoryPage: React.FC<HistoryPageProps> = ({ history, onClear }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in">
       <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Clock className="w-8 h-8 text-blue-600" />
            Recent Analysis History
          </h1>
          <p className="text-slate-500 mt-2">View past screening records and results</p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
           <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
             <History className="w-8 h-8 text-slate-300" />
           </div>
           <h3 className="text-lg font-medium text-slate-900">No History Yet</h3>
           <p className="text-slate-500 mt-1">Run an analysis to see your history here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {history.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow group">
              <div className="aspect-square bg-black relative overflow-hidden">
                <img src={item.image} alt="Fundus Scan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold border ${SEVERITY_COLORS[item.severity]}`}>
                    {SEVERITY_LABELS[item.severity]}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center text-xs text-slate-400 mb-2">
                   <Calendar className="w-3 h-3 mr-1" />
                   {item.date}
                </div>
                <div className="flex justify-between items-end">
                   <div className="text-sm font-semibold text-slate-700">Scan #{item.id.slice(-4)}</div>
                   <button className="text-xs font-medium text-blue-600 hover:underline">View Report</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};