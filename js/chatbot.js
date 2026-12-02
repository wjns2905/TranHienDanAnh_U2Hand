/**
 * U2hand Chatbot Widget (U2Bot — powered by ChatGPT-style / generated mascot)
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
    'Đổi chai nhựa ở đâu?',
    'Điểm xanh dùng làm gì?',
    'Tìm đồ dưới 200k',
    'Quy tắc giao dịch an toàn'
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

    if (q.includes('chai') || q.includes('thùng') || q.includes('địa điểm')) {
      return 'U2hand có 3 thùng thu gom chai nhựa tại ULIS: (1) Sân nhà A1, (2) Cổng KTX Ngoại ngữ, (3) Khu tự học Thư viện. Mỗi chai nhựa sạch được cộng +2 Điểm xanh!';
    }
    if (q.includes('điểm xanh') || q.includes('voucher') || q.includes('đổi điểm')) {
      return `Bạn đang có ${state.greenPoints} Điểm xanh. Theo PA2, Điểm xanh KHÔNG giảm giá trực tiếp giao dịch để đảm bảo công bằng cho người bán, mà dùng để: Đẩy tin lên đầu (20đ), Mở huy hiệu Thành viên Xanh (35đ), Ưu tiên Shop 2hand (50đ) và đua Top 5 nhận quà canvas/bình nước!`;
    }
    if (q.includes('200k') || q.includes('rẻ') || q.includes('dưới')) {
      const cheap = state.products.filter((p) => p.price <= 200000).slice(0, 3);
      return `Gợi ý đồ giá mềm <= 200k đang sẵn có: ${cheap.map((p) => `${p.title} (${p.price === 0 ? '0đ' : (p.price / 1000) + 'k'})`).join(' • ')}. Bạn bấm bộ lọc Giá tối đa 200.000đ ở Chợ để xem hết nhé!`;
    }
    if (q.includes('an toàn') || q.includes('quy tắc') || q.includes('lừa đảo')) {
      return 'Quy tắc giao dịch an toàn U2hand: (1) Hai bên tự thỏa thuận giá trực tiếp; (2) Luôn hẹn gặp kiểm tra đồ tại nơi đông người như Sảnh A1, Cổng KTX hoặc Thư viện ULIS; (3) Không chuyển khoản đặt cọc trước khi xem hàng.';
    }
    if (q.includes('chuyển trọ') || q.includes('đổi đồ')) {
      onNavigate('swap');
      return 'Mình đã mở mục "Chuyển trọ & Đổi đồ" cho bạn! Bạn có thể đăng combo đồ sắp chuyển phòng và chọn món đồ muốn đổi 1-1 không cần tốn tiền.';
    }
    if (q.includes('đăng bán') || q.includes('bán đồ')) {
      onOpenSell();
      return 'Mình đã mở biểu mẫu Đăng bán cho bạn. Bạn có thể chọn dùng 20 Điểm xanh để đẩy tin lên đầu ngay khi đăng!';
    }
    return 'Mình là U2Bot — Trợ lý Xanh của U2hand. Bạn có thể hỏi mình về: 3 điểm thu gom chai nhựa tại ULIS, cách dùng Điểm xanh, gợi ý đồ dưới 200k, đổi đồ chuyển trọ hoặc quy tắc giao dịch an toàn!';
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
      appendMsg('Xin chào! Mình là U2Bot. Mình có thể giúp bạn săn đồ cũ ULIS, đổi đồ chuyển trọ hoặc tích Điểm xanh từ chai nhựa.', 'bot');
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
