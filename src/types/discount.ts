export type DiscountCode = {
  code: string;
  percentage: number;
  isUsed: boolean;
  issuedToUserId: string;
  createdAt: string;
  usedAt?: string;
};
