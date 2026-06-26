import {
  nodeDetails,
  outcomeCategories,
  processMaterialTypes,
  projectTree,
  projects,
} from './data.js';

export const MVP_MESSAGE = 'MVP Demo 暂不实现该功能';

const DEFAULT_EXPANDED = new Set(['root', 'execution', 'outcomes']);
const DEFAULT_SELECTED_NODE = 'overview';

const statusTone = {
  执行中: 'tone-blue',
  立项完成: 'tone-green',
  验收准备: 'tone-amber',
  已完成: 'tone-green',
  进行中: 'tone-blue',
  未开始: 'tone-gray',
  延期风险: 'tone-red',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeState(state = {}) {
  return {
    selectedNodeId: state.selectedNodeId || DEFAULT_SELECTED_NODE,
    expandedNodeIds: state.expandedNodeIds instanceof Set ? state.expandedNodeIds : new Set(DEFAULT_EXPANDED),
    notice: state.notice || '',
  };
}

export function findProjectById(projectId, source = projects) {
  return source.find((project) => project.id === projectId);
}

export function getNodeById(nodeId, node = projectTree) {
  if (node.id === nodeId) {
    return node;
  }

  for (const child of node.children || []) {
    const match = getNodeById(nodeId, child);
    if (match) {
      return match;
    }
  }

  return undefined;
}

export function getNodeDetail(nodeId) {
  return (
    nodeDetails[nodeId] || {
      title: getNodeById(nodeId)?.title || '未命名节点',
      body: '该节点预留详情文本框，可用于补充专项项目管理信息。',
      list: [],
    }
  );
}

export function flattenTree(tree, expandedNodeIds = DEFAULT_EXPANDED) {
  const rows = [];

  function walk(node, depth) {
    rows.push({
      ...node,
      depth,
      hasChildren: Boolean(node.children?.length),
      expanded: expandedNodeIds.has(node.id),
    });

    if (node.children?.length && expandedNodeIds.has(node.id)) {
      for (const child of node.children) {
        walk(child, depth + 1);
      }
    }
  }

  walk(tree, 0);
  return rows;
}

export function toggleExpanded(expandedNodeIds, nodeId) {
  const next = new Set(expandedNodeIds);
  if (next.has(nodeId)) {
    next.delete(nodeId);
  } else {
    next.add(nodeId);
  }
  return next;
}

export function getDashboardMetrics(project) {
  return {
    progress: project.progress,
    currentStage: project.currentStage,
    equipmentDirection: project.direction,
    registrationProgress: project.registrationProgress,
    outcomeCount: project.outcomeCount,
    materialCount: project.materialCount,
    daysToAcceptance: project.daysToAcceptance,
    riskCount: project.riskCount,
  };
}

export function setManualEditNotice() {
  return 'MVP Demo 暂不实现编辑保存功能';
}

export function setFromExcelNotice() {
  return 'MVP Demo 暂不实现 Excel 导入功能';
}

function renderNotice(notice) {
  if (!notice) {
    return '';
  }
  return `<div class="notice" role="status">${escapeHtml(notice)}</div>`;
}

function renderStatus(status) {
  const tone = statusTone[status] || 'tone-gray';
  return `<span class="status-pill ${tone}">${escapeHtml(status)}</span>`;
}

function renderMetric(label, value, helper = '') {
  return `
    <div class="metric">
      <span class="metric-label">${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
      ${helper ? `<span class="metric-helper">${escapeHtml(helper)}</span>` : ''}
    </div>
  `;
}

function renderHomeToolbar(notice) {
  return `
    <div class="toolbar">
      <div>
        <p class="eyebrow">医疗装备专项</p>
        <h1>专项管理系统</h1>
      </div>
      <div class="toolbar-actions">
        <button class="button secondary" type="button" data-action="manual-create">手动新增</button>
        <button class="button primary" type="button" data-action="excel-import">从 Excel 导入</button>
      </div>
    </div>
    ${renderNotice(notice)}
  `;
}

export function renderHomePage(projectList = projects, state = {}) {
  const viewState = normalizeState(state);
  const rows = projectList
    .map(
      (project, index) => `
        <tr>
          <td>${index + 1}</td>
          <td class="project-name">
            <a href="#/project/${escapeHtml(project.id)}">${escapeHtml(project.name)}</a>
          </td>
          <td>${escapeHtml(project.enterprise)}</td>
          <td>${escapeHtml(project.direction)}</td>
          <td>${escapeHtml(project.cycle)}</td>
          <td>${renderStatus(project.status)}</td>
          <td>${escapeHtml(project.manager)}</td>
          <td>${escapeHtml(project.phone)}</td>
          <td>${escapeHtml(project.startDate)}</td>
          <td>${escapeHtml(project.acceptanceDate)}</td>
          <td>${escapeHtml(project.outcomeCount)}</td>
          <td>${escapeHtml(project.materialCount)}</td>
          <td><a class="text-action" href="#/project/${escapeHtml(project.id)}">查看</a></td>
        </tr>
      `,
    )
    .join('');

  return `
    <main class="page-shell">
      ${renderHomeToolbar(viewState.notice)}
      <section class="table-section" aria-labelledby="home-title">
        <div class="section-heading">
          <h2 id="home-title">医疗装备专项项目总表</h2>
          <span>${projectList.length} 个项目</span>
        </div>
        <div class="table-wrap">
          <table class="project-grid">
            <thead>
              <tr>
                <th>序号</th>
                <th>项目名称</th>
                <th>企业名称</th>
                <th>医疗装备方向</th>
                <th>实施周期</th>
                <th>项目状态</th>
                <th>项目负责人</th>
                <th>联系方式</th>
                <th>立项时间</th>
                <th>验收时间</th>
                <th>成果数量</th>
                <th>过程材料数量</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    </main>
  `;
}

function renderDashboard(project) {
  const metrics = getDashboardMetrics(project);
  return `
    <section class="dashboard-band" aria-labelledby="dashboard-title">
      <div class="dashboard-header">
        <div>
          <p class="eyebrow">可视化看板</p>
          <h2 id="dashboard-title">${escapeHtml(project.name)}</h2>
        </div>
        ${renderStatus(project.status)}
      </div>
      <div class="dashboard-grid">
        ${renderMetric('项目进度', `${metrics.progress}%`, '整体完成度')}
        ${renderMetric('当前阶段', metrics.currentStage, project.cycle)}
        ${renderMetric('医疗装备方向', metrics.equipmentDirection)}
        ${renderMetric('注册/检测进展', metrics.registrationProgress)}
        ${renderMetric('成果数量', `${metrics.outcomeCount} 项`)}
        ${renderMetric('过程材料数量', `${metrics.materialCount} 份`)}
        ${renderMetric('距验收剩余', `${metrics.daysToAcceptance} 天`, project.acceptanceDate)}
        ${renderMetric('风险提示', `${metrics.riskCount} 项`)}
      </div>
      <div class="progress-track" aria-label="项目进度 ${escapeHtml(metrics.progress)}%">
        <span style="width:${Math.min(Math.max(metrics.progress, 0), 100)}%"></span>
      </div>
    </section>
  `;
}

function renderTree(tree, state) {
  const flattened = flattenTree(tree, state.expandedNodeIds);
  const rows = flattened
    .map((node) => {
      const selected = node.id === state.selectedNodeId ? 'is-selected' : '';
      const expanded = node.expanded ? 'true' : 'false';
      const spacer = node.depth * 18;
      const toggle = node.hasChildren
        ? `<button class="tree-toggle" type="button" aria-expanded="${expanded}" data-toggle-node="${escapeHtml(node.id)}">${node.expanded ? '−' : '+'}</button>`
        : '<span class="tree-spacer"></span>';

      return `
        <li class="tree-node ${selected}" style="--level:${spacer}px">
          ${toggle}
          <button class="tree-label" type="button" data-select-node="${escapeHtml(node.id)}">
            ${escapeHtml(node.title)}
          </button>
        </li>
      `;
    })
    .join('');

  return `<ul class="tree-list" aria-label="项目树状结构">${rows}</ul>`;
}

function renderVisualPlaceholder(detail) {
  if (!detail.visual) {
    return '';
  }

  return `
    <div class="visual-placeholder" aria-label="图文示意">
      <div>
        <strong>图文示意</strong>
        <span>设备图片 / 系统结构图 / 应用场景说明</span>
      </div>
    </div>
  `;
}

function renderDetailPanel(project, selectedNodeId) {
  const detail = getNodeDetail(selectedNodeId);
  const list = detail.list?.length
    ? `<div class="detail-chips">${detail.list.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>`
    : '';

  return `
    <section class="detail-panel" aria-labelledby="detail-title">
      <div class="detail-header">
        <div>
          <p class="eyebrow">${escapeHtml(project.enterprise)}</p>
          <h2 id="detail-title">${escapeHtml(detail.title)}</h2>
        </div>
        <div class="toolbar-actions">
          <button class="button secondary" type="button" data-action="manual-edit">手动编辑</button>
          <button class="button primary" type="button" data-action="excel-import">从 Excel 导入</button>
        </div>
      </div>
      ${renderVisualPlaceholder(detail)}
      ${list}
      <label class="detail-textarea-label" for="detail-textarea">详情文本框</label>
      <textarea id="detail-textarea" class="detail-textarea">${escapeHtml(detail.body)}</textarea>
    </section>
  `;
}

function renderStageStrip() {
  const stages = ['立项', '执行', '样机研制', '检测验证', '临床/示范应用', '验收'];
  return `
    <nav class="stage-strip" aria-label="执行周期">
      ${stages.map((stage, index) => `<span>${index + 1}. ${escapeHtml(stage)}</span>`).join('')}
    </nav>
  `;
}

export function renderDetailPage(project, tree = projectTree, state = {}) {
  if (!project) {
    return `
      <main class="page-shell">
        <a class="back-link" href="#/">返回项目总表</a>
        <section class="empty-state">
          <h1>未找到项目</h1>
          <p>当前项目不存在或已被移除。</p>
        </section>
      </main>
    `;
  }

  const viewState = normalizeState(state);

  return `
    <main class="page-shell">
      <a class="back-link" href="#/">返回项目总表</a>
      ${renderNotice(viewState.notice)}
      ${renderDashboard(project)}
      ${renderStageStrip()}
      <section class="workspace" aria-label="项目详情工作区">
        <aside class="tree-panel">
          <div class="panel-title">树状图架构</div>
          ${renderTree(tree, viewState)}
        </aside>
        ${renderDetailPanel(project, viewState.selectedNodeId)}
      </section>
    </main>
  `;
}

const browserState = {
  selectedNodeId: DEFAULT_SELECTED_NODE,
  expandedNodeIds: new Set(DEFAULT_EXPANDED),
  notice: '',
};

function getRouteProjectId() {
  const match = window.location.hash.match(/^#\/project\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : '';
}

function currentProject() {
  return findProjectById(getRouteProjectId()) || projects[0];
}

function renderBrowserApp() {
  const app = document.querySelector('#app');
  if (!app) {
    return;
  }

  const projectId = getRouteProjectId();
  app.innerHTML = projectId
    ? renderDetailPage(findProjectById(projectId), projectTree, browserState)
    : renderHomePage(projects, browserState);
}

function handleAction(action) {
  if (action === 'manual-edit' || action === 'manual-create') {
    browserState.notice = action === 'manual-create' ? `${MVP_MESSAGE}：手动新增入口保留` : setManualEditNotice();
    renderBrowserApp();
  }

  if (action === 'excel-import') {
    browserState.notice = setFromExcelNotice();
    renderBrowserApp();
  }
}

function initBrowserApp() {
  if (!window.location.hash) {
    window.location.hash = '#/';
  }

  renderBrowserApp();

  window.addEventListener('hashchange', () => {
    browserState.notice = '';
    browserState.selectedNodeId = DEFAULT_SELECTED_NODE;
    browserState.expandedNodeIds = new Set(DEFAULT_EXPANDED);
    renderBrowserApp();
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const toggleNodeId = target.dataset.toggleNode;
    if (toggleNodeId) {
      browserState.expandedNodeIds = toggleExpanded(browserState.expandedNodeIds, toggleNodeId);
      renderBrowserApp();
      return;
    }

    const selectNodeId = target.dataset.selectNode;
    if (selectNodeId) {
      browserState.selectedNodeId = selectNodeId;
      const node = getNodeById(selectNodeId);
      if (node?.children?.length) {
        browserState.expandedNodeIds.add(selectNodeId);
      }
      browserState.notice = '';
      renderBrowserApp();
      return;
    }

    const action = target.dataset.action;
    if (action) {
      handleAction(action);
    }
  });
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.medicalEquipmentDemo = {
    projects,
    projectTree,
    outcomeCategories,
    processMaterialTypes,
    currentProject,
  };
  initBrowserApp();
}
