import React, { useState } from 'react';
import { X, Calendar, Clock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui';
import { MOCK_TECHS } from '../constants';

interface ScheduleActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (scheduleData: {
    scheduledDate: string;
    scheduledTime: string;
    assignedTechnician: string;
    priority: string;
    actionType: string;
    notes: string;
  }) => void;
  equipment: string;
  department: string;
  riskLevel: string;
  recommendation: string;
  predictedFailure: string;
}

export const ScheduleActionModal: React.FC<ScheduleActionModalProps> = ({
  isOpen,
  onClose,
  onSchedule,
  equipment,
  department,
  riskLevel,
  recommendation,
  predictedFailure,
}) => {
  const [formData, setFormData] = useState({
    scheduledDate: '',
    scheduledTime: '',
    assignedTechnician: '',
    priority: riskLevel === 'HIGH RISK' ? 'High' : riskLevel === 'MEDIUM RISK' ? 'Medium' : 'Low',
    actionType: 'Preventive Maintenance',
    notes: recommendation || '',
  });
  const [error, setError] = useState('');

  const technicians = MOCK_TECHS.map(tech => tech.name);
  const actionTypes = [
    'Preventive Maintenance',
    'Inspection',
    'Repair',
    'Replacement',
    'Calibration',
    'Emergency Service',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.scheduledDate || !formData.scheduledTime || !formData.assignedTechnician) {
      setError('Please fill in all required fields');
      return;
    }

    onSchedule(formData);
    // Reset form
    setFormData({
      scheduledDate: '',
      scheduledTime: '',
      assignedTechnician: '',
      priority: riskLevel === 'HIGH RISK' ? 'High' : riskLevel === 'MEDIUM RISK' ? 'Medium' : 'Low',
      actionType: 'Preventive Maintenance',
      notes: recommendation || '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <Calendar size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Schedule Action</h2>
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

          {/* Equipment Information */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Equipment</p>
                <p className="font-semibold text-slate-800">{equipment}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Department</p>
                <p className="font-semibold text-slate-800">{department}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Risk Level</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  riskLevel === 'HIGH RISK' ? 'bg-red-100 text-red-800' : 
                  riskLevel === 'MEDIUM RISK' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-green-100 text-green-800'
                }`}>
                  {riskLevel}
                </span>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Predicted Failure</p>
                <p className="font-semibold text-slate-800">{predictedFailure}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-200">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">AI Recommendation</p>
              <p className="text-sm text-slate-700">{recommendation}</p>
            </div>
          </div>

          {/* Schedule Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Scheduled Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="date"
                  required
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Scheduled Time *
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="time"
                  required
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Technician & Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Assign Technician *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={18} />
                <select
                  required
                  value={formData.assignedTechnician}
                  onChange={(e) => setFormData({ ...formData, assignedTechnician: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
                >
                  <option value="">Select Technician</option>
                  {technicians.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Priority Level
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          {/* Action Type */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Action Type
            </label>
            <select
              value={formData.actionType}
              onChange={(e) => setFormData({ ...formData, actionType: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
            >
              {actionTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none resize-none"
              placeholder="Add any additional notes or instructions..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
              <CheckCircle size={16} className="mr-2" />
              Schedule Action
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

