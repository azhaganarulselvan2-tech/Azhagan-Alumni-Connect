// Directory.jsx - Refactored to use components
import React, { useEffect, useState, useMemo } from "react";
import { collection, getDocs, setDoc, doc, deleteDoc, updateDoc, writeBatch } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X, Check, Users } from "lucide-react";
import * as XLSX from "xlsx";
import { showSuccess, showError, showInfo } from "../../utils/notifications";
import { mapUserData, calculateStats, excelFieldMapping } from "./utils/directoryHelpers";
import {
  DirectoryHeader,
  FilterSidebar,
  MemberListItem,
  MemberGridItem,
  ProfileModal,
  AddEditModal,
  ImportModal,
} from "./components";

export default function Directory() {
  const { role, user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewMode, setViewMode] = useState("list");

  const [showModal, setShowModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [importData, setImportData] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, activeFilter, selectedBatch, sortBy]);

  const fetchUsers = async () => {
    try {
      setError("");
      const usersCollection = collection(db, "users");
      const querySnapshot = await getDocs(usersCollection);

      const allUsers = querySnapshot.docs.map(doc => mapUserData(doc.data(), doc.id));
      const filtered = allUsers.filter(u => u.uid !== currentUser?.uid && u.id !== currentUser?.uid);
      setUsers(filtered);
      
    } catch (err) {
      console.error("Error fetching users:", err);
      setError(`Failed to fetch users: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users.filter(user => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.profession?.toLowerCase().includes(searchLower) ||
        user.company?.toLowerCase().includes(searchLower) ||
        user.location?.toLowerCase().includes(searchLower)
      );
    });

    if (activeFilter !== "all") {
      filtered = filtered.filter(user => user.role === activeFilter);
    }
    if (selectedBatch) {
      filtered = filtered.filter(user => user.batch === selectedBatch || user.gradYear === selectedBatch);
    }

    filtered.sort((a, b) => {
      const aVal = a[sortBy]?.toString().toLowerCase() || "";
      const bVal = b[sortBy]?.toString().toLowerCase() || "";
      return aVal.localeCompare(bVal);
    });

    setFilteredUsers(filtered);
  };

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!form.name || !form.email || !form.role) {
      showError("Name, Email, and Role are required.");
      setError("Name, Email, and Role are required.");
      return;
    }

    try {
      if (editingUser) {
        await updateDoc(doc(db, "users", editingUser.id), { ...form, updatedAt: new Date().toISOString() });
        showSuccess("User updated successfully!");
        setSuccess("Updated successfully!");
      } else {
        const id = Date.now().toString();
        await setDoc(doc(db, "users", id), { ...form, createdAt: new Date().toISOString(), uid: id });
        showSuccess("User added successfully!");
        setSuccess("Added successfully!");
      }
      
      await fetchUsers();
      setShowModal(false);
      setForm({});
      setEditingUser(null);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      showError("Failed to save user.");
      setError("Failed to save user.");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteDoc(doc(db, "users", id));
      await fetchUsers();
      if (selectedUser?.id === id) setSelectedUser(null);
    } catch (err) {
      alert("Failed to delete user.");
    }
  };

  const handleEditUser = (member) => {
    setEditingUser(member);
    setForm(member);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setForm({});
    setEditingUser(null);
    setShowModal(true);
  };

  // Excel Import
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        const mappedData = jsonData.map((row, index) => {
          const user = excelFieldMapping(row, index);
          user.valid = !!(user.name && user.email && user.role);
          return user;
        });

        setImportData(mappedData);
        e.target.value = '';
      } catch (error) {
        setError('Error parsing file.');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleImportUsers = async () => {
    if (!importData.length) return;
    setIsImporting(true);
    setImportProgress(0);

    const validUsers = importData.filter(user => user.valid);
    const batch = writeBatch(db);

    try {
      for (let i = 0; i < validUsers.length; i++) {
        const user = validUsers[i];
        const docId = user.email.replace(/[^a-zA-Z0-9]/g, '_') + '_' + Date.now();
        batch.set(doc(db, "users", docId), { ...user, uid: docId });
        setImportProgress(Math.round(((i + 1) / validUsers.length) * 100));
      }

      await batch.commit();
      await fetchUsers();
      showSuccess(`Successfully imported ${validUsers.length} users!`);
      setSuccess(`Imported ${validUsers.length} users!`);
      setShowImportModal(false);
      setImportData([]);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      showError('Failed to import users.');
      setError('Failed to import users.');
    } finally {
      setIsImporting(false);
    }
  };

  const downloadTemplate = () => {
    const templateData = [
      { 'Name': 'John Doe', 'Email': 'john@example.com', 'Role': 'alumni', 'Profession': 'Software Engineer', 'College': 'MIT', 'Batch': '2020', 'Location': 'New York', 'Company': 'Tech Corp' }
    ];
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "AlumniConnect_Template.xlsx");
  };

  // Get unique batches for filter
  const batches = useMemo(() => {
    const allBatches = users.map(u => u.batch || u.gradYear).filter(b => b);
    return [...new Set(allBatches)].sort((a, b) => b.localeCompare(a));
  }, [users]);

  // Users filtered by batch only (for role stats)
  const batchFilteredUsers = useMemo(() => {
    if (!selectedBatch) return users;
    return users.filter(user => user.batch === selectedBatch || user.gradYear === selectedBatch);
  }, [users, selectedBatch]);

  // Stats - calculated from batch-filtered users
  const stats = useMemo(() => calculateStats(batchFilteredUsers), [batchFilteredUsers]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Success Toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 alert alert-success shadow-lg py-3"
          >
            <Check className="w-4 h-4" />
            <span>{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <DirectoryHeader
          role={role}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onAddNew={handleAddNew}
        />

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT SIDEBAR - Filters */}
          <div className="lg:col-span-3">
            <FilterSidebar
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              stats={stats}
              batches={batches}
              selectedBatch={selectedBatch}
              setSelectedBatch={setSelectedBatch}
              role={role}
              onImport={() => setShowImportModal(true)}
              onDownloadTemplate={downloadTemplate}
            />
          </div>

          {/* CENTER - Main Content */}
          <div className="lg:col-span-9">
            {/* Error Alert */}
            {error && (
              <div className="alert alert-error mb-4 py-3">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
                <button className="btn btn-ghost btn-xs" onClick={() => setError("")}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Members List/Grid */}
            {filteredUsers.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-base-100 rounded-2xl shadow-sm p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-base-content/30" />
                </div>
                <h3 className="font-semibold text-base-content mb-2">No members found</h3>
                <p className="text-base-content/60 text-sm">
                  {searchTerm ? `No results for "${searchTerm}"` : "Try adjusting your filters"}
                </p>
              </motion.div>
            ) : viewMode === "list" ? (
              <div className="space-y-2">
                {filteredUsers.map((member, index) => (
                  <MemberListItem
                    key={member.id}
                    member={member}
                    index={index}
                    role={role}
                    onSelect={() => setSelectedUser(member)}
                    onEdit={handleEditUser}
                    onDelete={handleDeleteUser}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredUsers.map((member, index) => (
                  <MemberGridItem
                    key={member.id}
                    member={member}
                    index={index}
                    role={role}
                    onSelect={() => setSelectedUser(member)}
                    onEdit={handleEditUser}
                    onDelete={handleDeleteUser}
                  />
                ))}
              </div>
            )}

            {/* Results Count */}
            {filteredUsers.length > 0 && (
              <div className="text-center mt-8 text-sm text-base-content/50">
                Showing {filteredUsers.length} of {users.length} members
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal 
        selectedUser={selectedUser} 
        onClose={() => setSelectedUser(null)} 
      />

      {/* Add/Edit Modal */}
      <AddEditModal
        showModal={showModal}
        editingUser={editingUser}
        form={form}
        error={error}
        onClose={() => { setShowModal(false); setEditingUser(null); setError(""); }}
        onFormChange={handleFormChange}
        onSubmit={handleSaveUser}
      />

      {/* Import Modal */}
      <ImportModal
        showModal={showImportModal}
        importData={importData}
        isImporting={isImporting}
        importProgress={importProgress}
        onClose={() => { setShowImportModal(false); setImportData([]); }}
        onFileUpload={handleFileUpload}
        onImport={handleImportUsers}
        onDownloadTemplate={downloadTemplate}
      />
    </div>
  );
}
