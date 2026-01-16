import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { Card, StatusBadge, Button } from '../components/ui';
import { TaskDetailModal } from '../components/TaskDetailModal';
import { MOCK_TASKS } from '../constants';
import { 
  AlertCircle, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Wrench, 
  ClipboardList, 
  Users, 
  ShieldAlert, 
  TrendingUp,
  Activity,
  CalendarDays,
  MoreHorizontal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role, Task } from '../types';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const role = user?.role || Role.TECHNICIAN;
  
  // Task Detail Modal State
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const handleViewDetails = (task: Task) => {
    setSelectedTask(task);
    setIsDetailModalOpen(true);
  };

  // --- Date Context ---
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  // --- Role-Based Statistics Configuration ---

  // Admin Stats
  const adminStats = [
    { label: 'Total Equipment', value: '1,240', sub: '+12 this week', icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-100/50', border: 'border-blue-200' },
    { label: 'System Compliance', value: '98.5%', sub: '+0.5% vs target', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-100/50', border: 'border-emerald-200' },
    { label: 'Avg Downtime', value: '4.2h', sub: '-12% reduction', icon: Clock, color: 'text-violet-600', bg: 'bg-violet-100/50', border: 'border-violet-200' },
    { label: 'Critical Alerts', value: '3', sub: 'Action Required', icon: ShieldAlert, color: 'text-rose-600', bg: 'bg-rose-100/50', border: 'border-rose-200' },
  ];

  // Supervisor Stats
  const supervisorStats = [
    { label: 'Pending Reviews', value: '12', sub: 'AI Verified', icon: ClipboardList, color: 'text-blue-600', bg: 'bg-blue-100/50', border: 'border-blue-200' },
    { label: 'Technicians Active', value: '8/12', sub: 'Currently On-Shift', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100/50', border: 'border-indigo-200' },
    { label: 'Escalations', value: '5', sub: '2 High Priority', icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-100/50', border: 'border-orange-200' },
    { label: 'Weekly Completion', value: '92%', sub: 'Trending Up', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100/50', border: 'border-emerald-200' },
  ];

  // Technician Stats
  const techStats = [
    { label: 'My Pending Tasks', value: '5', sub: '2 Due Today', icon: ClipboardList, color: 'text-blue-600', bg: 'bg-blue-100/50', border: 'border-blue-200' },
    { label: 'Completed Today', value: '3', sub: 'Great progress!', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100/50', border: 'border-emerald-200' },
    { label: 'On-Time Score', value: '98%', sub: 'Top 10% Rank', icon: ArrowUpRight, color: 'text-violet-600', bg: 'bg-violet-100/50', border: 'border-violet-200' },
  ];

  // --- Chart Data ---

  const monthlyData = [
    { name: 'Jan', completed: 65, overdue: 4, efficiency: 92 },
    { name: 'Feb', completed: 72, overdue: 3, efficiency: 94 },
    { name: 'Mar', completed: 85, overdue: 5, efficiency: 91 },
    { name: 'Apr', completed: 78, overdue: 2, efficiency: 96 },
    { name: 'May', completed: 90, overdue: 1, efficiency: 98 },
    { name: 'Jun', completed: 88, overdue: 2, efficiency: 97 },
  ];

  const downtimeData = [
    { name: 'Week 1', downtime: 24, previous: 28 },
    { name: 'Week 2', downtime: 18, previous: 22 },
    { name: 'Week 3', downtime: 12, previous: 15 },
    { name: 'Week 4', downtime: 8, previous: 10 },
  ];

  const statusDistribution = [
    { name: 'Completed', value: 450, color: '#10b981' }, 
    { name: 'Pending', value: 120, color: '#f59e0b' },   
    { name: 'Overdue', value: 25, color: '#ef4444' },    
    { name: 'In Progress', value: 80, color: '#3b82f6' }, 
  ];

  // Select stats based on role
  let stats = techStats; 
  if (role === Role.ADMIN || role === Role.HOSPITAL_HEAD) stats = adminStats;
  if (role === Role.SUPERVISOR) stats = supervisorStats;

  // --- Render Helpers ---

  const renderAdminCharts = () => (
    <>
      <Card title="Monthly Maintenance Efficiency" className="lg:col-span-2 shadow-sm border-slate-200">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" height={36} iconType="circle"/>
              <Area type="monotone" dataKey="efficiency" name="Efficiency Score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEfficiency)" strokeWidth={3} />
              <Area type="monotone" dataKey="completed" name="Tasks Completed" stroke="#10b981" fill="none" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Downtime Reduction Analysis" className="shadow-sm border-slate-200">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={downtimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Legend verticalAlign="top" height={36}/>
              <Line type="monotone" dataKey="downtime" name="Current Month (Hrs)" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="previous" name="Previous Month" stroke="#cbd5e1" strokeWidth={2} dot={false} strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </>
  );

  const renderSupervisorCharts = () => (
    <>
      <Card title="Task Status Distribution" className="lg:col-span-1 shadow-sm border-slate-200">
        <div className="h-[300px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                cornerRadius={6}
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle"/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Team Completion Velocity" className="lg:col-span-2 shadow-sm border-slate-200">
         <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={0}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                <Legend verticalAlign="top" height={36} iconType="circle"/>
                <Bar dataKey="completed" name="On Time" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="overdue" name="Delayed" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
         </div>
      </Card>
    </>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <TaskDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
      />
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="relative z-10">
           <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-1">
              <CalendarDays size={16} />
              {today}
           </div>
           <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
             Good Morning, {user?.name.split(' ')[0]}
           </h1>
           <p className="text-slate-500 mt-2 max-w-xl">
              {role === Role.TECHNICIAN 
                ? "You have 5 pending maintenance tasks today. Keep up the great work!" 
                : "System operational status is normal. 98% of equipment is currently online."}
           </p>
        </div>
        <div className="flex gap-3 relative z-10">
          {(role === Role.ADMIN || role === Role.HOSPITAL_HEAD) && (
            <Button variant="outline" className="bg-white hover:bg-slate-50 text-slate-600 border-slate-300" onClick={() => navigate('/reports')}>
              <Activity size={16} className="mr-2" /> System Report
            </Button>
          )}
          {(role === Role.ADMIN || role === Role.SUPERVISOR) && (
            <Button className="shadow-lg shadow-blue-500/20" onClick={() => navigate('/equipment/new')}>
              + Add New Asset
            </Button>
          )}
        </div>
        
        {/* Decorative Background Element */}
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none opacity-50 md:opacity-100"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-6 shadow-sm border ${stat.border} hover:shadow-md transition-shadow duration-300 cursor-default group`}>
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon size={22} />
              </div>
              {stat.label.includes('Pending') || stat.label.includes('Alerts') ? (
                 <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-1 rounded-full">
                    Action Needed
                 </span>
              ) : (
                 <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    On Track
                 </span>
              )}
            </div>
            <div className="mt-4">
               <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{stat.value}</h3>
               <p className="text-sm font-medium text-slate-500 mt-1">{stat.label}</p>
               <p className={`text-xs mt-3 flex items-center gap-1.5 font-medium ${stat.color}`}>
                  {stat.sub.includes('-') ? <TrendingUp size={14} className="rotate-180" /> : <TrendingUp size={14} />}
                  {stat.sub}
               </p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Data Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {(role === Role.ADMIN || role === Role.HOSPITAL_HEAD) && renderAdminCharts()}
        {role === Role.SUPERVISOR && renderSupervisorCharts()}
        
        {/* Recent Activity List */}
        <Card 
          title={role === Role.TECHNICIAN ? "My Priority Tasks" : "Live Activity Feed"} 
          className={role === Role.TECHNICIAN ? "lg:col-span-3 border-slate-200" : "lg:col-span-3 lg:col-start-1 border-slate-200"}
          action={<Button variant="outline" className="text-xs h-8 px-2" onClick={() => navigate('/tasks')}><MoreHorizontal size={16} /></Button>}
        >
          <div className="overflow-x-auto -mx-6">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50/80 text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Equipment Details</th>
                  <th className="px-6 py-4">Assigned To</th>
                  <th className="px-6 py-4">Timeline</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_TASKS.slice(0, 5).map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-200">
                             <Wrench size={14} />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800">{task.equipmentName}</div>
                            <div className="text-xs text-slate-400 font-mono">{task.id}</div>
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                             {task.technician.charAt(0)}
                          </div>
                          {task.technician}
                       </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${task.status === 'Overdue' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                        <CalendarDays size={12} />
                        {task.dueDate}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {role === Role.TECHNICIAN ? (
                        <Button 
                          className="py-1.5 px-4 text-xs h-8 shadow-sm bg-blue-600 hover:bg-blue-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails(task);
                          }}
                        >
                          Start
                        </Button>
                      ) : (
                        <Button 
                          variant="outline" 
                          className="py-1.5 px-4 text-xs h-8 bg-white border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails(task);
                          }}
                        >
                          View Details
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-center">
             <button className="text-xs font-semibold text-slate-400 hover:text-blue-600 uppercase tracking-wide transition-colors" onClick={() => navigate('/tasks')}>
                View All Maintenance Tasks
             </button>
          </div>
        </Card>
      </div>
    </div>
  );
};