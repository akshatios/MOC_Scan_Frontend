import React, { useState } from 'react';
import AdminTable from '../features/admin/AdminTable';
import CreateAdminModal from '../features/admin/CreateAdminModal';
import EditAdminModal from '../features/admin/EditAdminModal';
import DeleteAdminModal from '../features/admin/DeleteAdminModal';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Admins() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEditClick = (admin) => {
    setSelectedAdmin(admin);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (admin) => {
    setAdminToDelete(admin);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/admin/delete/${adminToDelete._id}`);
      setIsDeleteModalOpen(false);
      setRefreshKey((k) => k + 1);
      toast.success('Admin deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete admin.');
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage admin accounts</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-[#3d5af1] hover:bg-[#3249d6] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md"
        > 
          <span className="text-xl leading-none">+</span> Create Admin
        </button>
      </div>

      <AdminTable key={refreshKey} onEdit={handleEditClick} onDelete={handleDeleteClick} />

      <CreateAdminModal
        isOpen={isCreateModalOpen}
        onClose={() => { setIsCreateModalOpen(false); setRefreshKey((k) => k + 1); }}
      />

      <EditAdminModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setRefreshKey((k) => k + 1); }}
        admin={selectedAdmin}
      />

      <DeleteAdminModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        adminName={adminToDelete?.name}
      />
    </div>
  );
}
