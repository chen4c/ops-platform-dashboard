export type ServerStatus = '运行中' | '警告' | '离线'

export interface Server {
  name: string
  address: string
  region: string
  cpu: number
  memory: number
  status: ServerStatus
}

export const servers: Server[] = [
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
  {
    name: 'PROD-CACHE-03',
    address: '10.24.10.17',
    region: '数据服务区',
    cpu: 65,
    memory: 71,
    status: '运行中',
  },
  {
    name: 'PROD-BATCH-02',
    address: '10.24.11.9',
    region: '核心业务区',
    cpu: 89,
    memory: 76,
    status: '警告',
  },
]
