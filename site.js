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

  document.querySelector('#release-version').textContent = tag;
  document.querySelector('#release-notes').href = `${repository}/releases/tag/${tag}`;
  const checksums = assetUrl('SHA256SUMS.txt');
  if (checksums) document.querySelector('#checksums').href = checksums;
}

// The versioned HTML links still work when GitHub's API is unavailable.
void checkLatestRelease().catch(() => {});
