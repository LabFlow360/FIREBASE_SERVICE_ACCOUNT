export interface Pickup {
  id: string;
  clinicId: string;
  pickupDate: string;
  instructions?: string;
  status: 'requested' | 'assigned' | 'picked_up' | 'cancelled';
  driverId?: string;
}

export interface Delivery {
  id: string;
  caseId: string;
  deliveredBy: string;
  deliveryDate: string;
  photoUrl?: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'failed';
}
