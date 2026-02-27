import { useState } from 'react';
import { db } from '../../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function PickupRequestPage() {
  const [clinicId, setClinicId] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [instructions, setInstructions] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'pickups'), {
        clinicId,
        pickupDate,
        instructions,
        status: 'requested',
      });
      setStatus('Pickup request submitted!');
    } catch (err) {
      setStatus('Error submitting request.');
    }
  };

  return (
    <div>
      <h2>Request a Pickup</h2>
      <form onSubmit={handleSubmit}>
        <input value={clinicId} onChange={e => setClinicId(e.target.value)} placeholder="Clinic ID" required />
        <input value={pickupDate} onChange={e => setPickupDate(e.target.value)} placeholder="Pickup Date (YYYY-MM-DD)" required />
        <input value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Special Instructions" />
        <button type="submit">Submit</button>
      </form>
      <div>{status}</div>
    </div>
  );
}
