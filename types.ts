
export interface User {
  name: string;
  cpf: string;
  birthday: string;
  email: string;
  agreed: boolean;
}

export interface Bet {
  id: string;
  numbers: number[];
  createdAt: number;
}

export interface CheckResult {
  betId: string;
  matches: number[];
  count: number;
}

export const MEGA_SENA_PRICE = 6.00;
