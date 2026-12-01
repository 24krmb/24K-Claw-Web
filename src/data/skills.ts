import type { Skill } from '../types'

/**
 * 「技能」菜单页的技能数据（mock）
 * 来源分类：builtin 内置（37 条）/ pack 技能包（2 条），共 39 条
 */
export const skills: Skill[] = [
{id: 'limit-up-review',name: '打板复盘',icon: 'fa-solid fa-fire',tone: 'rose',category: 'builtin',enabled: true,description: '复盘涨停板梯队与连板高度，梳理题材主线与情绪周期位置。'},
{id: 'lhb-reader',name: '龙虎榜解读',icon: 'fa-solid fa-trophy',tone: 'amber',category: 'builtin',enabled: true,description: '解析龙虎榜席位数据，识别游资与机构动向，输出买卖席位力量对比。'},
{id: 'northbound-track',name: '北向资金追踪',icon: 'fa-solid fa-right-left',tone: 'emerald',category: 'builtin',enabled: true,description: '跟踪北向资金流入流出与个股持仓变化，输出资金动向与偏好报告。'},
{id: 'position-calc',name: '仓位计算器',icon: 'fa-solid fa-calculator',tone: 'slate',category: 'builtin',enabled: true,description: '按风险预算与止损位计算开仓手数、总仓位上限与分批加仓计划。'},
{id: 'candle-pattern',name: 'K 线形态标注',icon: 'fa-solid fa-chart-column',tone: 'sky',category: 'builtin',enabled: true,description: '识别 K 线常见技术形态（头肩顶、双底、旗形等）并标注关键点位。'},
{id: 'notes',name: '备忘录',icon: 'fa-regular fa-note-sticky',tone: 'violet',category: 'builtin',enabled: true,description: '在 macOS 上创建、搜索和编辑 Apple 备忘录。'},
{id: 'docker-manager',name: 'Docker 管理',icon: 'fa-brands fa-docker',tone: 'sky',category: 'builtin',enabled: false,description: '管理容器、镜像、卷、网络与 Compose 栈。'},
{id: 'memory-manager',name: '记忆管理',icon: 'fa-solid fa-lightbulb',tone: 'rose',category: 'builtin',enabled: true,description: '通过 memory 保存与召回记忆，区分强记忆和工作区配置。'},
{id: 'plan-mode',name: '计划模式',icon: 'fa-regular fa-calendar-check',tone: 'sky',category: 'builtin',enabled: true,description: '只写可执行计划，不动手实现。'},
{id: 'skill-manager',name: '技能管理',icon: 'fa-solid fa-briefcase',tone: 'violet',category: 'builtin',enabled: true,description: '在当前实例中查找、安装、导入、更新或删除技能。'},
{id: 'system-debug',name: '系统调试',icon: 'fa-solid fa-box-archive',tone: 'emerald',category: 'builtin',enabled: false,description: '按四阶段先定位根因再修复。'},
{id: 'finance-calendar',name: '财经日历',icon: 'fa-solid fa-calendar-days',tone: 'violet',category: 'builtin',enabled: true,description: '汇总重要经济数据发布、央行动态与新股申购日程，提醒关键时点。'},
{id: 'web-summary',name: '网页摘要',icon: 'fa-solid fa-globe',tone: 'sky',category: 'builtin',enabled: false,description: '抓取任意网页正文，生成三句话摘要与关键要点。'},
{id: 'pdf-merge',name: 'PDF 合并',icon: 'fa-regular fa-file-pdf',tone: 'rose',category: 'builtin',enabled: false,description: '多个 PDF 一键合并、拆分与重排序。'},
{id: 'excel-clean',name: 'Excel 清洗',icon: 'fa-solid fa-table',tone: 'slate',category: 'builtin',enabled: false,description: '识别脏数据列，自动完成去重、补全与格式标准化。'},
{id: 'mail-digest',name: '邮件摘要',icon: 'fa-regular fa-envelope',tone: 'violet',category: 'builtin',enabled: false,description: '汇总邮箱未读，按重要性排序生成行动清单。'},
{id: 'meeting-notes',name: '会议纪要',icon: 'fa-solid fa-microphone',tone: 'emerald',category: 'builtin',enabled: false,description: '把录音转写为结构化会议纪要，自动提取待办事项。'},
{id: 'rival-watch',name: '竞品监控',icon: 'fa-solid fa-binoculars',tone: 'amber',category: 'builtin',enabled: false,description: '定时抓取竞品官网与公众号更新，输出变化日报。'},
// ── 内置技能 · 金融向（原「已安装技能」并入）──
{id: 'report-speedread',name: '财报速读',icon: 'fa-solid fa-file-invoice',tone: 'rose',category: 'builtin',enabled: true,description: '上传财报 PDF 自动抽取关键指标，生成一页速读摘要。'},
{id: 'quote-snapshot',name: '行情快照',icon: 'fa-solid fa-chart-line',tone: 'sky',category: 'builtin',enabled: true,description: '一键抓取标的实时行情与分时走势，输出标准化快照。'},
{id: 'backtest-report',name: '回测报告生成',icon: 'fa-solid fa-file-export',tone: 'emerald',category: 'builtin',enabled: true,description: '把回测结果排版为含收益曲线与风险指标的完整报告。'},
{id: 'sentiment-tag',name: '情绪打标',icon: 'fa-solid fa-tags',tone: 'amber',category: 'builtin',enabled: true,description: '对新闻与帖子打情绪标签，输出正面/中性/负面三分。'},
// ── 技能包（2 条）──
{id: 'invest-pack',name: '投研工作流',icon: 'fa-solid fa-boxes-stacked',tone: 'violet',category: 'pack',enabled: true,skillCount: 6,description: '财报解析、行情采集与回测执行等投研全链路子能力。'},
{id: 'content-pack',name: '内容创作包',icon: 'fa-solid fa-layer-group',tone: 'sky',category: 'pack',enabled: false,skillCount: 4,description: '选题、写作、排版与发布技能合集，覆盖图文创作全流程。'},
{id: 'post-formatter',name: '社区帖子排版',icon: 'fa-regular fa-file-lines',tone: 'violet',category: 'builtin',enabled: false,description: '把任意内容排版成 24K 社区可直接发布的帖子格式。'},
{id: 'community-poster',name: '24KRMB 社区发帖',icon: 'fa-solid fa-shield-halved',tone: 'emerald',category: 'builtin',enabled: false,description: '向 24KRMB 社区自动发帖、回帖、发布文章。'},
// ── 内置技能 · 金融向二期（来源：Develop/skills.md）──
{id: 'adverse-selection',name: 'A股逆向选择信息不对称分析',icon: 'fa-solid fa-scale-balanced',tone: 'rose',category: 'builtin',enabled: false,description: '度量逆向选择与信息不对称程度。'},
{id: 'transformer-factor',name: 'Transformer量化/注意力机制因子',icon: 'fa-solid fa-brain',tone: 'violet',category: 'builtin',enabled: false,description: '使用时序编码/截面编码/注意力捕获股票间关联关系，提取注意力因子。'},
{id: 'vwap-strategy',name: 'VWAP算法/成交量加权策略',icon: 'fa-solid fa-water',tone: 'sky',category: 'builtin',enabled: false,description: '计算VWAP、分析偏离度、构建VWAP交易策略，支持VWAP突破信号及执行算法。'},
{id: 'beta-hedge',name: 'A股Beta对冲/市场中性策略',icon: 'fa-solid fa-umbrella',tone: 'emerald',category: 'builtin',enabled: false,description: '量化构建市场中性组合；Beta计算+对冲工具+基差风险分析。'},
{id: 'automl-quant',name: 'A股AutoML策略/自动化量化建模',icon: 'fa-solid fa-robot',tone: 'violet',category: 'builtin',enabled: false,description: '使用AutoML自动构建量化策略；自动特征工程+模型搜索+策略输出。'},
{id: 'dominant-contract',name: '主力合约切换',icon: 'fa-solid fa-arrows-rotate',tone: 'amber',category: 'builtin',enabled: false,description: '分析各期货品种的成交量、持仓量变化、量价关系、资金流向，识别主力合约切换及异常交易信号。'},
{id: 'futures-arbitrage',name: '期货套利分析',icon: 'fa-solid fa-code-compare',tone: 'sky',category: 'builtin',enabled: false,description: '分析跨期套利、跨品种套利、跨市场套利机会，计算价差、价差历史分位、套利成本。'},
{id: 'futures-risk',name: '期货风险分析',icon: 'fa-solid fa-triangle-exclamation',tone: 'rose',category: 'builtin',enabled: false,description: '计算期货品种波动率、最大回撤、VaR等风险指标，分析价格跳空、涨跌停风险、流动性风险。'},
{id: 'futures-position',name: '期货持仓分析',icon: 'fa-solid fa-ranking-star',tone: 'emerald',category: 'builtin',enabled: false,description: '获取期货品种持仓排名（前20名期货公司）、持仓结构（多头/空头）、持仓集中度，分析主力资金动向。'},
{id: 'bank-credit',name: '银行信贷结构分析',icon: 'fa-solid fa-building-columns',tone: 'slate',category: 'builtin',enabled: false,description: '分析银行贷款投向结构（对公/零售/票据）、行业分布、区域分布、客户集中度等。'},
{id: 'deposit-rate',name: '银行存款利率查询与对比',icon: 'fa-solid fa-percent',tone: 'sky',category: 'builtin',enabled: false,description: '获取各大银行存款挂牌利率，支持利率趋势分析和跨行对比。'},
{id: 'interbank-market',name: '银行间市场分析',icon: 'fa-solid fa-coins',tone: 'amber',category: 'builtin',enabled: false,description: '获取Shibor、同业存单、银行间回购利率等货币市场数据，分析流动性状况。'},
{id: 'securities-policy',name: '证券行业政策分析',icon: 'fa-solid fa-landmark',tone: 'violet',category: 'builtin',enabled: false,description: '跟踪证监会监管政策、创新业务政策、行业改革动态，分析政策对券商各业务条线的影响。'}
]
