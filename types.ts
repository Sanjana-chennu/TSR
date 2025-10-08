
export enum ClientLevel {
  Bronze = 'Bronze',
  Silver = 'Silver',
  Gold = 'Gold',
  Platinum = 'Platinum',
}

export enum DistributionAgreementStatus {
  InProgress = 'In Progress',
  Completed = 'Completed',
}

export interface Client {
  id: string;
  name: string;
  companyName: string;
  companyType: string;
  companyCity: string;
  countryOfDomicile: string;
  officeTelephone: string;
  address: string;
  atRiskStatus: boolean;
  atRiskDetails: string;
  onboardingDate: string;
  distributionAgreement: DistributionAgreementStatus;
  fund: string;
  strategy: string;
  sector: string;
  geography: string;
  client: string; // Is this the same as name? Assuming it's a contact person.
  clientLevel: ClientLevel;
  size: string; // Could be number
  probability: string; // Could be number
  probabilityAdjusted: string; // Could be number
}