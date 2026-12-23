<script setup lang="ts">
import { ref } from 'vue'

type ServerStatus = '运行中' | '警告' | '离线'

interface Server {
  name: string
  address: string
  region: string
  cpu: number
  memory: number
  status: ServerStatus
}

const servers = ref<Server[]>([
  {
    name: 'PROD-API-01',
    address: '10.24.8.21',
    region: '核心业务区',
    cpu: 38,
    memory: 62,
    status: '运行中',
  },
  {
    name: 'PROD-DB-02',
    address: '10.24.8.36',
    region: '数据服务区',
    cpu: 72,
    memory: 84,
    status: '警告',
  },
  {
    name: 'PROD-WEB-04',
    address: '10.24.9.14',
    region: '应用接入区',
    cpu: 26,
    memory: 48,
    status: '运行中',
  },
  {
    name: 'BACKUP-NODE-01',
    address: '10.24.12.8',
    region: '备份存储区',
    cpu: 0,
    memory: 0,
    status: '离线',
  },
])

function statusType(status: ServerStatus): 'success' | 'warning' | 'danger' {
  if (status === '运行中') return 'success'
  if (status === '警告') return 'warning'
  return 'danger'
}

function metricColor(value: number): string {
  if (value >= 80) return '#f2a94b'
  if (value >= 65) return '#e8b65b'
  return '#31c4b1'
}
</script>

<template>
  <el-card class="panel-card server-panel" shadow="never">
    <template #header>
      <div class="panel-heading">
        <div>
          <div class="panel-title">服务器状态</div>
          <div class="panel-subtitle">SERVER INVENTORY <span>·</span> 最近心跳 30 秒内</div>
        </div>
        <div class="server-count"><span class="count-online">128</span> / 132 在线</div>
      </div>
    </template>
    <el-table :data="servers" class="server-table" row-key="name">
      <el-table-column label="服务器 / IP 地址" min-width="205">
        <template #default="{ row }: { row: Server }">
          <div class="server-name">{{ row.name }}</div>
          <div class="server-ip">{{ row.address }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="region" label="所属区域" min-width="112" />
      <el-table-column label="CPU" min-width="112">
        <template #default="{ row }: { row: Server }">
          <div class="table-metric">
            <span>{{ row.cpu }}%</span
            ><el-progress
              :percentage="row.cpu"
              :show-text="false"
              :stroke-width="4"
              :color="metricColor(row.cpu)"
            />
          </div>
        </template>
      </el-table-column>
      <el-table-column label="内存" min-width="112">
        <template #default="{ row }: { row: Server }">
          <div class="table-metric">
            <span>{{ row.memory }}%</span
            ><el-progress
              :percentage="row.memory"
              :show-text="false"
              :stroke-width="4"
              :color="metricColor(row.memory)"
            />
          </div>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100" align="right">
        <template #default="{ row }: { row: Server }">
          <el-tag :type="statusType(row.status)" effect="plain" round>{{ row.status }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>
