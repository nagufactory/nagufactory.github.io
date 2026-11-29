const platformNav = document.querySelector('[data-platform-nav]');
const platforms = Array.from(platformNav.querySelectorAll('a'), (tab) => ({
  tab,
  panel: document.getElementById(tab.hash.slice(1)),
}));

function selectPlatform(selected) {
  for (const platform of platforms) {
    const isSelected = platform === selected;
    platform.tab.setAttribute('aria-selected', String(isSelected));
    platform.tab.tabIndex = isSelected ? 0 : -1;
    platform.panel.hidden = !isSelected;
  }
}

function platformFromLocation() {
  return platforms.find(({ tab }) => tab.hash === location.hash);
}

function activatePlatform(platform) {
  selectPlatform(platform);
  history.replaceState(null, '', platform.tab.hash);
}

platformNav.setAttribute('role', 'tablist');
for (const platform of platforms) {
  const { tab, panel } = platform;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;

  tab.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    activatePlatform(platform);
  });
}

platformNav.addEventListener('keydown', (event) => {
  const index = platforms.findIndex(({ tab }) => tab === event.target);
  if (index === -1) return;

  let nextIndex;
  switch (event.key) {
    case 'ArrowLeft': nextIndex = (index - 1 + platforms.length) % platforms.length; break;
    case 'ArrowRight': nextIndex = (index + 1) % platforms.length; break;
    case 'Home': nextIndex = 0; break;
    case 'End': nextIndex = platforms.length - 1; break;
    case ' ': nextIndex = index; break;
    default: return;
  }

  event.preventDefault();
  const next = platforms[nextIndex];
  activatePlatform(next);
  next.tab.focus();
});

window.addEventListener('hashchange', () => {
  const platform = platformFromLocation();
  if (platform) selectPlatform(platform);
});

selectPlatform(platformFromLocation() ?? platforms[0]);
