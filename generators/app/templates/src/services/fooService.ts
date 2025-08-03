import { Foo } from '@/model/example/Foo';
import { executeInvocation } from './httpUtils';

const BANK_ACCOUNT_TYPES_RESOURCE_PATH = '/api/foo';

export const getFoos = async (): Promise<{ data: Foo[] } | undefined> => {
  return await executeInvocation<{ data: Foo[] }>(async () => {
    return await fetch(BANK_ACCOUNT_TYPES_RESOURCE_PATH);
  });
};
