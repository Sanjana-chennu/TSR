
import { ClientLevel, DistributionAgreementStatus } from './types';

export const CLIENT_LEVEL_OPTIONS = [
  { value: ClientLevel.Bronze, label: 'Bronze' },
  { value: ClientLevel.Silver, label: 'Silver' },
  { value: ClientLevel.Gold, label: 'Gold' },
  { value: ClientLevel.Platinum, label: 'Platinum' },
];

export const DISTRIBUTION_AGREEMENT_OPTIONS = [
  { value: DistributionAgreementStatus.InProgress, label: 'In Progress' },
  { value: DistributionAgreementStatus.Completed, label: 'Completed' },
];
