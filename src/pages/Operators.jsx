import React, { useState } from 'react';
import UserTable from '../features/operators/UserTable';
import CreateOperatorModal from '../features/operators/CreateOperatorModal';
import EditOperatorModal from '../features/operators/EditOperatorModal';
import DeleteConfirmModal from '../features/operators/DeleteConfirmModal';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Operators() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedOperator, setSelectedOperator] = useState(null);
  const [operatorToDelete, setOperatorToDelete] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEditClick = (operator) => {
    setSelectedOperator(operator);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (operator) => {
    setOperatorToDelete(operator);
    setIsDeleteModalOpen(true);
  };

  const permissions = JSON.parse(localStorage.getItem('permissions')) || [];

  const confirmDelete = async () => {
    try {
      await api.delete(`/operator/delete/${operatorToDelete._id}`);
      setIsDeleteModalOpen(false);
      setRefreshKey((k) => k + 1);
      toast.success('Operator deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete operator.');
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Operator Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage operator accounts and assignments</p>
        </div>
        {permissions.includes("POST")&&<button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-[#3d5af1] hover:bg-[#3249d6] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md"
        >
          <span className="text-xl leading-none">+</span> Create Operator
        </button>}
      </div>

      <UserTable key={refreshKey} onEdit={handleEditClick} onDelete={handleDeleteClick} permissions={permissions} />

      <CreateOperatorModal
        isOpen={isCreateModalOpen}
        onClose={() => { setIsCreateModalOpen(false); setRefreshKey((k) => k + 1); }}
      />

      {<EditOperatorModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setRefreshKey((k) => k + 1); }}
        operator={selectedOperator}
      />}

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        operatorName={operatorToDelete?.name}
      />
    </div>
  );
}
