import { PolicyModel } from './room-policy-model';
import { IPolicy } from './room-policy.interface';

const createPolicy = async (policyData: IPolicy): Promise<IPolicy> => {
  const result = await PolicyModel.create(policyData);
  return result;
};

const getPolicy = async (): Promise<IPolicy[] | null> => {
  const result = await PolicyModel.find({});
  return result;
};

export const PolicyService = {
  createPolicy,
  getPolicy,
};
