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

// A release may cover only some platforms. Keep each complete set of
// installers together and link to the checksums for the version shown.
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

  let updated = false;
  const platforms = document.querySelectorAll('.platform');
  for (const card of platforms) {
    const version = card.querySelector('.version');
    const installers = [...card.querySelectorAll('[data-asset]')];
    if (!newer(tag, version.textContent)) continue;
    if (!installers.length || !installers.every(link => files.has(link.dataset.asset))) continue;
    for (const link of installers) link.href = download + link.dataset.asset;
    version.href = notes;
    version.textContent = tag;
    version.setAttribute('aria-label', card.querySelector('h3').textContent + ' ' + tag + ' release notes');
    updated = true;
  }
  if (!updated) return;

  const releaseNotes = document.querySelector('#release-notes');
  if (newer(tag, releaseNotes.href.split('/').pop())) releaseNotes.href = notes;
  const groups = new Map();
  for (const card of platforms) {
    const version = card.querySelector('.version').textContent;
    if (!groups.has(version)) groups.set(version, []);
    groups.get(version).push(card.querySelector('h3').textContent);
  }
  const integrity = document.querySelector('.integrity');
  for (const link of integrity.querySelectorAll('a')) link.remove();
  for (const [version, names] of groups) {
    const link = document.createElement('a');
    link.href = repository + '/releases/download/' + version + '/SHA256SUMS.txt';
    const label = names.length === 2 ? names.join(' and ') : names.join(', ');
    link.textContent = label + ' · ' + version + ' checksums';
    if (version === tag) link.id = 'checksums';
    if (names.includes('Windows')) link.dataset.windowsHash = '';
    integrity.append(link);
  }
}

if (location.protocol !== 'file:') checkRelease().catch(() => {});
