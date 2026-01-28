"use client";
import React, { useState, useEffect } from 'react';
import { Plus, DollarSign, Megaphone, LogOut, Home } from 'lucide-react';
import { fetchSectors } from '../api/sector_api';
import { API_PATH } from '../config';
import { useRouter } from "next/navigation";

const AdminPage = () => {
    const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeForm, setActiveForm] = useState('donation');
  const [sectors, setSectors] = useState<Array<{id: number; name: string;}>>([]);

  const [donationForm, setDonationForm] = useState({
    donor_name: '',
    department_name: '',
    session: '',
    description: '',
    amount: '',
    campaign_id: ''
  });


  const [campaignForm, setCampaignForm] = useState({
    name: '',
    description: '',
    category: '',
    picture: '',
    budget: ''
  });

  useEffect(() => {
    const init = async () => {
      try {
        checkAuth();
        const data = await fetchSectors();
        setSectors(data);
      } catch (error) {
        console.error("Initialization failed:", error);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);


  const checkAuth = () => {
    const token = getCookie('access_token');
    
    if (!token) {
      window.location.href = '/login';
      return;
    }
    
    setIsAuthenticated(true);
    setIsLoading(false);
  };

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
    };

    const deleteCookie = (name: string): void => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    };

  const handleLogout = () => {
    deleteCookie('access_token');
    window.location.href = '/login';
  };

  const handleDonationSubmit = async () => {
    if (!donationForm.donor_name || !donationForm.amount) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      // Build donor_info JSON from department and session
      const donorInfo = {
        department: donationForm.department_name || null,
        session: donationForm.session || null
      };

      const payload = {
        donor_name: donationForm.donor_name,
        donor_info: donorInfo,
        description: donationForm.description || null,
        amount: parseInt(donationForm.amount),
        sector_id: donationForm.campaign_id ? parseInt(donationForm.campaign_id) : null
      };

      const token = getCookie('access_token');
      const response = await fetch(`${API_PATH}/donations`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert('Donation added successfully!');
        setDonationForm({
          donor_name: '',
          department_name: '',
          session: '',
          description: '',
          amount: '',
          campaign_id: ''
        });
      } else {
        const error = await response.text();
        alert(`Error: ${error}`);
      }
    } catch (error) {
      console.error('Error submitting donation:', error);
      alert('Failed to submit donation');
    }
  };

  const handleCampaignSubmit = async () => {
    if (!campaignForm.name || !campaignForm.description || !campaignForm.budget || !campaignForm.category) {
      alert('Please fill in all required fields');
      return;
    }

    try {
        const picture_json = {
            url: campaignForm.picture || null,
            filename:null
        };
      const payload = {
        name: campaignForm.name,
        description: campaignForm.description,
        budget: parseInt(campaignForm.budget),
        category: campaignForm.category,
        picture: picture_json
      };

      const token = getCookie('access_token');
      const response = await fetch(`${API_PATH}/sectors`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert('Campaign added successfully!');
        setCampaignForm({
          name: '',
          description: '',
          budget: '',
          picture: '',
          category: ''
        });
      } else {
        const error = await response.text();
        alert(`Error: ${error}`);
      }
    } catch (error) {
      console.error('Error submitting campaign:', error);
      alert('Failed to submit campaign');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
            >
              <Home size={18} />
              Go To Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-2 mb-6 flex gap-2">
          <button
            onClick={() => setActiveForm('donation')}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeForm === 'donation'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <DollarSign size={20} />
            Add Donation
          </button>
          <button
            onClick={() => setActiveForm('campaign')}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeForm === 'campaign'
                ? 'bg-green-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Megaphone size={20} />
            Add Campaign
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          {activeForm === 'donation' ? (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <DollarSign className="text-blue-600" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Add New Donation</h2>
                  <p className="text-sm text-gray-500">Record a new donation entry</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Donor Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={donationForm.donor_name}
                  onChange={(e) => setDonationForm({...donationForm, donor_name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter donor name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department Name
                </label>
                <input
                  type="text"
                  value={donationForm.department_name}
                  onChange={(e) => setDonationForm({...donationForm, department_name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Donor Department Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session
                </label>
                <input
                  type="text"
                  value={donationForm.session}
                  onChange={(e) => setDonationForm({...donationForm, session: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Donor Session"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={donationForm.amount}
                    onChange={(e) => setDonationForm({...donationForm, amount: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="0.00"
                    min="0"
                    step="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={donationForm.description}
                  onChange={(e) => setDonationForm({...donationForm, description: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Optional notes about this donation"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign
                </label>
                <select
                  value={donationForm.campaign_id}
                  onChange={(e) => setDonationForm({...donationForm, campaign_id: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="">Select a campaign</option>
                  {sectors.map((sector) => (
                    <option key={sector.id} value={sector.id}>
                      {sector.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleDonationSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Plus size={20} />
                Add Donation
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Megaphone className="text-green-600" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Add New Campaign</h2>
                  <p className="text-sm text-gray-500">Create a new fundraising campaign</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={campaignForm.name}
                  onChange={(e) => setCampaignForm({...campaignForm, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter campaign name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={campaignForm.description}
                  onChange={(e) => setCampaignForm({...campaignForm, description: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Describe the campaign goals and purpose"
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={campaignForm.budget}
                    onChange={(e) => setCampaignForm({...campaignForm, budget: e.target.value})}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    placeholder="0.00"
                    min="0"
                    step="1"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category <span className="text-red-500">*</span>
                </label>
                <select
                    value={campaignForm.category}
                    onChange={(e) =>
                    setCampaignForm({ ...campaignForm, category: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                >
                    <option value="">Select a category</option>
                    <option value="Mosque">Mosque</option>
                    <option value="Reading Room">Reading Room</option>
                    <option value="Salon">Salon</option>
                    <option value="Gym">Gym</option>
                    <option value="Garage">Garage</option>
                    <option value="Others">Others</option>
                </select>
                </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Picture Url <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={campaignForm.picture}
                  onChange={(e) => setCampaignForm({...campaignForm, picture: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter picture url"
                />
              </div>

              <button
                onClick={handleCampaignSubmit}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Plus size={20} />
                Add Campaign
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;