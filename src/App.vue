<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useDark } from '@vueuse/core'
import AlertMonitor from '@/features/alert-monitor/AlertMonitor.vue'
import HostRanking from '@/features/host-ranking/HostRanking.vue'
import InfrastructureDistribution from '@/features/infrastructure-distribution/InfrastructureDistribution.vue'
import KpiOverview from '@/features/kpi-overview/KpiOverview.vue'
import ResourceTrendChart from '@/features/resource-trend/ResourceTrendChart.vue'
import ServerTable from '@/features/server-inventory/ServerTable.vue'
import ServiceStatusList from '@/features/service-health/ServiceStatusList.vue'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
  storageKey: 'ops-dashboard-theme',
})

const currentTime = ref(new Date())
let clockInterval: ReturnType<typeof setInterval> | undefined

const timeFormatter = new Intl.DateTimeFormat('zh-CN', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'long',
})

onMounted(() => {
  clockInterval = setInterval(() => {
    currentTime.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  if (clockInterval) clearInterval(clockInterval)
})
</script>

<template>
  <el-container class="dashboard-shell">
    <el-header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div>
          <div class="brand-name">NEXUS<span>OPS</span></div>
          <div class="brand-caption">INFRASTRUCTURE CONTROL CENTER</div>
        </div>
      </div>

      <div class="topbar-right">
        <div class="live-indicator"><span class="pulse-dot"></span>系统运行正常</div>
        <div class="clock">
          <span class="clock-time">{{ timeFormatter.format(currentTime) }}</span>
          <span class="clock-date">{{ dateFormatter.format(currentTime) }}</span>
        </div>
        <div class="theme-control">
          <span aria-hidden="true">{{ isDark ? '☾' : '☀' }}</span>
          <el-switch
            v-model="isDark"
            aria-label="切换深色主题"
            inline-prompt
            active-text="暗"
            inactive-text="亮"
          />
        </div>
      </div>
    </el-header>

    <el-main class="dashboard-main">
      <section class="page-heading">
        <div>
          <div class="eyebrow"><span class="eyebrow-line"></span>运维总览 / OVERVIEW</div>
          <h1>基础设施<span>运行态势</span></h1>
          <p>关键资源与核心服务的实时运行状态</p>
        </div>
        <div class="refresh-meta">
          <span class="refresh-symbol">↻</span>
          <span>数据更新于 {{ timeFormatter.format(currentTime) }}</span>
          <span class="meta-divider"></span>
          <span class="environment">生产环境</span>
        </div>
      </section>

      <KpiOverview />

      <el-row :gutter="16" class="content-row">
        <el-col :xs="24" :lg="16">
          <el-card class="panel-card trend-panel" shadow="never">
            <template #header>
              <div class="panel-heading">
                <div>
                  <div class="panel-title">资源使用趋势</div>
                  <div class="panel-subtitle">RESOURCE UTILIZATION <span>·</span> 过去 24 小时</div>
                </div>
                <div class="chart-legend">
                  <span><i class="legend-dot cpu"></i>CPU</span>
                  <span><i class="legend-dot memory"></i>内存</span>
                </div>
              </div>
            </template>
            <ResourceTrendChart :is-dark="isDark" />
          </el-card>
        </el-col>
        <el-col :xs="24" :lg="8">
          <ServiceStatusList :is-dark="isDark" />
        </el-col>
      </el-row>

      <el-row :gutter="16" class="content-row lower-row">
        <el-col :xs="24" :lg="16">
          <ServerTable />
        </el-col>
        <el-col :xs="24" :lg="8">
          <InfrastructureDistribution />
        </el-col>
      </el-row>

      <el-row :gutter="16" class="content-row lower-row ranking-alert-row">
        <el-col :xs="24" :lg="12">
          <HostRanking />
        </el-col>
        <el-col :xs="24" :lg="12">
          <AlertMonitor />
        </el-col>
      </el-row>

      <footer class="dashboard-footer">
        <span><i class="footer-dot"></i>所有监控节点连接正常</span>
        <span
          >监控平台 <b>NEXUS OPS</b>
          <span class="footer-separator">/</span> 数据仅供内部运维使用</span
        >
      </footer>
    </el-main>
  </el-container>
</template>
