import { writable, derived } from 'svelte/store';
import type { BillingItem, Category } from '../types';


export const rawItems = writable<BillingItem[]>([]);


export const selectedCategory = writable<Category>('All');
export const dateRange = writable({ start: '', end: '' });


export const filteredItems = derived(
    [rawItems, selectedCategory, dateRange],
    ([$raw, $cat, $range]) => {
        return $raw.filter(item => {
            const catMatch = $cat === 'All' || item.category === $cat;
            const dateMatch = (!$range.start || item.date >= $range.start) &&
                              (!$range.end || item.date <= $range.end);
            return catMatch && dateMatch;
        });
    }
);

export const categorySummary = derived(filteredItems, ($filtered) => {
    const summary: Record<string, number> = {};
    $filtered.forEach(item => {
        summary[item.category] = (summary[item.category] || 0) + item.amount;
    });
    return Object.entries(summary).map(([name, value]) => ({ name, value }));
});

export const allCategories = derived(rawItems, ($raw) => {
    const cats = new Set($raw.map(item => item.category));
    return ['All', ...Array.from(cats)];
});


export const dailyTrend = derived(filteredItems, ($filtered) => {
    const trend: Record<string, number> = {};
    const sorted = [...$filtered].sort((a, b) => a.date.localeCompare(b.date));
    
    sorted.forEach(item => {
        trend[item.date] = (trend[item.date] || 0) + item.amount;
    });
    
   return {
        dates: [...Object.keys(trend)],
        values: [...Object.values(trend)]
    };
});