import React, { useState, useEffect } from "react";
import axios from "axios";
<<<<<<< HEAD
import ShopsManagement from "../components/AdminShopsTab";
import UsersManagement from "../components/AdminUsersTab";
import AnalyticsTab from "../components/AdminAnalyticsTab";
import { ClipboardCheck, Star, Store, Users, BarChart3 } from "lucide-react";
import { getOfferImage, DEFAULT_IMAGES } from "../utils/images.js";
import SafeImage from "../components/SafeImage.jsx";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("offers");
  const [pendingOffers, setPendingOffers] = useState([]);
  const [approvedWithPlan, setApprovedWithPlan] = useState([]);
  const [topSelectedIds, setTopSelectedIds] = useState([]);

  // ---------------- FETCH ----------------
  const fetchPending = async () => {
    const res = await axios.get(
      "http://localhost:8080/api/admin/offers/pending",
    );
    setPendingOffers(res.data || []);
  };

  //const fetchApprovedWithPlan = async () => {
  // const res = await axios.get(
  //"http://localhost:8080/api/admin/offers/${id}/approve"
  //);//
  //setApprovedWithPlan(res.data || []);
  // };

  const fetchTop = async () => {
    const res = await axios.get("http://localhost:8080/api/offers/top");
    setTopSelectedIds(res.data.map((o) => o.id));
  };

  useEffect(() => {
    fetchPending();
  }, []);

  useEffect(() => {
    if (activeTab === "top5") {
      fetchApprovedWithPlan();
      fetchTop();
    }
  }, [activeTab]);

  // ---------------- ACTIONS ----------------
  const handleApprove = async (id) => {
    await axios.put(`http://localhost:8080/api/admin/offers/${id}/approve`);
    fetchPending();
  };

  const handleReject = async (id) => {
    await axios.put(`http://localhost:8080/api/admin/offers/${id}/reject`);
    fetchPending();
  };
  const fetchApprovedWithPlan = async () => {
    const res = await axios.get(
      "http://localhost:8080/api/admin/offers/approved-with-plan",
    );
    setApprovedWithPlan(res.data || []);
  };

  // ---------------- TOP LOGIC ----------------
  const toggleTop = (offerId, remainingTop) => {
    setTopSelectedIds((prev) => {
      if (prev.includes(offerId)) {
        return prev.filter((id) => id !== offerId);
      }
      if (remainingTop <= 0) {
        alert("Top limit reached");
=======
import AdminAnalytics from "../components/AdminAnalytics";
import { BarChart3, Award, Settings } from "lucide-react";

const AdminPanel = () => {
  const [approvedOffers, setApprovedOffers] = useState([]);
  const [topFiveIds, setTopFiveIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [shopPlans, setShopPlans] = useState([]);
  const [activeTab, setActiveTab] = useState('offers');

  // ✅ FETCH APPROVED OFFERS (WITH PLAN)
  const fetchApprovedOffers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/admin/offers/admin/approved-with-plan"
      );
      setApprovedOffers(res.data || []);
    } catch (err) {
      console.error(err);
      setApprovedOffers([]);
    }
  };

  // ✅ FETCH TOP 5
  const fetchTopFive = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/admin/offers/top5"
      );

      if (Array.isArray(res.data)) {
        setTopFiveIds(res.data.map((o) => o.id));
      }
    } catch {
      setTopFiveIds([]);
    }
  };

  useEffect(() => {
    fetchApprovedOffers();
    fetchTopFive();
  }, []);

  // ✅ TOGGLE LOGIC (PLAN BASED)
  const toggleTopFive = (offer) => {
    const offerId = offer.id;

    setTopFiveIds((prev) => {
      const isSelected = prev.includes(offerId);

      // REMOVE
      if (isSelected) {
        return prev.filter((id) => id !== offerId);
      }

      // GLOBAL LIMIT
      if (prev.length >= 5) {
        alert("Only 5 offers allowed globally");
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
        return prev;
      }

      // PLAN FROM API ✅
      const plan = offer.shopPlan || "Basic";

      const planLimit =
        plan === "Premium" ? 5 :
        plan === "Standard" ? 3 : 1;

      const shopSelectedCount = prev.filter((id) => {
        const o = approvedOffers.find((x) => x.id === id);
        return o?.shopId === offer.shopId;
      }).length;

      if (shopSelectedCount >= planLimit) {
        alert(`❌ ${plan} allows only ${planLimit} top offers`);
        return prev;
      }

      return [...prev, offerId];
    });
  };

