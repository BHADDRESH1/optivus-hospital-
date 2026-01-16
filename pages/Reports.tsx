import React, { useState } from 'react';
import { Card, Button, StatusBadge } from '../components/ui';
import { EscalateModal } from '../components/EscalateModal';
import { ResolveModal } from '../components/ResolveModal';
import { ScheduleActionModal } from '../components/ScheduleActionModal';
import { exportToPDF, exportToExcel } from '../utils/export';
import { MOCK_ALERTS } from '../constants';
import { AlertTriangle, Download, FileText, TrendingUp, Zap, ShieldAlert, BarChart3, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role, Alert } from '../types';

export const AlertsPage: React.FC = () => {
  const { user } = useAuth();
  const isHead = user?.role === Role.HOSPITAL_HEAD;
  
  // Alerts state (using local state so we can update them)
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  
  // Modal states
  const [escalateModal, setEscalateModal] = useState<{
    isOpen: boolean;
    alert: Alert | null;
  }>({ isOpen: false, alert: null });
  
  const [resolveModal, setResolveModal] = useState<{
    isOpen: boolean;
    alert: Alert | null;
  }>({ isOpen: false, alert: null });

  const handleEscalate = (alertId: string, level: string, assignee: string, notes: string) => {
    setAlerts(alerts.map(alert => {
      if (alert.id === alertId) {
        return {
          ...alert,
          level: level as Alert['level'],
          escalatedTo: assignee,
        };
      }
      return alert;
    }));
    
    // Show success message (you could use a toast notification here)
    alert(`Alert escalated to ${level}: ${assignee}${notes ? `\n\nNotes: ${notes}` : ''}`);
  };

  const handleResolve = (alertId: string, resolutionNotes: string) => {
    // Remove the alert from the list (or mark as resolved)
    setAlerts(alerts.filter(alert => alert.id !== alertId));
    
    // Show success message
    alert(`Alert resolved successfully!\n\nResolution Notes: ${resolutionNotes}`);
  };

  return (
    <div className="space-y-6">
      <EscalateModal
        isOpen={escalateModal.isOpen}
        onClose={() => setEscalateModal({ isOpen: false, alert: null })}
        onEscalate={(level, assignee, notes) => {
          if (escalateModal.alert) {
            handleEscalate(escalateModal.alert.id, level, assignee, notes);
          }
        }}
        currentLevel={escalateModal.alert?.level || 'Technician'}
        currentAssignee={escalateModal.alert?.escalatedTo || ''}
        equipment={escalateModal.alert?.equipment || ''}
      />
      
      <ResolveModal
        isOpen={resolveModal.isOpen}
        onClose={() => setResolveModal({ isOpen: false, alert: null })}
        onResolve={(notes) => {
          if (resolveModal.alert) {
            handleResolve(resolveModal.alert.id, notes);
          }
        }}
        equipment={resolveModal.alert?.equipment || ''}
        issue={resolveModal.alert?.issue || ''}
      />

       <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <AlertTriangle className="text-red-500" />
            Alerts & Escalations
          </h2>
          <p className="text-slate-500">Priority issues requiring immediate attention.</p>
        </div>

        <Card>
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
               <thead className="bg-red-50 text-red-900 font-medium">
                 <tr>
                   <th className="px-6 py-4">Alert ID</th>
                   <th className="px-6 py-4">Equipment</th>
                   <th className="px-6 py-4">Issue</th>
                   <th className="px-6 py-4">Overdue</th>
                   <th className="px-6 py-4">Escalation Level</th>
                   <th className="px-6 py-4">Assignee</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {alerts.length === 0 ? (
                   <tr>
                     <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                       No active alerts. All issues have been resolved.
                     </td>
                   </tr>
                 ) : (
                   alerts.map((alert) => (
                     <tr key={alert.id} className="bg-white hover:bg-red-50/30 transition-colors">
                       <td className="px-6 py-4 font-bold text-red-600">{alert.id}</td>
                       <td className="px-6 py-4 font-medium text-slate-800">{alert.equipment}</td>
                       <td className="px-6 py-4 text-slate-600">{alert.issue}</td>
                       <td className="px-6 py-4 font-bold text-red-600">{alert.daysOverdue} Days</td>
                       <td className="px-6 py-4">
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 uppercase tracking-wide">
                           {alert.level}
                         </span>
                       </td>
                       <td className="px-6 py-4 text-slate-600">{alert.escalatedTo}</td>
                       <td className="px-6 py-4 text-right">
                         {!isHead ? (
                           <div className="flex justify-end gap-2">
                             <Button 
                               variant="danger" 
                               className="py-1 px-3 text-xs h-8"
                               onClick={() => setEscalateModal({ isOpen: true, alert })}
                             >
                               Escalate
                             </Button>
                             <Button 
                               variant="outline" 
                               className="py-1 px-3 text-xs h-8"
                               onClick={() => setResolveModal({ isOpen: true, alert })}
                             >
                               Resolve
                             </Button>
                           </div>
                         ) : (
                           <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200">
                             <Lock size={10} /> View Only
                           </span>
                         )}
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </Card>
    </div>
  );
};

export const PredictiveMaintenance: React.FC = () => {
  const { user } = useAuth();
  const isHead = user?.role === Role.HOSPITAL_HEAD;
  
  const [scheduleModal, setScheduleModal] = useState<{
    isOpen: boolean;
    equipment: string;
    department: string;
    riskLevel: string;
    recommendation: string;
    predictedFailure: string;
  }>({
    isOpen: false,
    equipment: '',
    department: '',
    riskLevel: '',
    recommendation: '',
    predictedFailure: '',
  });

  const predictiveData = [
    {
      equipment: 'CT Scanner - Room 4',
      department: 'Radiology Dept',
      riskLevel: 'HIGH RISK',
      predictedFailure: '~14 Days',
      recommendation: 'X-Ray tube temperature fluctuations detected. Schedule preemptive cooling system check immediately.',
      progress: 85,
      color: 'red',
    },
    {
      equipment: 'Ventilator V-800',
      department: 'ICU Ward',
      riskLevel: 'MEDIUM RISK',
      predictedFailure: '~45 Days',
      recommendation: 'Battery cycle count nearing threshold. Order replacement battery unit within next 2 weeks.',
      progress: 45,
      color: 'yellow',
    },
  ];

  const handleSchedule = (scheduleData: any) => {
    // Here you would typically save to backend or create a task
    alert(`Action scheduled successfully!\n\nEquipment: ${scheduleModal.equipment}\nDate: ${scheduleData.scheduledDate}\nTime: ${scheduleData.scheduledTime}\nTechnician: ${scheduleData.assignedTechnician}\nPriority: ${scheduleData.priority}\nAction Type: ${scheduleData.actionType}`);
  };

  return (
    <div className="space-y-6">
      <ScheduleActionModal
        isOpen={scheduleModal.isOpen}
        onClose={() => setScheduleModal({ isOpen: false, equipment: '', department: '', riskLevel: '', recommendation: '', predictedFailure: '' })}
        onSchedule={handleSchedule}
        equipment={scheduleModal.equipment}
        department={scheduleModal.department}
        riskLevel={scheduleModal.riskLevel}
        recommendation={scheduleModal.recommendation}
        predictedFailure={scheduleModal.predictedFailure}
      />

      <div className="flex items-center gap-3">
        <div className="p-3 bg-purple-600 rounded-lg text-white shadow-lg shadow-purple-200">
          <Zap size={24} />
        </div>
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Predictive Diagnostics (Phase 2)</h2>
           <p className="text-slate-500">AI-driven failure prediction and health monitoring.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {predictiveData.map((item, index) => (
          <Card key={index} className={`border-t-4 border-t-${item.color}-500`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-800">{item.equipment}</h3>
                <p className="text-sm text-slate-500">{item.department}</p>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded ${
                item.riskLevel === 'HIGH RISK' ? 'bg-red-100 text-red-800' : 
                item.riskLevel === 'MEDIUM RISK' ? 'bg-yellow-100 text-yellow-800' : 
                'bg-green-100 text-green-800'
              }`}>
                {item.riskLevel}
              </span>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Predicted Failure</span>
                  <span className={`font-semibold ${
                    item.color === 'red' ? 'text-red-600' : 
                    item.color === 'yellow' ? 'text-yellow-600' : 
                    'text-green-600'
                  }`}>
                    {item.predictedFailure}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.color === 'red' ? 'bg-red-500' : 
                      item.color === 'yellow' ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-sm">
                <strong className="text-slate-700 block mb-1">AI Recommendation:</strong>
                <p className="text-slate-600">{item.recommendation}</p>
              </div>
              
              {!isHead ? (
                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  onClick={() => setScheduleModal({
                    isOpen: true,
                    equipment: item.equipment,
                    department: item.department,
                    riskLevel: item.riskLevel,
                    recommendation: item.recommendation,
                    predictedFailure: item.predictedFailure,
                  })}
                >
                  Schedule Action
                </Button>
              ) : (
                <Button disabled variant="outline" className="w-full bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed">
                  <Lock size={14} /> Action Restricted (View Only)
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export const ReportsPage: React.FC = () => {
    const complianceScore = 94.8;
    const downtimeReduction = -15;
    const hospitalId = 'HOSP-NY-001';

    const handleExportPDF = () => {
        exportToPDF({
            title: 'System Reports',
            complianceScore,
            downtimeReduction: Math.abs(downtimeReduction),
            hospitalId,
            generatedDate: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
        });
    };

    const handleExportExcel = () => {
        exportToExcel({
            complianceScore,
            downtimeReduction: Math.abs(downtimeReduction),
            hospitalId,
            generatedDate: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">System Reports</h2>
                    <p className="text-slate-500">Compliance, performance, and financial analysis.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleExportPDF}>
                        <FileText size={16} className="mr-2" /> Export PDF
                    </Button>
                    <Button variant="outline" onClick={handleExportExcel}>
                        <Download size={16} className="mr-2" /> Export Excel
                    </Button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Maintenance Compliance Score" className="flex items-center justify-center p-8">
                     <div className="text-center">
                        <div className="text-5xl font-bold text-green-600 mb-2">{complianceScore}%</div>
                        <p className="text-slate-500">Hospital-wide Adherence</p>
                     </div>
                </Card>
                <Card title="Downtime Cost Analysis" className="flex items-center justify-center p-8">
                    <div className="text-center">
                        <div className="text-5xl font-bold text-blue-600 mb-2">{downtimeReduction}%</div>
                        <p className="text-slate-500">Reduction in unexpected failures</p>
                     </div>
                </Card>
            </div>
        </div>
    )
}