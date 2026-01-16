import React, { useState, useEffect } from 'react';
import { Card, Button, StatusBadge } from '../components/ui';
import { UserModal } from '../components/UserModal';
import { VendorModal } from '../components/VendorModal';
import { usersAPI } from '../utils/api';
import { Shield, Smartphone, Lock, User, Bell, Building, Phone, Mail, Trash2, Edit, Loader2, FileText, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { exportVendorsToPDF, exportVendorsToExcel } from '../utils/export';

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
  department?: string;
  whatsapp?: string;
  status?: string;
}

export const TechniciansPage: React.FC = () => {
  const { user } = useAuth();
  const isHead = user?.role === Role.HOSPITAL_HEAD;
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserData | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [vendors, setVendors] = useState([
    { id: 1, name: 'GE Healthcare', contact: 'Robert Chen', phone: '+1 (555) 0123', email: 'support@ge.com', equipment: 12 },
    { id: 2, name: 'Philips Medical', contact: 'Sarah Miller', phone: '+1 (555) 0124', email: 'service@philips.com', equipment: 8 },
    { id: 3, name: 'Dräger', contact: 'James Wilson', phone: '+1 (555) 0125', email: 'tech@draeger.com', equipment: 5 },
  ]);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<typeof vendors[0] | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await usersAPI.getAll();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (userData: any) => {
    await usersAPI.create(userData);
    await fetchUsers();
  };

  const handleUpdateUser = async (userData: any) => {
    if (!editingUser?._id) return;
    await usersAPI.update(editingUser._id, userData);
    await fetchUsers();
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      setDeletingId(userId);
      await usersAPI.delete(userId);
      await fetchUsers();
    } catch (err: any) {
      alert(err.message || 'Failed to delete user');
    } finally {
      setDeletingId(null);
    }
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user: UserData) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleVendorEdit = (vendor: typeof vendors[0]) => {
    setEditingVendor(vendor);
    setIsVendorModalOpen(true);
  };

  const handleVendorSave = (updatedVendor: typeof vendors[0]) => {
    setVendors(prev => prev.map(v => v.id === updatedVendor.id ? updatedVendor : v));
  };

  const handleVendorEmail = (vendor: typeof vendors[0]) => {
    const subject = encodeURIComponent('Equipment Maintenance Inquiry - OPTIVUS');
    const body = encodeURIComponent(`Dear ${vendor.contact},\n\nWe hope this message finds you well. We would like to discuss equipment maintenance matters related to ${vendor.name}.\n\nPlease let us know your availability for a call or meeting.\n\nBest regards,\nOPTIVUS Team`);
    window.location.href = `mailto:${vendor.email}?subject=${subject}&body=${body}`;
  };

  const handleExportVendors = (type: string) => {
    if (type === 'PDF') {
      exportVendorsToPDF(vendors);
    } else if (type === 'Excel') {
      exportVendorsToExcel(vendors);
    }
  };

  return (
    <div className="space-y-6">
      <UserModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={editingUser ? handleUpdateUser : handleCreateUser}
        user={editingUser}
        mode={editingUser ? 'edit' : 'create'}
      />

      <VendorModal
        isOpen={isVendorModalOpen}
        onClose={() => {
          setIsVendorModalOpen(false);
          setEditingVendor(null);
        }}
        vendor={editingVendor}
        onSave={handleVendorSave}
      />

      <div className="flex justify-between items-center">
         <h2 className="text-2xl font-bold text-slate-800">Technicians & Vendors</h2>
         {/* Hide Add button for Hospital Head */}
         {!isHead && <Button onClick={openCreateModal}>+ Add New User</Button>}
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <Card title="Technician Team">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 size={32} className="animate-spin text-blue-600" />
            <span className="ml-3 text-slate-600">Loading users...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">WhatsApp</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                      No users found. Click "+ Add New User" to create one.
                    </td>
                  </tr>
                ) : (
                  users.map((tech) => (
                    <tr key={tech._id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900">{tech.name}</td>
                      <td className="px-6 py-4 text-slate-600">{tech.email}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {tech.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{tech.department || '-'}</td>
                      <td className="px-6 py-4 text-slate-600 flex items-center gap-2">
                        {tech.whatsapp ? (
                          <>
                            <Smartphone size={14} className="text-green-600" />
                            {tech.whatsapp}
                          </>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={tech.status || 'Active'} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        {!isHead ? (
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              className="py-1 px-3 text-xs h-8"
                              onClick={() => openEditModal(tech)}
                            >
                              <Edit size={14} className="mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              className="py-1 px-3 text-xs h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleDeleteUser(tech._id)}
                              disabled={deletingId === tech._id}
                            >
                              {deletingId === tech._id ? (
                                <Loader2 size={14} className="animate-spin" />
                              ) : (
                                <Trash2 size={14} />
                              )}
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
        )}
      </Card>

      <Card title="Vendor Partners">
        <div className="mb-4 flex justify-end gap-3">
          {!isHead && (
            <>
              <Button variant="outline" onClick={() => handleExportVendors('PDF')}>
                <FileText size={16} className="mr-2" /> Download PDF
              </Button>
              <Button variant="outline" onClick={() => handleExportVendors('Excel')}>
                <Download size={16} className="mr-2" /> Download Excel
              </Button>
            </>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Vendor Name</th>
                <th className="px-6 py-4">Contact Person</th>
                <th className="px-6 py-4">Contact Info</th>
                <th className="px-6 py-4">Active Equipment</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{vendor.name}</td>
                  <td className="px-6 py-4 text-slate-600">{vendor.contact}</td>
                  <td className="px-6 py-4 text-slate-600">
                     <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1"><Phone size={12} className="text-slate-400"/> {vendor.phone}</span>
                        <span className="flex items-center gap-1"><Mail size={12} className="text-slate-400"/> {vendor.email}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {vendor.equipment} Units
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {/* Conditional Action Button based on Role for Vendors */}
                    {!isHead ? (
                      <div className="flex justify-end gap-2">
                         <Button 
                           variant="outline" 
                           className="py-1 px-3 text-xs h-8"
                           onClick={(e) => {
                             e.stopPropagation();
                             handleVendorEdit(vendor);
                           }}
                         >
                           Edit
                         </Button>
                         <Button 
                           variant="outline" 
                           className="py-1 px-3 text-xs h-8"
                           onClick={(e) => {
                             e.stopPropagation();
                             handleVendorEmail(vendor);
                           }}
                         >
                           Email
                         </Button>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200">
                         <Lock size={10} /> View Only
                      </span>
                    )}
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

export const SettingsPage: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">System Settings</h2>
            
            <Card title="Profile & Security">
                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 border rounded-lg border-slate-200">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600"><User size={24} /></div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-slate-800">Admin Profile</h4>
                            <p className="text-sm text-slate-500">admin@optivus.hospital</p>
                        </div>
                        <Button variant="outline">Edit</Button>
                    </div>
                    <div className="flex items-center gap-4 p-4 border rounded-lg border-slate-200">
                        <div className="bg-yellow-100 p-2 rounded-full text-yellow-600"><Lock size={24} /></div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-slate-800">Password & Auth</h4>
                            <p className="text-sm text-slate-500">Last changed 30 days ago</p>
                        </div>
                        <Button variant="outline">Change Password</Button>
                    </div>
                </div>
            </Card>

            <Card title="Notification Preferences">
                <div className="space-y-4">
                     <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                             <Bell size={20} className="text-slate-400" />
                             <div>
                                 <p className="font-medium text-slate-800">Email Notifications</p>
                                 <p className="text-xs text-slate-500">Daily summary of tasks</p>
                             </div>
                         </div>
                         <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-green-400"/>
                            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer"></label>
                        </div>
                     </div>
                </div>
            </Card>

            <Card title="Data Security">
                <div className="flex items-center gap-3 text-green-700 bg-green-50 p-4 rounded-lg">
                    <Shield size={20} />
                    <span className="text-sm font-medium">End-to-End Encryption Enabled. HIPAA Compliant.</span>
                </div>
            </Card>
        </div>
    )
}