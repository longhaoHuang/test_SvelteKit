export interface BillingItem {
    id: string;
    date: string;
    category: 'Food' | 'Transport' | 'Shopping' | 'Utilities';
    amount: number;
    description: string;
    source: 'API' | 'Upload';
}

export type Category = 'All' | BillingItem['category'];