import { create } from 'zustand';

interface OnboardingState {
  preferredName: string;
  goals: string[];
  habits: string[];
  mealPrepFrequency: string;
  wantsMealPlan: boolean | null;
  activityType: string;
  setField: (key: string, value: any) => void;
  toggleArrayField: (key: 'goals' | 'habits', value: string) => void;
  reset: () => void;
}

const initialState = {
  preferredName: '',
  goals: [] as string[],
  habits: [] as string[],
  mealPrepFrequency: '',
  wantsMealPlan: null as boolean | null,
  activityType: '',
};

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  ...initialState,
  setField: (key, value) => set({ [key]: value } as any),
  toggleArrayField: (key, value) => {
    const current = get()[key] as string[];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    set({ [key]: next } as any);
  },
  reset: () => set(initialState),
}));