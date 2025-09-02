export type OrderStatus = "COMPLETED" | "PENDING" | "DRAFT" | "REJECTED";

export interface Brand {
  id: number;
  name: string;
  industry: string;
}

export interface CampaignDuration {
  start: string;
  end: string;
}

export interface Costs {
  original: number;
  spent: number;
  budgetUsed: number;
  budgetTotal: number;
  adSpaces: number;
  services: number;
  discountPct: number;
}

export interface OrderData {
  status: OrderStatus;
  company: string;
  duration: CampaignDuration;
  brands: Brand[];
  costs: Costs;
}
