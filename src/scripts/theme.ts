// 深色模式开关：点按钮切换，并记住你的选择
// 页面刚打开时的深浅色由 BaseLayout.astro 里的内联脚本决定（这样不会闪白屏）
const root = document.documentElement;

function readSaved(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null; // 隐私模式下可能读不了，就当没选过
  }
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element) || !target.closest('[data-theme-toggle]')) return;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // 存不了也没关系，只是下次打开不会记住
  }
});

// 没手动选过的话，跟着系统的深浅色走
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!readSaved()) root.dataset.theme = event.matches ? 'dark' : 'light';
});
