import { useEffect, useState } from 'react';
import { db } from '../../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Pickup } from '../../types';

export default function PickupDashboard() {
  const [pickups, setPickups] = useState<Pickup[]>([]);

  useEffect(() => {
    getDocs(collection(db, 'pickups')).then(snapshot => {
      setPickups(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pickup)));
    });
  }, []);

  return (
    <div>
      <h2>Pickup Management</h2>
      <ul>
        {pickups.map(p => (
          <li key={p.id}>
            {p.clinicId} | {p.pickupDate} | {p.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