<<<<<<< HEAD
  const saveTop = async () => {
    await axios.put(
      "http://localhost:8080/api/offers/admin/top5",
      topSelectedIds,
    );

    alert("Top offers updated");
    fetchTop();
    fetchApprovedWithPlan();
  };

   return (
    <div className="flex min-h-screen bg-gray-100">
      {/* SIDEBAR */}
      <div className="w-64 bg-white shadow-lg p-5 space-y-4">
        <h1 className="text-2xl font-bold text-blue-600">Admin</h1>

        <button
          onClick={() => setActiveTab("offers")}
          className={`flex items-center gap-2 p-2 rounded ${activeTab === "offers" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`}
        >
          <ClipboardCheck size={18} /> Offers
        </button>

        <button
          onClick={() => setActiveTab("top5")}
          className={`flex items-center gap-2 p-2 rounded ${activeTab === "top5" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`}
        >
          <Star size={18} /> Top Offers
        </button>

        <button
          onClick={() => setActiveTab("shops")}
          className={`flex items-center gap-2 p-2 rounded ${activeTab === "shops" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`}
        >
          <Store size={18} /> Shops
        </button>

        <button
          onClick={() => setActiveTab("users")}
          className={`flex items-center gap-2 p-2 rounded ${activeTab === "users" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`}
        >
          <Users size={18} /> Users
        </button>

        <button
          onClick={() => setActiveTab("analytics")}
          className={`flex items-center gap-2 p-2 rounded ${activeTab === "analytics" ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`}
        >
          <BarChart3 size={18} /> Analytics
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">
        {/* ---------------- PENDING ---------------- */}
        {activeTab === "offers" && (
          <div className="space-y-4">
            {pendingOffers.length === 0 && (
              <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-lg">
                ✅ All offers are approved. No pending requests.
              </div>
            )}

            {pendingOffers.map((item) => {
              const offer = item;

              return (
                <div
                  key={offer.id}
                  className="border p-4 rounded flex justify-between items-center bg-white"
                >
                  {/* LEFT */}
                  <div>
                    <h3 className="font-bold">{offer.title}</h3>
                    <p>Shop: {offer.shopName}</p>
                    <p>Area: {offer.area}</p>
                  </div>

                  {/* RIGHT BUTTONS */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(offer.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(offer.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ---------------- TOP OFFERS ---------------- */}
        {activeTab === "top5" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">⭐ Manage Top Offers</h2>

        <div className="mb-6">
  <h3 className="text-lg font-semibold mb-3">Currently Selected Top Offers</h3>

  <div className="grid gap-3">
    {approvedWithPlan
      .filter((item) => topSelectedIds.includes(item.offer.id))
      .map((item) => (
        <div
          key={item.offer.id}
          className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex justify-between items-center"
        >
          <div>
            <h4 className="font-bold">{item.offer.title}</h4>
            <p className="text-sm text-gray-600">{item.offer.shopName}</p>
          </div>

          <button
            onClick={() =>
              setTopSelectedIds((prev) =>
                prev.filter((id) => id !== item.offer.id),
              )
            }
            className="px-4 py-1 bg-red-500 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}
  </div>
</div>

<h3 className="text-lg font-semibold mb-3">Available Offers</h3>

<div className="grid gap-4">
  {approvedWithPlan
    .filter((item) => !topSelectedIds.includes(item.offer.id))
    .map((item) => {
                const offer = item.offer;

                const plan =
                  item.plan || item.subscriptionPackage?.name || "FREE";

                const limit =
                  item.topOfferLimit ??
                  item.subscriptionPackage?.monthlyOfferLimit ??
                  0;

                const used = item.used ?? item.offersUsedThisPeriod ?? 0;

                const remaining = item.remainingTopOffers ?? limit - used;

                const selected = topSelectedIds.includes(offer.id);
=======
  // ✅ SAVE
  const saveTopFive = async () => {
    try {
      await axios.put(
        "http://localhost:8080/api/offers/admin/top5",
        { offerIds: topFiveIds }
      );

      alert("✅ Saved successfully");
      fetchTopFive();
    } catch {
      alert("❌ Save failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('offers')}
          className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'offers'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Award className="h-4 w-4" />
          Top Offers
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'analytics'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <BarChart3 className="h-4 w-4" />
          Analytics
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'offers' && (
        <>
          <h2 className="text-2xl font-bold mb-6">
            ⭐ Top 5 Offers (Plan Based)
          </h2>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search offers..."
            className="w-full p-3 border rounded mb-4"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* ACTIONS */}
          <div className="flex justify-between mb-4">
            <button
              onClick={saveTopFive}
              className="px-6 py-2 bg-blue-600 text-white rounded"
            >
              Save ({topFiveIds.length}/5)
            </button>

            <button
              onClick={() => setTopFiveIds([])}
              className="px-4 py-2 border rounded"
            >
              Clear
            </button>
          </div>

          {/* OFFERS */}
          <div className="space-y-3">
            {approvedOffers
              .filter((offer) => {
                if (!searchQuery) return true;

                const q = searchQuery.toLowerCase();
                return (
                  offer.title?.toLowerCase().includes(q) ||
                  offer.shopName?.toLowerCase().includes(q)
                );
              })
              .map((offer) => {
                const isSelected = topFiveIds.includes(offer.id);

                const plan = offer.shopPlan || "Basic";

                const planLimit =
                  plan === "Premium" ? 5 :
                  plan === "Standard" ? 3 : 1;

                const shopSelectedCount = topFiveIds.filter((id) => {
                  const o = approvedOffers.find((x) => x.id === id);
                  return o?.shopId === offer.shopId;
                }).length;

                const canSelect =
                  isSelected || shopSelectedCount < planLimit;
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2

                return (
                  <div
                    key={offer.id}
<<<<<<< HEAD
                    className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
                  >
                    <div className="flex gap-4">
                      <SafeImage
                        src={offer?.image_url || offer?.imageUrl || offer?.image}
                        alt={offer.title}
                        fallback={DEFAULT_IMAGES.offer}
                        className="w-40 h-28 object-cover rounded-lg"
                      />

                      <div>
                        <h3 className="font-bold">{offer.title}</h3>
                        <p>Shop: {offer.shopName}</p>

                        <p className="text-blue-600 text-sm">Plan: {plan}</p>

                        <p className="text-green-600 text-sm">
                          Limit: {limit} | Remaining: {remaining}
                        </p>
                      </div>
=======
                    className={`p-4 border rounded flex justify-between items-center ${
                      isSelected ? "bg-blue-50 border-blue-500" : ""
                    }`}
                  >
                    <div>
                      <h3 className="font-bold">{offer.title}</h3>
                      <p className="text-sm text-gray-600">
                        {offer.shopName} | Plan: {plan}
                      </p>

                      {!canSelect && (
                        <p className="text-xs text-red-500">
                          Plan limit reached
                        </p>
                      )}
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
                    </div>

                    <input
                      type="checkbox"
<<<<<<< HEAD
                      checked={selected}
                      onChange={() => toggleTop(offer.id, remaining)}
                      className="w-5 h-5"
=======
                      checked={isSelected}
                      disabled={!canSelect}
                      onChange={() => toggleTopFive(offer)}
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
                    />
                  </div>
                );
              })}
<<<<<<< HEAD
            </div>

            <button
              onClick={saveTop}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Save Top Offers
            </button>
=======
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
          </div>
        </>
      )}

<<<<<<< HEAD
        {activeTab === "shops" && <ShopsManagement />}
        {activeTab === "users" && <UsersManagement />}
        {activeTab === "analytics" && <AnalyticsTab />}
      </div>
=======
      {activeTab === 'analytics' && (
        <AdminAnalytics />
      )}
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
    </div>
  );
};

export default AdminPanel;