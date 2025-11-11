// layout.js
const LAYOUT_URL = '../Common/layout.html'; // Đổi nếu bạn đặt khác cấu trúc

function goHome() {
  // Cho logo
  window.location.href = '../Homepage/ck.html';
}
window.goHome = goHome;

async function loadLayout() {
  let header, footer; // 👈 khai báo trước để không bị lỗi ReferenceError

  try {
    const res = await fetch(LAYOUT_URL, { cache: 'no-cache' });
    const html = await res.text();

    const temp = document.createElement('div');
    temp.innerHTML = html;

    header = temp.querySelector('#header');
    footer = temp.querySelector('#footer');

    // 🧩 Log giúp kiểm tra
    console.log(
      'HEADER FOUND:', !!header,
      'DOM HAS #header before insert:', !!document.querySelector('#header')
    );

    // Chèn header nếu trang chưa có
    if (header && !document.querySelector('#header')) {
      document.body.insertAdjacentElement('afterbegin', header);
    }

    // Chèn footer nếu trang chưa có
    if (footer && !document.querySelector('#footer')) {
      document.body.insertAdjacentElement('beforeend', footer);
    }
  } catch (e) {
    console.error('Không thể tải header/footer', e);
  } finally {
    // Ẩn nút Đăng nhập nếu đã đăng nhập
    try {
      const Auth = window.AuthUtils;
      const user = Auth?.getCurrentUser?.();
      const loginLink = document.querySelector('[data-auth="login"]');
      if (user && loginLink) loginLink.style.display = 'none';
    } catch {}
  }
}

document.addEventListener('DOMContentLoaded', loadLayout);
