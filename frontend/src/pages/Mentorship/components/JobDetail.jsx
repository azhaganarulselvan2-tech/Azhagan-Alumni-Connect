// JobDetail - Job detail panel
import { MapPin, Clock, DollarSign, Briefcase, Building, Edit3, Trash2, ExternalLink, Share2 } from "lucide-react";
import { getDomainIcon, formatDate } from "../data/mentorshipData";

const JobDetail = ({ post, role, onEdit, onDelete }) => {
  if (!post) {
    return (
      <div className="bg-base-100 rounded-xl border border-base-300 p-8 text-center">
        <Briefcase className="w-12 h-12 text-base-content/20 mx-auto mb-3" />
        <h3 className="font-semibold text-base-content mb-1">Select an opportunity</h3>
        <p className="text-sm text-base-content/50">Click on a listing to view details</p>
      </div>
    );
  }

  const DomainIcon = getDomainIcon(post.domain);

  return (
    <div className="bg-base-100 rounded-xl border border-base-300 overflow-hidden sticky top-24">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-base-200 flex items-center justify-center">
              <DomainIcon className="w-6 h-6 text-base-content/60" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-base-content">{post.title}</h2>
              <p className="text-base-content/60">{post.company}</p>
            </div>
          </div>
          {role === "admin" && (
            <div className="flex gap-1">
              <button onClick={onEdit} className="btn btn-ghost btn-sm btn-square">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={onDelete} className="btn btn-ghost btn-sm btn-square text-error">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 rounded-lg bg-base-200 text-sm text-base-content/70">{post.type}</span>
          {post.domain && (
            <span className="px-3 py-1 rounded-lg bg-base-200 text-sm text-base-content/70">{post.domain}</span>
          )}
        </div>

        {/* Meta Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {post.location && (
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <MapPin className="w-4 h-4" />
              {post.location}
            </div>
          )}
          {post.salary && (
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <DollarSign className="w-4 h-4" />
              {post.salary}
            </div>
          )}
          {post.experience && (
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <Briefcase className="w-4 h-4" />
              {post.experience}
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-base-content/60">
            <Clock className="w-4 h-4" />
            {formatDate(post.createdAt)}
          </div>
        </div>

        {/* Description */}
        {post.description && (
          <div className="mb-6">
            <h3 className="font-semibold text-base-content mb-2">Description</h3>
            <p className="text-sm text-base-content/70 whitespace-pre-wrap">{post.description}</p>
          </div>
        )}

        {/* Contact */}
        {(post.postedBy || post.contact) && (
          <div className="mb-6 p-4 bg-base-200 rounded-xl">
            <h3 className="font-semibold text-base-content mb-2">Contact</h3>
            {post.postedBy && <p className="text-sm text-base-content/70">Posted by: {post.postedBy}</p>}
            {post.contact && <p className="text-sm text-base-content/70">Contact: {post.contact}</p>}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button className="btn btn-neutral flex-1 gap-2">
            Apply Now
            <ExternalLink className="w-4 h-4" />
          </button>
          <button className="btn btn-ghost btn-square">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
