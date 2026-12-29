// A small panel with looks to choose from, for the owner: the shelf's address with ?try. It goes once he has picked.
if (/[?&]try\b/.test(location.search)) {
  const pick = { back: '4', neon: 'j' }, css = document.createElement('style'), box = document.createElement('div'); box.id = 'try';
  css.textContent = `#try { position: absolute; left: 12px; bottom: 12px; z-index: 4; background: var(--face); border: 3px solid; border-color: var(--lit) var(--dim) var(--dim) var(--lit); padding: 8px 10px; display: grid; grid-template-columns: auto repeat(3, 44px); gap: 6px; align-items: center; color: var(--ink); } #try button { min-width: 0; padding: 6px 0; text-align: center; } #try [aria-pressed=true] { background: var(--gold); color: #140e00; } #try span { padding-right: 6px; } #tip { visibility: hidden; }
    #brand .neon { inset: auto; left: -11.76%; top: -23.5%; width: 123.52%; max-width: none; } .night #brand .neon { filter: none; } .night #brand::before { opacity: .55; }
    @media (max-width: 700px), (max-height: 480px) { #try { padding: 5px 6px; gap: 3px; grid-template-columns: auto repeat(3, 34px); font-size: 15px; left: 6px; bottom: 6px; } #try button { font-size: 15px; padding: 4px 0; } }`;
  document.head.append(css);
  const rows = [['back', 'Backs and spines', '456'], ['neon', 'Night logo', 'jkl']], put = () => { shelf?.set({ trying: pick.back }); const n = document.querySelector('#brand .neon'); if (n) n.src = `try/neon-${pick.neon}.webp`; for (const b of box.querySelectorAll('button')) b.setAttribute('aria-pressed', pick[b.dataset.k] === b.dataset.v); };
  box.innerHTML = rows.map(([k, t, all]) => `<span>${t}</span>` + [...all].map(v => `<button data-k="${k}" data-v="${v}" aria-label="${t} ${v.toUpperCase()}">${v.toUpperCase()}</button>`).join('')).join('');
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pick[b.dataset.k] = b.dataset.v; if (b.dataset.k === 'neon') light(true); else { light(false); if (mode === 'shelf') { turned = true; draw(); } } put(); }); document.querySelector('main').append(box);
  const t = setInterval(() => { if (S && shelf) { clearInterval(t); turned = true; draw(); put(); } }, 60);
}
