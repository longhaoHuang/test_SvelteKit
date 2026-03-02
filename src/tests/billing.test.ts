import { it, expect, describe, beforeEach } from 'vitest';
import { get } from 'svelte/store';
import { 
    rawItems, 
    selectedCategory, 
    dateRange, 
    filteredItems, 
    categorySummary 
} from '../lib/stores/billingStore';

describe('账单系统核心逻辑测试 (Billing Store)', () => {
    beforeEach(() => {
        rawItems.set([
            { id: '1', category: 'Food', amount: 100, date: '2024-03-01', source: 'API', description: 'Lunch' },
            { id: '2', category: 'Transport', amount: 50, date: '2024-03-05', source: 'API', description: 'Taxi' },
            { id: '3', category: 'Food', amount: 200, date: '2024-03-10', source: 'Upload', description: 'Dinner' }
        ]);
        selectedCategory.set('All');
        dateRange.set({ start: '', end: '' });
    });

    describe('1. 分类过滤 (Category Filtering)', () => {
        it('选择 "All" 时应返回所有账单', () => {
            selectedCategory.set('All');
            expect(get(filteredItems).length).toBe(3);
        });

        it('选择特定分类时应精确匹配', () => {
            selectedCategory.set('Transport');
            const result = get(filteredItems);
            expect(result.length).toBe(1);
            expect(result[0].id).toBe('2');
        });
    });

    describe('2. 日期范围过滤 (Date Range Filtering)', () => {
        it('设置开始日期后，不应显示之前的账单', () => {
            dateRange.set({ start: '2024-03-05', end: '' });
            const result = get(filteredItems);
            expect(result.length).toBe(2); 
            expect(result.every(i => i.date >= '2024-03-05')).toBe(true);
        });

        it('设置结束日期后，不应显示之后的账单', () => {
            dateRange.set({ start: '', end: '2024-03-04' });
            const result = get(filteredItems);
            expect(result.length).toBe(1); 
        });

        it('设置闭环日期区间应精确过滤', () => {
            dateRange.set({ start: '2024-03-02', end: '2024-03-06' });
            const result = get(filteredItems);
            expect(result.length).toBe(1);
            expect(result[0].date).toBe('2024-03-05');
        });
    });

    describe('3. 联合过滤 (Combined Filtering)', () => {
        it('同时过滤分类和日期应取交集', () => {
            selectedCategory.set('Food');
            dateRange.set({ start: '2024-03-05', end: '2024-03-15' });
            const result = get(filteredItems);
            expect(result.length).toBe(1);
            expect(result[0].id).toBe('3');
        });
    });

    describe('4. 数据汇总逻辑 (Data Summary)', () => {
        it('categorySummary 应正确聚合金额', () => {
            selectedCategory.set('All');
            const summary = get(categorySummary);
            
            const foodSum = summary.find(s => s.name === 'Food')?.value;
            const transSum = summary.find(s => s.name === 'Transport')?.value;
            
            expect(foodSum).toBe(300);
            expect(transSum).toBe(50);
        });

        it('当过滤结果为空时，汇总也应为空数组', () => {
            selectedCategory.set('Utilities');
            expect(get(categorySummary).length).toBe(0);
        });
    });

    describe('5. 边界情况 (Edge Cases)', () => {
        it('当原始数据为空时，不应报错', () => {
            rawItems.set([]);
            expect(get(filteredItems).length).toBe(0);
            expect(get(categorySummary)).toEqual([]);
        });

        it('日期格式不规范时（空字符串）应视为不限制', () => {
            dateRange.set({ start: '', end: '' });
            expect(get(filteredItems).length).toBe(3);
        });
    });
});