"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface ClinicFormProps {
  clinicId?: string;
}

export default function ClinicFormPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clinicId = searchParams.get("id") || undefined;

  const [name, setName] = useState("");
  const [taxRate, setTaxRate] = useState<number>(0.0);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load existing clinic if editing
  useEffect(() => {
    if (clinicId) {
      const fetchClinic = async () => {
        setLoading(true);
        try {
          const docRef = doc(db, "clinics", clinicId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setName(data.name || "");
            setTaxRate(data.taxRate || 0.0);
            setAddress(data.billingInfo?.address || "");
            setCity(data.billingInfo?.city || "");
          }
        } catch (err) {
          setError("Failed to load clinic.");
        }
        setLoading(false);
      };
      fetchClinic();
    }
  }, [clinicId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const clinicData = {
        name,
        taxRate,
        billingInfo: {
          address,
          city,
        },
      };

      if (clinicId) {
        // Update existing clinic
        const docRef = doc(db, "clinics", clinicId);
        await updateDoc(docRef, clinicData);
      } else {
        // Create new clinic with generated ID
        const newId = name.toLowerCase().replace(/\s+/g, "-");
        const docRef = doc(db, "clinics", newId);
        await setDoc(docRef, { id: newId, ...clinicData });
      }
      router.push("/clinics");
    } catch (err) {
      setError("Failed to save clinic. Please check your input.");
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto max-w-lg p-8 bg-white rounded shadow mt-8">
      <h1 className="text-2xl font-bold mb-6">{clinicId ? "Edit Clinic" : "Add Clinic"}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Clinic Name</label>
          <input
            type="text"
            className="w-full"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Tax Rate</label>
          <input
            type="number"
            step="0.0001"
            className="w-full"
            value={taxRate}
            onChange={e => setTaxRate(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Address</label>
          <input
            type="text"
            className="w-full"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">City</label>
          <input
            type="text"
            className="w-full"
            value={city}
            onChange={e => setCity(e.target.value)}
            required
          />
        </div>
        {error && <div className="text-red-600">{error}</div>}
        <button
          type="submit"
          className="primary w-full"
          disabled={loading}
        >
          {loading ? "Saving..." : clinicId ? "Update Clinic" : "Create Clinic"}
        </button>
      </form>
    </div>
  );
}
