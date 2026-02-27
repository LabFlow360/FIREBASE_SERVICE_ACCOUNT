"use client";
import { useState } from "react";
import { doc, updateDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

export default function CaseStatusUpdate() {
  const { user } = useAuth();
  const [caseId, setCaseId] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const caseRef = doc(db, "cases", caseId);
      await updateDoc(caseRef, {
        status: newStatus,
        statusUpdatedBy: user?.email || "unknown",
        statusUpdatedAt: Timestamp.now(),
        statusNotes: notes,
      });
      setSuccess(true);
      setCaseId("");
      setNewStatus("");
      setNotes("");
    } catch (err: any) {
      setError("Failed to update case status.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Update Case Status</h2>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Case ID</label>
        <input
          type="text"
          className="w-full"
          value={caseId}
          onChange={e => setCaseId(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">New Status</label>
        <select
          className="w-full"
          value={newStatus}
          onChange={e => setNewStatus(e.target.value)}
          required
        >
          <option value="">Select status</option>
          <option value="received">Received</option>
          <option value="in_production">In Production</option>
          <option value="sent_to_lab">Sent to Lab</option>
          <option value="received_from_lab">Received from Lab</option>
          <option value="ready_for_delivery">Ready for Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Notes (optional)</label>
        <textarea
          className="w-full"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </div>
      <button type="submit" className="primary w-full" disabled={loading}>
        {loading ? "Updating..." : "Update Status"}
      </button>
      {success && <p className="text-green-600 mt-2">Case status updated!</p>}
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </form>
  );
}
