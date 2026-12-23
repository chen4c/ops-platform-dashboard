<script setup lang="ts">
const storagePools = [
  { name: '核心业务集群', percentage: 82, color: '#4b8cff' },
  { name: '备份存储池', percentage: 54, color: '#8b78ff' },
  { name: '归档存储池', percentage: 36, color: '#39c5a5' },
]

const regions = [
  { name: '核心机房 A 区', online: 49, total: 52 },
  { name: '灾备机房 B 区', online: 47, total: 48 },
  { name: '边缘节点 C 区', online: 32, total: 32 },
]
</script>

<template>
  <el-card class="panel-card capacity-panel infrastructure-panel" shadow="never">
    <template #header>
      <div class="panel-heading">
        <div>
          <div class="panel-title">基础设施分布</div>
          <div class="panel-subtitle">CAPACITY & LOCATIONS</div>
        </div>
        <span class="capacity-icon" aria-hidden="true">▤</span>
      </div>
    </template>
    <div class="capacity-total">
      <span class="capacity-value">68.4</span><span class="capacity-unit">TB</span>
      <span class="capacity-of">/ 100 TB 存储已用</span>
    </div>
    <el-progress :percentage="68.4" :show-text="false" :stroke-width="7" color="#24c8d8" />
    <div class="capacity-foot">
      <span><i class="capacity-dot used"></i>已使用 <b>68.4 TB</b></span>
      <span><i class="capacity-dot free"></i>可用 <b>31.6 TB</b></span>
    </div>
    <div class="distribution-section">
      <div class="distribution-heading">
        <span>存储池使用率</span>
        <span>3 个资源池</span>
      </div>
      <div v-for="pool in storagePools" :key="pool.name" class="storage-pool">
        <div class="storage-pool-meta">
          <span>{{ pool.name }}</span><b>{{ pool.percentage }}%</b>
        </div>
        <el-progress
          :percentage="pool.percentage"
          :show-text="false"
          :stroke-width="4"
          :color="pool.color"
        />
      </div>
    </div>
    <div class="distribution-section region-section">
      <div class="distribution-heading">
        <span>机房节点分布</span>
        <span>128 / 132 在线</span>
      </div>
      <div v-for="region in regions" :key="region.name" class="region-item">
        <span class="region-name">{{ region.name }}</span>
        <span class="region-count"
          >{{ region.online }}<i>/ {{ region.total }}</i></span
        >
        <el-progress
          :percentage="Math.round((region.online / region.total) * 100)"
          :show-text="false"
          :stroke-width="3"
          color="#32c1aa"
        />
      </div>
    </div>
  </el-card>
</template>
