<script setup lang="ts">
import MetricCard from './MetricCard.vue'

const metrics = [
  {
    label: '服务可用率',
    value: '99.98',
    unit: '%',
    change: '+0.03%',
    caption: '较昨日',
    symbol: '↗',
    tone: 'cyan',
    progress: 99.98,
  },
  {
    label: '在线服务器',
    value: '128',
    unit: '/ 132',
    change: '4 台',
    caption: '需关注',
    symbol: '▤',
    tone: 'blue',
    progress: 96.97,
  },
  {
    label: '平均 CPU 使用率',
    value: '42.8',
    unit: '%',
    change: '-2.4%',
    caption: '较昨日',
    symbol: '⌁',
    tone: 'violet',
    progress: 42.8,
  },
  {
    label: '待处理告警',
    value: '06',
    unit: '项',
    change: '2 项',
    caption: '高优先级',
    symbol: '!',
    tone: 'amber',
    progress: 18,
  },
] as const
</script>

<template>
  <el-row :gutter="16" class="metric-row">
    <el-col v-for="metric in metrics" :key="metric.label" :xs="12" :sm="12" :lg="6">
      <MetricCard v-bind="metric" />
    </el-col>
  </el-row>
</template>
