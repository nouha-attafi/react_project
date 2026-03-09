import { create } from "zustand";

const useEvaluationStore = create((set, get) => ({
  evaluations: {},

  addEvaluation: (propertyId, note) => {
    const current = get().evaluations[propertyId] || [];
    const updated = [...current, note];
    set({ evaluations: { ...get().evaluations, [propertyId]: updated } });
  },

  getAverage: (propertyId) => {
    const notes = get().evaluations[propertyId] || [];
    if (notes.length === 0) return 0;
    return notes.reduce((a, b) => a + b, 0) / notes.length;
  },
}));

export default useEvaluationStore;