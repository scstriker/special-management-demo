import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  projects,
  projectTree,
  executionStages,
  outcomeCategories,
  processMaterialTypes,
} from '../src/data.js';
import {
  MVP_MESSAGE,
  findProjectById,
  flattenTree,
  getDashboardMetrics,
  getNodeById,
  getNodeDetail,
  renderDetailPage,
  renderHomePage,
  setFromExcelNotice,
  setManualEditNotice,
  toggleExpanded,
} from '../src/app.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const demoRoot = resolve(__dirname, '..');

test('home page renders an Excel-like medical equipment project table', () => {
  const html = renderHomePage(projects);

  assert.match(html, /医疗装备专项项目总表/);
  assert.match(html, /project-grid/);
  assert.match(html, /高端医学影像设备关键部件国产化专项/);
  assert.match(html, /智能手术机器人临床应用示范专项/);
  assert.match(html, /重症监护智能生命支持设备研发专项/);
  assert.match(html, /可穿戴心脑血管监测设备产业化专项/);
  assert.match(html, /医疗装备方向/);
  assert.match(html, /从 Excel 导入/);
  assert.match(html, /手动新增/);
});

test('project names are navigable to matching detail routes', () => {
  const html = renderHomePage(projects);

  for (const project of projects) {
    assert.match(html, new RegExp(`href="#/project/${project.id}"`));
  }

  assert.equal(
    findProjectById('imaging-core')?.name,
    '高端医学影像设备关键部件国产化专项',
  );
});

test('project detail page renders dashboard, tree, editable detail area, and MVP actions', () => {
  const project = findProjectById('surgery-robot');
  const html = renderDetailPage(project, projectTree, {
    selectedNodeId: 'outcome-products',
    expandedNodeIds: new Set(['root', 'execution', 'outcomes']),
    notice: '',
  });

  assert.match(html, /可视化看板/);
  assert.match(html, /项目进度/);
  assert.match(html, /注册\/检测进展/);
  assert.match(html, /tree-node/);
  assert.match(html, /知识产权类/);
  assert.match(html, /产品类/);
  assert.match(html, /示范应用类/);
  assert.match(html, /图文示意/);
  assert.match(html, /详情文本框/);
  assert.match(html, /手动编辑/);
  assert.match(html, /从 Excel 导入/);
});

test('tree data matches the PRD structure and expands parent nodes', () => {
  const flattenedCollapsed = flattenTree(projectTree, new Set(['root']));
  const flattenedExpanded = flattenTree(projectTree, new Set(['root', 'execution', 'outcomes']));

  assert.ok(flattenedCollapsed.some((node) => node.id === 'overview'));
  assert.ok(flattenedExpanded.some((node) => node.id === 'execution-prototype'));
  assert.ok(flattenedExpanded.some((node) => node.id === 'execution-clinical-demo'));
  assert.ok(flattenedExpanded.some((node) => node.id === 'outcome-ip'));
  assert.ok(flattenedExpanded.some((node) => node.id === 'outcome-products'));
  assert.ok(flattenedExpanded.some((node) => node.id === 'outcome-demo'));

  const afterOpen = toggleExpanded(new Set(['root']), 'execution');
  assert.ok(afterOpen.has('execution'));

  const afterClose = toggleExpanded(afterOpen, 'execution');
  assert.equal(afterClose.has('execution'), false);
});

test('detail content covers overview, execution, outcomes, and process materials', () => {
  assert.deepEqual(
    executionStages.map((stage) => stage.name),
    ['立项', '执行', '样机研制', '检测验证', '临床/示范应用', '验收'],
  );
  assert.deepEqual(
    outcomeCategories.map((category) => category.name),
    ['知识产权类', '产品类', '示范应用类'],
  );
  assert.ok(processMaterialTypes.includes('医疗器械注册/备案相关材料'));
  assert.ok(processMaterialTypes.includes('医院试用或示范应用证明'));

  assert.match(getNodeDetail('overview').body, /临床需求/);
  assert.match(getNodeDetail('execution-testing').body, /第三方检测/);
  assert.match(getNodeDetail('outcome-products').body, /便携式监护仪/);
  assert.match(getNodeDetail('materials').body, /验收材料/);
});

test('dashboard metrics are derived from selected medical equipment project data', () => {
  const project = findProjectById('life-support');
  const metrics = getDashboardMetrics(project);

  assert.equal(metrics.progress, 88);
  assert.equal(metrics.currentStage, '验收准备');
  assert.equal(metrics.equipmentDirection, 'ICU监护与生命支持');
  assert.equal(metrics.outcomeCount, 11);
  assert.equal(metrics.materialCount, 36);
  assert.equal(metrics.daysToAcceptance, 4);
});

test('MVP-only actions expose explicit unavailable notices', () => {
  assert.equal(MVP_MESSAGE, 'MVP Demo 暂不实现该功能');
  assert.equal(setManualEditNotice().includes('编辑保存'), true);
  assert.equal(setFromExcelNotice().includes('Excel 导入'), true);
});

test('static entrypoint wires CSS, module script, and app mount point', () => {
  const indexHtml = readFileSync(resolve(demoRoot, 'index.html'), 'utf8');

  assert.match(indexHtml, /<div id="app"/);
  assert.match(indexHtml, /styles\.css/);
  assert.match(indexHtml, /src\/app\.js/);
  assert.match(indexHtml, /专项管理系统/);
});
