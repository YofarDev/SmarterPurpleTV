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

- [ ] **P06** · Live cards · Long streamer names (`ExtremelyLongStreamerUsername_TV`) and CJK names (`布団ちゃんと申します`) wrap to 2–3 lines, pushing the game and duration/viewer metadata off the bottom of the card. Make `.navigation-live .stream_info_live_name` a single-line flex row with clean ellipsis on the name span while keeping badge/dot, star, and language tag intact.
- [ ] **P07** · Account sign-in (`AddUser.js`) · When offline or Twitch is unreachable before a code arrives, `AddUser_getCodeError` clears text inside `<ol>`/`<li>` and `#add_user_code` without hiding them, rendering empty `1.`, `2.`, and an empty code pill. Hide steps list and code container until a code is loaded.
- [ ] **P08** · Card Options & History Settings dialogs (`#dialog_thumb_opt`, `#dialog_hist_setting`) · Long channel names in `.hist_value` overflow outside the purple focus outline on the right. Add proper clipping/ellipsis inside the row bounds.
- [ ] **P09** · Color Picker (`#dialog_color`) · Top Shadows bar/label clipped off screen; underlined help sentence crashes into focused `Styles` row; bottom preview cards overflow outside the panel letting Settings bleed through; malformed `</i>` HTML in `SettingsColor_DivResultUpdate` and `.stream_thumbnail_focused_no_ani` hides the 3 status dots on `Current focus style`. Re-space `#dialog_color` inside one solid panel, remove underline, fix HTML and status dots, and theme for light/custom palettes.
- [ ] **P10** · Settings sub-dialogs (`#dialog_settings`) · Scrollable sub-dialogs (Interface, Chat options) slice the bottom visible row right above the close hint without a bottom fade or clean padding; disclosure chevrons `›` float awkwardly in the middle of the value column. Add scroll fade hints and tighten row/dialog spacing.
- [ ] **P11** · About & Welcome dialogs (`#dialog_about`, `#welcome_dialog`) · Close hint renders in bold white (`.about_text_title`) instead of calm secondary text (`.remote_close`) and wraps orphan word `"this"`; browser warning touches `"Contact information:"` with zero margin; PayPal and Bitcoin QR rows are asymmetrically aligned with `"Paypal"` typo and `"QR Code:"` vs `"QR code:"` inconsistency.
- [x] **P12** · Updates & Changelog dialog (`#update_dialog`) · Unfocused `.button_dialog` (`Full changelog`) had no resting surface/border because `#update_dialog` sits outside `#scene1.navigation-enabled`. Unified `#update_dialog .dialog_exit` and `#update_dialog .button_dialog` with the Layered Charcoal dialog system and themed for light/custom palettes; verified visually.
- [ ] **P13** · Search form (`#search_scroll`) · Placeholder `"Enter your search ..."` has a stray space and ASCII dots (`"Enter your search…"`). Unselected type buttons need visible focus distinction from selected fill and proper light-theme contrast.
- [ ] **P14** · Empty / Error grid screens · Giant stretched placeholder icon box has cramped bottom text and `#dialog_counter` displays `1/1` for an empty/failed screen. Hide counter on empty screens and refine placeholder card padding/typography.
- [ ] **P15** · Channel Content screen (`#channel_content_scroll`) · Live card text touches the bottom focus border; check action-row right alignment with the grid.

### Stage 3 — Player & overlays

