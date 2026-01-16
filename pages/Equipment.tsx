import React, { useState, useEffect } from 'react';
import { Card, Button, StatusBadge, QrScannerModal } from '../components/ui';
import { QRCodeModal } from '../components/QRCodeModal';
import { ManageEquipmentModal } from '../components/ManageEquipmentModal';
import { MOCK_EQUIPMENT } from '../constants';
import { QrCode, Search, Filter, Upload, Printer, Download, Save, Plus, Lock, Power, FileText, Scan, ArrowLeft, Calendar, MapPin, Building, Phone, Mail, FileCheck, Activity, DollarSign, Clock, CalendarDays } from 'lucide-react';
import { Status, Role, Equipment } from '../types';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { exportEquipmentToPDF, exportEquipmentToExcel } from '../utils/export';

// Sub-component: Registration Form
export const EquipmentRegistration: React.FC = () => {
  const [generatedQR, setGeneratedQR] = useState<boolean>(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Define authorized roles: Only Admin and Supervisor can register equipment
  const isAuthorized = user?.role === Role.ADMIN || user?.role === Role.SUPERVISOR;

  // Defense-in-depth: Redirect if unauthorized role accesses component directly
  useEffect(() => {
    if (user && !isAuthorized) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, isAuthorized, navigate]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to save would go here
    setGeneratedQR(true);
  };

  // Prevent rendering content for unauthorized users
  if (!isAuthorized) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Register Equipment</h2>
          <p className="text-slate-500">Add new assets to the OPTIVUS system.</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/equipment')}>
           Back to List
        </Button>
      </div>

      <form onSubmit={handleSave}>
        <Card className="space-y-6">
          {/* Section 1: Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Equipment Name</label>
                <input required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="e.g. MRI Scanner" />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Model Number</label>
                <input className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="e.g. GE-300" />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Serial Number</label>
                <input className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="SN-XXXXX" />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Department</label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                  <option>Radiology</option>
                  <option>ICU</option>
                  <option>Surgery</option>
                  <option>Pediatrics</option>
                </select>
             </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
             <h3 className="text-lg font-semibold text-slate-800 mb-4">Vendor & Maintenance Details</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-700">Vendor Name</label>
                   <input className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Supplier Ltd." />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-700">Assigned Technician</label>
                   <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                     <option>John Doe</option>
                     <option>Sarah Smith</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-700">Maintenance Frequency</label>
                   <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                     <option>Monthly</option>
                     <option>Quarterly</option>
                     <option>Bi-Annually</option>
                     <option>Yearly</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-700">AMC Expiry</label>
                   <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
             </div>
          </div>

           <div className="border-t border-slate-100 pt-6">
             <h3 className="text-lg font-semibold text-slate-800 mb-4">Documentation</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 cursor-pointer transition-colors">
                  <Upload className="text-slate-400 mb-2" />
                  <span className="text-sm font-medium text-slate-600">Equipment Image</span>
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 cursor-pointer transition-colors">
                  <Upload className="text-slate-400 mb-2" />
                  <span className="text-sm font-medium text-slate-600">Invoice PDF</span>
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 cursor-pointer transition-colors">
                  <Upload className="text-slate-400 mb-2" />
                  <span className="text-sm font-medium text-slate-600">AMC Contract</span>
                </div>
             </div>
           </div>

           <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
             <Button type="button" variant="outline" onClick={() => navigate('/equipment')}>Cancel</Button>
             <Button type="submit"><Save size={18} /> Save & Generate QR</Button>
           </div>
        </Card>
      </form>

      {generatedQR && (
        <Card className="bg-green-50 border-green-200">
           <div className="flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
                   <QrCode size={64} className="text-slate-800" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-green-800">Registration Successful!</h3>
                   <p className="text-green-700">EQ-2024-005 has been added to the registry.</p>
                </div>
             </div>
             <div className="flex gap-2">
                <Button variant="outline" className="bg-white"><Printer size={18} /> Print Label</Button>
                <Button variant="outline" className="bg-white"><Download size={18} /> Download PNG</Button>
             </div>
           </div>
        </Card>
      )}
    </div>
  );
};

// Sub-component: Equipment Detail View
export const EquipmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // QR Code Modal State
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  
  // Find equipment by ID (or use first one as fallback if not found in mock for demo stability)
  const equipment = MOCK_EQUIPMENT.find(e => e.id === id) || MOCK_EQUIPMENT[0];

  const MOCK_HISTORY_LOGS = [
    { date: '2024-01-15', type: 'Routine Maintenance', technician: 'John Doe', status: 'Completed', notes: 'Replaced filters and calibrated sensors.' },
    { date: '2023-10-10', type: 'Repair', technician: 'Sarah Smith', status: 'Completed', notes: 'Fixed power supply unit.' },
    { date: '2023-06-20', type: 'Installation', technician: 'System Admin', status: 'Completed', notes: 'Initial setup and testing.' },
  ];

  return (
    <div className="space-y-6">
      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        equipment={equipment || null}
      />
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => navigate('/equipment')} className="p-2 h-10 w-10">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              {equipment?.name} 
              <StatusBadge status={equipment?.status || Status.PENDING} />
            </h2>
            <p className="text-slate-500 font-mono text-sm">{equipment?.id} • {equipment?.model}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
           <Button variant="outline" onClick={() => setIsQRModalOpen(true)}>
             <Printer size={16} className="mr-2" /> Print QR
           </Button>
           {(user?.role === Role.ADMIN || user?.role === Role.SUPERVISOR) && (
              <Button><FileText size={16} className="mr-2" /> Edit Details</Button>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Quick Stats & Image */}
        <div className="space-y-6 lg:col-span-1">
          <Card className="p-0 overflow-hidden">
             <div className="aspect-video bg-slate-100 flex items-center justify-center border-b border-slate-200">
                <Scan size={48} className="text-slate-300" />
                <span className="ml-2 text-slate-400 font-medium">No Image Available</span>
             </div>
             <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg text-blue-900">
                   <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      <span className="text-sm font-semibold">Next Service</span>
                   </div>
                   <span className="text-sm font-bold">{equipment?.nextServiceDate}</span>
                </div>
                <div className="space-y-3 pt-2">
                   <div className="flex items-center gap-3 text-slate-600">
                      <MapPin size={18} className="text-slate-400" />
                      <div>
                         <p className="text-xs text-slate-400 uppercase tracking-wide">Location</p>
                         <p className="font-medium text-slate-800">{equipment?.location}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3 text-slate-600">
                      <Building size={18} className="text-slate-400" />
                      <div>
                         <p className="text-xs text-slate-400 uppercase tracking-wide">Department</p>
                         <p className="font-medium text-slate-800">{equipment?.department}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3 text-slate-600">
                      <Activity size={18} className="text-slate-400" />
                      <div>
                         <p className="text-xs text-slate-400 uppercase tracking-wide">Serial Number</p>
                         <p className="font-medium text-slate-800">{equipment?.serial}</p>
                      </div>
                   </div>
                </div>
             </div>
          </Card>

          <Card title="Vendor Information">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800">{equipment?.vendor}</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                   <Phone size={14} /> <span>+1 (555) 000-0000</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                   <Mail size={14} /> <span>support@{equipment?.vendor.toLowerCase().replace(' ', '')}.com</span>
                </div>
              </div>
              <div className="pt-2">
                 <Button variant="outline" className="w-full text-xs">Contact Support</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Details Tabs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Asset Lifecycle Card (New) */}
          <Card title="Asset Lifecycle & Purchase Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-green-50 text-green-600 rounded">
                            <DollarSign size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Purchase Cost</p>
                            <p className="font-medium text-slate-800">{equipment?.purchaseCost || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded">
                            <CalendarDays size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Purchase Date</p>
                            <p className="font-medium text-slate-800">{equipment?.purchaseDate || 'N/A'}</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-amber-50 text-amber-600 rounded">
                            <FileCheck size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Warranty Expiry</p>
                            <p className="font-medium text-slate-800">{equipment?.warrantyExpiry || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded">
                            <Clock size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Est. Life Expectancy</p>
                            <p className="font-medium text-slate-800">{equipment?.lifeExpectancy || 'N/A'}</p>
                        </div>
                    </div>
                </div>
            </div>
          </Card>

          <Card title="Maintenance History">
             <div className="space-y-6">
               {MOCK_HISTORY_LOGS.map((log, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-slate-200 last:border-0 pb-6 last:pb-0">
                     <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-500"></div>
                     <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                        <h4 className="font-bold text-slate-800">{log.type}</h4>
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">{log.date}</span>
                     </div>
                     <p className="text-sm text-slate-600 mb-2">{log.notes}</p>
                     <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">{log.technician}</span>
                        <span>•</span>
                        <span className="text-green-600 font-medium">{log.status}</span>
                     </div>
                  </div>
               ))}
             </div>
             <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <Button variant="outline" className="text-sm">View Full History</Button>
             </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Upcoming Tasks">
                <div className="flex items-center justify-center h-32 text-slate-500 text-sm italic">
                   No scheduled tasks for this week.
                </div>
             </Card>
             <Card title="Documents">
                <div className="space-y-3">
                   <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-red-50 text-red-600 rounded">
                            <FileText size={18} />
                         </div>
                         <div>
                            <p className="text-sm font-medium text-slate-800">User Manual.pdf</p>
                            <p className="text-xs text-slate-500">2.4 MB</p>
                         </div>
                      </div>
                      <Download size={16} className="text-slate-400" />
                   </div>
                   <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-blue-50 text-blue-600 rounded">
                            <FileCheck size={18} />
                         </div>
                         <div>
                            <p className="text-sm font-medium text-slate-800">AMC Contract.pdf</p>
                            <p className="text-xs text-slate-500">1.1 MB</p>
                         </div>
                      </div>
                      <Download size={16} className="text-slate-400" />
                   </div>
                </div>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component: Equipment List
export const EquipmentList: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Use local state to handle updates (deactivation)
  const [equipmentList, setEquipmentList] = useState(MOCK_EQUIPMENT);
  const [searchTerm, setSearchTerm] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  // Logic to determine if user has management privileges
  const canManage = user?.role === Role.ADMIN || user?.role === Role.SUPERVISOR;

  // Filter equipment based on search term
  const filteredEquipment = equipmentList.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    setEquipmentList(prev => prev.map(item => {
      if (item.id === id) {
         // Toggle between INACTIVE and PENDING (default "Active" state for this demo context)
         const newStatus = item.status === Status.INACTIVE ? Status.PENDING : Status.INACTIVE;
         return { ...item, status: newStatus };
      }
      return item;
    }));
  };

  const handleExport = (type: string) => {
    if (type === 'PDF') {
      exportEquipmentToPDF(filteredEquipment);
    } else if (type === 'Excel') {
      exportEquipmentToExcel(filteredEquipment);
    }
  };

  const handleManage = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
    setIsManageModalOpen(true);
  };

  const handleSaveEquipment = (updatedEquipment: Equipment) => {
    setEquipmentList(prev => prev.map(item => 
      item.id === updatedEquipment.id ? updatedEquipment : item
    ));
  };

  const handleScan = (data: string) => {
    // Attempt to find equipment by ID match
    const found = MOCK_EQUIPMENT.find(e => e.id === data);
    
    if (found) {
        // Navigate to details page if equipment found
        navigate(`/equipment/${found.id}`);
    } else {
        // Fallback for demo or if ID not found directly
        setSearchTerm(data);
    }
    setIsScannerOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Scanner Modal Component */}
      <QrScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} onScan={handleScan} />
      
      {/* Manage Equipment Modal */}
      <ManageEquipmentModal
        isOpen={isManageModalOpen}
        onClose={() => {
          setIsManageModalOpen(false);
          setSelectedEquipment(null);
        }}
        equipment={selectedEquipment}
        onSave={handleSaveEquipment}
      />

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => {
          setIsQRModalOpen(false);
          setSelectedEquipment(null);
        }}
        equipment={selectedEquipment}
      />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Equipment Inventory</h2>
          <p className="text-slate-500">Manage and track all hospital assets.</p>
        </div>
        
        <div className="flex gap-3 flex-wrap">
            {canManage && (
                <>
                    <Button variant="outline" onClick={() => handleExport('PDF')}>
                        <FileText size={16} className="mr-2" /> Download PDF
                    </Button>
                    <Button variant="outline" onClick={() => handleExport('Excel')}>
                        <Download size={16} className="mr-2" /> Download Excel
                    </Button>
                </>
            )}
            
            {/* Register Button: Disabled for Technicians */}
            <Button 
                onClick={() => canManage && navigate('/equipment/new')}
                disabled={!canManage}
                title={!canManage ? "Access Restricted: Admins & Supervisors Only" : "Register New Equipment"}
                className={!canManage ? "opacity-60 cursor-not-allowed bg-slate-100 text-slate-500 hover:bg-slate-100 shadow-none border-slate-200" : ""}
                variant={canManage ? 'primary' : 'outline'}
            >
                {canManage ? <Plus size={18} className="mr-2 inline" /> : <Lock size={16} className="mr-2 inline" />}
                Register Equipment
            </Button>
        </div>
      </div>

      <Card>
        {/* Filters and Actions */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 flex gap-2">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
                <input 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, model, or ID..." 
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
            {/* Scan Button - Accessible to all roles */}
            <Button 
                onClick={() => setIsScannerOpen(true)}
                variant="secondary" 
                className="bg-slate-800 hover:bg-slate-900 text-white shadow-md whitespace-nowrap"
            >
                <Scan size={18} className="mr-2" /> Scan QR
            </Button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 md:pb-0">
             <select className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-700 outline-none">
                <option>All Departments</option>
                <option>Radiology</option>
                <option>Surgery</option>
             </select>
             <select className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-700 outline-none">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Under Maintenance</option>
                <option>Inactive</option>
             </select>
             <Button variant="outline"><Filter size={18} /> Filters</Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">ID & Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Next Service</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEquipment.length > 0 ? (
                filteredEquipment.map((item) => (
                  <tr 
                    key={item.id} 
                    onClick={() => navigate(`/equipment/${item.id}`)}
                    className={`transition-colors cursor-pointer group ${item.status === Status.INACTIVE ? 'bg-slate-50 opacity-75 grayscale-[50%]' : 'hover:bg-slate-50'}`}
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</div>
                      <div className="text-xs text-slate-500">{item.id} • {item.model}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{item.department}</td>
                    <td className="px-6 py-4 text-slate-600">{item.vendor}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-6 py-4 text-slate-600">{item.nextServiceDate}</td>
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors" 
                          title="View QR"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEquipment(item);
                            setIsQRModalOpen(true);
                          }}
                        >
                          <QrCode size={18} />
                        </button>
                        {canManage && (
                          <>
                            <Button 
                              variant="outline" 
                              className="py-1 px-3 text-xs h-8"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleManage(item);
                              }}
                            >
                              Manage
                            </Button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); toggleStatus(item.id); }}
                              className={`p-1.5 transition-colors rounded ${item.status === Status.INACTIVE ? 'text-green-600 hover:bg-green-50' : 'text-slate-400 hover:text-red-600 hover:bg-red-50'}`}
                              title={item.status === Status.INACTIVE ? "Activate Equipment" : "Deactivate Equipment"}
                            >
                                <Power size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center text-slate-500 bg-slate-50/50">
                      <div className="flex flex-col items-center gap-2">
                         <Search size={32} className="text-slate-300" />
                         <p>No equipment found matching "{searchTerm}"</p>
                         <Button variant="outline" onClick={() => setSearchTerm('')} className="mt-2 text-xs">Clear Search</Button>
                      </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination (Visual only) */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500">
          <span>Showing {filteredEquipment.length} of {equipmentList.length} items</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50">Next</button>
          </div>
        </div>
      </Card>
    </div>
  );
};