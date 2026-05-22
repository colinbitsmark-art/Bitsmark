const COMPANY = {
  name: '7GG PAY',
  msb: 'C10001401',
  tcsp: 'Pending',
  phone: '+852 5912 0431',
  email: 'sevengoldengateshk@gmail.com'
};

const mockClients = [
  {
    id: 'KYC-24018',
    company: 'Seven Golden Gates Trade Limited',
    contact: 'Chan Wai Man',
    email: 'chan@7ggpay.com',
    type: 'Import & Export',
    risk: 'Medium',
    classification: 'Priority Trading Client',
    status: 'Supplement Required',
    progress: 62,
    owner: 'Compliance Team A',
    lastUpdate: '2026-05-15',
    retentionUntil: '2031-05-15',
    notes: [
      'UBO chart requires director signature.',
      'Supplier invoice sample must match declared business activity.'
    ],
    documents: [
      { name: 'Certificate of Incorporation', status: 'Approved', retention: '2031-05-15', supplement: 'No supplement required.', rejection: '' },
      { name: 'Business Registration', status: 'Approved', retention: '2031-05-15', supplement: 'No supplement required.', rejection: '' },
      { name: 'Director ID', status: 'Reviewing', retention: '2031-05-15', supplement: 'Please upload a clearer colour scan of the ID front and back.', rejection: '' },
      { name: 'UBO Ownership Chart', status: 'Supplement Required', retention: '2031-05-15', supplement: 'Add shareholding percentage and signature from an authorised director.', rejection: '' },
      { name: 'Source of Funds Evidence', status: 'Rejected', retention: '2031-05-15', supplement: 'Upload bank statement or audited financial evidence for the latest 3 months.', rejection: 'Screenshot cannot verify account holder and transaction source.' }
    ]
  },
  {
    id: 'KYC-24021',
    company: 'Nova Commerce Asia Limited',
    contact: 'Emily Wong',
    email: 'emily@novacommerce.com',
    type: 'E-commerce',
    risk: 'Low',
    classification: 'Standard Commercial',
    status: 'Reviewing',
    progress: 78,
    owner: 'Compliance Team B',
    lastUpdate: '2026-05-14',
    retentionUntil: '2031-05-14',
    notes: ['Payment flow description is complete.', 'Awaiting final director proof of address.'],
    documents: [
      { name: 'Company Registry Extract', status: 'Approved', retention: '2031-05-14', supplement: 'No supplement required.', rejection: '' },
      { name: 'Director Proof of Address', status: 'Supplement Required', retention: '2031-05-14', supplement: 'Upload document issued within the last 3 months.', rejection: '' },
      { name: 'Marketplace Store Evidence', status: 'Approved', retention: '2031-05-14', supplement: 'No supplement required.', rejection: '' },
      { name: 'Expected Transaction Flow', status: 'Reviewing', retention: '2031-05-14', supplement: 'Compliance is checking declared counterparties.', rejection: '' }
    ]
  },
  {
    id: 'KYC-24029',
    company: 'Atlas Digital Services Ltd',
    contact: 'Michael Lee',
    email: 'michael@atlasdigital.io',
    type: 'Digital Service',
    risk: 'High',
    classification: 'Enhanced Due Diligence',
    status: 'Escalated',
    progress: 44,
    owner: 'MLRO Review',
    lastUpdate: '2026-05-13',
    retentionUntil: '2031-05-13',
    notes: ['EDD required due to complex ownership structure.', 'Request management approval before activation.'],
    documents: [
      { name: 'Corporate Structure Chart', status: 'Supplement Required', retention: '2031-05-13', supplement: 'Include all intermediate holding companies and UBO nationality.', rejection: '' },
      { name: 'Service Agreement Sample', status: 'Reviewing', retention: '2031-05-13', supplement: 'Clarify whether services are delivered by subcontractors.', rejection: '' },
      { name: 'Source of Wealth Statement', status: 'Rejected', retention: '2031-05-13', supplement: 'Provide signed statement and supporting evidence.', rejection: 'Unsigned document and no independent supporting record.' }
    ]
  },
  {
    id: 'KYC-24035',
    company: 'Pacific Trading Group HK',
    contact: 'David Chen',
    email: 'david@pacifictrading.hk',
    type: 'Trading',
    risk: 'Medium',
    classification: 'Standard Commercial',
    status: 'Approved',
    progress: 100,
    owner: 'Compliance Team A',
    lastUpdate: '2026-05-10',
    retentionUntil: '2031-05-10',
    notes: ['All documents verified.', 'Account activated successfully.'],
    documents: [
      { name: 'Certificate of Incorporation', status: 'Approved', retention: '2031-05-10', supplement: 'No supplement required.', rejection: '' },
      { name: 'Business Registration', status: 'Approved', retention: '2031-05-10', supplement: 'No supplement required.', rejection: '' },
      { name: 'Director ID', status: 'Approved', retention: '2031-05-10', supplement: 'No supplement required.', rejection: '' },
      { name: 'UBO Chart', status: 'Approved', retention: '2031-05-10', supplement: 'No supplement required.', rejection: '' }
    ]
  },
  {
    id: 'KYC-24038',
    company: 'Web3 Innovations Co',
    contact: 'Sarah Liu',
    email: 'sarah@web3innovations.io',
    type: 'Web3',
    risk: 'High',
    classification: 'Web3 Review',
    status: 'Reviewing',
    progress: 35,
    owner: 'MLRO Review',
    lastUpdate: '2026-05-12',
    retentionUntil: '2031-05-12',
    notes: ['Complex tokenomics structure.', 'Additional blockchain analysis required.'],
    documents: [
      { name: 'Corporate Structure', status: 'Reviewing', retention: '2031-05-12', supplement: 'Clarify entity relationships.', rejection: '' },
      { name: 'Token Economics', status: 'Supplement Required', retention: '2031-05-12', supplement: 'Provide detailed token distribution and utility documentation.', rejection: '' },
      { name: 'Smart Contract Audit', status: 'Reviewing', retention: '2031-05-12', supplement: 'Awaiting third-party audit report.', rejection: '' }
    ]
  }
];

