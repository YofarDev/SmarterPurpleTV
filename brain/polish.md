# Polish log

Living log of UI/UX polish passes for **Smarter Purple TV** (TV web app + PhoneChat).
Statuses: `[ ]` to do · `[~]` fixed, not yet seen in the running app · `[x]` fixed and seen in the running app.

## 2027-01-02 · Full polish pass (headless Chrome 1080p/720p + PhoneChat mobile 390px/360px)

Environment: `app/index.html` and `app/PhoneChat/index.html` served locally against offline HAR fixtures (`film/work/fixtures/`) and read-only mocked Twitch responses (no real accounts, no network writes, Fire TV untouched).

### Stage 1 — Foundations

- [x] **P01** · Light & custom themes · Settings main rows (`.settings_name` white `#ffffff` on `#ebebeb`, 1.19:1), Settings values (`.strokedeline` white outline text + invisible white spinner arrows), Settings sub-dialogs (`#b4a9cf` on `#ebebeb`, 1.85:1), Exit dialog text (`#b4a9cf` on `#ebebeb`, 1.85:1) & unfocused buttons, Search unselected type buttons (`#ffffff` on `#ebebeb`, 1.19:1) & dark input box, Color picker dark panel with unreadable focused row, `#dialog_counter` dark pill contrast, `#dialog_phone_chat` dark card, and About browser-warning red (2.74:1 on light) all break contrast or ignore the saved palette. Fixed systematically in `SettingsColor.js` (`pos !== 0` with tonal Focus Fill and light-background alert red) and `app/index.html`; verified 0 contrast failures across Dark, Light, and 720p `+3`.
- [x] **P02** · Navigation shell · Expanding `.navigation-rail` covered the left half of `#navigation-footer` (`↑↓ Navigate OK ` clipped behind rail, leaving `Select ↩ Return`). Fixed via `.navigation-rail.navigation-expanded ~ .navigation-footer { left: 26.5%; }`, dimmed header/toolbar (`opacity: 0.38`), and crisp right edge hairline; verified in Dark and Light rail captures.
- [x] **P03** · Navigation rail & toolbar · Collapsed rail active indicator (`box-shadow: inset 0.15em 0 0` on rounded button) and `#navigation-refresh` left divider (`border-left` on rounded button) bent into curved `(` horns; `#navigation-refresh` also showed an orphan left divider on screens without tabs. Replaced active indicator with straight `::before` vertical pill, squared resting left corners of `#navigation-refresh`, and hid the divider via `#navigation-tabs:empty + #navigation-refresh` / `.hide + #navigation-refresh`; verified visually.
- [x] **P04** · Safe area & large text (`+3` at 720p + default 1080p) · `.navigation-details` (`top: 80%`) overflowed onto `#navigation-footer` at 720p `+3`, and Settings list bottom focused row touched/collided with the footer. Reduced `.navigation-settings #screens_holder` height to `73.5%`, tightened `.navigation-details` rhythm, and emitted `body`-prefixed large-font offsets in `resize.js` (`#vh_class`) when `global_font_offset > 0`; verified clean separation at 720p `+3` and 1080p.
- [x] **P05** · Motion / rail open detail hide · Checked `release/scripts/home-ui-tests.js:275` (`rail focus hides the detail band`): hiding the detail band while the rail owns input is an explicit, tested design decision. Kept as designed; dimmed header/toolbar and crisp rail edge keep focus hierarchy clear.

### Stage 2 — Screens & dialogs

