const CONNECTORS = [
  { label: 'Drive', name: 'Google Drive', url: 'https://drive.google.com/drive/u/0/my-drive', logo: 'assets/google-drive.png' },
  { label: 'ChatGPT', name: 'ChatGPT', url: 'https://chatgpt.com/', logo: 'assets/chatgpt.png' },
  { label: 'Claude', name: 'Claude', url: 'https://claude.ai/', logo: 'assets/claude.png' },
  { label: 'Sigma 12', name: 'Sigma 12.0', url: 'https://www.apnacollege.in/start', logo: 'assets/sigma.png' },
  { label: 'YouTube', name: 'YouTube', url: 'https://www.youtube.com/', logo: 'assets/youtube.png' }
];
function renderTools() {
  const box = $('#tools');
  if (!box) return;
  box.innerHTML = !account.isOwner
    ? ''
    : `<div class="connector-dock" role="group" aria-label="External applications">${CONNECTORS.map(c => `<a class="connector-tile" href="${c.url}" target="_blank" rel="noopener noreferrer" title="${esc(c.name)}" aria-label="Open ${esc(c.name)} in a new tab"><span class="connector-icon"><img src="${c.logo}" alt="" width="21" height="21" decoding="async"></span><span>${esc(c.label)}</span></a>`).join('')}</div><button class="backup-btn" data-a="backup">↓ Backup</button>`;
}
