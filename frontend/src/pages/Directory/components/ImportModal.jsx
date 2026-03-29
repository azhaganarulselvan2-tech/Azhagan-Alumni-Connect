// ImportModal - Import members modal
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Download, FileSpreadsheet, Check } from "lucide-react";

const ImportModal = ({ 
  showModal, 
  importData, 
  isImporting, 
  importProgress, 
  onClose, 
  onFileUpload, 
  onImport, 
  onDownloadTemplate 
}) => {
  if (!showModal) return null;

  const validCount = importData.filter(u => u.valid).length;
  const invalidCount = importData.filter(u => !u.valid).length;

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="modal-box max-w-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Import Members</h3>
            <button className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
              <X className="w-4 h-4" />
            </button>
          </div>

          {importData.length === 0 ? (
            <div className="text-center py-8">
              <FileSpreadsheet className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
              <h4 className="text-lg font-semibold mb-2">Upload Excel/CSV File</h4>
              <p className="text-base-content/60 mb-6 text-sm">Supports .xlsx, .xls, .csv files</p>
              
              <div className="border-2 border-dashed border-base-300 rounded-2xl p-8 hover:border-primary transition-colors max-w-sm mx-auto">
                <input type="file" accept=".xlsx,.xls,.csv" onChange={onFileUpload} className="hidden" id="importFileUpload" />
                <label htmlFor="importFileUpload" className="cursor-pointer flex flex-col items-center">
                  <Upload className="w-10 h-10 text-base-content/40 mb-3" />
                  <span className="font-medium">Click to upload</span>
                </label>
              </div>

              <button onClick={onDownloadTemplate} className="btn btn-ghost btn-sm gap-2 mt-4">
                <Download className="w-4 h-4" />
                Download Template
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="stats shadow w-full">
                <div className="stat">
                  <div className="stat-title">Valid</div>
                  <div className="stat-value text-2xl">{validCount}</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Invalid</div>
                  <div className="stat-value text-2xl">{invalidCount}</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Total</div>
                  <div className="stat-value text-2xl">{importData.length}</div>
                </div>
              </div>

              {isImporting && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Importing...</span>
                    <span>{importProgress}%</span>
                  </div>
                  <progress className="progress progress-primary w-full" value={importProgress} max="100"></progress>
                </div>
              )}

              <div className="overflow-x-auto max-h-48 rounded-lg border border-base-200">
                <table className="table table-sm">
                  <thead className="bg-base-200 sticky top-0">
                    <tr>
                      <th></th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importData.slice(0, 8).map((user, index) => (
                      <tr key={index}>
                        <td>{user.valid ? <Check className="w-4 h-4 text-base-content/50" /> : <X className="w-4 h-4 text-base-content/30" />}</td>
                        <td className="truncate max-w-24">{user.name}</td>
                        <td className="truncate max-w-32">{user.email}</td>
                        <td>{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end gap-2">
                <button className="btn btn-ghost" onClick={onClose} disabled={isImporting}>Cancel</button>
                <button
                  onClick={onImport}
                  disabled={isImporting || validCount === 0}
                  className="btn btn-primary gap-2"
                >
                  {isImporting ? <span className="loading loading-spinner loading-sm"></span> : <Check className="w-4 h-4" />}
                  Import {validCount}
                </button>
              </div>
            </div>
          )}
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={onClose}></div>
      </div>
    </AnimatePresence>
  );
};

export default ImportModal;
