import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
  where,
} from "firebase/firestore";

export interface Clinic {
  id?: string;
  name: string;
  address: string;
  status: string;
  taxRate?: number;
  preferences?: Record<string, any>;
  billingInfo?: Record<string, any>;
}

export function useClinics() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all clinics
  const fetchClinics = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "clinics"), orderBy("name"));
      const snapshot = await getDocs(q);
      setClinics(
        snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Clinic))
      );
      setError(null);
    } catch (err: any) {
      setError("Failed to load clinics.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchClinics();
  }, []);

  // Add a new clinic
  const addClinic = async (clinic: Omit<Clinic, "id">) => {
    const docRef = await addDoc(collection(db, "clinics"), clinic);
    await fetchClinics();
    return docRef.id;
  };

  // Update a clinic
  const updateClinic = async (id: string, clinic: Partial<Clinic>) => {
    await updateDoc(doc(db, "clinics", id), clinic);
    await fetchClinics();
  };

  // Delete a clinic
  const deleteClinic = async (id: string) => {
    await deleteDoc(doc(db, "clinics", id));
    await fetchClinics();
  };

  return {
    clinics,
    loading,
    error,
    addClinic,
    updateClinic,
    deleteClinic,
    fetchClinics,
  };
}
