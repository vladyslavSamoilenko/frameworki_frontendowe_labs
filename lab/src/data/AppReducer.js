// src/data/AppReducer.js
export default function AppReducer(state, action) {
  switch (action.type) {
    case "add": {
      return [...state, action.payload];
    }
    case "edit": {
      const { id, updates } = action;
      return state.map(p => (String(p.id) === String(id) ? { ...p, ...updates } : p));
    }

    case "delete": {
      const { id } = action;
      return state.filter(p => p.id !== id);
    }
    case "check": {
      const { id, value } = action;
      return state.map(p => (p.id === id ? { ...p, check: Boolean(value) } : p));
    }
    case "rate": {
      const { id, rating } = action;
      return state.map(p => {
        if (p.id !== id) return p;
        const nextStepOne = p.nextStepOne ?? false;
        if (rating === 10) return { ...p, rating: 0, nextStepOne: true };
        const step = nextStepOne ? 1 : 10;
        const next = Math.min(10, (Number(rating) || 0) + step);
        return { ...p, rating: next, nextStepOne: false };
      });
    }
    case "rateSet": {
      const { id, value } = action;
      const v = Math.max(0, Math.min(10, Number(value) || 0));
      return state.map(p => (p.id === id ? { ...p, rating: v, nextStepOne: false } : p));
    }
    default:
      return state;
  }
}
