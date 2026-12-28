const repository = 'https://github.com/RaysConnect/rays-connect';
const latestReleaseUrl = 'https://api.github.com/repos/RaysConnect/rays-connect/releases/latest';
const installerLinks = [...document.querySelectorAll('[data-asset]')];

document.querySelector('#repository-link').href = repository;

async function checkLatestRelease() {
  const response = await fetch(latestReleaseUrl, {
    cache: 'no-cache',
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) return;

  const {tag_name: tag, assets} = await response.json();
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+$/.test(tag) || !Array.isArray(assets)) return;

  // The latest full release may predate a platform-specific update.
  const current = document.querySelector('#release-version').textContent.trim();
  const parts = value => value.slice(1).split('.').map(Number);
  const old = parts(current);
  const next = parts(tag);
  const changed = next.findIndex((value, i) => value !== old[i]);
  if (changed >= 0 && next[changed] < old[changed]) return;

  const assetUrl = name => {
    const expected = `${repository}/releases/download/${tag}/${name}`;
    return assets.some(asset => asset?.name === name && asset.browser_download_url === expected)
      ? expected
      : null;
  };

  for (const link of installerLinks) {
    const url = assetUrl(link.dataset.asset);
    if (!url) continue;
    link.href = url;
    link.querySelector('[data-installer-version]').textContent = ` (${tag})`;
  }

  const windows = installerLinks.filter(link => link.dataset.asset.includes('-windows-'));
  if (!windows.length || !windows.every(link => assetUrl(link.dataset.asset))) return;
  document.querySelector('#release-version').textContent = tag;
  document.querySelector('#release-notes').href = `${repository}/releases/tag/${tag}`;
  const checksums = assetUrl('SHA256SUMS.txt');
  if (checksums) document.querySelector('#checksums').href = checksums;
}

// The versioned HTML links still work when GitHub's API is unavailable.
void checkLatestRelease().catch(() => {});
