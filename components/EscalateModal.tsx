import React, { useState } from 'react';
import { X, AlertTriangle, User, ArrowUp } from 'lucide-react';
import { Button } from './ui';
import { MOCK_TECHS } from '../constants';

interface EscalateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEscalate: (level: string, assignee: string, notes: string) => void;
  currentLevel: string;
  currentAssignee: string;
  equipment: string;
}

export const EscalateModal: React.FC<EscalateModalProps> = ({
  isOpen,
  onClose,
  onEscalate,
  currentLevel,
  currentAssignee,
  equipment,
}) => {
  const [level, setLevel] = useState<string>(currentLevel);
  const [assignee, setAssignee] = useState<string>(currentAssignee);
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState('');

  const escalationLevels = [
    { value: 'Technician', label: 'Technician' },
    { value: 'Supervisor', label: 'Supervisor' },
    { value: 'Vendor', label: 'Vendor' },
    { value: 'Management', label: 'Management' },
  ];

  const supervisors = ['Dr. House', 'Dr. Sarah', 'Dr. Chief'];
  const technicians = MOCK_TECHS.map(tech => tech.name);
  const vendors = ['GE Healthcare Support', 'Philips Medical Support', 'Hamilton Medical Support'];

  const getAssigneeOptions = () => {
    if (level === 'Technician') return technicians;
    if (level === 'Supervisor') return supervisors;
    if (level === 'Vendor') return vendors;
    if (level === 'Management') return ['Hospital Head', 'Chief Medical Officer'];
    return [];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!level || !assignee) {
      setError('Please select escalation level and assignee');
      return;
    }

    onEscalate(level, assignee, notes);
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
              <ArrowUp size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Escalate Alert</h2>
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
            <p className="font-semibold text-slate-800">{equipment}</p>
            <p className="text-xs text-slate-500 mt-2">
              Current: {currentLevel} → {currentAssignee}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Escalate To Level *
            </label>
            <select
              required
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setAssignee('');
              }}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
            >
              {escalationLevels.map((lvl) => (
                <option key={lvl.value} value={lvl.value}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Assign To *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" size={18} />
              <select
                required
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
              >
                <option value="">Select {level}</option>
                {getAssigneeOptions().map((person) => (
                  <option key={person} value={person}>
                    {person}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Escalation Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none resize-none"
              placeholder="Add any additional notes about this escalation..."
            />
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
            <Button type="submit" variant="danger" className="flex-1">
              <ArrowUp size={16} className="mr-2" />
              Escalate Alert
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

