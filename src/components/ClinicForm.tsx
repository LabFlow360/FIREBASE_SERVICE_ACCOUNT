"use client";
import { useState, useEffect } from "react";
import { Clinic } from "@/hooks/useClinics";

interface Props {
  initial?: Clinic | null;
  onSave: (clinic: Omit<Clinic, "id">) => Promise<void>;
  onCancel: () => void;
}

export default function ClinicForm({ initial, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name || "");
  const [address, setAddress] = useState(initial?.address || "");
  const [status, setStatus] = useState(initial?.status || "active");
  const [taxRate, setTaxRate] = useState(initial?.taxRate?.toString() || "");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(initial?.name || "");
    setAddress(initial?.address || "");
    setStatus(initial?.status || "active");
    setTaxRate(initial?.taxRate?.toString() || "");
  }, [initial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !address.trim()) {
      setError("Name and address are required.");
      return;
    }
    const clinic: Omit<Clinic, "id"> = {
      name: name.trim(),
      address: address.trim(),
      status,
      taxRate: taxRate ? parseFloat(taxRate) : undefined,
    };
    try {
      await onSave(clinic);
    } catch (err: any) {
      setError("Failed to save clinic.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <div>
        <label className="block font-semibold mb-1">Clinic Name *</label>
        <input
          className="w-full border rounded p-2"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Address *</label>
        <input
          className="w-full border rounded p-2"
          value={address}
          onChange={e => setAddress(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Status</label>
        <select
          className="w-full border rounded p-2"
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div>
        <label className="block font-semibold mb-1">Tax Rate (%)</label>
        <input
          className="w-full border rounded p-2"
          type="number"
          step="0.01"
          value={taxRate}
          onChange={e => setTaxRate(e.target.value)}
        />
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <div className="flex gap-2">
        <button type="submit" className="primary">Save</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
