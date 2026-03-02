<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import * as echarts from 'echarts';
    import { categorySummary, dailyTrend } from '../stores/billingStore';

    export let type: 'pie' | 'line' | 'bar' = 'pie';
    export let title = '图表';

    let chartContainer: HTMLDivElement;
    let chartInstance: echarts.ECharts;

    $: if (chartInstance && ($categorySummary || $dailyTrend)) {
        const option: any = getOption(type);
        chartInstance.setOption(option, true);
    }

    function getOption(t: string) {
        if (t === 'pie') {
            return {
                title: { text: title, left: 'center' },
                tooltip: { trigger: 'item' },
                series: [{ type: 'pie', radius: '60%', data: $categorySummary }]
            };
        } else {
            return {
                title: { text: title, left: 'center' },
                tooltip: { trigger: 'axis' },
                xAxis: { type: 'category', data: $dailyTrend.dates },
                yAxis: { type: 'value' },
                series: [{ 
                    type: t, 
                    data: $dailyTrend.values, 
                    areaStyle: t === 'line' ? { opacity: 0.1 } : null,
                    itemStyle: { color: '#4f46e5' }
                }]
            };
        }
    }

    onMount(() => {
        chartInstance = echarts.init(chartContainer);
        const resizeHandler = () => chartInstance?.resize();
        window.addEventListener('resize', resizeHandler);
        
        return () => {
            window.removeEventListener('resize', resizeHandler);
            chartInstance?.dispose();
        };
    });
</script>

<div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
    <div bind:this={chartContainer} class="w-full h-80"></div>
</div>