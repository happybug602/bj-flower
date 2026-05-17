## 1. 架构设计

```mermaid
flowchart TB
    "Frontend[前端 React + Vite + Tailwind]" --> "Data[本地花卉数据集]"
    "Frontend" --> "Router[React Router 页面路由]"
    "Router" --> "HomePage[首页]"
    "Router" --> "ListPage[花卉列表页]"
    "Router" --> "DetailPage[花卉详情页]"
```

纯前端项目，所有花卉数据以 JSON 格式内嵌于前端代码中，无需后端服务。

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **样式方案**：Tailwind CSS@3
- **路由**：react-router-dom@6
- **状态管理**：zustand
- **图标库**：lucide-react
- **后端**：无
- **数据库**：无，使用本地 JSON 数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页，月份和区域选择 + 当季推荐 |
| `/flowers` | 花卉列表页，按月份+区域筛选 |
| `/flower/:id` | 花卉详情页，全面科普内容 |

## 4. API定义

无后端API，所有数据来自本地 JSON 数据文件。

## 5. 服务端架构图

不适用

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    "Flower" {
        string id PK
        string name
        string latinName
        string family
        string[] months
        string[] districts
        string image
        string briefIntro
        string morphology
        string habitat
        string culture
        string[] viewingSpots
        string careTips
    }
    "District" {
        string id PK
        string name
        string description
    }
    "Month" {
        number value PK
        string label
        string season
    }
```

### 6.2 数据定义

花卉数据以 TypeScript 类型定义和 JSON 数组形式存储在 `src/data/` 目录下，包含：

- `flowers.ts`：花卉完整数据（约40-50种北京常见花卉）
- `districts.ts`：北京16个区的信息
- `months.ts`：12个月份及对应季节信息

每条花卉数据包含：
- 基本信息：id、名称、拉丁名、科属
- 时地关联：开花月份（1-12数组）、分布区域（区名数组）
- 展示内容：图片URL、简要介绍
- 科普详情：形态特征、生长习性、文化寓意、观赏地点、养护知识
