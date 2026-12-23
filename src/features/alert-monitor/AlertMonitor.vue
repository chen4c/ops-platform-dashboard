<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const alerts = [
  {
    id: 'AL-2408',
    severity: 'critical',
    label: '严重',
    title: '批处理节点 CPU 使用率过高',
    detail: 'PROD-BATCH-02 · CPU 使用率持续高于 85%，建议检查任务队列。',
    time: '2 分钟前',
    source: '核心业务区',
  },
  {
    id: 'AL-2407',
    severity: 'warning',
    label: '警告',
    title: '数据库节点内存使用率偏高',
    detail: 'PROD-DB-02 · 内存使用率达到 84%，已接近预警阈值。',
    time: '8 分钟前',
    source: '数据服务区',
  },
  {
    id: 'AL-2406',
    severity: 'warning',
    label: '警告',
    title: '备份节点连接中断',
    detail: 'BACKUP-NODE-01 · 最近 5 分钟未收到心跳，正在等待恢复。',
    time: '12 分钟前',
    source: '备份存储区',
  },
  {
    id: 'AL-2405',
    severity: 'notice',
    label: '提示',
    title: '日志检索平台计划维护',
    detail: 'LOG-SEARCH · 维护窗口预计于今日 23:00 开始，预计持续 20 分钟。',
    time: '26 分钟前',
    source: '平台服务',
  },
] as const

const activeIndex = ref(0)
const activeAlert = computed(() => alerts[activeIndex.value] ?? alerts[0])
let rotationInterval: ReturnType<typeof setInterval> | undefined

function showAlert(index: number): void {
  activeIndex.value = (index + alerts.length) % alerts.length
}

function nextAlert(): void {
  showAlert(activeIndex.value + 1)
}

function previousAlert(): void {
  showAlert(activeIndex.value - 1)
}

onMounted(() => {
  rotationInterval = setInterval(nextAlert, 5000)
})

onBeforeUnmount(() => {
  if (rotationInterval) clearInterval(rotationInterval)
})
</script>

<template>
  <el-card class="panel-card alert-monitor-panel" shadow="never">
    <template #header>
      <div class="panel-heading">
        <div>
          <div class="panel-title">告警监控</div>
          <div class="panel-subtitle">ACTIVE ALERTS <span>·</span> 自动轮播</div>
        </div>
        <span class="alert-total"><i class="alert-total-dot"></i>06 项待处理</span>
      </div>
    </template>
    <div class="alert-content" aria-live="polite">
      <div class="alert-topline">
        <el-tag :type="activeAlert.severity === 'critical' ? 'danger' : 'warning'" effect="dark">
          {{ activeAlert.label }}
        </el-tag>
        <span class="alert-id">{{ activeAlert.id }}</span>
        <span class="alert-time">{{ activeAlert.time }}</span>
      </div>
      <div class="alert-title">{{ activeAlert.title }}</div>
      <p class="alert-detail">{{ activeAlert.detail }}</p>
      <div class="alert-source"><span class="source-mark">⌖</span>{{ activeAlert.source }}</div>
    </div>
    <div class="alert-controls">
      <div class="alert-dots" aria-label="告警轮播页码">
        <button
          v-for="(_, index) in alerts"
          :key="index"
          type="button"
          :class="{ active: index === activeIndex }"
          :aria-label="`显示第 ${index + 1} 条告警`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="showAlert(index)"
        ></button>
      </div>
      <div class="alert-nav-group">
        <span class="rotation-status"><i></i>每 5 秒切换</span>
        <button type="button" class="alert-nav" aria-label="上一条告警" @click="previousAlert">
          ‹
        </button>
        <button type="button" class="alert-nav" aria-label="下一条告警" @click="nextAlert">
          ›
        </button>
      </div>
    </div>
    <div :key="activeAlert.id" class="alert-progress"></div>
  </el-card>
</template>
