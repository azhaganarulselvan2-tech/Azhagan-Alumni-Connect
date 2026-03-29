// ProfileModal - Member profile modal
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, Building2, MapPin, GraduationCap, Calendar, Linkedin } from "lucide-react";
import { getInitials } from "../utils/directoryHelpers";

const ProfileModal = ({ selectedUser, onClose }) => {
  if (!selectedUser) return null;

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="modal-box max-w-lg"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="avatar placeholder">
                {selectedUser.photoUrl ? (
                  <div className="w-16 h-16 rounded-full">
                    <img src={selectedUser.photoUrl} alt={selectedUser.name} />
                  </div>
                ) : (
                  <div className="bg-neutral text-neutral-content rounded-full w-16 h-16">
                    <span className="text-xl font-medium">{getInitials(selectedUser.name)}</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-base-content">{selectedUser.name}</h3>
                <span className="text-sm text-base-content/60">{selectedUser.role}</span>
                {selectedUser.profession && (
                  <p className="text-sm text-base-content/70 mt-1">{selectedUser.profession}</p>
                )}
              </div>
            </div>
            <button className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Details */}
          <div className="space-y-4">
            {selectedUser.email && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">Email</div>
                  <a href={`mailto:${selectedUser.email}`} className="text-sm text-base-content hover:text-primary">
                    {selectedUser.email}
                  </a>
                </div>
              </div>
            )}
            
            {selectedUser.phone && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">Phone</div>
                  <span className="text-sm text-base-content">{selectedUser.phone}</span>
                </div>
              </div>
            )}
            
            {selectedUser.company && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">Company</div>
                  <span className="text-sm text-base-content">{selectedUser.company}</span>
                </div>
              </div>
            )}

            {selectedUser.location && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">Location</div>
                  <span className="text-sm text-base-content">{selectedUser.location}</span>
                </div>
              </div>
            )}

            {selectedUser.college && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">College</div>
                  <span className="text-sm text-base-content">{selectedUser.college}</span>
                </div>
              </div>
            )}

            {(selectedUser.batch || selectedUser.gradYear) && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-base-content/50" />
                </div>
                <div>
                  <div className="text-xs text-base-content/50">Batch</div>
                  <span className="text-sm text-base-content">Class of {selectedUser.batch || selectedUser.gradYear}</span>
                </div>
              </div>
            )}

            {/* Skills */}
            {selectedUser.skills?.length > 0 && (
              <div className="pt-4 border-t border-base-200">
                <div className="text-xs text-base-content/50 mb-2">Skills</div>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.skills.map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 rounded bg-base-200 text-xs text-base-content/70">{skill}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 pt-6 border-t border-base-200 flex gap-2">
            {selectedUser.linkedin && (
              <a
                href={selectedUser.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm flex-1 gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            )}
            <a
              href={`mailto:${selectedUser.email}`}
              className="btn btn-outline btn-sm flex-1 gap-2"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={onClose}></div>
      </div>
    </AnimatePresence>
  );
};

export default ProfileModal;
