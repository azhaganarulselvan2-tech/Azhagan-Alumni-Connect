// Fundraising.jsx - Refactored to use components
import React, { useEffect, useState, useMemo } from "react";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Search, Heart, LayoutGrid, List } from "lucide-react";
import { showSuccess, showError } from "../../utils/notifications";
import { 
  calculateStats, 
  filterCampaigns, 
  getDaysLeft, 
  calculateProgress 
} from "./utils/fundraisingHelpers";
import {
  StatsGrid,
  FeaturedCampaign,
  CampaignCard,
  CampaignModal,
} from "./components";

export default function Fundraising() {
  const { role, user } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    fetchCampaigns();
  }, []);

  async function fetchCampaigns() {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, "fundraising")));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCampaigns(list);
    } catch (err) {
      console.error("Error fetching campaigns:", err);
      setError("Failed to fetch campaigns.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveCampaign(e) {
    e.preventDefault();
    setError("");
    if (!user || role !== "admin") {
      showError("Only admins can manage campaigns.");
      setError("Only admins can manage campaigns.");
      return;
    }
    if (!form.title || !form.goal || !form.deadline) {
      showError("Title, Goal, and Deadline are required.");
      setError("Title, Goal, and Deadline are required.");
      return;
    }
    try {
      if (editingCampaign) {
        await updateDoc(doc(db, "fundraising", editingCampaign.id), form);
        showSuccess("Campaign updated successfully!");
      } else {
        const id = Date.now().toString();
        await setDoc(doc(db, "fundraising", id), {
          ...form,
          raised: 0,
          donors: 0,
          createdAt: new Date().toISOString(),
          createdBy: user.uid,
        });
        showSuccess("Campaign created successfully!");
      }
      await fetchCampaigns();
      setShowModal(false);
      setForm({});
      setEditingCampaign(null);
    } catch (err) {
      showError("Failed to save campaign.");
      setError("Failed to save campaign.");
    }
  }

  async function handleDeleteCampaign(id) {
    if (!window.confirm("Delete this campaign?")) return;
    try {
      await deleteDoc(doc(db, "fundraising", id));
      showSuccess("Campaign deleted.");
      await fetchCampaigns();
    } catch (err) {
      showError("Failed to delete campaign.");
      setError("Failed to delete campaign.");
    }
  }

  const handleEdit = (campaign) => {
    setEditingCampaign(campaign);
    setForm(campaign);
    setShowModal(true);
  };

  const stats = useMemo(() => calculateStats(campaigns), [campaigns]);
  const filteredCampaigns = useMemo(() => filterCampaigns(campaigns, filter, searchQuery), [campaigns, filter, searchQuery]);
  const featuredCampaign = useMemo(() => {
    return campaigns.find((c) => getDaysLeft(c.deadline) > 0 && calculateProgress(c.raised, c.goal) < 100);
  }, [campaigns]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center">
        <span className="loading loading-spinner loading-lg text-base-content/30"></span>
        <p className="mt-4 text-base-content/50">Loading campaigns...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="alert mb-6 bg-base-100 border border-base-300"
            >
              <span className="text-base-content/70">{error}</span>
              <button onClick={() => setError("")} className="btn btn-sm btn-ghost">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8"
        >
          <div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-base-content/10 text-base-content/60 font-medium mb-3 inline-block">
              Support Our Community
            </span>
            <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2">Fundraising</h1>
            <p className="text-base-content/50 max-w-lg">
              Join hands with fellow alumni to make a difference. Every contribution counts.
            </p>
          </div>
          {role === "admin" && (
            <button
              onClick={() => { setEditingCampaign(null); setForm({}); setShowModal(true); }}
              className="btn btn-neutral gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Campaign
            </button>
          )}
        </motion.div>

        {/* Stats Grid */}
        <StatsGrid stats={stats} />

        {/* Featured Campaign */}
        <FeaturedCampaign campaign={featuredCampaign} />

        {/* Search, Filters & View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-base-100 rounded-xl border border-base-300 p-4 mb-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input input-bordered w-full pl-10 bg-base-200/50 h-10"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1">
              {["all", "active", "ending", "completed"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`btn btn-sm capitalize h-10 ${
                    filter === f ? "bg-base-content/10 text-base-content" : "btn-ghost text-base-content/60"
                  }`}
                >
                  {f === "ending" ? "Ending Soon" : f}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="join border border-base-300 rounded-lg h-10">
              <button
                onClick={() => setViewMode("grid")}
                className={`btn btn-sm join-item border-0 h-10 min-h-0 ${viewMode === "grid" ? "bg-base-content/10" : "bg-transparent"}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`btn btn-sm join-item border-0 h-10 min-h-0 ${viewMode === "list" ? "bg-base-content/10" : "bg-transparent"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-base-200">
            <p className="text-sm text-base-content/50">
              <span className="font-medium text-base-content">{filteredCampaigns.length}</span> of {campaigns.length} campaigns
            </p>
            {(searchQuery || filter !== "all") && (
              <button
                onClick={() => { setSearchQuery(""); setFilter("all"); }}
                className="btn btn-ghost btn-xs gap-1"
              >
                <X className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
        </motion.div>

        {/* Campaigns Grid/List */}
        {filteredCampaigns.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-base-100 rounded-xl p-12 text-center border border-base-300"
          >
            <div className="w-16 h-16 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-base-content/30" />
            </div>
            <h3 className="text-lg font-semibold text-base-content mb-2">No campaigns found</h3>
            <p className="text-base-content/50 mb-6 text-sm">
              {searchQuery ? `No results for "${searchQuery}"` : "Be the first to create a campaign!"}
            </p>
            {role === "admin" && (
              <button 
                onClick={() => { setEditingCampaign(null); setForm({}); setShowModal(true); }}
                className="btn btn-neutral btn-sm"
              >
                Create Campaign
              </button>
            )}
          </motion.div>
        ) : (
          <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}>
            <AnimatePresence>
              {filteredCampaigns.map((campaign, index) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  index={index}
                  role={role}
                  viewMode={viewMode}
                  onEdit={() => handleEdit(campaign)}
                  onDelete={() => handleDeleteCampaign(campaign.id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Modal */}
      <CampaignModal
        showModal={showModal}
        editingCampaign={editingCampaign}
        form={form}
        setForm={setForm}
        error={error}
        onClose={() => { setShowModal(false); setEditingCampaign(null); setForm({}); }}
        onSubmit={handleSaveCampaign}
      />
    </div>
  );
}