let state = {
  isLoggedIn: false,
  currentUser: null,
  filter: 'All',
  selectedClientId: null,
  clients: [...mockClients]
};

let theme = localStorage.getItem('7gg-admin-theme') || 'dark';

function init() {
  const savedSession = localStorage.getItem('7gg-admin-session');
  if (savedSession) {
    state.isLoggedIn = true;
    state.currentUser = JSON.parse(savedSession);
  }
  applyTheme();
  render();
}

function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('7gg-admin-theme', theme);
  applyTheme();
  render();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
}

function login(email, password) {
  if (email === 'admin@7ggpay.com' && password === 'admin123') {
    state.isLoggedIn = true;
    state.currentUser = { email, role: 'Administrator' };
    localStorage.setItem('7gg-admin-session', JSON.stringify(state.currentUser));
    render();
    return true;
  }
  return false;
}

function logout() {
  state.isLoggedIn = false;
  state.currentUser = null;
  localStorage.removeItem('7gg-admin-session');
  render();
}

function setFilter(filter) {
  state.filter = filter;
  state.selectedClientId = null;
  render();
}

function selectClient(id) {
  state.selectedClientId = id;
  render();
}

function getFilteredClients() {
  if (state.filter === 'All') return state.clients;
  if (state.filter === 'High') return state.clients.filter(c => c.risk === 'High');
  return state.clients.filter(c => c.status === state.filter);
}

function getSelectedClient() {
  if (!state.selectedClientId) return getFilteredClients()[0];
  return state.clients.find(c => c.id === state.selectedClientId) || getFilteredClients()[0];
}

function updateClientStatus(clientId, newStatus) {
  const client = state.clients.find(c => c.id === clientId);
  if (client) {
    client.status = newStatus;
    client.lastUpdate = new Date().toISOString().split('T')[0];
    render();
  }
}

function updateClientClassification(clientId, newClassification) {
  const client = state.clients.find(c => c.id === clientId);
  if (client) {
    client.classification = newClassification;
    render();
  }
}

