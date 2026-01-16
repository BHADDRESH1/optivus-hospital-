import React, { useState } from 'react';
import { X, CheckCircle, FileText } from 'lucide-react';
import { Button } from './ui';

interface ResolveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResolve: (resolutionNotes: string) => void;
  equipment: string;
  issue: string;
}

export const ResolveModal: React.FC<ResolveModalProps> = ({
  isOpen,
  onClose,
  onResolve,
  equipment,
  issue,
}) => {
  const [resolutionNotes, setResolutionNotes] = useState<string>('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!resolutionNotes.trim()) {
      setError('Please provide resolution notes');
      return;
    }

    onResolve(resolutionNotes);
    setResolutionNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <CheckCircle size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Resolve Alert</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">
              {error}
            </div>
          )}

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-sm text-slate-600 mb-1">Equipment:</p>
            <p className="font-semibold text-slate-800 mb-3">{equipment}</p>
            <p className="text-sm text-slate-600 mb-1">Issue:</p>
            <p className="font-semibold text-slate-800">{issue}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Resolution Notes *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-slate-400" size={18} />
              <textarea
                required
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={5}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none"
                placeholder="Describe how this alert was resolved, actions taken, and any follow-up required..."
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Please provide detailed information about the resolution for record keeping.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
              <CheckCircle size={16} className="mr-2" />
              Resolve Alert
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

