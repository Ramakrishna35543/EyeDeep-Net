import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 mx-auto max-w-4xl rounded-r shadow-sm">
      <div className="flex">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-amber-400" aria-hidden="true" />
        </div>
        <div className="ml-3">
          <p className="text-sm text-amber-700">
            <strong>Research Demo Only:</strong> This system uses Deep Learning (via Google Gemini) to identify patterns consistent with Diabetic Retinopathy. It is not a certified medical device and should not be used for actual diagnosis or treatment. All results must be verified by a qualified ophthalmologist.
          </p>
        </div>
      </div>
    </div>
  );
};