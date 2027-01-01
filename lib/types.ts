export type Localized = {
  en: string;
  he: string;
};

type EnvelopePoint = {
  cg: number;
  weight: number;
};

export type Arm = {
  id: string;
  name: Localized;
  arm: number;
};

export type WeightBalanceChart = {
  name: Localized;
  envelope: EnvelopePoint[];
};

export type Aircraft = {
  id: number;
  registration: string;
  type: Localized;
  emptyWeight: number;
  emptyArm: number;
  maxFuel: number;
  arms: Arm[];
  chart: WeightBalanceChart;
  image: { url: string; credit: Localized } | null;
  verified: boolean;
};
