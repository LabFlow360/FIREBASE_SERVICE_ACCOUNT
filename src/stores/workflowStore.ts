import { create } from "zustand";

interface WorkflowState {
  pickupRequests: any[];
  deliveries: any[];
  caseUpdates: any[];
  addPickupRequest: (data: any) => void;
  addDelivery: (data: any) => void;
  addCaseUpdate: (data: any) => void;
}

const useWorkflowStore = create<WorkflowState>((set) => ({
  pickupRequests: [],
  deliveries: [],
  caseUpdates: [],
  addPickupRequest: (data) =>
    set((state) => ({ pickupRequests: [...state.pickupRequests, data] })),
  addDelivery: (data) =>
    set((state) => ({ deliveries: [...state.deliveries, data] })),
  addCaseUpdate: (data) =>
    set((state) => ({ caseUpdates: [...state.caseUpdates, data] })),
}));

export default useWorkflowStore;
