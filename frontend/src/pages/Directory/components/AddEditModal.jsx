// AddEditModal - Add/Edit member modal
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";

const AddEditModal = ({ 
  showModal, 
  editingUser, 
  form, 
  error, 
  onClose, 
  onFormChange, 
  onSubmit 
}) => {
  if (!showModal) return null;

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="modal-box"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">{editingUser ? "Edit Member" : "Add Member"}</h3>
            <button className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div className="alert alert-error mb-4 py-2">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}
          
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control col-span-2">
                <label className="label"><span className="label-text font-medium">Name *</span></label>
                <input name="name" value={form.name || ""} onChange={onFormChange} className="input input-bordered" required />
              </div>
              
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Email *</span></label>
                <input name="email" type="email" value={form.email || ""} onChange={onFormChange} className="input input-bordered" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Role *</span></label>
                <select name="role" value={form.role || ""} onChange={onFormChange} className="select select-bordered" required>
                  <option value="">Select</option>
                  <option value="student">Student</option>
                  <option value="alumni">Alumni</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Profession</span></label>
                <input name="profession" value={form.profession || ""} onChange={onFormChange} className="input input-bordered" />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Company</span></label>
                <input name="company" value={form.company || ""} onChange={onFormChange} className="input input-bordered" />
              </div>
            
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">College</span></label>
                <input name="college" value={form.college || ""} onChange={onFormChange} className="input input-bordered" />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Location</span></label>
                <input name="location" value={form.location || ""} onChange={onFormChange} className="input input-bordered" />
              </div>
            
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Batch</span></label>
                <input name="batch" value={form.batch || ""} onChange={onFormChange} className="input input-bordered" placeholder="e.g. 2020" />
              </div>
            
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Grad Year</span></label>
                <input name="gradYear" value={form.gradYear || ""} onChange={onFormChange} className="input input-bordered" placeholder="e.g. 2024" />
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
              <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">{editingUser ? "Update" : "Add Member"}</button>
            </div>
          </form>
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={onClose}></div>
      </div>
    </AnimatePresence>
  );
};

export default AddEditModal;