- [ ] **P17** · Player header (`#playerinfo`) · When a player drawer narrows the header, `· Watching 00:04` wraps with an orphan leading `·` dot on a new line. Keep facts atomic and prevent leading dots on wrapped lines.
- [ ] **P18** · Player bar, Channel Switcher & Live Chat overlap · `#player-ui-bar` and `#user_feed` overlap `#chat_container0` on the right leaving chopped chat fragments visible; `#user_feed` bottom refresh hint (`C Refresh: Hold ↑`) collides with `Front Page` on the bottom-left. Fix layering/clearance and switcher footer spacing.
- [ ] **P19** · Player jump step grammar · Shows `"Jump step 1 seconds"` (plural for 1). Use singular `"1 second"` when step is 1.
- [ ] **P20** · Player header floating audio icon · Inspect why the speaker icon sits on an empty line above the stream title in `#playerinfo` and align it cleanly with the header row.
- [ ] **P21** · Player in Light/Custom themes · Verify `#player-ui-bar`, drawers, paused chip, `#dialog_phone_chat`, `#dialog_vod_start`, and `#dialog_end_stream` in Light theme and fix any hardcoded dark/contrast issues.

### Stage 4 — PhoneChat (`app/PhoneChat/`)

- [ ] **P22** · PhoneChat wrapped-message gap · Inline `.pc-msg button.pc-user { min-height: 44px }` stretches line 1 of every message to 44px, creating a ~25px chasm between line 1 and line 2. Replace with a generous hit area that preserves uniform `1.45` line height across wrapped lines.
- [ ] **P23** · PhoneChat touch targets < 44px · `.pc-tab` (emote provider pills) and `.pc-muted-unmute` are 36px tall. Raise to `min-height: 44px`.
- [ ] **P24** · PhoneChat contrast < 4.5:1 · `.pc-deleted`, `.pc-sent`, `#pc-picker-status`, `.pc-picker-section-title` use `#7d7396` (4.20–4.48:1). Raise to `#9a90b3` (`DESIGN.md` Meta Grey, 5.7–6.2:1).
- [ ] **P25** · PhoneChat no-channel error state & jump button · Hide `#pc-chat-tabs` and `#pc-chat-empty` when no channel is loaded; hide or lift `#pc-jump-latest` when `#pc-picker` is open.
- [ ] **P26** · PhoneChat header subtitle, emote button & device code · Add separator in `"Connected · <user>"`; replace raw `&#9786;` smiley with crisp inline SVG icon; style `#pc-device-code` as a key-cap pill; use proper `…` ellipsis in UI strings.

### Stage 5 — Motion & sensations

- [ ] **P27** · Reduced motion · Verify `@media (prefers-reduced-motion: reduce)` and `app_animations = No` disable all transitions cleanly across shell, player, progress bar, and dialogs.
- [ ] **P28** · Motion verification · Re-capture frame-by-frame motion strips (`rail_open`, `rail_close`, `grid_down`, `grid_up`) and confirm zero jumps or flashes.

### Stage 6 — Languages, sizes & themes sweep

- [ ] **P29** · French live-card truncation · `"En direct depuis 10 h 35 min · 43,5 k spectat..."` chops `"spectateurs"` on every card. Compact French live-card duration strings in `fr_FR.js` so the full line fits cleanly.
- [ ] **P30** · German live-card mid-number wrap · `"Live seit 10 h 35 min · 43,5\nTsd. Zuschauer"` wraps onto 2 lines splitting `43,5` from `Tsd.`. Keep compact duration/viewer spans non-breaking and tighten German compact units in `de_DE.js`.
- [ ] **P31** · Ukrainian live-card spacing · `"10год 35хв · 43,5тис. глядачів"` lacks narrow spaces between numbers and units. Check `uk_UA.js` / formatter spacing and verify visually.
- [ ] **P32** · Typography & copy polish (`en_US.js`, `fr_FR.js`) · Fix `"Paypal"` → `"PayPal"`, `"QR Code:"` → `"QR code:"`, `"Enter your search ..."` → `"Enter your search…"`, `"1 seconds"` → `"1 second"`, ASCII `...` → `…` in user-facing UI strings, and French non-breaking spaces before `?`, `!`, `:` where missing.
- [ ] **P33** · Full sweep verification · Re-capture Dark, Light, Custom RGB, 720p `+3` large text, reduced motion, and all 5 languages (`en`, `fr`, `de`, `uk`, `tr`/`ru`), plus PhoneChat 390px & 360px, with 0 WCAG contrast failures and 0 layout collisions.
