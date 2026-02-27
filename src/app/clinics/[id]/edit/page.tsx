"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface BillingAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
}

interface BillingInfo {
  accountNumber?: string;
  address?: BillingAddress;
}

interface Clinic {
  id: string;
  name: string;
  address: string;
  status: string;
  billingInfo?: BillingInfo;
}

export default function EditClinicPage() {
  const router = useRouter();
  const params = useParams();
  const clinicId = params?.id as string;

  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("active");
  const [accountNumber, setAccountNumber] = useState("");
  const [billingStreet, setBillingStreet] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingState, setBillingState] = useState("");
  const [billingZip, setBillingZip] = useState("");

  useEffect(() => {
    async function fetchClinic() {
      try {
        const docRef = doc(db, "clinics", clinicId);
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
          setError("Clinic not found.");
          setLoading(false);
          return;
        }
        const data = docSnap.data() as Clinic;
        setClinic({ ...data, id: clinicId });
        setName(data.name || "");
        setAddress(data.address || "");
        setStatus(data.status || "active");
        setAccountNumber(data.billingInfo?.accountNumber || "");
        setBillingStreet(data.billingInfo?.address?.street || "");
        setBillingCity(data.billingInfo?.address?.city || "");
        setBillingState(data.billingInfo?.address?.state || "");
        setBillingZip(data.billingInfo?.address?.zip || "");
      } catch (err) {
        setError("Failed to load clinic.");
      } finally {
        setLoading(false);
      }
    }
    fetchClinic();
  }, [clinicId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const docRef = doc(db, "clinics", clinicId);
      await updateDoc(docRef, {
        name,
        address,
        status,
        billingInfo: {
          accountNumber,
          address: {
            street: billingStreet,
            city: billingCity,
            state: billingState,
            zip: billingZip,
          },
        },
      });
      router.push("/clinics");
    } catch (err) {
      setError("Failed to update clinic.");
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!clinic) return <div className="p-8">Clinic not found.</div>;

  return (
    <div className="container mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold mb-6">Edit Clinic</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow border border-gray-200">
        <div className="mb-4">
          <label className="block font-semibold mb-1">Clinic Name</label>
          <input
            className="w-full p-2 border rounded"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Clinic Address</label>
          <input
            className="w-full p-2 border rounded"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Status</label>
          <select
            className="w-full p-2 border rounded"
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Billing Account Number</label>
          <input
            className="w-full p-2 border rounded"
            value={accountNumber}
            onChange={e => setAccountNumber(e.target.value)}
          />
        </div>
        <div className="mb-2 font-semibold">Billing Address</div>
        <div className="mb-2">
          <input
            className="w-full p-2 border rounded mb-2"
            placeholder="Street"
            value={billingStreet}
            onChange={e => setBillingStreet(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded mb-2"
            placeholder="City"
            value={billingCity}
            onChange={e => setBillingCity(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded mb-2"
            placeholder="State"
            value={billingState}
            onChange={e => setBillingState(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Zip"
            value={billingZip}
            onChange={e => setBillingZip(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold mt-4"
        >
          Save Changes
        </button>
        {error && <div className="text-red-600 mt-2">{error}</div>}
      </form>
    </div>
  );
}