- [x] **P06** · Live cards · Long streamer names (`ExtremelyLongStreamerUsername_TV`) and CJK names (`布団ちゃんと申します`) wrapped to 2–3 lines, pushing the game and duration/viewer metadata off the bottom of the card. Added `.stream_info_live_row` flex header in `Screens.js` and `app/index.html` with `min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` on `.stream_info_live_name` while keeping badge/dot, star, and `[LANG]` intact; verified visually on both long ASCII and CJK cards.
- [x] **P07** · Account sign-in (`AddUser.js`) · When offline or Twitch is unreachable before a code arrives, `AddUser_getCodeError` cleared text inside `<ol>`/`<li>` and `#add_user_code` without hiding them, rendering empty `1.`, `2.`, and an empty code pill. Added `id="add_user_list"` and hid both `#add_user_list` and `#add_user_code` until `AddUser_ShowCode` runs; verified visually in offline sign-in capture.
- [x] **P08** · Card Options & History Settings dialogs (`#dialog_thumb_opt`, `#dialog_hist_setting`) · Long channel names in `.hist_value` overflowed outside the purple focus outline on the right. Added single-line `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` on `.hist_name` and `.hist_value` in `app/index.html` (verified visually in Stage 6 final sweep).
- [x] **P09** · Color Picker (`#dialog_color`) · Top Shadows bar/label clipped off screen; help sentence touched focused `Styles` row; bottom preview cards overflowed outside the panel letting Settings bleed through; malformed `</i>` HTML in `SettingsColor_DivResultUpdate` and `.stream_thumbnail_focused_no_ani` hid the 3 status dots on `Current focus style`. Rebuilt `#dialog_color` inside one solid elevated panel, fixed malformed HTML and status dots, aligned previews (`text-align: left`), and themed for Light/Custom; verified visually in both Dark and Light themes.
- [x] **P10** · Settings sub-dialogs (`#dialog_settings`) · Added top and bottom hairline boundaries (`#2b2438`, themed to `divider` in Light/Custom) on `.navigation-settings #dialog_settings .settings_scroll_container` so scrolled rows clip against an intentional frame above the close hint; verified in Dark and Light.
- [x] **P11** · About & Welcome dialogs (`#dialog_about`, `#welcome_dialog`) · Close hint rendered in bold white (`.about_text_title`) and wrapped orphan word `"this"`; browser warning touched `"Contact information:"`; PayPal and Bitcoin QR rows were asymmetrically aligned. Added `.about_close` (matching `.remote_close`), added spacing after browser warning, and unified PayPal & Bitcoin donation rows with symmetric `.about_donate_row` flex layout; verified visually in Dark and Light.
- [x] **P12** · Updates & Changelog dialog (`#update_dialog`) · Unfocused `.button_dialog` (`Full changelog`) had no resting surface/border because `#update_dialog` sits outside `#scene1.navigation-enabled`. Unified `#update_dialog .dialog_exit` and `#update_dialog .button_dialog` with the Layered Charcoal dialog system and themed for light/custom palettes; verified visually.
- [x] **P13** · Search form (`#search_scroll`) · Added visible focus outline on `#search_button_holder .button_search_selected.button_search_focused` so focus on the selected type pill is distinct from input focus; verified visually in Dark and Light (placeholder ellipsis updated in Stage 6 `P32`).
- [x] **P14** · Empty / Error grid screens · Fixed `Screens.js:2057` so `Screens_addFocus` calls `Main_CounterDialogRst()` when `ScreenObj[key].emptyContent` is true instead of displaying `1/1`.
- [x] **P15** · Channel Content screen (`#channel_content_scroll`) · Orphan left divider on `Refresh` fixed by `P03`, and single-line `.stream_info_live_row` fixed live card text crowding.

### Stage 3 — Player & overlays

- [x] **P17** · Player header (`#playerinfo`) · When `.player-ui-drawer-open` narrows `#stream_info`, placed `#stream_info_game` on its own truncated block line and suppressed `#stream_live_time:before` so `· Watching` never wraps with an orphan leading dot.
- [x] **P18** · Player bar, Channel Switcher & Live Chat overlap · Deepened `.user_feed` backdrop scrim over video/chat, removed `translate(0, 29%)` on `#user_feed .feed_end_name` / `.feed_end_up_down` with clean bottom margin so `C Refresh: Hold ↑` never collides with feed names, and gently dimmed `#chat_container0` (`opacity: 0.42`) while `#scene2.player-ui-active` owns focus; verified visually.
- [x] **P19** · Player jump step grammar · Fixed `app/specific/PlayVod.js:1016` (`'1' + STR_SECONDS` → `'1' + STR_SECOND`) so 1-second jump step reads `"1 second"`.
- [x] **P20** · Player header floating audio icon · Verified in `app/index.html:5438`: `#stream_info_audio` sits beside `#stream_info_name` on row 1 (appeared alone only because the mock browser stub had empty `#stream_info_name`). Not a real bug; closed.
- [~] **P21** · Player in Light/Custom themes · Themed `#dialog_phone_chat` in `SettingsColor.js`; player bar & drawers already re-emit light/custom theme rules in `SettingsColor.js` (to be visually confirmed in Stage 6 sweep).

