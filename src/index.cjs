'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchYoutube: { path: "/rest/youtube_search", method: "POST" },
	getYoutubeChannel: { path: "/rest/youtube_channel", method: "POST" },
	getYoutubeVideo: { path: "/rest/youtube_metadata", method: "POST" },
	getYoutubeComments: { path: "/rest/youtube_comments", method: "POST" },
	getYoutubeSubtitle: { path: "/rest/youtube_subtitle", method: "POST" },
	getYoutubeThumbnail: { path: "/rest/youtube_thumbnail", method: "POST" },
};

/** 유튜브 검색 */
function searchYoutube(input, options) {
	return request(OPS.searchYoutube, input, options);
}

/** 유튜브 채널 조회 */
function getYoutubeChannel(input, options) {
	return request(OPS.getYoutubeChannel, input, options);
}

/** 유튜브 영상 정보 조회 */
function getYoutubeVideo(input, options) {
	return request(OPS.getYoutubeVideo, input, options);
}

/** 유튜브 댓글 조회 */
function getYoutubeComments(input, options) {
	return request(OPS.getYoutubeComments, input, options);
}

/** 유튜브 자막 다운로드 */
function getYoutubeSubtitle(input, options) {
	return request(OPS.getYoutubeSubtitle, input, options);
}

/** 유튜브 썸네일 다운로드 */
function getYoutubeThumbnail(input, options) {
	return request(OPS.getYoutubeThumbnail, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchYoutube: bind(searchYoutube),
		getYoutubeChannel: bind(getYoutubeChannel),
		getYoutubeVideo: bind(getYoutubeVideo),
		getYoutubeComments: bind(getYoutubeComments),
		getYoutubeSubtitle: bind(getYoutubeSubtitle),
		getYoutubeThumbnail: bind(getYoutubeThumbnail),
	};
}

module.exports = searchYoutube;
module.exports.default = searchYoutube;
Object.assign(module.exports, { searchYoutube, getYoutubeChannel, getYoutubeVideo, getYoutubeComments, getYoutubeSubtitle, getYoutubeThumbnail, createClient, ApickError });
