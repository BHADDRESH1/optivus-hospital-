import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, StatusBadge, AiStatusBadge } from '../components/ui';
import { TaskDetailModal } from '../components/TaskDetailModal';
import { CreateTaskModal } from '../components/CreateTaskModal';
import { MOCK_TASKS, MOCK_TECHS } from '../constants';
import { AiStatus, Role, Task } from '../types';
import { useAuth } from '../context/AuthContext';
import { Calendar as CalendarIcon, MessageSquare, CheckCircle, BrainCircuit, Image as ImageIcon, AlertCircle, FileWarning, RefreshCw, Send, ShieldAlert, Upload, Clock, Smartphone, BellRing, ArrowRight, User, TrendingUp, Timer, ChevronRight } from 'lucide-react';

// Sub-component: Maintenance Tasks
export const MaintenanceTasks: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Task Detail Modal State
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Create Task Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // Tasks State (using local state so we can add new tasks)
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  
  // Escalation Simulation State
  const [simState, setSimState] = useState<'idle' | 'running' | 'complete'>('idle');
  const [logs, setLogs] = useState<{timestamp: string; event: string; detail: string; type: 'info' | 'warning' | 'success' | 'critical'}[]>([]);

  // Get list of technicians
  const technicians = MOCK_TECHS.map(tech => tech.name);

  // Simulate task filtering based on role
  const displayedTasks = user?.role === Role.TECHNICIAN 
    ? tasks.filter(t => t.technician.includes('John') || t.technician.includes('Sarah')) 
    : tasks;

  const runEscalationProtocol = () => {
    if (simState === 'running') return;
    setSimState('running');
    setLogs([]);

    const addLog = (timestamp: string, event: string, detail: string, type: 'info' | 'warning' | 'success' | 'critical') => {
        setLogs(prev => [...prev, { timestamp, event, detail, type }]);
    };

    // Simulation Sequence
    addLog('NOW', 'Cron Job Initiated', 'Scanning active tasks for overdue status...', 'info');

    // T+0 Detection
    setTimeout(() => {
        addLog('T+00:00', 'Overdue Detected', 'Task #TSK-502 (Ventilator) due date passed. Status: "Scheduled".', 'warning');
    }, 1000);

    // T+24h Action
    setTimeout(() => {
        addLog('T+24:00', 'Technician Reminder', 'No update received in 24h. Triggering automated WhatsApp to John Doe.', 'success');
    }, 3000);

    // T+48h Action
    setTimeout(() => {
        addLog('T+48:00', 'Supervisor Escalation', 'No response from Technician. Escalating to Supervisor (Dr. Sarah).', 'warning');
    }, 5500);

    // T+72h Action
    setTimeout(() => {
        addLog('T+72:00', 'Hospital Head Alert', 'SLA Breach (>72h). Escalating to Hospital Head. Marked "HIGH PRIORITY".', 'critical');
        setSimState('complete');
    }, 8000);
  };

  const handleViewDetails = (task: Task) => {
    setSelectedTask(task);
    setIsDetailModalOpen(true);
  };

  const handleCreateTask = (taskData: Omit<Task, 'id'>) => {
    // Generate a new task ID
    const newId = `TSK-${String(tasks.length + 501).padStart(3, '0')}`;
    const newTask: Task = {
      ...taskData,
      id: newId,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="space-y-6">
      <TaskDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
      />
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateTask}
        technicians={technicians}
      />
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Maintenance Tasks</h2>
          <p className="text-slate-500">Monitor ongoing service requests and escalations.</p>
        </div>
        <div className="flex gap-2">
            {user?.role !== Role.TECHNICIAN && (
                 <>
                    <Button 
                        variant="secondary" 
                        onClick={runEscalationProtocol}
                        disabled={simState === 'running'}
                        className="bg-slate-800 text-white shadow-lg"
                    >
                        {simState === 'running' ? (
                            <><RefreshCw size={16} className="mr-2 animate-spin" /> Running Protocol...</>
                        ) : (
                            <><Clock size={16} className="mr-2" /> Simulate Escalation (72h)</>
                        )}
                    </Button>
                    <Button onClick={() => setIsCreateModalOpen(true)}>+ Create Manual Task</Button>
                 </>
            )}
        </div>
      </div>

      {/* Escalation Simulation Log View */}
      {(simState === 'running' || simState === 'complete') && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <Card className="border-t-4 border-t-blue-600 bg-slate-50">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                            <Timer size={24} className={simState === 'running' ? "animate-pulse" : ""} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Automated Escalation Protocol</h3>
                            <p className="text-xs text-slate-500">Simulating 72-hour workflow logic</p>
                        </div>
                    </div>
                    {simState === 'complete' && (
                        <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full border border-red-200 animate-in zoom-in">
                            INCIDENT ESCALATED
                        </span>
                    )}
                </div>

                <div className="space-y-0 relative">
                    {/* Timeline Line */}
                    <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200"></div>

                    {logs.map((log, idx) => (
                        <div key={idx} className="relative pl-10 pb-6 last:pb-0 animate-in slide-in-from-left-2 duration-300">
                            {/* Timeline Dot */}
                            <div className={`absolute left-0 top-1 w-10 h-10 rounded-full border-4 border-slate-50 flex items-center justify-center z-10 
                                ${log.type === 'critical' ? 'bg-red-500 text-white' : 
                                  log.type === 'success' ? 'bg-green-500 text-white' : 
                                  log.type === 'warning' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'}`}>
                                {log.type === 'critical' ? <ShieldAlert size={16} /> : 
                                 log.type === 'success' ? <MessageSquare size={16} /> : 
                                 log.type === 'warning' ? <AlertCircle size={16} /> : <RefreshCw size={16} />}
                            </div>
                            
                            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm ml-2">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                                        log.type === 'critical' ? 'bg-red-100 text-red-700' : 
                                        log.type === 'success' ? 'bg-green-100 text-green-700' : 
                                        log.type === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                        {log.timestamp}
                                    </span>
                                    <span className="text-xs text-slate-400 font-mono">Process ID: #AUTO-{88392 + idx}</span>
                                </div>
                                <h4 className="font-bold text-slate-800 text-sm">{log.event}</h4>
                                <p className="text-sm text-slate-600 mt-1">{log.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
      )}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Task ID</th>
                <th className="px-6 py-4">Equipment</th>
                <th className="px-6 py-4">Technician</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">WhatsApp</th>
                <th className="px-6 py-4">AI Verification</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedTasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{task.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{task.equipmentName}</td>
                  <td className="px-6 py-4 text-slate-600">{task.technician}</td>
                  <td className="px-6 py-4 text-slate-600">{task.dueDate}</td>
                  <td className="px-6 py-4"><StatusBadge status={task.status} /></td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs ${task.whatsappStatus === 'Read' ? 'text-blue-600' : 'text-slate-500'}`}>
                      <MessageSquare size={14} /> {task.whatsappStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4"><AiStatusBadge status={task.aiStatus} /></td>
                  <td className="px-6 py-4 text-right">
                    <Button 
                        variant="outline" 
                        className="py-1 px-3 text-xs h-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewDetails(task);
                        }}
                    >
                        Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// Sub-component: AI Verification Detail
export const AiVerificationPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Simulation State
  const [analysisStatus, setAnalysisStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [outcome, setOutcome] = useState<'match' | 'mismatch' | null>(null);
  const [whatsappSent, setWhatsappSent] = useState(false);

  // Defense-in-depth: Redirect if unauthorized role accesses component directly
  const isAuthorized = user?.role === Role.ADMIN || user?.role === Role.SUPERVISOR;

  useEffect(() => {
    if (user && !isAuthorized) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, isAuthorized, navigate]);

  // Simulate the Analysis Process
  const runAnalysis = (simulateFailure: boolean) => {
    setAnalysisStatus('analyzing');
    setOutcome(null);
    setWhatsappSent(false);

    // Step 1: Analyze (Simulated Delay)
    setTimeout(() => {
      setAnalysisStatus('complete');
      setOutcome(simulateFailure ? 'mismatch' : 'match');

      // Step 2: If Failure, Trigger Auto-WhatsApp (Simulated Delay)
      if (simulateFailure) {
        setTimeout(() => {
          setWhatsappSent(true);
        }, 1500);
      }
    }, 2000);
  };

  if (!isAuthorized) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-200">
            <BrainCircuit size={24} />
            </div>
            <div>
            <h2 className="text-2xl font-bold text-slate-800">AI Bill & Service Verification</h2>
            <p className="text-slate-500">Automated invoice cross-checking and discrepancy escalation.</p>
            </div>
        </div>
        
        {/* Demo Controls */}
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => { setAnalysisStatus('idle'); setOutcome(null); }} disabled={analysisStatus === 'analyzing'}>
                <RefreshCw size={16} className="mr-2" /> Reset
            </Button>
            <Button 
                onClick={() => runAnalysis(false)} 
                disabled={analysisStatus === 'analyzing'}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
                Simulate Success
            </Button>
            <Button 
                onClick={() => runAnalysis(true)} 
                disabled={analysisStatus === 'analyzing'}
                className="bg-rose-600 hover:bg-rose-700 text-white"
            >
                Simulate Bill Mismatch
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Upload & Preview Section */}
        <Card title="Uploaded Evidence" className="h-full">
           <div className="space-y-6">
             <div className="flex gap-4">
                <div className="w-1/2 aspect-[4/3] bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center relative overflow-hidden group">
                   <ImageIcon size={32} className="text-slate-400 mb-2" />
                   <span className="text-xs font-semibold text-slate-500">Equipment Photo</span>
                   <span className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded">Part: Filter Unit</span>
                </div>
                <div className="w-1/2 aspect-[4/3] bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center relative">
                   <FileWarning size={32} className="text-slate-400 mb-2" />
                   <span className="text-xs font-semibold text-slate-500">Service Bill/Invoice</span>
                   <span className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded">Total: $450.00</span>
                </div>
             </div>
             
             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2 text-sm">Task Context</h4>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <span className="text-slate-500">Equipment:</span>
                    <span className="font-medium text-slate-800">Ventilator V-800</span>
                    <span className="text-slate-500">Service Type:</span>
                    <span className="font-medium text-slate-800">Filter Replacement</span>
                    <span className="text-slate-500">Expected Cost:</span>
                    <span className="font-medium text-slate-800">$120.00 - $150.00</span>
                </div>
             </div>
             
             {analysisStatus === 'idle' && (
                 <div className="text-center py-8">
                     <p className="text-slate-500 text-sm mb-4">Ready to analyze uploaded documents against service records.</p>
                     <Button className="w-full py-3" onClick={() => runAnalysis(false)}>
                         <BrainCircuit size={18} className="mr-2" /> Start AI Analysis
                     </Button>
                 </div>
             )}
           </div>
        </Card>

        {/* AI Analysis Result Section */}
        <Card title="Analysis Findings" className="h-full relative overflow-hidden">
           {analysisStatus === 'analyzing' && (
               <div className="absolute inset-0 bg-white/90 z-10 flex flex-col items-center justify-center space-y-4">
                   <div className="relative">
                       <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                       <BrainCircuit className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
                   </div>
                   <p className="font-medium text-slate-600 animate-pulse">Cross-referencing bill with visual evidence...</p>
               </div>
           )}

           {analysisStatus === 'idle' && (
               <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                   Waiting for analysis to begin...
               </div>
           )}

           {analysisStatus === 'complete' && outcome === 'match' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <div className="flex items-center gap-4 p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                       <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
                           <CheckCircle size={28} />
                       </div>
                       <div>
                           <h3 className="font-bold text-emerald-900 text-lg">Verification Successful</h3>
                           <p className="text-emerald-700 text-sm">Bill matches the identified service and parts.</p>
                       </div>
                   </div>

                   <div className="space-y-3">
                       <h4 className="font-semibold text-slate-800 text-sm">Match Details</h4>
                       <div className="flex justify-between items-center p-3 border border-slate-100 rounded bg-white">
                           <span className="text-slate-600 text-sm">Visual Part ID</span>
                           <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">FLT-2024-X</span>
                           <span className="text-emerald-600 font-bold text-sm">MATCH</span>
                       </div>
                       <div className="flex justify-between items-center p-3 border border-slate-100 rounded bg-white">
                           <span className="text-slate-600 text-sm">Invoice Cost</span>
                           <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">$145.00</span>
                           <span className="text-emerald-600 font-bold text-sm">VALID</span>
                       </div>
                   </div>

                   <Button 
                     className="w-full bg-emerald-600 hover:bg-emerald-700"
                     onClick={() => {
                       alert('Task approved and closed successfully! The maintenance task has been marked as completed and verified.');
                       // In a real app, this would update the task status via API
                       // For demo mode, we just show a success message
                     }}
                   >
                     Approve & Close Task
                   </Button>
               </div>
           )}

           {analysisStatus === 'complete' && outcome === 'mismatch' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   {/* Alert Header */}
                   <div className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-lg">
                       <div className="p-2 bg-red-100 rounded-full text-red-600 mt-1">
                           <ShieldAlert size={28} />
                       </div>
                       <div>
                           <h3 className="font-bold text-red-900 text-lg">Discrepancy Detected</h3>
                           <p className="text-red-700 text-sm">Invoice details do not match the service performed.</p>
                       </div>
                   </div>

                   {/* Analysis Details */}
                   <div className="space-y-3">
                       <h4 className="font-semibold text-slate-800 text-sm">Discrepancy Report & Explanation</h4>
                       <div className="bg-white border border-red-200 rounded-lg p-3 space-y-2">
                           <div className="flex justify-between text-sm">
                               <span className="text-slate-500">Identified Service:</span>
                               <span className="font-medium">Standard Filter Replace</span>
                           </div>
                           <div className="flex justify-between text-sm">
                               <span className="text-slate-500">Billed Item:</span>
                               <span className="font-bold text-red-600">Full Motor Assembly ($450)</span>
                           </div>
                           <div className="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-600 bg-red-50/50 p-2 rounded">
                               <strong className="text-red-700 block mb-1 flex items-center gap-1"><BrainCircuit size={10} /> AI Diagnosis:</strong>
                               The uploaded invoice lists 'Full Motor Assembly' ($450), but the visual evidence confirms only 'Filter Replacement' ($120). Discrepancy of $330 detected.
                           </div>
                       </div>
                   </div>

                   {/* Automated Escalation Section */}
                   <div className="pt-2">
                       <div className={`transition-all duration-500 border rounded-xl overflow-hidden ${whatsappSent ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200'}`}>
                           <div className="p-3 border-b border-black/5 bg-slate-100/50 flex justify-between items-center">
                               <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Automated Protocol</span>
                               {whatsappSent ? (
                                   <span className="flex items-center gap-1 text-[10px] font-bold bg-green-200 text-green-800 px-2 py-0.5 rounded-full">
                                       <CheckCircle size={10} /> SENT
                                   </span>
                               ) : (
                                   <span className="flex items-center gap-1 text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
                                       SENDING...
                                   </span>
                               )}
                           </div>
                           <div className="p-4 flex items-start gap-3">
                               <div className="p-2 bg-green-500 text-white rounded-full shrink-0">
                                   <MessageSquare size={18} />
                               </div>
                               <div>
                                   <p className="text-sm font-semibold text-slate-800">Notify Supervisor</p>
                                   <p className="text-xs text-slate-500 mt-1 mb-2">
                                       "Alert: Billing discrepancy detected for Ventilator V-800. Inv #9923 ($450) mismatches Service Type. Review required."
                                   </p>
                                   {whatsappSent && (
                                       <p className="text-[10px] text-green-700 font-medium animate-pulse">
                                           ✓ Delivered to Supervisor's WhatsApp (+1 555-0192)
                                       </p>
                                   )}
                               </div>
                           </div>
                       </div>
                   </div>
               </div>
           )}
        </Card>
      </div>
    </div>
  );
};

// Sub-component: Calendar
export const CalendarPage: React.FC = () => {
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h2 className="text-2xl font-bold text-slate-800">Maintenance Calendar</h2>
         <div className="flex gap-2">
           <Button variant="outline">Day</Button>
           <Button variant="outline">Week</Button>
           <Button variant="primary" className="bg-slate-800">Month</Button>
         </div>
      </div>
      
      <Card className="p-0 overflow-hidden">
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center py-2 text-sm font-semibold text-slate-600">
           <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>
        <div className="grid grid-cols-7 auto-rows-[120px] divide-x divide-y divide-slate-200">
          {days.map((day) => (
             <div key={day} className="p-2 relative hover:bg-slate-50 transition-colors group">
               <span className={`text-sm font-medium ${day === 15 ? 'bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded-full' : 'text-slate-700'}`}>
                 {day <= 30 ? day : ''}
               </span>
               
               {day === 15 && (
                 <div className="mt-2 text-xs bg-red-100 text-red-700 p-1.5 rounded border border-red-200 cursor-pointer hover:shadow-md">
                   <div className="font-semibold">MRI Scanner</div>
                   <div>Overdue (John)</div>
                 </div>
               )}
               {day === 18 && (
                 <div className="mt-2 text-xs bg-blue-100 text-blue-700 p-1.5 rounded border border-blue-200 cursor-pointer">
                    <div className="font-semibold">X-Ray Machine</div>
                    <div>Scheduled</div>
                 </div>
               )}
             </div>
          ))}
        </div>
      </Card>
    </div>
  )
}