/**
 * U2hand Chatbot Widget (U2Bot)
 */

export function initChatbot({ getState, onNavigate, onOpenSell }) {
  const launcher = document.getElementById('chatbot-launcher');
  const panel = document.getElementById('chatbot-panel');
  const closeBtn = document.getElementById('chatbot-close');
  const form = document.getElementById('chatbot-form');
  const input = document.getElementById('chatbot-input');
  const messagesEl = document.getElementById('chatbot-messages');
  const chipsEl = document.getElementById('chatbot-chips');

  const quickPrompts = [
    'Thu gom UGREEN ở đâu?',
    'Điểm xanh dùng làm gì?',
    'Tìm đồ dưới 100k',
    'Liên hệ Nhóm 15 ULIS'
  ];

  function appendMsg(text, who = 'bot') {
    const div = document.createElement('div');
    div.className = `chat-msg ${who}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function replyTo(query) {
    const q = query.toLowerCase();
    const state = getState();

    if (q.includes('chai') || q.includes('ugreen') || q.includes('thu gom') || q.includes('ở đâu')) {
      return 'UGREEN tiếp nhận chai nhựa, chai thủy tinh & lọ đựng vào Thứ 6 hàng tuần (08:00–17:00) tại 3 trạm có mái che ở ULIS (Sảnh A1, Cổng KTX, Khu tự học Thư viện) và ngày hội Thứ Tư Xanh!';
    }
    if (q.includes('điểm') || q.includes('voucher') || q.includes('ưu đãi')) {
      return `Bạn đang có ${state.greenPoints} Điểm xanh. Điểm UGREEN dùng để Đẩy tin (20đ), Mở huy hiệu Thành viên Xanh (35đ), Voucher giảm giá mua sắm (-15k) hoặc đổi quà túi canvas/bình nước!`;
    }
    if (q.includes('100k') || q.includes('200k') || q.includes('rẻ') || q.includes('dưới')) {
      const cheap = state.products.filter((p) => p.price <= 100000).slice(0, 3);
      return `Gợi ý đồ <= 100k tại ULIS: ${cheap.map((p) => `${p.title} (${p.price === 0 ? '0đ' : (p.price / 1000) + 'k'})`).join(' • ')}. Bạn vào Marketplace tích chọn "Dưới 100.000đ" nhé!`;
    }
    if (q.includes('liên hệ') || q.includes('nhóm') || q.includes('hotline') || q.includes('sđt')) {
      return 'Liên hệ U2HAND (Nhóm 15 ULIS): SĐT 0971 208 207 (Trần Hiền Đan Anh - Trưởng nhóm), Email: trandananh9@gmail.com, Facebook: U2hand for Ulisers, TikTok: @u2hand.ulis.';
    }
    if (q.includes('sự kiện') || q.includes('hoạt động') || q.includes('cộng đồng')) {
      onNavigate('community');
      return 'Mình đã mở mục Hoạt động cộng đồng! U2HAND có Thứ Tư Xanh, Exchange Fair (Sảnh B2), ULIS Book Pass Week và Đổi đồ cũ lấy cây xanh cùng CLB Ngoại ngữ Xanh.';
    }
    if (q.includes('đăng bán') || q.includes('bán đồ')) {
      onOpenSell();
      return 'Mình đã mở biểu mẫu Đăng bán trên U2HAND Marketplace cho bạn!';
    }
    return 'Mình là U2Bot — Trợ lý Xanh của U2HAND. Bạn có thể hỏi về lịch thu gom UGREEN Thứ 6, đồ dưới 100k, sự kiện cộng đồng ULIS hoặc thông tin liên hệ Nhóm 15!';
  }

  function handleSend(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMsg(clean, 'user');
    setTimeout(() => {
      appendMsg(replyTo(clean), 'bot');
    }, 180);
  }

  chipsEl.innerHTML = quickPrompts
    .map((p) => `<button type="button" class="chat-chip">${p}</button>`)
    .join('');

  chipsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chat-chip');
    if (!btn) return;
    handleSend(btn.textContent);
  });

  launcher.addEventListener('click', () => {
    const open = panel.classList.toggle('is-open');
    launcher.setAttribute('aria-expanded', String(open));
    if (open && messagesEl.children.length === 0) {
      appendMsg('Xin chào! Mình là U2Bot. Bạn muốn tìm giáo trình/đồ cũ ULIS, xem video giới thiệu hay tham gia UGREEN Thứ 6?', 'bot');
    }
    if (open) input.focus();
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('is-open');
    launcher.setAttribute('aria-expanded', 'false');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSend(input.value);
    input.value = '';
  });
}
