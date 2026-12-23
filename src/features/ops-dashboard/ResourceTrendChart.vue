<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent])

const props = defineProps<{ isDark: boolean }>()

const option = computed(() => {
  const muted = props.isDark ? '#78869c' : '#8793a7'
  const split = props.isDark ? 'rgba(144, 164, 190, 0.11)' : 'rgba(90, 110, 140, 0.12)'
  const tooltipBackground = props.isDark ? '#111c2c' : '#ffffff'

  return {
    animationDuration: 600,
    grid: { top: 20, right: 12, bottom: 12, left: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: tooltipBackground,
      borderColor: props.isDark ? '#2b3a50' : '#dfe6ef',
      textStyle: { color: props.isDark ? '#e9f1fb' : '#24324a', fontSize: 12 },
      axisPointer: { type: 'line', lineStyle: { color: '#8092ab', type: 'dashed' } },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: [
        '00:00',
        '02:00',
        '04:00',
        '06:00',
        '08:00',
        '10:00',
        '12:00',
        '14:00',
        '16:00',
        '18:00',
        '20:00',
        '22:00',
      ],
      axisLine: { lineStyle: { color: split } },
      axisTick: { show: false },
      axisLabel: { color: muted, fontSize: 11, margin: 14 },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      interval: 25,
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}%' },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: split, type: 'dashed' } },
    },
    series: [
      {
        name: 'CPU',
        type: 'line',
        smooth: 0.42,
        showSymbol: false,
        data: [31, 28, 25, 30, 42, 48, 44, 51, 47, 43, 40, 42.8],
        lineStyle: { width: 2.5, color: '#27c7d7' },
        itemStyle: { color: '#27c7d7' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(39, 199, 215, 0.24)' },
              { offset: 1, color: 'rgba(39, 199, 215, 0.01)' },
            ],
          },
        },
      },
      {
        name: '内存',
        type: 'line',
        smooth: 0.42,
        showSymbol: false,
        data: [52, 51, 50, 50, 53, 56, 57, 55, 58, 59, 57, 56],
        lineStyle: { width: 2, color: '#8b78ff' },
        itemStyle: { color: '#8b78ff' },
      },
    ],
  }
})
</script>

<template>
  <VChart class="resource-chart" :option="option" autoresize />
</template>
