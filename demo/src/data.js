export const projects = [
  {
    id: 'imaging-core',
    name: '高端医学影像设备关键部件国产化专项',
    enterprise: '华康医学影像装备有限公司',
    direction: 'CT/MRI核心部件',
    cycle: '2025.01-2026.12',
    status: '执行中',
    manager: '赵明',
    phone: '138-0000-1024',
    startDate: '2025-01-15',
    acceptanceDate: '2026-12-20',
    outcomeCount: 12,
    materialCount: 32,
    progress: 56,
    currentStage: '执行',
    registrationProgress: '型式检验方案准备中',
    daysToAcceptance: 177,
    riskCount: 2,
  },
  {
    id: 'surgery-robot',
    name: '智能手术机器人临床应用示范专项',
    enterprise: '瑞衡医疗机器人科技有限公司',
    direction: '手术机器人',
    cycle: '2025.03-2026.09',
    status: '立项完成',
    manager: '刘倩',
    phone: '139-0000-2048',
    startDate: '2025-03-08',
    acceptanceDate: '2026-09-30',
    outcomeCount: 9,
    materialCount: 24,
    progress: 34,
    currentStage: '样机研制',
    registrationProgress: '注册检验资料编制中',
    daysToAcceptance: 96,
    riskCount: 1,
  },
  {
    id: 'life-support',
    name: '重症监护智能生命支持设备研发专项',
    enterprise: '安维生命支持设备有限公司',
    direction: 'ICU监护与生命支持',
    cycle: '2024.10-2026.06',
    status: '验收准备',
    manager: '陈立',
    phone: '137-0000-4096',
    startDate: '2024-10-12',
    acceptanceDate: '2026-06-30',
    outcomeCount: 11,
    materialCount: 36,
    progress: 88,
    currentStage: '验收准备',
    registrationProgress: '第三方检测报告已归档',
    daysToAcceptance: 4,
    riskCount: 0,
  },
  {
    id: 'wearable-monitor',
    name: '可穿戴心脑血管监测设备产业化专项',
    enterprise: '脉联智能医疗科技有限公司',
    direction: '可穿戴监测设备',
    cycle: '2025.06-2027.05',
    status: '执行中',
    manager: '王珊',
    phone: '136-0000-8192',
    startDate: '2025-06-01',
    acceptanceDate: '2027-05-31',
    outcomeCount: 7,
    materialCount: 18,
    progress: 41,
    currentStage: '检测验证',
    registrationProgress: '算法验证与样机稳定性测试中',
    daysToAcceptance: 339,
    riskCount: 3,
  },
];

export const executionStages = [
  {
    id: 'execution-initiation',
    name: '立项',
    period: '2025.01-2025.02',
    status: '已完成',
    summary: '完成项目申报、任务书签订、技术路线确认。',
  },
  {
    id: 'execution-running',
    name: '执行',
    period: '2025.03-2025.12',
    status: '进行中',
    summary: '开展核心部件研发、系统集成、软件算法开发。',
  },
  {
    id: 'execution-prototype',
    name: '样机研制',
    period: '2025.10-2026.03',
    status: '进行中',
    summary: '完成工程样机、功能样机或试生产样机。',
  },
  {
    id: 'execution-testing',
    name: '检测验证',
    period: '2026.02-2026.05',
    status: '未开始',
    summary: '完成性能测试、安全性测试、电磁兼容或第三方检测。',
  },
  {
    id: 'execution-clinical-demo',
    name: '临床/示范应用',
    period: '2026.04-2026.08',
    status: '未开始',
    summary: '在合作医院或示范单位开展试用、验证和应用反馈。',
  },
  {
    id: 'execution-acceptance',
    name: '验收',
    period: '2026.09-2026.12',
    status: '未开始',
    summary: '汇总成果、过程材料、检测报告及应用证明，准备验收。',
  },
];

export const outcomeCategories = [
  {
    id: 'outcome-ip',
    name: '知识产权类',
    examples: ['发明专利', '实用新型专利', '软件著作权', '医疗设备控制算法'],
  },
  {
    id: 'outcome-products',
    name: '产品类',
    examples: ['医学影像探测器', '智能手术机械臂', '便携式监护仪', '呼吸支持设备样机'],
  },
  {
    id: 'outcome-demo',
    name: '示范应用类',
    examples: ['合作医院试用记录', '临床场景验证报告', '示范病区应用证明', '用户反馈材料'],
  },
];

export const processMaterialTypes = [
  '立项材料',
  '项目任务书',
  '技术方案',
  '设计开发文档',
  '样机测试记录',
  '第三方检测报告',
  '医疗器械注册/备案相关材料',
  '医院试用或示范应用证明',
  '阶段报告',
  '会议纪要',
  '验收材料',
];

export const projectTree = {
  id: 'root',
  title: '项目详情',
  children: [
    {
      id: 'overview',
      title: '1. 概述',
    },
    {
      id: 'execution',
      title: '2. 执行周期',
      children: executionStages.map((stage) => ({
        id: stage.id,
        title: stage.name,
      })),
    },
    {
      id: 'outcomes',
      title: '3. 成果管理',
      children: outcomeCategories.map((category) => ({
        id: category.id,
        title: category.name,
      })),
    },
    {
      id: 'materials',
      title: '4. 相关过程材料',
    },
  ],
};

export const nodeDetails = {
  root: {
    title: '项目详情',
    body: '当前页面汇总医疗装备专项项目的基础信息、执行周期、成果管理与过程材料。',
    list: ['项目总体进度', '成果与材料归档', '注册检测进展', '验收准备情况'],
  },
  overview: {
    title: '1. 概述',
    body:
      '围绕临床需求和医疗装备国产化目标，明确项目背景、建设目标、核心技术路线、预期产品形态、参与企业及合作医疗机构。',
    list: ['项目背景', '临床需求或应用场景', '医疗装备研发目标', '核心技术路线', '预期产品形态'],
  },
  execution: {
    title: '2. 执行周期',
    body: '以立项、执行、样机研制、检测验证、临床/示范应用、验收为主线跟踪项目阶段进展。',
    list: executionStages.map((stage) => `${stage.name}：${stage.period}，${stage.status}`),
  },
  outcomes: {
    title: '3. 成果管理',
    body: '按知识产权类、产品类、示范应用类归集成果，保留设备图片、系统结构图和应用场景说明的位置。',
    list: outcomeCategories.map((category) => `${category.name}：${category.examples.join('、')}`),
    visual: true,
  },
  materials: {
    title: '4. 相关过程材料',
    body: `过程材料包括${processMaterialTypes.join('、')}，用于支持阶段检查、检测验证、注册备案和验收归档。`,
    list: processMaterialTypes,
  },
};

for (const stage of executionStages) {
  nodeDetails[stage.id] = {
    title: stage.name,
    body: `${stage.summary} 该阶段详情文本框用于补充阶段目标、责任单位、完成情况、风险问题和下一步计划。`,
    list: ['阶段名称', stage.period, stage.status, stage.summary],
  };
}

for (const category of outcomeCategories) {
  nodeDetails[category.id] = {
    title: category.name,
    body: `${category.name}用于归档${category.examples.join('、')}等医疗装备项目成果，并预留图文示意和附件说明区域。`,
    list: category.examples,
    visual: true,
  };
}
