export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchYoutubeInput {
	/** 검색어입니다. 앞뒤 공백을 지운 뒤 1~200자여야 하며 줄바꿈 같은 제어 문자는 쓸 수 없습니다. 예: `파이썬 기초 강좌` */
	query?: string;
	/** 받을 결과 수입니다. 1~50 사이 정수이며 기본 10입니다. 범위를 벗어나면 입력 오류입니다. */
	count?: number;
	/** 정렬입니다. 기본 `relevance`입니다. 아래 sort 허용값 표의 값을 씁니다(대소문자 무관). */
	sort?: string;
	/** 결과 종류입니다. 기본 `any`입니다. 아래 type 허용값 표의 값을 씁니다. */
	type?: string;
	/** 업로드 시기입니다. 기본 `any`입니다. 아래 upload_date 허용값 표의 값을 씁니다. */
	upload_date?: string;
	/** 영상 길이입니다. 기본 `any`입니다. 아래 duration 허용값 표의 값을 씁니다. */
	duration?: string;
}
/** 유튜브 검색 */
export function searchYoutube(input: SearchYoutubeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubeChannelInput {
	/** 채널 주소(`/@핸들`·`/channel/UC…`·`/c/이름`·`/user/이름`), 핸들(`@이름`), 채널 ID(`UC`로 시작하는 24자) 중 하나입니다. 핸들은 앞의 `@`가 있어야 합니다. 예: `@YouTube`, `UCBR8-60-B28hp2BmDPdntcQ` */
	channel?: string;
	/** `channel` 대신 같은 값을 이 이름으로 보내도 됩니다. 둘 다 보내면 `channel`을 씁니다. */
	url?: string;
	/** 받을 목록입니다. 기본 `videos`입니다. 아래 tab 허용값 표의 값을 씁니다(대소문자 무관). */
	tab?: string;
	/** 받을 항목 수입니다. 1~100 사이 정수이며 기본 30입니다. 범위를 벗어나면 입력 오류입니다. */
	count?: number;
}
/** 유튜브 채널 조회 */
export function getYoutubeChannel(input: GetYoutubeChannelInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubeVideoInput {
	/** 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. `www.`·`m.`·`music.` 주소도 받으며 2,048자까지입니다. 재생목록·채널 주소는 받지 않습니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` */
	url?: string;
}
/** 유튜브 영상 정보 조회 */
export function getYoutubeVideo(input: GetYoutubeVideoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubeCommentsInput {
	/** 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=9bZkp7q19f0` */
	url?: string;
	/** 받을 댓글 수입니다. 답글을 포함한 개수이며 1~200 사이 정수, 기본 20입니다. 범위를 벗어나면 입력 오류입니다. */
	count?: number;
	/** 정렬입니다. `top`(인기순, 기본값) 또는 `new`(최신순)입니다. */
	sort?: string;
	/** 답글 포함 여부입니다. `true`·`false`(또는 `1`·`0`)이며 기본 `false`입니다. `true`이면 댓글마다 답글을 최대 5개까지 붙입니다. */
	replies?: string;
}
/** 유튜브 댓글 조회 */
export function getYoutubeComments(input: GetYoutubeCommentsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubeSubtitleInput {
	/** 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ` */
	url?: string;
	/** 자막 언어 코드입니다. 자막 목록 조회의 `lang` 값을 그대로 씁니다. 영문·숫자로 시작하고 영문·숫자·`-`·`_` 1~20자입니다. 예: `ko`, `en`, `en-US`, `en-orig` */
	lang?: string;
	/** 파일 형식입니다. 기본 `vtt`입니다. 아래 format 허용값 표의 값을 씁니다(대소문자 무관). */
	format?: string;
	/** 자막 종류입니다. 기본 `any`입니다. 아래 type 허용값 표의 값을 씁니다(대소문자 무관). */
	type?: string;
}
/** 유튜브 자막 다운로드 */
export function getYoutubeSubtitle(input: GetYoutubeSubtitleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubeThumbnailInput {
	/** 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` */
	url?: string;
}
/** 유튜브 썸네일 다운로드 */
export function getYoutubeThumbnail(input: GetYoutubeThumbnailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ListYoutubeSubtitlesInput {
	/** 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://youtu.be/dQw4w9WgXcQ` */
	url?: string;
}
/** 자막 목록 조회 */
export function listYoutubeSubtitles(input: ListYoutubeSubtitlesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetYoutubePlaylistInput {
	/** 재생목록 주소(`playlist?list=…`), `list=`가 붙은 영상 재생 주소, 재생목록 ID 중 하나입니다. 재생목록 ID는 `PL`·`UU`·`LL`·`FL`·`OL`·`RD`·`OLAK5uy_`로 시작합니다. `list=`가 없는 영상 주소는 받지 않습니다. 예: `https://www.youtube.com/playlist?list=PLRqwX-V7Uu6ZiZxtDDRCi6uhfTH4FilpH` */
	url?: string;
	/** 받을 영상 수입니다. 1~200 사이 정수이며 기본 50입니다. 범위를 벗어나면 입력 오류입니다. */
	count?: number;
}
/** 재생목록 조회 */
export function getYoutubePlaylist(input: GetYoutubePlaylistInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchYoutubeHashtagInput {
	/** 해시태그입니다. 앞의 `#`은 붙여도 되고 빼도 됩니다. `#`을 뺀 뒤 한글·영문·숫자·밑줄(`_`)만 1~100자여야 하며 공백과 기호는 쓸 수 없습니다. 예: `kpop`, `#여행브이로그` */
	hashtag?: string;
	/** 받을 영상 수입니다. 1~100 사이 정수이며 기본 30입니다. 범위를 벗어나면 입력 오류입니다. */
	count?: number;
}
/** 해시태그 영상 조회 */
export function searchYoutubeHashtag(input: SearchYoutubeHashtagInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchYoutube(input: SearchYoutubeInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubeChannel(input: GetYoutubeChannelInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubeVideo(input: GetYoutubeVideoInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubeComments(input: GetYoutubeCommentsInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubeSubtitle(input: GetYoutubeSubtitleInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubeThumbnail(input: GetYoutubeThumbnailInput, options?: ApickOptions): Promise<ApickResponse>;
	listYoutubeSubtitles(input: ListYoutubeSubtitlesInput, options?: ApickOptions): Promise<ApickResponse>;
	getYoutubePlaylist(input: GetYoutubePlaylistInput, options?: ApickOptions): Promise<ApickResponse>;
	searchYoutubeHashtag(input: SearchYoutubeHashtagInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchYoutube;
export default main;