function getStatusLabel(status) {
  const labels = {
    'Approved': '已通過',
    'Reviewing': '審查中',
    'Supplement Required': '需補件',
    'Rejected': '不通過',
    'Escalated': '升級審查'
  };
  return labels[status] || status;
}

function getRiskLabel(risk) {
  const labels = { 'Low': '低風險', 'Medium': '中風險', 'High': '高風險' };
  return labels[risk] || risk;
}

function getStatusClass(status) {
  return 'status-' + status.toLowerCase().replace(/ /g, '-');
}

function getRiskClass(risk) {
  return 'risk-' + risk.toLowerCase();
}

function render() {
  const app = document.getElementById('app');
  if (!state.isLoggedIn) {
    app.innerHTML = renderLogin();
  } else {
    app.innerHTML = renderDashboard();
  }
  attachEventListeners();
}

function renderLogin() {
  return `
    <div class="login-overlay">
      <div class="login-box">
        <div class="brand-mark" style="margin: 0 auto 20px;">7GG</div>
        <h1>管理後台登入</h1>
        <p>請輸入管理員帳戶資料</p>
        <form class="login-form" onsubmit="handleLogin(event)">
          <input type="email" placeholder="Email" value="admin@7ggpay.com" required>
          <input type="password" placeholder="密碼" value="admin123" required>
          <button type="submit">登入</button>
        </form>
      </div>
    </div>
  `;
}

function renderDashboard() {
  const filtered = getFilteredClients();
  const selected = getSelectedClient();
  const totalClients = state.clients.length;
  const needSupplement = state.clients.filter(c => c.status === 'Supplement Required').length;
  const escalated = state.clients.filter(c => c.status === 'Escalated').length;
  const totalDocuments = state.clients.reduce((sum, c) => sum + c.documents.length, 0);
  const approvedDocs = selected ? selected.documents.filter(d => d.status === 'Approved').length : 0;
  const supplementDocs = selected ? selected.documents.filter(d => d.status === 'Supplement Required' || d.status === 'Rejected').length : 0;

  return `
    <header class="header">
      <div class="brand">
        <div class="brand-mark">7GG</div>
        <div class="brand-text">
          <strong>管理後台</strong>
          <span>KYC Management System</span>
        </div>
      </div>
      <div class="header-controls">
        <button class="action-btn theme-toggle" onclick="toggleTheme()" title="切換主題">
          ${theme === 'dark' 
            ? '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>'
            : '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>'
          }
        </button>
        <span class="login-info">${state.currentUser.email}</span>
        <button class="action-btn" onclick="logout()">登出</button>
      </div>
    </header>

    <div class="main-container">
      <aside class="sidebar">
        <div class="toolbar">
          ${['All', 'Reviewing', 'Supplement Required', 'Escalated', 'High'].map(f => `
            <button class="filter-btn ${state.filter === f ? 'active' : ''}" onclick="setFilter('${f}')">
              ${f === 'All' ? '全部' : f === 'High' ? '高風險' : getStatusLabel(f)}
            </button>
          `).join('')}
        </div>
        <div class="client-list">
          ${filtered.map(client => `
            <button class="client-item ${selected && selected.id === client.id ? 'selected' : ''}" onclick="selectClient('${client.id}')">
              <strong>${client.company}</strong>
              <span>${client.id} · ${client.type}</span>
              <span class="status-pill ${getStatusClass(client.status)}">${getStatusLabel(client.status)}</span>
            </button>
          `).join('')}
        </div>
      </aside>

      <main class="content-area">
        ${selected ? renderClientDetail(selected, approvedDocs, supplementDocs) : '<div class="empty-state">請選擇一個客戶</div>'}
      </main>
    </div>
  `;
}

