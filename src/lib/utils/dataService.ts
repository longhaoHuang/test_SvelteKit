import { rawItems } from '../stores/billingStore';
import type { BillingItem } from '../types';

export const DataService = {
    async fetchFromAPI() {
        const mockData: BillingItem[] = [
            { id: '1', date: '2024-03-01', category: 'Food', amount: 120, description: 'Lunch', source: 'API' }
        ];
        rawItems.set(mockData);
    },

    async handleFileUpload(file: File) {
        const text = await file.text();
        const lines = text.split('\n').slice(1); 
        const newItems: BillingItem[] = lines.map(line => {
            const [date, category, amount, description] = line.split(',');
            return {
                id: Math.random().toString(36),
                date,
                category: category as any,
                amount: parseFloat(amount),
                description,
                source: 'Upload'
            };
        });
        rawItems.update(prev => [...prev, ...newItems]);
    }
};