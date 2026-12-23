<script setup lang="ts">
import { computed } from 'vue'
import { servers } from '@/features/server-inventory/server-data'

const rankedServers = computed(() =>
  [...servers]
    .filter((server) => server.status !== '离线')
    .sort((left, right) => right.cpu - left.cpu)
    .slice(0, 5),
)

function cpuColor(value: number): string {
  if (value >= 85) return '#ef785f'
  if (value >= 70) return '#e6a14c'
  return '#32c5b0'
}
</script>

<template>
  <el-card class="panel-card host-ranking-panel" shadow="never">
    <template #header>
      <div class="panel-heading">
        <div>
          <div class="panel-title">主机资源排行</div>
          <div class="panel-subtitle">TOP CPU UTILIZATION <span>·</span> 在线节点</div>
        </div>
        <span class="ranking-unit">CPU %</span>
      </div>
    </template>
    <div class="host-ranking-list">
      <div v-for="(server, index) in rankedServers" :key="server.name" class="host-rank-item">
        <span class="rank-number" :class="{ 'rank-leading': index < 3 }">
          {{ String(index + 1).padStart(2, '0') }}
        </span>
        <div class="host-rank-main">
          <div class="host-rank-label">
            <span>{{ server.name }}</span>
            <span class="host-memory">MEM {{ server.memory }}%</span>
          </div>
          <el-progress
            :percentage="server.cpu"
            :show-text="false"
            :stroke-width="5"
            :color="cpuColor(server.cpu)"
          />
        </div>
        <span class="host-cpu-value" :class="{ 'cpu-critical': server.cpu >= 85 }">
          {{ server.cpu }}%
        </span>
      </div>
    </div>
    <div class="ranking-note">
      <span class="note-mark">↗</span>资源使用超过 85% 的主机将优先显示
    </div>
  </el-card>
</template>
