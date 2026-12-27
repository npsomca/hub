// Danh sách 6 phân hệ trong hệ sinh thái FinanceSmart
const ALL_MODULES = [
  {
    code: 'arsmart',
    name: 'ARSmart',
    icon: '📈',
    color: '#0284C7',
    desc: 'Quản lý công nợ phải thu, aging report & nhắc nợ tự động.',
    tags: ['Aging Report', 'SMS/Email nhắc nợ', 'Đối chiếu công nợ']
  },
  {
    code: 'apsmart',
    name: 'APSmart',
    icon: '🧾',
    color: '#0D9488',
    desc: 'Quản lý công nợ phải trả & trích xuất hóa đơn PDF thông minh.',
    tags: ['Hóa đơn đầu vào', 'Phê duyệt chi', 'Aging Report']
  },
  {
    code: 'customersmart',
    name: 'CustomerSmart',
    icon: '🛡️',
    color: '#4F46E5',
    desc: 'Chấm điểm rủi ro tín dụng & lưu trữ hồ sơ pháp lý khách hàng.',
    tags: ['Điểm tín dụng', 'Tra cứu pháp lý', 'Cảnh báo rủi ro']
  },
  {
    code: 'inventorysmart',
    name: 'InventorySmart',
    icon: '📦',
    color: '#D97706',
    desc: 'Theo dõi tồn kho & quản lý hàng cận date / chương trình xả kho.',
    tags: ['Tồn kho tối ưu', 'Cảnh báo cận date', 'Xả kho']
  },
  {
    code: 'rebatesmart',
    name: 'RebateSmart',
    icon: '🎯',
    color: '#7C3AED',
    desc: 'Quyết toán chiết khấu, thưởng doanh số & theo dõi audit log.',
    tags: ['Chiết khấu thương mại', 'Thưởng doanh số', 'Audit log']
  },
  {
    code: 'legalsmart',
    name: 'LegalSmart',
    icon: '⚖️',
    color: '#DC2626',
    desc: 'Theo dõi hồ sơ khởi kiện, sơ thẩm, phúc thẩm & thi hành án.',
    tags: ['Tiến độ vụ kiện', 'Lưu trữ hồ sơ', 'Cảnh báo thời hạn']
  }
];

const loginScreen = document.getElementById('login-screen');
const hubScreen = document.getElementById('hub-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');

// Kiểm tra phiên đăng nhập khi load trang
async function initApp() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session?.user) {
    await loadHubData(session.user);
  } else {
    showLogin();
  }
}

function showLogin() {
  hubScreen.classList.add('hidden');
  loginScreen.classList.remove('hidden');
}

function showHub() {
  loginScreen.classList.add('hidden');
  hubScreen.classList.remove('hidden');
}

// Xử lý đăng nhập
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.classList.add('hidden');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const btn = document.getElementById('btn-login');
  btn.textContent = 'Đang đăng nhập...';
  btn.disabled = true;

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

  btn.textContent = 'Đăng nhập';
  btn.disabled = false;

  if (error) {
    loginError.textContent = 'Email hoặc mật khẩu chưa đúng. Vui lòng thử lại.';
    loginError.classList.remove('hidden');
    return;
  }

  await loadHubData(data.user);
});

// Đăng xuất
document.getElementById('btn-logout').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  showLogin();
});

// Lấy thông tin công ty & danh sách phân hệ đã mua từ Supabase
async function loadHubData(user) {
  showHub();

  let companyName = 'FinanceSmart';
  let companyCode = 'FS-DEMO';
  let enabledModules = ['arsmart']; // mặc định nếu chưa cấu hình

  try {
    const { data: profile } = await supabaseClient
      .from('profiles')
      .select('company_id, full_name')
      .eq('id', user.id)
      .single();

    if (profile?.company_id) {
      const { data: company } = await supabaseClient
        .from('companies')
        .select('name, code, enabled_modules')
        .eq('id', profile.company_id)
        .single();

      if (company) {
        companyName = company.name || companyName;
        companyCode = company.code || `FS-${profile.company_id.slice(0, 4).toUpperCase()}`;
        if (Array.isArray(company.enabled_modules)) {
          enabledModules = company.enabled_modules;
        }
      }
    }
  } catch (err) {
    console.warn('Không tải được thông tin công ty:', err);
  }

  // Cập nhật header & banner
  document.getElementById('header-company-name').textContent = companyName;
  document.getElementById('banner-company-name').textContent = companyName;
  document.getElementById('header-user-email').textContent = user.email;
  document.getElementById('company-code').textContent = companyCode;
  document.getElementById('user-avatar').textContent = companyName.slice(0, 2).toUpperCase();

  // Cập nhật thanh tiến độ số phân hệ đang mở
  const activeCount = ALL_MODULES.filter(m => enabledModules.includes(m.code)).length;
  const pct = Math.round((activeCount / ALL_MODULES.length) * 100);
  document.getElementById('active-count').textContent = activeCount;
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('progress-pct').textContent = `${pct}%`;
  document.getElementById('company-plan').textContent =
    activeCount === 6 ? 'Full Suite' : activeCount >= 3 ? 'Growth' : 'Core';

  renderModules(enabledModules);
}

// Render 6 thẻ phân hệ (Sáng / Mờ)
function renderModules(enabledModules) {
  const grid = document.getElementById('modules-grid');
  grid.innerHTML = ALL_MODULES.map(mod => {
    const isUnlocked = enabledModules.includes(mod.code);
    const url = MODULE_URLS[mod.code] || '#';
    const cardStyle = isUnlocked ? `border-color: ${mod.color}55;` : '';
    const iconBg = isUnlocked ? mod.color : '#CBD5E1';
    const btnStyle = isUnlocked ? `background: ${mod.color};` : '';

    return `
      <article class="module-card ${isUnlocked ? 'unlocked' : 'locked'}" style="${cardStyle}"
        onclick="${isUnlocked ? `window.location.href='${url}'` : `openUpgradeModal('${mod.name}')`}">
        <div>
          <div class="card-header">
            <div class="module-icon" style="background: ${iconBg};">${mod.icon}</div>
            <div class="card-title-wrap">
              <h3>${mod.name}</h3>
              <span class="status-badge ${isUnlocked ? 'badge-active' : 'badge-locked'}">
                ${isUnlocked ? '● Đang sử dụng' : '🔒 Chưa kích hoạt'}
              </span>
            </div>
          </div>
          <p class="card-desc">${mod.desc}</p>
          <div class="card-tags">
            ${mod.tags.map(t => `<span>• ${t}</span>`).join('')}
          </div>
        </div>
        <button class="card-btn ${isUnlocked ? 'active-btn' : 'locked-btn'}" style="${btnStyle}">
          ${isUnlocked ? 'VÀO PHÂN HỆ →' : 'Khám phá & Nâng cấp →'}
        </button>
      </article>
    `;
  }).join('');
}

// Modal liên hệ nâng cấp
function openUpgradeModal(moduleName) {
  document.getElementById('modal-module-name').textContent = `Kích hoạt ${moduleName}`;
  document.getElementById('upgrade-modal').classList.remove('hidden');
}

function closeUpgradeModal() {
  document.getElementById('upgrade-modal').classList.add('hidden');
}

document.getElementById('upgrade-modal').addEventListener('click', (e) => {
  if (e.target.id === 'upgrade-modal') closeUpgradeModal();
});

initApp();
