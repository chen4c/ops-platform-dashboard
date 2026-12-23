<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ isDark: boolean }>()

const services = [
  {
    name: '统一身份认证',
    english: 'IDENTITY AUTH',
    uptime: '99.99%',
    latency: '42 ms',
    state: '正常',
    tone: 'good',
  },
  {
    name: '业务数据交换',
    english: 'DATA EXCHANGE',
    uptime: '99.97%',
    latency: '86 ms',
    state: '正常',
    tone: 'good',
  },
  {
    name: '税务申报服务',
    english: 'TAX FILING API',
    uptime: '99.91%',
    latency: '128 ms',
    state: '延迟',
    tone: 'warn',
  },
  {
    name: '消息队列集群',
    english: 'MESSAGE QUEUE',
    uptime: '99.99%',
    latency: '18 ms',
    state: '正常',
    tone: 'good',
  },
  {
    name: '日志检索平台',
    english: 'LOG SEARCH',
    uptime: '99.82%',
    latency: '—',
    state: '维护中',
    tone: 'muted',
  },
]

const progressColor = computed(() => (props.isDark ? '#31c8b0' : '#12a68f'))
</script>

<template>
  <el-card class="panel-card services-panel" shadow="never">
    <template #header>
      <div class="panel-heading">
        <div>
          <div class="panel-title">核心服务状态</div>
          <div class="panel-subtitle">CORE SERVICES <span>·</span> 5 个关键服务</div>
        </div>
        <div class="service-health"><span class="pulse-dot"></span>稳定</div>
      </div>
    </template>
    <div class="service-list">
      <div v-for="service in services" :key="service.name" class="service-item">
        <span class="service-state" :class="`state-${service.tone}`"></span>
        <div class="service-info">
          <div class="service-name">{{ service.name }}</div>
          <div class="service-english">{{ service.english }}</div>
        </div>
        <div class="service-metrics">
          <span class="service-uptime">{{ service.uptime }}</span>
          <span class="service-latency">{{ service.latency }}</span>
        </div>
        <span class="service-status" :class="`status-${service.tone}`">{{ service.state }}</span>
      </div>
    </div>
    <div class="service-summary">
      <div class="summary-label"><span>整体可用性</span><b>99.96%</b></div>
      <el-progress
        :percentage="99.96"
        :show-text="false"
        :stroke-width="5"
        :color="progressColor"
      />
      <div class="summary-foot"><span>近 30 天服务水平</span><span>目标 SLA 99.90%</span></div>
    </div>
  </el-card>
</template>