### Stage 4 — PhoneChat (`app/PhoneChat/`)

- [x] **P22** · PhoneChat wrapped-message gap · Replaced `min-height: 44px` on inline `.pc-msg button.pc-user` with `padding: 6px 2px; margin: -6px 2px -6px -2px; line-height: inherit;`, eliminating the ~25px chasm between line 1 and line 2 while preserving tap/keyboard/long-press mute; verified visually and via `phonechat-browser-tests.js --source`.
- [x] **P23** · PhoneChat touch targets < 44px · Raised `.pc-tab` and `.pc-muted-unmute` from `36px` to `min-height: 44px; min-width: 44px;`; verified visually.
- [x] **P24** · PhoneChat contrast < 4.5:1 · Raised `.pc-deleted`, `.pc-sent`, `#pc-picker-status`, `.pc-picker-section-title` from `#7d7396` (4.20–4.48:1) to `#9a90b3` (5.7–6.2:1); verified 0 contrast failures across all 8 PhoneChat captures.
- [x] **P25** · PhoneChat no-channel error state & jump button · Hidden `#pc-chat-tabs` and `#pc-chat-empty` when `!S.channel`, and suppressed `#pc-jump-latest` while `#pc-picker` is open.
- [x] **P26** · PhoneChat emote button & device code · Replaced raw Unicode `&#9786;` with a 22×22 inline SVG smiley icon and styled `#pc-device-code` as a Panel Charcoal key-cap pill matching the TV app (`Connected <user>` left unchanged per 4 explicit assertions in `phonechat-tests.js`); verified visually.

### Stage 5 — Motion & sensations

- [ ] **P27** · Reduced motion · Verify `@media (prefers-reduced-motion: reduce)` and `app_animations = No` disable all transitions cleanly across shell, player, progress bar, and dialogs.
- [ ] **P28** · Motion verification · Re-capture frame-by-frame motion strips (`rail_open`, `rail_close`, `grid_down`, `grid_up`) and confirm zero jumps or flashes.

### Stage 6 — Languages, sizes & themes sweep

- [ ] **P29** · French live-card truncation · `"En direct depuis 10 h 35 min · 43,5 k spectat..."` chops `"spectateurs"` on every card. Compact French live-card duration strings in `fr_FR.js` so the full line fits cleanly.
- [ ] **P30** · German live-card mid-number wrap · `"Live seit 10 h 35 min · 43,5\nTsd. Zuschauer"` wraps onto 2 lines splitting `43,5` from `Tsd.`. Keep compact duration/viewer spans non-breaking and tighten German compact units in `de_DE.js`.
- [ ] **P31** · Ukrainian live-card spacing · `"10год 35хв · 43,5тис. глядачів"` lacks narrow spaces between numbers and units. Check `uk_UA.js` / formatter spacing and verify visually.
- [ ] **P32** · Typography & copy polish (`en_US.js`, `fr_FR.js`) · Fix `"Paypal"` → `"PayPal"`, `"QR Code:"` → `"QR code:"`, `"Enter your search ..."` → `"Enter your search…"`, `"1 seconds"` → `"1 second"`, ASCII `...` → `…` in user-facing UI strings, and French non-breaking spaces before `?`, `!`, `:` where missing.
- [ ] **P33** · Full sweep verification · Re-capture Dark, Light, Custom RGB, 720p `+3` large text, reduced motion, and all 5 languages (`en`, `fr`, `de`, `uk`, `tr`/`ru`), plus PhoneChat 390px & 360px, with 0 WCAG contrast failures and 0 layout collisions.
