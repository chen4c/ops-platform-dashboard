<script setup lang="ts">
defineProps<{
  label: string
  value: string
  unit: string
  change: string
  caption: string
  symbol: string
  tone: 'cyan' | 'blue' | 'violet' | 'amber'
  progress: number
}>()
</script>

<template>
  <el-card class="panel-card metric-card" :class="`tone-${tone}`" shadow="never">
    <div class="metric-top">
      <span class="metric-label">{{ label }}</span>
      <span class="metric-symbol">{{ symbol }}</span>
    </div>
    <div class="metric-value">
      {{ value }}<span>{{ unit }}</span>
    </div>
    <div class="metric-bottom">
      <span class="metric-change">{{ change }}</span>
      <span class="metric-caption">{{ caption }}</span>
      <div class="metric-track"><i :style="{ width: `${progress}%` }"></i></div>
    </div>
    <div class="metric-orb" aria-hidden="true"></div>
  </el-card>
</template>
