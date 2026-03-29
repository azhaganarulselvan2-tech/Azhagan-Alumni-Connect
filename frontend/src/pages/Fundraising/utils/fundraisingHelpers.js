// Fundraising helper functions
export const formatCurrency = (amount) => {
  if (!amount) return "₹0";
  const num = parseFloat(amount);
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(1)}k`;
  return `₹${num.toLocaleString("en-IN")}`;
};

export const formatCurrencyFull = (amount) => {
  if (!amount) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateProgress = (raised, goal) => {
  if (!raised || !goal) return 0;
  return Math.min(100, (raised / goal) * 100);
};

export const getDaysLeft = (deadline) => {
  if (!deadline) return null;
  const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
};

export const calculateStats = (campaigns) => {
  const totalRaised = campaigns.reduce((sum, c) => sum + (parseFloat(c.raised) || 0), 0);
  const totalGoal = campaigns.reduce((sum, c) => sum + (parseFloat(c.goal) || 0), 0);
  const totalDonors = campaigns.reduce((sum, c) => sum + (parseInt(c.donors) || 0), 0);
  
  const activeCampaigns = campaigns.filter((c) => {
    const daysLeft = getDaysLeft(c.deadline);
    const progress = calculateProgress(c.raised, c.goal);
    return (daysLeft === null || daysLeft > 0) && progress < 100;
  }).length;
  
  const completedCampaigns = campaigns.filter((c) => calculateProgress(c.raised, c.goal) >= 100).length;
  const overallProgress = totalGoal > 0 ? (totalRaised / totalGoal) * 100 : 0;
  
  return { 
    totalRaised, 
    totalGoal, 
    totalDonors, 
    activeCampaigns, 
    completedCampaigns, 
    overallProgress, 
    total: campaigns.length 
  };
};

export const filterCampaigns = (campaigns, filter, searchQuery) => {
  let filtered = [...campaigns];
  
  if (filter === "active") {
    filtered = filtered.filter((c) => {
      const daysLeft = getDaysLeft(c.deadline);
      const progress = calculateProgress(c.raised, c.goal);
      return (daysLeft === null || daysLeft > 0) && progress < 100;
    });
  } else if (filter === "completed") {
    filtered = filtered.filter((c) => calculateProgress(c.raised, c.goal) >= 100);
  } else if (filter === "ending") {
    filtered = filtered.filter((c) => {
      const daysLeft = getDaysLeft(c.deadline);
      const progress = calculateProgress(c.raised, c.goal);
      return daysLeft !== null && daysLeft > 0 && daysLeft <= 7 && progress < 100;
    });
  }
  
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter((c) =>
      c.title?.toLowerCase().includes(query) ||
      c.purpose?.toLowerCase().includes(query)
    );
  }
  
  return filtered;
};
