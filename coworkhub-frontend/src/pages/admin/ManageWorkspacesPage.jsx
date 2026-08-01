import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';
import workspaceService from '../../services/workspaceService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import { Plus, Edit3, Trash2 } from 'lucide-react';

export default function ManageWorkspacesPage() {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWorkspaces = async () => {
    setLoading(true);
    try {
      const data = await workspaceService.getWorkspaces({ page: 0, size: 50 });
      setWorkspaces(data.content);
    } catch (error) {
      toast.error('Failed to load workspace catalog');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workspace?")) return;
    try {
      await workspaceService.delete(id);
      toast.success('Workspace deleted successfully');
      fetchWorkspaces();
    } catch (error) {
      toast.error('Failed to delete workspace');
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">Manage Workspaces</h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">Add, update details, or delete locations in the platform catalog.</p>
          </div>
          <Link to="/admin/workspaces/new">
            <Button className="flex items-center gap-2 py-3 px-6 shadow-md shadow-primary-500/10">
              <Plus size={16} />
              <span>Create Workspace</span>
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            <LoadingSkeleton variant="row" />
            <LoadingSkeleton variant="row" />
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                    <th className="table-header">Workspace</th>
                    <th className="table-header">Category</th>
                    <th className="table-header">City</th>
                    <th className="table-header">Rate / Hr</th>
                    <th className="table-header">Capacity</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {workspaces.map((w) => (
                    <tr key={w.id} className="table-row">
                      <td className="table-cell font-bold">{w.name}</td>
                      <td className="table-cell uppercase tracking-wider text-xs">{w.category?.replace('_', ' ')}</td>
                      <td className="table-cell text-gray-500">{w.city}</td>
                      <td className="table-cell font-bold">₹{w.pricePerHour}</td>
                      <td className="table-cell text-gray-500">{w.capacity} guests</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <Link
                            to={`/admin/workspaces/${w.id}/edit`}
                            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                            title="Edit Workspace"
                          >
                            <Edit3 size={16} />
                          </Link>
                          <button
                            onClick={() => handleDelete(w.id)}
                            className="p-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-650 transition-colors focus:outline-none"
                            title="Delete Workspace"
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
    </AdminLayout>
  );
}
