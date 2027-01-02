# Scouting log

Whoever implements or turns down something listed here updates its status.

## 2026-12-29 · focus: whole project

Queries: twitch android tv, twitch vod sync, twitch chat spikes, media3 playbackstatslistener, hls discontinuity id3, android tv testing, tvprovider watchnext, drive sync simulator, Android TV skills and MCP.
Follow-up: inspected source and licensing for #1, #2, #3, #4 and #9. Ranked open issues for these and S0undTV, SmartTwitchTV, Frosty and TwitchDownloader. No strong direct demand signal for the five. No external project code was run.

Implementation notes: [player guide](../docs/perspectives.md). Synthetic HLS playback and manual offsets worked on the API 30 emulator. Shared audio matching remains experimental.

Left to explore: Drive tombstone reconciliation, Watch Next, TalkBack, real-device two-decoder performance.

| Find | What it brings here | Status |
|---|---|---|
| [remram44/twitch-vod-sync](https://github.com/remram44/twitch-vod-sync) | Align two VODs by broadcast time | implemented in APK 413: two-player VOD timeline with ID3 corrections |
| [Errorx0x/DuoX-TV](https://github.com/Errorx0x/DuoX-TV) | Compare voice search and four-view controls | implemented independently in Web 833 / APK 413, idea only: drift correction and manual offsets. Original code explicitly unlicensed |
| [Allan-Nava/segcheck](https://github.com/Allan-Nava/segcheck) | Detect segment drift in VOD fixtures | implemented independently in Web 833 / APK 413, idea only: discontinuity and timestamp fixtures. PolyForm Noncommercial 1.0.0 |
| [mellen9999/heatsync-chat](https://github.com/mellen9999/heatsync-chat) | Merge chats with channel labels and mentions | implemented in Web 833: two-channel read-only merge and mentions |
| [Miguel2597/twitch-clip-vod-sync](https://github.com/Miguel2597/twitch-clip-vod-sync) | Jump from clips to another camera | not checked |
| [mozarkai/optics-framework](https://github.com/mozarkai/optics-framework) | Replay Back navigation regressions on TV | not checked |
| [kilworks/twitch-chat-translator](https://github.com/kilworks/twitch-chat-translator) | Protect emotes during phone translation | quick look only |
| [FastPix/android-data-androidXmedia3](https://github.com/FastPix/android-data-androidXmedia3) | Model local player quality counters | quick look only |
| [bihanikeshav/TwitchSnipBot](https://github.com/bihanikeshav/TwitchSnipBot) | Mark chat peaks on VOD timeline | implemented independently in Web 833 / APK 413, idea only: mark observed chat peaks, no license found |
| [EvanDotPro/twitch-chat-filter](https://github.com/EvanDotPro/twitch-chat-filter) | Offer a quieter chat mode | not checked |
| [lay295/TwitchDownloader](https://github.com/lay295/TwitchDownloader) | Generate reference chat replays | not checked |
| [perereus/spaceflight-save-sync](https://github.com/perereus/spaceflight-save-sync) | Compare Drive save conflicts | not checked |
| [mohit-sh7/StreamDeckTV](https://github.com/mohit-sh7/StreamDeckTV) | Explore WebView focus fallback | quick look only |
| [software-mansion/argent](https://github.com/software-mansion/argent) | Profile multistream remote interactions | not checked |
| [ilanzgx/multistream](https://github.com/ilanzgx/multistream) | Explore resource use in inactive tiles | not checked |
| [tommyxchow/frosty](https://github.com/tommyxchow/frosty) | Compare mobile emote picking | not checked |
| [UmairKhalid786/ComposeTvKeyboard](https://github.com/UmairKhalid786/ComposeTvKeyboard) | Prototype shorter remote typing paths | not checked |
| [leeerickson/StreamScope](https://github.com/leeerickson/StreamScope) | Compare HLS playback across engines | quick look only |
| [VictorTran1023/android-tv-toolkit](https://github.com/VictorTran1023/android-tv-toolkit) | Collect device diagnostics for playback reports | not checked |
| [S0und/S0undTV](https://github.com/S0und/S0undTV) | Benchmark remote steps to resume playback | not checked |
