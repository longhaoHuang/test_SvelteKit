<script lang="ts">
    import { onMount } from "svelte";
    import { DataService } from "../lib/utils/dataService";
    import {
        selectedCategory,
        filteredItems,
        allCategories,
    } from "../lib/stores/billingStore";
    import BillingChart from "../lib/components/BillingChart.svelte";

    onMount(() => {
        DataService.fetchFromAPI();
    });

    function onFileChange(e: Event) {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) DataService.handleFileUpload(file);
    }
</script>

<div class="p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
    <h1 class="text-2xl font-bold mb-6">测试系统</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-4 rounded shadow space-y-4">
            <div>
                <label class="block text-sm font-medium">按分类筛选</label>
                <select
                    bind:value={$selectedCategory}
                    class="w-full border p-2 rounded"
                >
                    {#each $allCategories as cat}
                        <option value={cat}>
                            {cat}
                        </option>
                    {/each}
                </select>
            </div>
            <div>
                <div class="flex items-center space-x-3">
                    <label
                        class="group relative flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-all cursor-pointer overflow-hidden active:scale-95"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="w-4 h-4 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                            />
                        </svg>
                        <span>导入账单 CSV</span>

                        <input
                            type="file"
                            accept=".csv"
                            on:change={onFileChange}
                            class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                    </label>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <BillingChart type="pie" title="支出分类占比" />

            <BillingChart type="line" title="每日支出趋势" />

            <div class="lg:col-span-2">
                <BillingChart type="bar" title="每日支出对比" />
            </div>
        </div>
    </div>

    <div class="mt-8 bg-white rounded shadow overflow-hidden">
        <table class="w-full text-left">
            <thead class="bg-gray-100">
                <tr>
                    <th class="p-3">日期</th><th class="p-3">分类</th><th
                        class="p-3">金额</th
                    ><th class="p-3">来源</th>
                </tr>
            </thead>
            <tbody>
                {#each $filteredItems as item}
                    <tr class="border-t">
                        <td class="p-3">{item.date}</td>
                        <td class="p-3">{item.category}</td>
                        <td class="p-3 font-mono">${item.amount}</td>
                        <td class="p-3 text-xs text-gray-400">{item.source}</td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>
