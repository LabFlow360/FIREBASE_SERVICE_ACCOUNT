// src/types/labflow360.ts

export interface Clinic {
  id: string;
  name: string;
  address: string;
  status: string;
  billingInfo?: {
    accountNumber?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      zip?: string;
    };
  };
}


export interface Case {
  id: string;
  clinicId: string;
  patientName: string;
  type: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  financial?: {
    invoiceAmount?: number;
    salesTax?: number;
    ownerOperatorCost?: number;
    actualCost?: number;
    ooProfit?: number;
    dpProfit?: number;
    commissionAmount?: number;
  };
}

export interface Pickup {
  id: string;
  caseId: string;
  clinicId: string;
  requestedAt: string;
  status: string;
  driverId?: string;
}

export interface Delivery {
  id: string;
  caseId: string;
  deliveredBy: string;
  deliveryDate: string;
  photoUrl?: string;
  status: string;
}

export interface Billing {
  id: string;
  clinicId: string;
  caseId: string;
  invoiceNumber: string;
  amount: number;
  status: string;
  issuedAt: string;
  paidAt?: string;
}
