import React, { useState } from 'react';
import { X, Calendar, User, Wrench } from 'lucide-react';
import { Button } from './ui';
import { Status, AiStatus, Task } from '../types';
import { MOCK_EQUIPMENT } from '../constants';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (task: Omit<Task, 'id'>) => void;
  technicians: string[];
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, onCreate, technicians }) => {
  const [formData, setFormData] = useState({
    equipmentName: '',
    technician: '',
    dueDate: '',
    status: Status.PENDING,
    whatsappStatus: 'Sent' as 'Sent' | 'Delivered' | 'Read' | 'Failed',
    aiStatus: AiStatus.PROCESSING,
  });
  const [error, setError] = useState('');

  // Get unique equipment names from MOCK_EQUIPMENT
  const equipmentOptions = MOCK_EQUIPMENT.map(eq => eq.name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.equipmentName || !formData.technician || !formData.dueDate) {
      setError('Please fill in all required fields');
      return;
    }

    onCreate(formData);
    // Reset form
    setFormData({
      equipmentName: '',
      technician: '',
      dueDate: '',
      status: Status.PENDING,
      whatsappStatus: 'Sent',
      aiStatus: AiStatus.PROCESSING,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Create Manual Task</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Equipment *
            </label>
            <div className="relative">
              <Wrench className="absolute left-3 top-3 text-slate-400" size={18} />
              <select
                required
                value={formData.equipmentName}
                onChange={(e) => setFormData({ ...formData, equipmentName: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="">Select Equipment</option>
                {equipmentOptions.map((eq) => (
                  <option key={eq} value={eq}>
                    {eq}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Assign Technician *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" size={18} />
              <select
                required
                value={formData.technician}
                onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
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
              Due Date *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-slate-400" size={18} />
              <input
                type="date"
                required
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as Status })}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value={Status.PENDING}>Pending</option>
              <option value={Status.SCHEDULED}>Scheduled</option>
              <option value={Status.IN_PROGRESS}>In Progress</option>
              <option value={Status.OVERDUE}>Overdue</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              WhatsApp Status
            </label>
            <select
              value={formData.whatsappStatus}
              onChange={(e) => setFormData({ ...formData, whatsappStatus: e.target.value as any })}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value="Sent">Sent</option>
              <option value="Delivered">Delivered</option>
              <option value="Read">Read</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              AI Verification Status
            </label>
            <select
              value={formData.aiStatus}
              onChange={(e) => setFormData({ ...formData, aiStatus: e.target.value as AiStatus })}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value={AiStatus.PROCESSING}>Processing</option>
              <option value={AiStatus.VERIFIED}>Verified</option>
              <option value={AiStatus.REJECTED}>Rejected</option>
              <option value={AiStatus.NEEDS_REVIEW}>Needs Review</option>
            </select>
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
            <Button type="submit" className="flex-1">
              Create Task
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

