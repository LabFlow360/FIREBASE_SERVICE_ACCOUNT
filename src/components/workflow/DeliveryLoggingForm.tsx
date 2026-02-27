"use client";
import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import useFileUpload from "@/hooks/useFileUpload";

export default function DeliveryLoggingForm() {
  const { user } = useAuth();
  const [caseId, setCaseId] = useState("");
  const [deliveredBy, setDeliveredBy] = useState(user?.email || "");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [status, setStatus] = useState("delivered");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { uploadFile, uploadProgress } = useFileUpload();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    let photoUrl = "";
    try {
      if (file) {
        photoUrl = await uploadFile(file, `deliveries/${caseId}/${file.name}`);
      }
      await addDoc(collection(db, "deliveries"), {
        caseId,
        deliveredBy,
        deliveryDate: deliveryDate ? Timestamp.fromDate(new Date(deliveryDate)) : Timestamp.now(),
        status,
        notes,
        photoUrl,
        createdAt: Timestamp.now(),
      });
      setSuccess(true);
      setCaseId("");
      setDeliveryDate("");
      setNotes("");
      setFile(null);
    } catch (err: any) {
      setError("Failed to log delivery.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Log Delivery</h2>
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
        <label className="block mb-1 font-medium">Delivered By</label>
        <input
          type="text"
          className="w-full"
          value={deliveredBy}
          onChange={e => setDeliveredBy(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Delivery Date/Time</label>
        <input
          type="datetime-local"
          className="w-full"
          value={deliveryDate}
          onChange={e => setDeliveryDate(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Status</label>
        <select
          className="w-full"
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="delivered">Delivered</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Notes</label>
        <textarea
          className="w-full"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Proof of Delivery (Photo)</label>
        <input
          type="file"
          accept="image/*"
          onChange={e => setFile(e.target.files?.[0] || null)}
        />
        {uploadProgress > 0 && <p>Uploading: {uploadProgress}%</p>}
      </div>
      <button type="submit" className="primary w-full" disabled={loading}>
        {loading ? "Logging..." : "Log Delivery"}
      </button>
      {success && <p className="text-green-600 mt-2">Delivery logged!</p>}
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </form>
  );
}
