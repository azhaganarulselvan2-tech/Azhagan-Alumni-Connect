// JobModal - Add/Edit opportunity modal
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { DOMAINS, TYPES } from "../data/mentorshipData";

const JobModal = ({ 
  showModal, 
  editingId, 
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
          className="modal-box max-w-lg"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">
              {editingId ? "Edit Opportunity" : "Post Opportunity"}
            </h3>
            <button className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div className="alert alert-error mb-4 py-2">
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Title *</span></label>
              <input name="title" value={form.title || ""} onChange={onFormChange} className="input input-bordered" required />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Company *</span></label>
              <input name="company" value={form.company || ""} onChange={onFormChange} className="input input-bordered" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Domain *</span></label>
                <select name="domain" value={form.domain || ""} onChange={onFormChange} className="select select-bordered" required>
                  <option value="">Select</option>
                  {DOMAINS.filter(d => d.value !== "All").map(d => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Type *</span></label>
                <select name="type" value={form.type || ""} onChange={onFormChange} className="select select-bordered" required>
                  <option value="">Select</option>
                  {TYPES.filter(t => t.value !== "All").map(t => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Location</span></label>
                <input name="location" value={form.location || ""} onChange={onFormChange} className="input input-bordered" placeholder="Remote / City" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Salary/Stipend</span></label>
                <input name="salary" value={form.salary || ""} onChange={onFormChange} className="input input-bordered" placeholder="e.g. ₹10-15 LPA" />
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Description *</span></label>
              <textarea name="description" value={form.description || ""} onChange={onFormChange} className="textarea textarea-bordered" rows="4" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Posted By</span></label>
                <input name="postedBy" value={form.postedBy || ""} onChange={onFormChange} className="input input-bordered" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Contact</span></label>
                <input name="contact" value={form.contact || ""} onChange={onFormChange} className="input input-bordered" placeholder="Email or link" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">{editingId ? "Update" : "Post"}</button>
            </div>
          </form>
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={onClose}></div>
      </div>
    </AnimatePresence>
  );
};

export default JobModal;
