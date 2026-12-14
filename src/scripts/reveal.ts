// 卡片滚动到视野里时淡入上移（样式在 global.css 的 [data-reveal]）
// 每次切换页面后都重新绑定一次
let observer: IntersectionObserver | undefined;

function initReveal() {
  observer?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );

  items.forEach((item) => observer?.observe(item));
}

document.addEventListener('astro:page-load', initReveal);
