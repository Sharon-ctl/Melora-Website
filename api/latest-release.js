const RELEASES_URL = 'https://api.github.com/repos/Sharon-ctl/Melora-Desk/releases/latest';
const RELEASE_DOWNLOAD_PREFIX = 'https://github.com/Sharon-ctl/Melora-Desk/releases/download/';

export default async function latestRelease(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await fetch(RELEASES_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Melora-Website',
      },
    });
    if (!response.ok) {
      throw new Error(`GitHub returned HTTP ${response.status}`);
    }

    const release = await response.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const installer = assets.find((asset) =>
      /^Melora-Setup-.+\.exe$/i.test(asset.name || '') &&
      (asset.browser_download_url || '').startsWith(RELEASE_DOWNLOAD_PREFIX)
    );
    const portable = assets.find((asset) =>
      asset.name === 'Melora.exe' &&
      (asset.browser_download_url || '').startsWith(RELEASE_DOWNLOAD_PREFIX)
    );

    if (!release.tag_name || !installer || !portable || !release.html_url) {
      throw new Error('The latest release is missing a Melora download');
    }

    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).json({
      version: release.tag_name,
      installer: installer.browser_download_url,
      portable: portable.browser_download_url,
      release: release.html_url,
    });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'The latest Melora release is temporarily unavailable' });
  }
}
