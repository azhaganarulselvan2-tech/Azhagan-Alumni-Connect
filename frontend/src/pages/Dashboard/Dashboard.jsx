// Dashboard.jsx - Refactored to use components
import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  getCountFromServer,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import {
  WelcomeHeader,
  QuickStats,
  UpcomingEvents,
  JobOpportunities,
  FundraisingSidebar,
  QuickActions,
  AnnouncementsSidebar,
  ProTip,
  AccessDenied,
  LoadingState,
} from "./components";

export default function Dashboard() {
  const { user, role } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalCampaigns: 0,
    totalOpportunities: 0,
    totalAnnouncements: 0,
    totalDonations: 0,
  });
  const [recentData, setRecentData] = useState({
    events: [],
    fundraising: [],
    announcements: [],
    opportunities: [],
  });

  useEffect(() => {
    if (user && (role === "student" || role === "alumni" || role === "admin")) {
      fetchDashboardData();
    }
  }, [user, role]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [eventsCount, campaignsCount, opportunitiesCount, announcementsCount] = await Promise.all([
        getCountFromServer(collection(db, "events")),
        getCountFromServer(collection(db, "fundraising")),
        getCountFromServer(collection(db, "internships")),
        getCountFromServer(collection(db, "notifications")),
      ]);

      const [eventsSnapshot, fundraisingSnapshot, announcementsSnapshot, opportunitiesSnapshot] = await Promise.all([
        getDocs(query(collection(db, "events"), orderBy("date", "desc"), limit(5))),
        getDocs(query(collection(db, "fundraising"), orderBy("createdAt", "desc"), limit(5))),
        getDocs(query(collection(db, "notifications"), orderBy("createdAt", "desc"), limit(5))),
        getDocs(query(collection(db, "internships"), orderBy("createdAt", "desc"), limit(5))),
      ]);

      const events = eventsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const fundraising = fundraisingSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const announcements = announcementsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const opportunities = opportunitiesSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const totalDonations = fundraising.reduce((sum, c) => sum + (parseFloat(c.raised || 0)), 0);

      setStats({
        totalEvents: eventsCount.data().count,
        totalCampaigns: campaignsCount.data().count,
        totalOpportunities: opportunitiesCount.data().count,
        totalAnnouncements: announcementsCount.data().count,
        totalDonations,
      });
      setRecentData({ events, fundraising, announcements, opportunities });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || (role !== "student" && role !== "alumni" && role !== "admin")) {
    return <AccessDenied />;
  }

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Header */}
        <WelcomeHeader user={user} />

        {/* Quick Stats */}
        <QuickStats stats={stats} />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Events */}
            <UpcomingEvents events={recentData.events} />

            {/* Job Opportunities */}
            <JobOpportunities opportunities={recentData.opportunities} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Fundraising */}
            <FundraisingSidebar 
              totalDonations={stats.totalDonations} 
              campaigns={recentData.fundraising} 
            />

            {/* Quick Actions */}
            <QuickActions />

            {/* Announcements */}
            <AnnouncementsSidebar announcements={recentData.announcements} />

            {/* Pro Tip */}
            <ProTip />
          </div>
        </div>
      </div>
    </div>
  );
}
