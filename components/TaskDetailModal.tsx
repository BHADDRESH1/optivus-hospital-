import React from 'react';
import { X, Calendar, User, Wrench, MessageSquare, BrainCircuit, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button, StatusBadge, AiStatusBadge } from './ui';
import { Task } from '../types';

interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ isOpen, onClose, task }) => {
  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Task Details</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Task ID */}
          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Wrench size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Task ID</p>
              <p className="font-mono font-bold text-slate-800">{task.id}</p>
            </div>
          </div>

          {/* Equipment Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Wrench size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 uppercase tracking-wide">Equipment</p>
              </div>
              <p className="font-semibold text-slate-800">{task.equipmentName}</p>
            </div>

            <div className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <User size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 uppercase tracking-wide">Assigned Technician</p>
              </div>
              <p className="font-semibold text-slate-800">{task.technician}</p>
            </div>
          </div>

          {/* Status Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 uppercase tracking-wide">Due Date</p>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" />
                <p className="font-semibold text-slate-800">{task.dueDate}</p>
              </div>
            </div>

            <div className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 uppercase tracking-wide">Status</p>
              </div>
              <StatusBadge status={task.status} />
            </div>

            <div className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <BrainCircuit size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 uppercase tracking-wide">AI Verification</p>
              </div>
              <AiStatusBadge status={task.aiStatus} />
            </div>
          </div>

          {/* WhatsApp Status */}
          <div className="p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={16} className="text-slate-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wide">WhatsApp Notification</p>
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare 
                size={18} 
                className={task.whatsappStatus === 'Read' ? 'text-green-600' : 
                          task.whatsappStatus === 'Delivered' ? 'text-blue-600' : 
                          task.whatsappStatus === 'Sent' ? 'text-yellow-600' : 'text-slate-400'} 
              />
              <span className={`font-semibold ${
                task.whatsappStatus === 'Read' ? 'text-green-600' : 
                task.whatsappStatus === 'Delivered' ? 'text-blue-600' : 
                task.whatsappStatus === 'Sent' ? 'text-yellow-600' : 'text-slate-600'
              }`}>
                {task.whatsappStatus}
              </span>
            </div>
          </div>

          {/* Additional Information */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Task Information</h3>
            <p className="text-sm text-blue-800">
              This maintenance task has been assigned to {task.technician} for {task.equipmentName}. 
              The task is currently <strong>{task.status}</strong> and is due on {task.dueDate}.
            </p>
            {task.status === 'Overdue' && (
              <div className="mt-3 flex items-center gap-2 text-red-700">
                <AlertCircle size={16} />
                <span className="text-sm font-medium">This task is overdue and requires immediate attention.</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Close
            </Button>
            {task.status !== 'Completed' && (
              <Button className="flex-1">
                Update Status
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

