import { ModelType, PromptCategory, VariableType } from './enums';
import type { PromptTemplate } from '../types/prompt';
import type { Variable } from '../types/variable';

const createdAt = '2026-01-01T00:00:00.000Z';

const seeds: Array<Pick<PromptTemplate, 'id' | 'title' | 'content' | 'description' | 'category' | 'tags' | 'model'> & { variableNames: string[] }> = [
  { id: 'seed_1', title: '产品发布稿', content: '为 {{产品名}} 写一篇面向 {{目标用户}} 的发布稿，强调 {{核心卖点}}。', description: '把产品能力转成清晰发布文案。', category: PromptCategory.MARKETING, tags: ['发布', '增长'], model: ModelType.CLAUDE, variableNames: ['产品名', '目标用户', '核心卖点'] },
  { id: 'seed_2', title: '代码审查清单', content: '请审查以下 {{语言}} 代码，关注安全、性能、可维护性：\n{{代码片段}}', description: '用于快速生成结构化 code review。', category: PromptCategory.CODING, tags: ['review', '工程'], model: ModelType.GPT4, variableNames: ['语言', '代码片段'] },
  { id: 'seed_3', title: '中英双语翻译', content: '将以下文本翻译成 {{目标语言}}，保持语气为 {{语气}}：\n{{原文}}', description: '保留语气和行业术语的翻译模板。', category: PromptCategory.TRANSLATION, tags: ['翻译', '本地化'], model: ModelType.GEMINI, variableNames: ['目标语言', '语气', '原文'] },
  { id: 'seed_4', title: '会议纪要整理', content: '根据会议记录 {{会议记录}} 输出决策、风险、待办和负责人。', description: '把松散会议文本整理成行动项。', category: PromptCategory.WRITING, tags: ['会议', '总结'], model: ModelType.CLAUDE, variableNames: ['会议记录'] },
  { id: 'seed_5', title: 'SQL 分析助手', content: '基于表结构 {{表结构}} 和问题 {{业务问题}}，写出 SQL 并解释指标口径。', description: '数据分析和 SQL 草稿生成。', category: PromptCategory.ANALYSIS, tags: ['SQL', '数据'], model: ModelType.GPT4, variableNames: ['表结构', '业务问题'] },
  { id: 'seed_6', title: '短视频脚本', content: '围绕 {{主题}} 写一个 {{时长}} 秒短视频脚本，风格为 {{风格}}。', description: '快速生成短内容分镜。', category: PromptCategory.CREATIVE, tags: ['视频', '脚本'], model: ModelType.GENERAL, variableNames: ['主题', '时长', '风格'] },
  { id: 'seed_7', title: '竞品分析', content: '比较 {{产品A}} 与 {{产品B}}，从定位、功能、价格、风险输出分析。', description: '用于市场和产品调研。', category: PromptCategory.ANALYSIS, tags: ['竞品', '产品'], model: ModelType.GEMINI, variableNames: ['产品A', '产品B'] },
  { id: 'seed_8', title: '招聘 JD 优化', content: '优化岗位 {{岗位名}} 的 JD，突出 {{团队亮点}}，要求候选人具备 {{核心技能}}。', description: '生成更清晰的招聘描述。', category: PromptCategory.WRITING, tags: ['招聘', 'HR'], model: ModelType.CLAUDE, variableNames: ['岗位名', '团队亮点', '核心技能'] },
  { id: 'seed_9', title: 'Bug 复现报告', content: '根据现象 {{问题现象}}、环境 {{运行环境}}、步骤 {{复现步骤}} 输出 bug 报告。', description: '规范化缺陷描述。', category: PromptCategory.CODING, tags: ['bug', '测试'], model: ModelType.GPT4, variableNames: ['问题现象', '运行环境', '复现步骤'] },
  { id: 'seed_10', title: '邮件润色', content: '将以下邮件改写为 {{语气}} 风格，目标收件人为 {{收件人}}：\n{{邮件正文}}', description: '商务邮件语气调整。', category: PromptCategory.WRITING, tags: ['邮件', '沟通'], model: ModelType.GENERAL, variableNames: ['语气', '收件人', '邮件正文'] },
];

export const createDefaultVariables = (promptId: string, variableNames: string[]): Variable[] =>
  variableNames.map((name, index) => ({
    id: `${promptId}_var_${index}`,
    promptId,
    name,
    type: name.includes('时长') ? VariableType.NUMBER : VariableType.TEXT,
    defaultValue: '',
    options: [],
    required: true,
    placeholder: `填写${name}`,
  }));

export const DEFAULT_PROMPTS: PromptTemplate[] = seeds.map((seed) => ({
  ...seed,
  variables: createDefaultVariables(seed.id, seed.variableNames),
  isPublic: seed.id.endsWith('1') || seed.id.endsWith('3') || seed.id.endsWith('7'),
  version: 1,
  parentId: null,
  likes: seed.id.length * 3,
  forks: seed.id.length,
  createdAt,
  updatedAt: createdAt,
}));
