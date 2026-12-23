# NEXUS OPS 运维监控大屏

基于 Vue 3、TypeScript、Element Plus、Apache ECharts 和 Vite 的基础设施运行态势大屏。当前数据均为本地演示数据，不请求后端服务。

## 功能模块

- `kpi-overview`：服务可用率、在线服务器、平均 CPU 使用率和待处理告警。
- `resource-trend`：CPU 与内存使用趋势图。
- `server-inventory`：服务器清单及共享演示数据源。
- `service-health`：核心服务状态、可用率和延迟。
- `infrastructure-distribution`：存储池使用率与机房节点分布。
- `host-ranking`：按 CPU 使用率排序的在线主机排行。
- `alert-monitor`：告警轮播，支持自动切换和手动翻阅。

所有模块位于 `src/features/` 下。主题默认跟随操作系统偏好，用户切换会保存在本地；Element Plus 组件和 ECharts 图表同步使用当前主题。

## 开发

```bash
npm run dev
npm run lint
npm run format:check
npm run build
```
