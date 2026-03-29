// CreateEditModal - Modal to create or edit announcements
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle, Send } from "lucide-react";

const CreateEditModal = ({ 
  isOpen, 
  onClose, 
  form, 
  onFormChange, 
  onSubmit, 
  isEditing, 
  posting, 
  error 
}) => {
  if (!isOpen) return null;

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
            <h3 className="text-lg font-bold">
              {isEditing ? "Edit Announcement" : "Create Announcement"}
            </h3>
            <button 
              className="btn btn-ghost btn-sm btn-circle"
              onClick={onClose}
            >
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
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Title</span></label>
              <input
                name="subject"
                value={form.subject}
                placeholder="Announcement title"
                onChange={onFormChange}
                className="input input-bordered"
                required
              />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Content</span></label>
              <textarea
                name="body"
                value={form.body}
                placeholder="Write your announcement..."
                onChange={onFormChange}
                className="textarea textarea-bordered min-h-[150px]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Target Audience</span></label>
                <select
                  name="targetRole"
                  value={form.targetRole}
                  onChange={onFormChange}
                  className="select select-bordered"
                >
                  <option value="all">Everyone</option>
                  <option value="student">Students Only</option>
                  <option value="alumni">Alumni Only</option>
                  <option value="admin">Admins Only</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Priority</span></label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={onFormChange}
                  className="select select-bordered"
                >
                  <option value="normal">Normal</option>
                  <option value="medium">Important</option>
                  <option value="high">Urgent (Pinned)</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary gap-2" disabled={posting}>
                {posting ? <span className="loading loading-spinner loading-sm"></span> : <Send className="w-4 h-4" />}
                {isEditing ? "Update" : "Publish"}
              </button>
            </div>
          </form>
        </motion.div>
        <div 
          className="modal-backdrop bg-neutral/60 backdrop-blur-sm" 
          onClick={onClose}
        />
      </div>
    </AnimatePresence>
  );
};

export default CreateEditModal;
