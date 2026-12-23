<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useDark } from '@vueuse/core'
import MetricCard from '@/features/ops-dashboard/MetricCard.vue'
import ResourceTrendChart from '@/features/ops-dashboard/ResourceTrendChart.vue'
import ServerTable from '@/features/ops-dashboard/ServerTable.vue'
import ServiceStatusList from '@/features/ops-dashboard/ServiceStatusList.vue'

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

      <el-row :gutter="16" class="metric-row">
        <el-col :xs="12" :sm="12" :lg="6">
          <MetricCard
            label="服务可用率"
            value="99.98"
            unit="%"
            change="+0.03%"
            caption="较昨日"
            symbol="↗"
            tone="cyan"
            :progress="99.98"
          />
        </el-col>
        <el-col :xs="12" :sm="12" :lg="6">
          <MetricCard
            label="在线服务器"
            value="128"
            unit="/ 132"
            change="4 台"
            caption="需关注"
            symbol="▤"
            tone="blue"
            :progress="96.97"
          />
        </el-col>
        <el-col :xs="12" :sm="12" :lg="6">
          <MetricCard
            label="平均 CPU 使用率"
            value="42.8"
            unit="%"
            change="-2.4%"
            caption="较昨日"
            symbol="⌁"
            tone="violet"
            :progress="42.8"
          />
        </el-col>
        <el-col :xs="12" :sm="12" :lg="6">
          <MetricCard
            label="待处理告警"
            value="06"
            unit="项"
            change="2 项"
            caption="高优先级"
            symbol="!"
            tone="amber"
            :progress="18"
          />
        </el-col>
      </el-row>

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
          <el-card class="panel-card capacity-panel" shadow="never">
            <template #header>
              <div class="panel-heading">
                <div>
                  <div class="panel-title">存储资源</div>
                  <div class="panel-subtitle">STORAGE CAPACITY</div>
                </div>
                <span class="capacity-icon" aria-hidden="true">▤</span>
              </div>
            </template>
            <div class="capacity-total">
              <span class="capacity-value">68.4</span><span class="capacity-unit">TB</span>
              <span class="capacity-of">/ 100 TB</span>
            </div>
            <el-progress :percentage="68.4" :show-text="false" :stroke-width="8" color="#24c8d8" />
            <div class="capacity-foot">
              <span><i class="capacity-dot used"></i>已使用 <b>68.4 TB</b></span>
              <span><i class="capacity-dot free"></i>可用 <b>31.6 TB</b></span>
            </div>
            <div class="storage-breakdown">
              <div>
                <span>核心业务集群</span><b>82%</b
                ><el-progress
                  :percentage="82"
                  :show-text="false"
                  :stroke-width="4"
                  color="#4b8cff"
                />
              </div>
              <div>
                <span>备份存储池</span><b>54%</b
                ><el-progress
                  :percentage="54"
                  :show-text="false"
                  :stroke-width="4"
                  color="#8b78ff"
                />
              </div>
              <div>
                <span>归档存储池</span><b>36%</b
                ><el-progress
                  :percentage="36"
                  :show-text="false"
                  :stroke-width="4"
                  color="#39c5a5"
                />
              </div>
            </div>
            <div class="capacity-note">
              <span class="note-mark">↗</span>容量使用稳定，预计可支撑 142 天
            </div>
          </el-card>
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
