const header = document.querySelector('.header');
const menu = header.querySelector('.menu');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

header.classList.add('has-menu');
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
navigation.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// Each group shares a checksum file. Update its links and checksums together.
// The versioned HTML remains usable offline or when GitHub rate-limits the API.
function newer(tag, current) {
  const next = tag.slice(1).split('.').map(Number);
  const old = current.slice(1).split('.').map(Number);
  const changed = next.findIndex((value, i) => value !== old[i]);
  return changed >= 0 && next[changed] > old[changed];
}

async function checkRelease() {
  const repository = document.querySelector('#repository-link').href;
  const response = await fetch('https://api.github.com/repos/RaysConnect/rays-connect/releases/latest', {
    cache: 'no-cache',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return;
  const {tag_name: tag, assets} = await response.json();
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+$/.test(tag) || !Array.isArray(assets)) return;

  const download = repository + '/releases/download/' + tag + '/';
  const notes = repository + '/releases/tag/' + tag;
  const files = new Set(assets.filter(asset => asset?.browser_download_url === download + asset?.name)
    .map(asset => asset.name));
  if (!files.has('SHA256SUMS.txt')) return;

  function updateGroup(cards, checksums) {
    const versions = cards.map(card => card.querySelector('.version'));
    const installers = cards.flatMap(card => [...card.querySelectorAll('[data-asset]')]);
    if (!versions.every(link => newer(tag, link.textContent))) return;
    if (!installers.every(link => files.has(link.dataset.asset))) return;
    for (const link of installers) link.href = download + link.dataset.asset;
    for (const link of versions) {
      const platform = link.closest('article').querySelector('h3').textContent;
      link.href = notes;
      link.textContent = tag;
      link.setAttribute('aria-label', platform + ' ' + tag + ' release notes');
    }
    checksums.href = download + 'SHA256SUMS.txt';
    if (checksums.id === 'checksums') {
      checksums.textContent = tag + ' checksums';
      document.querySelector('#release-notes').href = notes;
    }
  }

  updateGroup([document.querySelector('#windows')], document.querySelector('[data-windows-hash]'));
  updateGroup([...document.querySelectorAll('.platform:not(#windows)')], document.querySelector('#checksums'));
}

if (location.protocol !== 'file:') checkRelease().catch(() => {});
