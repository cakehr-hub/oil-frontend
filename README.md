# 油田作业管理系统 - 前端

基于 Vue 3 + Element Plus + ECharts 的油田作业可视化界面。A visualization interface for oilfield operations based on Vue 3, Element Plus, and ECharts.

## 技术栈
- **框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **UI 组件库**：Element Plus
- **图表库**：ECharts
- **HTTP 客户端**：Axios
- **路由**：Vue Router

## 功能展示
- 登录保护（路由守卫）
- 侧边栏导航布局
- 作业项目管理（搜索、增删改查）
- 承包商管理
- 材料管理
- 首页统计仪表盘（承包商费用柱状图 + 月度作业量折线图）

## 快速开始
1. 安装依赖：
pm install
2. 配置后端地址（默认 http://localhost:8080，可修改 src/api/index.js）
3. 启动开发服务器：
pm run dev
4. 浏览器访问 http://localhost:5173，默认账号 dmin / 123456

## 项目结构
src/ 下包含 pi/、components/、iews/、layout/、
outer/ 等目录。
###  数据库准备

1. 安装 SQL Server，创建一个名为 `zyxt` 的数据库。
2. 执行项目根目录下的 `docs/init.sql`（如果已提供）或从 SSMS 运行完整的建库脚本。
