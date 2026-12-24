const DEV_REPO_URL = 'https://github.com/Eiladri/CSBS-5th-sem';
const DEV_DEPLOY_URL = 'https://vercel.com/design-your-life1/csbs-5th-sem/deployments';
const GITHUB_ICON_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';
const VERCEL_ICON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L24 22H0L12 2z"/></svg>';
const CONNECTORS = [
  { label: 'Drive', name: 'Google Drive', url: 'https://drive.google.com/drive/u/0/my-drive', logo: 'assets/google-drive.png' },
  { label: 'ChatGPT', name: 'ChatGPT', url: 'https://chatgpt.com/', logo: 'assets/chatgpt.png' },
  { label: 'Claude', name: 'Claude', url: 'https://claude.ai/', logo: 'assets/claude.png' },
  { label: 'Sigma 12', name: 'Sigma 12.0', url: 'https://www.apnacollege.in/start', logo: 'assets/sigma.png' },
  { label: 'YouTube', name: 'YouTube', url: 'https://www.youtube.com/', logo: 'assets/youtube.png' },
  { label: 'GitHub', name: 'Open GitHub repository', url: DEV_REPO_URL, svg: GITHUB_ICON_SVG },
  { label: 'Vercel', name: 'View Vercel deployments', url: DEV_DEPLOY_URL, svg: VERCEL_ICON_SVG }
];
function renderTools() {
  const box = $('#tools');
  if (!box) return;
  box.innerHTML = !account.isOwner
    ? ''
    : `<div class="connector-dock" role="group" aria-label="External applications">${CONNECTORS.map(c => `<a class="connector-tile" href="${c.url}" target="_blank" rel="noopener noreferrer" title="${esc(c.name)}" aria-label="${esc(c.name)} (opens in a new tab)"><span class="connector-icon">${c.svg ? c.svg : `<img src="${c.logo}" alt="" width="21" height="21" decoding="async">`}</span><span class="connector-label">${esc(c.label)}</span></a>`).join('')}</div><button class="backup-btn" data-a="backup">↓ Backup</button>`;
}
