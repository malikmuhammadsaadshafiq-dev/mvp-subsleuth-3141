'use client';

import { useState, useEffect } from "react";
import { 
  Search, 
  Plus, 
  Settings, 
  LayoutDashboard, 
  Home, 
  Download, 
  Receipt,
  TrendingUp,
  Calendar,
  DollarSign
} from "lucide-react";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { FileUpload } from "@/components/FileUpload";
import { Toast } from "@/components/Toast";
import { askAI } from "@/lib/ai";
import { formatCurrency } from "@/lib/utils";

interface Subscription {
  id: string;
  serviceName: string;
  amount: number;
  currency: string;
  billingCycle: "monthly" | "yearly";
  nextRenewalDate: string;
  category: string;
  cancellationLink?: string;
}

const initialSubscriptions: Subscription[] = [
  {
    id: "1",
    serviceName: "Slack Pro",
    amount: 8.75,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-15",
    category: "Communication",
    cancellationLink: "https://slack.com/account/billing"
  },
  {
    id: "2",
    serviceName: "Notion Team",
    amount: 15.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-22",
    category: "Productivity",
    cancellationLink: "https://notion.so/settings/billing"
  },
  {
    id: "3",
    serviceName: "GitHub Copilot",
    amount: 10.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-05-01",
    category: "Development",
    cancellationLink: "https://github.com/settings/billing"
  },
  {
    id: "4",
    serviceName: "Figma Professional",
    amount: 12.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-18",
    category: "Design",
    cancellationLink: "https://figma.com/account/billing"
  },
  {
    id: "5",
    serviceName: "Vercel Pro",
    amount: 20.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-30",
    category: "Hosting",
    cancellationLink: "https://vercel.com/dashboard/billing"
  },
  {
    id: "6",
    serviceName: "Linear",
    amount: 8.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-25",
    category: "Project Management",
    cancellationLink: "https://linear.app/settings/billing"
  },
  {
    id: "7",
    serviceName: "Supabase Pro",
    amount: 25.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-05-05",
    category: "Database",
    cancellationLink: "https://supabase.com/dashboard/org/_/billing"
  },
  {
    id: "8",
    serviceName: "AWS Services",
    amount: 45.50,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-10",
    category: "Cloud Infrastructure",
    cancellationLink: "https://console.aws.amazon.com/billing"
  },
  {
    id: "9",
    serviceName: "Adobe Creative Cloud",
    amount: 54.99,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-05-15",
    category: "Design",
    cancellationLink: "https://account.adobe.com/plans"
  },
  {
    id: "10",
    serviceName: "Dropbox Business",
    amount: 19.99,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-28",
    category: "Storage",
    cancellationLink: "https://dropbox.com/account/billing"
  },
  {
    id: "11",
    serviceName: "Zoom Pro",
    amount: 14.99,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-04-20",
    category: "Communication",
    cancellationLink: "https://zoom.us/billing"
  },
  {
    id: "12",
    serviceName: "Calendly Premium",
    amount: 10.00,
    currency: "USD",
    billingCycle: "monthly",
    nextRenewalDate: "2024-05-02",
    category: "Scheduling",
    cancellationLink: "https://calendly.com/billing"
  }
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"home" | "dashboard" | "settings">("home");
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "amount" | "name">("date");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: "success" | "error" | "info"} | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [userName, setUserName] = useState("Alex Chen");
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    serviceName: "",
    amount: "",
    billingCycle: "monthly" as const,
    nextRenewalDate: "",
    category: "Productivity",
    cancellationLink: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem("subscriptions");
    if (saved) {
      try {
        setSubscriptions(JSON.parse(saved));
      } catch {
        setSubscriptions(initialSubscriptions);
      }
    } else {
      setSubscriptions(initialSubscriptions);
    }
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    if (subscriptions.length > 0) {
      localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
    }
  }, [subscriptions]);

  const filteredSubscriptions = subscriptions
    .filter(sub => 
      sub.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "amount") return b.amount - a.amount;
      if (sortBy === "name") return a.serviceName.localeCompare(b.serviceName);
      return new Date(a.nextRenewalDate).getTime() - new Date(b.nextRenewalDate).getTime();
    });

  const handleDelete = (id: string) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
    setToast({ message: "Subscription removed", type: "success" });
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.serviceName.trim()) errors.serviceName = "Service name is required";
    if (!formData.amount || parseFloat(formData.amount) <= 0) errors.amount = "Valid amount required";
    if (!formData.nextRenewalDate) errors.nextRenewalDate = "Renewal date is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    const newSub: Subscription = {
      id: Date.now().toString(),
      serviceName: formData.serviceName,
      amount: parseFloat(formData.amount),
      currency: "USD",
      billingCycle: formData.billingCycle,
      nextRenewalDate: formData.nextRenewalDate,
      category: formData.category,
      cancellationLink: formData.cancellationLink || undefined
    };
    
    setSubscriptions(prev => [...prev, newSub]);
    setShowAddForm(false);
    setFormData({
      serviceName: "",
      amount: "",
      billingCycle: "monthly",
      nextRenewalDate: "",
      category: "Productivity",
      cancellationLink: ""
    });
    setToast({ message: "Subscription added successfully", type: "success" });
  };

  const handleFileUpload = async (content: string) => {
    setLoading(true);
    try {
      const systemPrompt = "Extract subscription details from this email receipt. Return ONLY a JSON object with fields: serviceName, amount (number), currency, billingCycle (monthly or yearly), nextRenewalDate (YYYY-MM-DD format), category (e.g., Productivity, Design, Communication), cancellationLink (URL if found, otherwise empty string).";
      const result = await askAI(content, systemPrompt);
      
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        const newSub: Subscription = {
          id: Date.now().toString(),
          serviceName: parsed.serviceName || "Unknown Service",
          amount: parseFloat(parsed.amount) || 0,
          currency: parsed.currency || "USD",
          billingCycle: parsed.billingCycle === "yearly" ? "yearly" : "monthly",
          nextRenewalDate: parsed.nextRenewalDate || new Date().toISOString().split('T')[0],
          category: parsed.category || "Uncategorized",
          cancellationLink: parsed.cancellationLink || undefined
        };
        setSubscriptions(prev => [...prev, newSub]);
        setToast({ message: "Receipt scanned successfully", type: "success" });
      } else {
        throw new Error("Could not parse receipt");
      }
    } catch (error) {
      setToast({ message: "Failed to scan receipt. Please add manually.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(subscriptions, null, 2);
    navigator.clipboard.writeText(dataStr);
    setToast({ message: "Data copied to clipboard", type: "success" });
  };

  const totalMonthly = subscriptions.reduce((acc, sub) => {
    if (sub.billingCycle === "monthly") return acc + sub.amount;
    return acc + (sub.amount / 12);
  }, 0);

  const yearlyForecast = totalMonthly * 12;
  const upcomingRenewals = subscriptions.filter(sub => {
    const days = Math.ceil((new Date(sub.nextRenewalDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days <= 30;
  }).length;

  const categories = subscriptions.reduce((acc, sub) => {
    acc[sub.category] = (acc[sub.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="min-h-screen bg-base p-6">
        <div className="max-w-6xl mx-auto">
          <div className="h-12 bg-raised rounded mb-6 skeleton" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="h-40 bg-raised rounded-lg skeleton" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base">
      <nav className="sticky top-0 z-40 bg-base/95 border-b border-border-default backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <Receipt className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-text-primary text-sm tracking-tight">SubSleuth</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2 ${
                activeTab === "home" 
                  ? "bg-accent/10 text-accent" 
                  : "text-text-secondary hover:text-text-primary hover:bg-hover"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2 ${
                activeTab === "dashboard" 
                  ? "bg-accent/10 text-accent" 
                  : "text-text-secondary hover:text-text-primary hover:bg-hover"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2 ${
                activeTab === "settings" 
                  ? "bg-accent/10 text-accent" 
                  : "text-text-secondary hover:text-text-primary hover:bg-hover"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === "home" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-lg font-semibold text-text-primary mb-1">Subscriptions</h1>
                <p className="text-text-secondary text-xs">Track and manage your SaaS expenses</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 h-8 bg-raised border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all w-48"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="h-8 px-3 bg-raised border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="amount">Sort by Price</option>
                  <option value="name">Sort by Name</option>
                </select>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="h-8 px-3 bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium rounded-md border border-[#3fb950]/30 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            </div>

            {!showAddForm && (
              <FileUpload 
                onFileContent={handleFileUpload}
                onError={(msg) => setToast({ message: msg, type: "error" })}
              />
            )}

            {showAddForm && (
              <div className="bg-raised border border-border-default rounded-lg p-4 animate-fadeIn">
                <h3 className="text-sm font-medium text-text-primary mb-4">Add Subscription</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Service Name</label>
                    <input
                      type="text"
                      value={formData.serviceName}
                      onChange={(e) => setFormData({...formData, serviceName: e.target.value})}
                      placeholder="e.g., Notion"
                      className={`w-full h-8 px-3 bg-base border rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none transition-colors ${
                        formErrors.serviceName ? "border-error" : "border-border-default"
                      }`}
                    />
                    {formErrors.serviceName && (
                      <span className="text-error text-xs mt-1 block">{formErrors.serviceName}</span>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                      placeholder="e.g., 29.99"
                      className={`w-full h-8 px-3 bg-base border rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none transition-colors ${
                        formErrors.amount ? "border-error" : "border-border-default"
                      }`}
                    />
                    {formErrors.amount && (
                      <span className="text-error text-xs mt-1 block">{formErrors.amount}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Billing Cycle</label>
                    <select
                      value={formData.billingCycle}
                      onChange={(e) => setFormData({...formData, billingCycle: e.target.value as "monthly" | "yearly"})}
                      className="w-full h-8 px-3 bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none"
                    >
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Next Renewal</label>
                    <input
                      type="date"
                      value={formData.nextRenewalDate}
                      onChange={(e) => setFormData({...formData, nextRenewalDate: e.target.value})}
                      className={`w-full h-8 px-3 bg-base border rounded-md text-xs text-text-primary focus:border-accent focus:outline-none transition-colors ${
                        formErrors.nextRenewalDate ? "border-error" : "border-border-default"
                      }`}
                    />
                    {formErrors.nextRenewalDate && (
                      <span className="text-error text-xs mt-1 block">{formErrors.nextRenewalDate}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full h-8 px-3 bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none"
                    >
                      <option value="Productivity">Productivity</option>
                      <option value="Communication">Communication</option>
                      <option value="Design">Design</option>
                      <option value="Development">Development</option>
                      <option value="Hosting">Hosting</option>
                      <option value="Storage">Storage</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-text-secondary mb-1.5">Cancellation Link (optional)</label>
                    <input
                      type="url"
                      value={formData.cancellationLink}
                      onChange={(e) => setFormData({...formData, cancellationLink: e.target.value})}
                      placeholder="https://..."
                      className="w-full h-8 px-3 bg-base border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="h-8 px-4 bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium rounded-md border border-[#3fb950]/30 transition-colors"
                    >
                      Save Subscription
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="h-8 px-4 text-text-secondary hover:text-text-primary text-xs font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {filteredSubscriptions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-12 h-12 bg-raised rounded-full flex items-center justify-center mb-4">
                  <Receipt className="w-6 h-6 text-text-tertiary" />
                </div>
                <h3 className="text-text-primary font-medium mb-1">No subscriptions found</h3>
                <p className="text-text-secondary text-xs mb-4">Add your first subscription to start tracking</p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="h-8 px-4 bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium rounded-md border border-[#3fb950]/30 transition-colors"
                >
                  Add Subscription
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSubscriptions.map((sub) => (
                  <SubscriptionCard 
                    key={sub.id} 
                    subscription={sub} 
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="mb-6">
              <h1 className="text-lg font-semibold text-text-primary mb-1">Dashboard</h1>
              <p className="text-text-secondary text-xs">Overview of your subscription spending</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center gap-2 text-text-secondary text-xs mb-2">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Monthly Spend</span>
                </div>
                <div className="text-xl font-semibold text-text-primary font-mono">
                  {formatCurrency(totalMonthly)}
                </div>
              </div>

              <div className="bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center gap-2 text-text-secondary text-xs mb-2">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Yearly Forecast</span>
                </div>
                <div className="text-xl font-semibold text-text-primary font-mono">
                  {formatCurrency(yearlyForecast)}
                </div>
              </div>

              <div className="bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center gap-2 text-text-secondary text-xs mb-2">
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Active Subs</span>
                </div>
                <div className="text-xl font-semibold text-text-primary font-mono">
                  {subscriptions.length}
                </div>
              </div>

              <div className="bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center gap-2 text-text-secondary text-xs mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Due This Month</span>
                </div>
                <div className="text-xl font-semibold text-accent font-mono">
                  {upcomingRenewals}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-medium text-text-primary mb-4">Spending by Category</h3>
                <div className="space-y-3">
                  {Object.entries(categories).map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">{category}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-1.5 bg-base rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent rounded-full"
                            style={{ width: `${(count / subscriptions.length) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-primary w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-medium text-text-primary mb-4">Upcoming Renewals</h3>
                <div className="space-y-2">
                  {subscriptions
                    .sort((a, b) => new Date(a.nextRenewalDate).getTime() - new Date(b.nextRenewalDate).getTime())
                    .slice(0, 5)
                    .map(sub => (
                      <div key={sub.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
                        <div>
                          <div className="text-xs text-text-primary font-medium">{sub.serviceName}</div>
                          <div className="text-[10px] text-text-tertiary">{sub.nextRenewalDate}</div>
                        </div>
                        <div className="text-xs text-accent font-mono">
                          {formatCurrency(sub.amount)}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6 animate-fadeIn max-w-2xl">
            <div className="mb-6">
              <h1 className="text-lg font-semibold text-text-primary mb-1">Settings</h1>
              <p className="text-text-secondary text-xs">Manage your account preferences</p>
            </div>

            <div className="bg-raised border border-border-default rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-text-primary">Display Name</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Used throughout the application</p>
                </div>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="h-8 px-3 bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none w-48"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border-default">
                <div>
                  <h3 className="text-sm font-medium text-text-primary">Dark Mode</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Toggle terminal theme</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    darkMode ? "bg-accent" : "bg-border-default"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      darkMode ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border-default">
                <div>
                  <h3 className="text-sm font-medium text-text-primary">Export Data</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Copy all subscription data to clipboard</p>
                </div>
                <button
                  onClick={exportData}
                  className="h-8 px-3 border border-border-default hover:border-accent hover:text-accent text-text-secondary text-xs font-medium rounded-md transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export JSON
                </button>
              </div>
            </div>

            <div className="bg-raised border border-border-default rounded-lg p-4">
              <h3 className="text-sm font-medium text-text-primary mb-3">Connected Accounts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-base rounded flex items-center justify-center">
                      <span className="text-xs font-bold text-text-primary">G</span>
                    </div>
                    <div>
                      <div className="text-xs text-text-primary">Gmail</div>
                      <div className="text-[10px] text-text-tertiary">Not connected</div>
                    </div>
                  </div>
                  <button className="h-7 px-3 text-xs border border-border-default hover:border-accent hover:text-accent text-text-secondary rounded transition-colors">
                    Connect
                  </button>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-border-default">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-base rounded flex items-center justify-center">
                      <span className="text-xs font-bold text-text-primary">O</span>
                    </div>
                    <div>
                      <div className="text-xs text-text-primary">Outlook</div>
                      <div className="text-[10px] text-text-tertiary">Not connected</div>
                    </div>
                  </div>
                  <button className="h-7 px-3 text-xs border border-border-default hover:border-accent hover:text-accent text-text-secondary rounded transition-colors">
                    Connect
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}