function renderClientDetail(client, approvedDocs, supplementDocs) {
  return `
    <div class="metrics">
      <div class="metric-card">
        <span>總客戶</span>
        <strong>${state.clients.length}</strong>
      </div>
      <div class="metric-card">
        <span>需補件</span>
        <strong>${state.clients.filter(c => c.status === 'Supplement Required').length}</strong>
      </div>
      <div class="metric-card">
        <span>升級審查</span>
        <strong>${state.clients.filter(c => c.status === 'Escalated').length}</strong>
      </div>
      <div class="metric-card">
        <span>公司可見記錄</span>
        <strong>${state.clients.reduce((sum, c) => sum + c.documents.length, 0)}</strong>
      </div>
    </div>

    <div class="detail-header">
      <div>
        <p style="font-size: 12px; color: var(--cyan); margin-bottom: 8px;">${client.id}</p>
        <h2>${client.company}</h2>
        <p>${client.contact} · ${client.email}</p>
      </div>
      <div class="detail-badges">
        <span class="status-pill ${getStatusClass(client.status)}">${getStatusLabel(client.status)}</span>
        <span class="status-pill ${getRiskClass(client.risk)}">${getRiskLabel(client.risk)}</span>
      </div>
    </div>

    <div class="controls">
      <div class="control-group">
        <label>客戶分類</label>
        <select onchange="updateClientClassification('${client.id}', this.value)">
          ${['Priority Trading Client', 'Standard Commercial', 'Enhanced Due Diligence', 'Web3 Review', 'Family Office'].map(opt => `
            <option value="${opt}" ${client.classification === opt ? 'selected' : ''}>${opt}</option>
          `).join('')}
        </select>
      </div>
      <div class="control-group">
        <label>案件狀態</label>
        <select onchange="updateClientStatus('${client.id}', this.value)">
          ${['Reviewing', 'Supplement Required', 'Escalated', 'Approved'].map(opt => `
            <option value="${opt}" ${client.status === opt ? 'selected' : ''}>${getStatusLabel(opt)}</option>
          `).join('')}
        </select>
      </div>
      <div class="info-row">
        <span>負責團隊</span>
        <strong>${client.owner}</strong>
      </div>
      <div class="info-row">
        <span>保留至</span>
        <strong>${client.retentionUntil}</strong>
      </div>
    </div>

    <div class="review-summary">
      <div class="review-box">
        <span>審核進度</span>
        <strong>${client.progress}%</strong>
        <div class="progress-track"><i style="width: ${client.progress}%"></i></div>
      </div>
      <div class="review-box">
        <span>已通過文件</span>
        <strong>${approvedDocs}/${client.documents.length}</strong>
      </div>
      <div class="review-box">
        <span>需處理文件</span>
        <strong>${supplementDocs}</strong>
      </div>
    </div>

    <h3 style="margin-bottom: 16px; color: var(--muted);">文件審核</h3>
    <div class="document-board">
      ${client.documents.map(doc => `
        <article class="document-card">
          <div class="document-top">
            <strong>${doc.name}</strong>
            <span class="status-pill ${getStatusClass(doc.status)}">${getStatusLabel(doc.status)}</span>
          </div>
          <dl class="document-dl">
            <div>
              <dt>保留期限</dt>
              <dd>${doc.retention}</dd>
            </div>
            <div>
              <dt>需要補充</dt>
              <dd>${doc.supplement}</dd>
            </div>
            <div>
              <dt>不通過原因</dt>
              <dd>${doc.rejection || '沒有不通過原因'}</dd>
            </div>
          </dl>
        </article>
      `).join('')}
    </div>

    <div class="notes-section">
      <h3>全公司可見備註</h3>
      ${client.notes.map(note => `<p>• ${note}</p>`).join('')}
    </div>

    <div style="margin-top: 24px; display: flex; gap: 12px;">
      <button class="action-btn primary" onclick="alert('郵件通知功能 - 稍後接入 Firebase')">
        發送補件通知郵件
      </button>
      <button class="action-btn" onclick="alert('批准功能 - 稍後接入 Firebase')">
        批准客戶
      </button>
    </div>
  `;
}

function attachEventListeners() {
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.onsubmit = handleLogin;
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  const password = e.target.querySelector('input[type="password"]').value;
  
  if (login(email, password)) {
    console.log('Login successful');
  } else {
    alert('登入失敗，請檢查帳戶資料');
  }
}

init();