"use client";
import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

export default function PickupRequestForm() {
  const { user } = useAuth();
  const [clinicName, setClinicName] = useState("");
  const [caseIds, setCaseIds] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await addDoc(collection(db, "pickups"), {
        clinicName,
        caseIds: caseIds.split(",").map(id => id.trim()),
        pickupDate: pickupDate ? Timestamp.fromDate(new Date(pickupDate)) : null,
        instructions,
        requestedBy: user?.email || "unknown",
        status: "requested",
        createdAt: Timestamp.now(),
      });
      setSuccess(true);
      setClinicName("");
      setCaseIds("");
      setPickupDate("");
      setInstructions("");
    } catch (err: any) {
      setError("Failed to submit pickup request.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Request Pickup</h2>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Clinic Name</label>
        <input
          type="text"
          className="w-full"
          value={clinicName}
          onChange={e => setClinicName(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Case IDs (comma separated)</label>
        <input
          type="text"
          className="w-full"
          value={caseIds}
          onChange={e => setCaseIds(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Requested Pickup Date/Time</label>
        <input
          type="datetime-local"
          className="w-full"
          value={pickupDate}
          onChange={e => setPickupDate(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Special Instructions</label>
        <textarea
          className="w-full"
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
        />
      </div>
      <button type="submit" className="primary w-full" disabled={loading}>
        {loading ? "Submitting..." : "Submit Pickup Request"}
      </button>
      {success && <p className="text-green-600 mt-2">Pickup request submitted!</p>}
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </form>
  );
}
