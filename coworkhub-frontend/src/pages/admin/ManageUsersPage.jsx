import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import adminService from '../../services/adminService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';
import { 
  ToggleLeft, ToggleRight, Trash2, Search, Users, 
  Eye, X, Filter, Mail, Shield, Calendar, UserCheck 
} from 'lucide-react';

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await adminService.getUsers({ page: 0, size: 200 });
      setUsers(data.content || []);
    } catch (error) {
      toast.error('Failed to load user records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let result = [...users];
    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(u =>
        (u.firstName || '').toLowerCase().includes(s) ||
        (u.lastName || '').toLowerCase().includes(s) ||
        (u.email || '').toLowerCase().includes(s) ||
        String(u.id).includes(s)
      );
    }
    if (statusFilter === 'ACTIVE') result = result.filter(u => u.active);
    if (statusFilter === 'SUSPENDED') result = result.filter(u => !u.active);
    if (statusFilter === 'VERIFIED') result = result.filter(u => u.emailVerified);
    if (statusFilter === 'UNVERIFIED') result = result.filter(u => !u.emailVerified);
    setFiltered(result);
  }, [users, search, statusFilter]);

  const handleToggleActive = async (id) => {
    try {
      await adminService.toggleUserActive(id);
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? All their data will be removed.')) return;
    try {
      await adminService.deleteUser(id);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
              <Users size={24} className="text-primary-500" />
              User Management
            </h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              View, search, enable/disable, or delete platform user accounts.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-400 font-medium">{filtered.length} users</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or user ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-gray-900 dark:text-white"
            >
              <option value="ALL">All Users</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
              <option value="VERIFIED">Verified</option>
              <option value="UNVERIFIED">Unverified</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            <LoadingSkeleton variant="row" />
            <LoadingSkeleton variant="row" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-12 text-center">
            <Users className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Users Found</p>
            <p className="text-xs text-gray-500 mt-1.5">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                    <th className="table-header">ID</th>
                    <th className="table-header">Name</th>
                    <th className="table-header">Email</th>
                    <th className="table-header">Role</th>
                    <th className="table-header">Verified</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Joined</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr key={u.id} className="table-row">
                      <td className="table-cell text-gray-400 font-mono text-xs">#{u.id}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-950/20 text-primary-600 flex items-center justify-center shrink-0 text-xs font-extrabold">
                            {(u.firstName || 'U').charAt(0)}{(u.lastName || '').charAt(0)}
                          </div>
                          <span className="font-bold text-xs text-gray-900 dark:text-white">
                            {u.firstName} {u.lastName}
                          </span>
                        </div>
                      </td>
                      <td className="table-cell text-gray-500 text-xs">{u.email}</td>
                      <td className="table-cell">
                        <Badge variant={u.role === 'ADMIN' ? 'info' : 'neutral'}>
                          {u.role || 'USER'}
                        </Badge>
                      </td>
                      <td className="table-cell">
                        <Badge variant={u.emailVerified ? 'success' : 'neutral'}>
                          {u.emailVerified ? 'Verified' : 'Unverified'}
                        </Badge>
                      </td>
                      <td className="table-cell">
                        <Badge variant={u.active ? 'success' : 'danger'}>
                          {u.active ? 'Active' : 'Suspended'}
                        </Badge>
                      </td>
                      <td className="table-cell text-gray-500 text-[10px]">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : 'N/A'}
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleViewProfile(u)}
                            className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors focus:outline-none"
                            title="View Profile"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleToggleActive(u.id)}
                            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus:outline-none"
                            title={u.active ? 'Disable User' : 'Enable User'}
                          >
                            {u.active ? <ToggleRight size={20} className="text-green-600" /> : <ToggleLeft size={20} className="text-gray-400" />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20 transition-colors focus:outline-none"
                            title="Delete User"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setShowModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-gray-800">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-950 dark:text-white">User Profile</h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              {/* User Avatar & Name */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center text-xl font-extrabold">
                  {(selectedUser.firstName || 'U').charAt(0)}{(selectedUser.lastName || '').charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-gray-950 dark:text-white">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </h3>
                  <p className="text-xs text-gray-500">{selectedUser.email}</p>
                  <div className="flex gap-2 mt-1.5">
                    <Badge variant={selectedUser.active ? 'success' : 'danger'}>
                      {selectedUser.active ? 'Active' : 'Suspended'}
                    </Badge>
                    <Badge variant={selectedUser.role === 'ADMIN' ? 'info' : 'neutral'}>
                      {selectedUser.role || 'USER'}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <DetailItem icon={<Mail size={14} />} label="Email" value={selectedUser.email} />
                <DetailItem icon={<Shield size={14} />} label="Email Verified" value={selectedUser.emailVerified ? 'Yes ✓' : 'No ✗'} />
                <DetailItem icon={<UserCheck size={14} />} label="Account Status" value={selectedUser.active ? 'Active' : 'Suspended'} />
                <DetailItem icon={<Calendar size={14} />} label="Joined" value={selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'} />
                {selectedUser.phone && <DetailItem icon={<Mail size={14} />} label="Phone" value={selectedUser.phone} />}
                {selectedUser.company && <DetailItem icon={<Users size={14} />} label="Company" value={selectedUser.company} />}
                {selectedUser.occupation && <DetailItem icon={<UserCheck size={14} />} label="Occupation" value={selectedUser.occupation} />}
                {selectedUser.address && <DetailItem icon={<Mail size={14} />} label="Address" value={selectedUser.address} />}
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex gap-2 justify-end">
              <button
                onClick={() => {
                  handleToggleActive(selectedUser.id);
                  setShowModal(false);
                }}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors ${
                  selectedUser.active 
                    ? 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 hover:bg-red-100' 
                    : 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 hover:bg-green-100'
                }`}
              >
                {selectedUser.active ? <ToggleLeft size={14} /> : <ToggleRight size={14} />}
                {selectedUser.active ? 'Disable User' : 'Enable User'}
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
      <div className="flex items-center gap-2 text-xs text-gray-500">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <span className="text-xs font-bold text-gray-900 dark:text-white">{value}</span>
    </div>
  );
}
