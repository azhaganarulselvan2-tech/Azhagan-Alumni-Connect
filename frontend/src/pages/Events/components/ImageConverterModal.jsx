// ImageConverterModal - Image to URL converter modal
import { X } from "lucide-react";

const ImageConverterModal = ({ show, onClose, loading, setLoading }) => {
  if (!show) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-5xl h-[80vh]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Image to URL Converter</h3>
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
            <X className="w-4 h-4" />
          </button>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center h-full">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="mt-4 text-base-content/60">Loading converter...</p>
          </div>
        )}

        <iframe
          src="https://www.imagetourl.org/"
          className="w-full h-full rounded-lg"
          style={{ opacity: loading ? 0 : 1 }}
          onLoad={() => setLoading(false)}
          title="Image to URL Converter"
        />
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
};

export default ImageConverterModal;
