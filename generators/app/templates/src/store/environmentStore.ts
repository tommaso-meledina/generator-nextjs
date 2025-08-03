import Environment from '@/model/framework/Environment';
import { create } from 'zustand';

interface EnvironmentState {
  environment: Environment;
  setEnvironment: (environment: Environment) => void;
}

const useEnvironmentStore = create<EnvironmentState>((set) => ({
  environment: {},
  setEnvironment: (env: Environment) => {
    set(() => ({ environment: env }));
  }
}));

export default useEnvironmentStore;
