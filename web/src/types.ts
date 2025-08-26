export type Role = 'ADMIN' | 'USER' | 'STORE_OWNER';
export interface StoreRow { id: number; name: string; address: string; ownerEmail: string | null; overallRating: number; myRating: number | null; }