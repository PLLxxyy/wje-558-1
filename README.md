# PromptVault

PromptVault 是一款本地 Prompt 管理与协作工作台，用于创建、组织、测试、分享和导入导出 AI Prompt 模板。

## 主要功能

- Prompt 模板 CRUD、搜索、分类筛选、标签过滤、网格/列表视图。
- 模板变量自动识别 `{{变量名}}`，支持文本、数字、下拉、多选配置。
- Playground 本地模拟执行，保存执行快照、Token 估算、费用估算和评分。
- 版本历史与回退：编辑保存时归档旧版本，回退会生成新版本。
- 集合管理、批量导出集合 Prompt。
- IndexedDB/localStorage 本地存储、全量 JSON 导入导出、操作日志。
- 亮色/暗色主题，CSS 变量通过 `data-theme` 切换。

## 快速启动

```bash
cd frontend
npm install
npm run dev
```

访问地址：http://localhost:38208

## 本地开发

```bash
cd frontend
npm run build
npm run preview
```

Vite 开发服务端口固定为 `38208`，配置位于 `frontend/vite.config.ts`。

## 技术栈

| 类型 | 技术 |
| --- | --- |
| 构建 | Vite |
| UI | React + TypeScript |
| 路由 | React Router |
| 状态 | Zustand |
| 本地存储 | IndexedDB + localStorage |
| 通知 | Sonner |
| 图标 | lucide-react |

## 目录结构

```text
frontend/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── router/index.tsx
    ├── stores/
    │   ├── promptStore.ts
    │   ├── variableStore.ts
    │   ├── executionStore.ts
    │   ├── collectionStore.ts
    │   └── settingsStore.ts
    ├── types/
    │   ├── prompt.d.ts
    │   ├── variable.d.ts
    │   ├── execution.d.ts
    │   └── collection.d.ts
    ├── constants/
    │   ├── enums.ts
    │   ├── models.ts
    │   └── default-prompts.ts
    ├── components/common/
    │   ├── PromptCard.tsx
    │   ├── VariableInput.tsx
    │   ├── ModelSelector.tsx
    │   ├── TokenCounter.tsx
    │   ├── ThemeToggle.tsx
    │   └── EmptyState.tsx
    ├── hooks/
    │   ├── usePrompt.ts
    │   ├── useVariable.ts
    │   ├── useExecution.ts
    │   ├── useCollection.ts
    │   ├── useExport.ts
    │   └── useTheme.ts
    ├── pages/
    │   ├── PromptList.tsx
    │   ├── PromptEditor.tsx
    │   ├── Playground.tsx
    │   ├── Collections.tsx
    │   ├── History.tsx
    │   └── Settings.tsx
    ├── editor/
    │   ├── config.ts
    │   ├── promptLanguage.ts
    │   └── theme.ts
    ├── db/
    │   ├── database.ts
    │   ├── promptRepository.ts
    │   ├── variableRepository.ts
    │   ├── executionRepository.ts
    │   ├── collectionRepository.ts
    │   └── logRepository.ts
    └── utils/
        ├── id.ts
        ├── date.ts
        ├── tokenEstimator.ts
        ├── costCalculator.ts
        ├── promptRenderer.ts
        └── schemaValidator.ts
```

## 共享枚举引用关系清单

- `PromptCategory`：`src/constants/enums.ts` → `src/types/prompt.d.ts` → `src/stores/promptStore.ts` → `src/components/common/PromptCard.tsx` → `src/pages/PromptList.tsx`、`src/pages/Collections.tsx`
- `ModelType`：`src/constants/enums.ts` → `src/types/prompt.d.ts` + `src/types/execution.d.ts` → `src/stores/promptStore.ts` + `src/stores/executionStore.ts` → `src/components/common/ModelSelector.tsx` → `src/pages/PromptEditor.tsx`、`src/pages/Playground.tsx`、`src/pages/History.tsx`、`src/pages/PromptList.tsx`
- `VariableType`：`src/constants/enums.ts` → `src/types/variable.d.ts` → `src/stores/variableStore.ts` → `src/components/common/VariableInput.tsx` → `src/pages/PromptEditor.tsx`、`src/pages/Playground.tsx`
- `ThemeType`：`src/constants/enums.ts` → `src/stores/settingsStore.ts` → `src/components/common/ThemeToggle.tsx` → 全局 Layout

## 核心实体数据流说明

整体数据流：

```text
IndexedDB → Repository(db/) → Store(stores/) → Hook(hooks/) → 页面(pages/)
                                      ↓
                              类型定义(types/) ← 枚举常量(constants/)
```

以 `PromptTemplate` 为例：

1. `src/constants/enums.ts` 定义 `PromptCategory`、`ModelType`。
2. `src/types/prompt.d.ts` 定义 `PromptTemplate` 接口并引用枚举。
3. `src/db/promptRepository.ts` 实现 IndexedDB CRUD 和版本历史读写。
4. `src/stores/promptStore.ts` 用 Zustand 管理 Prompt 状态并调用 repository。
5. `src/hooks/usePrompt.ts` 封装搜索、筛选和版本相关业务。
6. `src/pages/PromptList.tsx`、`src/pages/PromptEditor.tsx` 使用 hook/store 渲染 UI。

## 环境变量

当前项目不需要环境变量。所有数据都保存在浏览器本地 IndexedDB 和 localStorage。

## License

MIT
