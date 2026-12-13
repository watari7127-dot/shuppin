// 入力欄に「×」をつけて、1回で消せるようにする（音声の聞き間違いをすぐ消すため）。iPhoneの出品入力・Macの入力画面で共通
(() => {
  const st = document.createElement('style');
  st.textContent = `.cx{position:absolute;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:13px;border:0;background:#c9ced6;color:#fff;font-size:16px;font-weight:bold;line-height:26px;padding:0;margin:0;cursor:pointer;display:none;z-index:3;text-align:center}
.cx.ta{top:8px;transform:none}.cx:active{background:#9aa3ad}`;
  document.head.appendChild(st);
  const SEL = 'form input:not([type]),form input[type=text],form input[type=number],form input[type=tel],form textarea';
  const all = [];
  document.querySelectorAll(SEL).forEach(el => {
    if (el.dataset.nocx !== undefined || el.classList.contains('hidden')) return;
    const combo = el.parentElement.classList.contains('combo') ? el.parentElement : null;
    let box = combo;
    if (!box) { box = document.createElement('span'); box.style.cssText = 'position:relative;display:block'; el.parentNode.insertBefore(box, el); box.appendChild(el); }
    const x = document.createElement('button'); x.type = 'button'; x.className = 'cx' + (el.tagName === 'TEXTAREA' ? ' ta' : ''); x.textContent = '×'; x.tabIndex = -1;
    x.setAttribute('aria-label', '消す');
    const cb = combo && combo.querySelector('.combo-btn');
    x.style.right = ((cb ? cb.offsetWidth || 32 : 0) + 6) + 'px';
    el.style.paddingRight = ((cb ? cb.offsetWidth || 32 : 0) + 38) + 'px';
    box.appendChild(x);
    const show = () => { x.style.display = el.value && !el.readOnly && !el.disabled ? 'block' : 'none'; };
    x.addEventListener('pointerdown', e => e.preventDefault());   // 入力中の欄からフォーカスを外さない
    x.addEventListener('click', () => { el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); show(); el.focus(); });
    el.addEventListener('input', show); show(); all.push(show);
  });
  setInterval(() => all.forEach(f => f()), 600);   // 音声やプログラムで入った値にも × を出す
})();
