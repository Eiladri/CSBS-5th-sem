// Legacy compatibility wrapper: delegates /api/cn requests to /api/video for asset "cn-full".
'use strict';

const { handleVideoRequest } = require('./video.js');

module.exports = async function handler(req, res) {
  return handleVideoRequest(req, res, {
    forcedAssetId: 'cn-full',
    cookieName: '__Secure-m9cn',
    cookieScope: 'Path=/api/cn; HttpOnly; Secure; SameSite=Strict'
  });
};
