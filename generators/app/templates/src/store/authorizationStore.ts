import { AuthorizationRole } from '@/constants/AuthorizationRole';
import { create } from 'zustand';

interface AuthorizationState {
  role: string;
  setRole: (newRole: string) => void;
}

const useAuthorizationStore = create<AuthorizationState>((set) => ({
  role: AuthorizationRole.NONE.toString(),
  setRole: (newRole: string) => {
    set(() => ({ role: newRole.toString() }));
  }
}));

export default useAuthorizationStore;
