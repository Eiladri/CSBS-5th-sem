// GET /api/video?asset=<logical ID>. POST opens a five-minute session and DELETE closes it.
module.exports = require('./_lib/video.js')({cookie:'__Secure-m9video',path:'/api/video'});
