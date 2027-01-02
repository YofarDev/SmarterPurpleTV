/* Polish pass regressions: custom-theme boot guard, light/custom palette coverage,
 * large-font footer clearance, offline sign-in panel hiding, empty-screen counter reset,
 * single-line live card header, French/German compact units, 1-second jump grammar,
 * Color Picker HTML/layout, player header/switcher CSS, and PhoneChat a11y/layout contracts.
 * Run with --built after `npm run build` to test the generated bundle as well. */
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const UglifyJS = require('uglify-js');

const built = process.argv.includes('--built');
const htmlFile = built ? 'release/index.html' : 'app/index.html';
const bundleJs = 'release/githubio/js/main_uncompressed.js';
const pcHtmlFile = built ? 'release/phonechat.html' : 'app/PhoneChat/index.html';
const pcCssFile = built ? 'release/githubio/css/phonechat.min.css' : 'app/PhoneChat/phonechat.css';

let checks = 0;
function check(value, label) {
    assert.ok(value, label);
    checks++;
}

function extractFns(files, regex) {
    const out = [];
    files.forEach(file => {
        const ast = UglifyJS.parse(fs.readFileSync(file, 'utf8'));
        ast.walk(
            new UglifyJS.TreeWalker(node => {
                if (node instanceof UglifyJS.AST_Defun && regex.test(node.name.name)) {
                    out.push(node.print_to_string());
                }
            })
        );
    });
    return out;
}

// 1. Custom RGB theme boot guard, light/custom palette coverage & Color Picker HTML/spacing (SettingsColor.js)
{
    const srcFile = built ? bundleJs : 'app/specific/SettingsColor.js';
    const fns = extractFns(
        [srcFile],
        /^(SettingsColor_ColorExtrackRGB|SettingsColor_RestoreCustomColors|SettingsColor_SetAnimationStyleRestore|SettingsColor_ParseRgb|SettingsColor_BlendRgba|SettingsColor_IsLight|SettingsColor_SetAnimationStyle|SettingsColor_SetAnimationStyleTest|SettingsColor_DivResultUpdate|SettingsColor_DialogColorsStart)$/
    );
    check(fns.length === 10, 'extracted all 10 SettingsColor helper functions');

    let writtenCss = '';
    let resultHtml = '';
    let colorOptionsHtml = '';
    const storage = {
        SettingsColor_ColorsObj2: 1,
        SettingsColor_DefaultColorsPos_check: 1,
        colo_rgb5: [10, 245, 0, 255],
        colo_rgb6: [25, 240, 191, 107],
        colo_rgb7: [47, 230, 165, 107]
    };
    const scene1 = {
        style: {},
        width: 100,
        height: 10,
        getContext: () => ({createLinearGradient: () => ({addColorStop() {}}), fillRect() {}})
    };
    const s = {
        Math,
        parseInt,
        String,
        LINK_COLOR: '#f5f1fa',
        Main_ColorIndicatorLive: 'ff4d4d',
        Main_ColorIndicatorHosting: 'FED000',
        Main_ColorIndicatorVod: '00a94b',
        IMG_404_VIDEO: '404.png',
        STR_SPACE_HTML: '&nbsp;',
        STR_BR: '<br>',
        STR_STYLES: 'Styles',
        STR_STYLES_ARRAY: 'Default,Custom,White',
        STR_APPLY: 'Apply',
        STR_ENTER: 'Enter',
        STR_COLOR_TYPE: 'Type',
        STR_COLOR_ARRAY: 'Background,Text',
        STR_SHADOWS: 'Shadows',
        STR_COLORS: 'Colors',
        STR_RESULT: 'Result',
        STR_COLOR_STYLE_TEXT: 'Help',
        STR_SHADOWS_NONE: 'None',
        STR_SHADOWS_WHITE: 'White',
        STR_SHADOWS_GRAY: 'Gray',
        STR_SHADOWS_BLACK: 'Black',
        STR_CURRENT_THUMB_STYLE: 'Current focus style',
        STR_NEW_THUMB_STYLE: 'New focus style',
        SettingsColor_DefaultColorsPos: 0,
        SettingsColor_AlphaOne: /,\s*1\)$/,
        SettingsColor_Accent: '#7635fc',
        SettingsColor_DefaultColors: [
            ['rgba(21,18,28,1)', 'rgba(255,255,255,1)', 'rgba(118,53,252,1)', 'rgba(118,53,252,1)'],
            [],
            ['rgba(235,235,235,1)', 'rgba(0,0,0,1)', 'rgba(235,235,235,1)', 'rgba(195,0,0,1)']
        ],
        SettingsColor_DefaultColors_Len: 4,
        SettingsColor_InitialColors: [],
        SettingsColor_ColorsObjStyles: 2,
        SettingsColor_ColorsObjApply: 3,
        SettingsColor_ColorsObjColorType: 4,
        SettingsColor_ColorsObjR: 5,
        SettingsColor_ColorsObjG: 6,
        SettingsColor_ColorsObjB: 7,
        SettingsColor_ColorsObj: {5: {pos: [0]}, 6: {pos: [0]}, 7: {pos: [0]}},
        SettingsColor_SetColorsObj() {},
        SettingsColor_DivColorsUpdate() {},
        SettingsColor_DivColorText: (id, name, val) => '<div id="' + id + '">' + name + ':' + val + '</div>',
        Settings_Obj_default: () => 0,
        Main_getItemInt: (k, def) => (k in storage ? storage[k] : def),
        Main_getItemJson: (k, def) => (k in storage ? storage[k] : def),
        Main_setItem: (k, v) => {
            storage[k] = v;
        },
        Main_getElementById: () => scene1,
        Main_AddClass() {},
        Main_textContent() {},
        Main_innerHTML: (id, html) => {
            if (id === 'focus_class_holder') writtenCss = html;
            if (id === 'color_thumb0_text') resultHtml = html;
            if (id === 'dialog_color_options') colorOptionsHtml = html;
        }
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    // Calling SetAnimationStyle(1) BEFORE SetAnimationStyleRestore must not throw when slot 1 is empty
    s.SettingsColor_SetAnimationStyle(1);
    check(scene1.style.backgroundColor === 'rgba(10, 25, 47, 1)', 'custom RGB theme restores lazily on early boot without crashing');
    check(s.SettingsColor_Accent === 'rgba(0, 191, 165, 1)', 'custom RGB theme sets accent from border slot');

    // Out-of-range palette index falls back safely to default dark theme
    s.SettingsColor_SetAnimationStyle(99);
    check(scene1.style.backgroundColor === 'rgba(21,18,28,1)', 'invalid palette index falls back safely to default');

    // White theme emits tonal Focus Fill, full dialog coverage, specificity-safe title, split placeholder rules, and dark alert red
    s.SettingsColor_SetAnimationStyle(2);
    check(writtenCss.indexOf('rgba(212,212,212,1)') !== -1, 'white theme derives a distinct tonal focusSurface');
    check(writtenCss.indexOf('body .about_dialogs,body .dialog_period,body .dialog_exit') !== -1, 'white theme styles all modal dialog panels (including period, OffSet, chat_choose, chat_options)');
    check(writtenCss.indexOf('border-color:rgba(0,0,0, 0.15) !important') !== -1, 'white theme overrides .about_dialogs !important border-color');
    check(writtenCss.indexOf('border-image:none !important') !== -1, 'white theme removes legacy gradient border-image on period/exit dialogs');
    check(writtenCss.indexOf('body .navigation-settings .settings_dialog_title::first-line') !== -1, 'white theme outranks static .navigation-settings .settings_dialog_title::first-line');
    check(writtenCss.indexOf('body .navigation-settings .settings_name') !== -1, 'white theme styles settings row names');
    check(writtenCss.indexOf('body #chat_options .settings_name') !== -1, 'white theme styles chat options names');
    check(writtenCss.indexOf('body .settings_summary') !== -1, 'white theme styles settings descriptions');
    check(writtenCss.indexOf('body .left{border-right-color:') !== -1, 'white theme styles spinner arrows');
    check(writtenCss.indexOf('body #search_button_holder .button_search{color:') !== -1, 'white theme styles search buttons');
    check(writtenCss.indexOf('body #update_dialog .button_dialog') !== -1, 'white theme styles update dialog buttons');
    check(writtenCss.indexOf('body #chat_choose .button_dialog') !== -1, 'white theme styles chat choose dialog buttons');
    check(writtenCss.indexOf('body #dialog_phone_chat .phone_chat_card') !== -1, 'white theme styles phone chat QR card');
    check(writtenCss.indexOf('body .navigation-enabled #dialog_counter .counter_class') !== -1, 'white theme styles position counter');
    check(writtenCss.indexOf('#c62828') !== -1, 'light theme deepens alert red for WCAG contrast');
    check(
        writtenCss.indexOf('::-webkit-input-placeholder{color:') !== -1 &&
            writtenCss.indexOf('::placeholder{color:') !== -1 &&
            writtenCss.indexOf('::placeholder,body #search_scroll .input_class::-webkit-input-placeholder') === -1,
        'placeholder rules are split for Chromium 49-56 compatibility'
    );

    // Color picker preview HTML has balanced <i> tags, no hardcoded #FFFFFF, and no trailing <br><br> overflow spacer
    s.SettingsColor_DivResultUpdate('color_thumb0_text', 'Current focus style');
    check((resultHtml.match(/<i\b/g) || []).length === (resultHtml.match(/<\/i>/g) || []).length, 'color preview icons have balanced <i> tags');
    check(resultHtml.indexOf('#FFFFFF') === -1, 'color preview refresh icon does not hardcode #FFFFFF');
    s.SettingsColor_DialogColorsStart();
    check(colorOptionsHtml.indexOf('<br><br>') === -1, 'color picker omits leftover trailing double <br> that caused bottom overflow');
}

// 2. Large-font footer clearance (resize.js)
{
    const fns = extractFns([built ? bundleJs : 'app/general/resize.js'], /^calculateFontSize$/);
    check(fns.length === 1, 'extracted calculateFontSize');
    const runOffset = storedIdx => {
        let vhCss = '';
        const s = {
            Math,
            BodyfontSize: 0,
            scaleFactor: 1,
            currentHeight: 0,
            scaledWidth: 0,
            window: {innerWidth: 1280, innerHeight: 720},
            document: {body: {style: {}}},
            Settings_value: {global_font_offset: {values: [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6], defaultValue: 4}},
            BrowserTestSetVideoSize() {},
            Main_getElementById: () => null,
            Main_getItemInt: () => storedIdx,
            Main_innerHTML: (id, html) => {
                if (id === 'vh_class') vhCss = html;
            }
        };
        vm.createContext(s);
        vm.runInContext(fns[0], s);
        s.calculateFontSize();
        return vhCss;
    };
    check(runOffset(4).indexOf('body .navigation-details') === -1, 'default offset 0 keeps static detail band geometry');
    const plus3 = runOffset(7);
    check(plus3.indexOf('body .navigation-details{top:') !== -1, 'offset +3 emits body-prefixed detail band lift');
    check(plus3.indexOf('body .navigation-settings #screens_holder{height:') !== -1, 'offset +3 trims Settings holder clear of footer');
    const plus6 = runOffset(10);
    check(plus6.indexOf('body .navigation-details{top:69.80%;}') !== -1, 'offset +6 lifts detail band clear of footer');
}

// 3. Offline sign-in hides empty steps & code container (AddUser.js)
{
    const fns = extractFns([built ? bundleJs : 'app/specific/AddUser.js'], /^(AddUser_ShowCode|AddUser_getCodeError)$/);
    check(fns.length === 2, 'extracted AddUser_ShowCode and AddUser_getCodeError');
    const hidden = new Set();
    let holderVisible = false;
    const s = {
        String,
        STR_ADD_USER_TITLE: 'Sign in with your phone',
        STR_ADD_USER_STEP_SCAN: 'Scan %site',
        STR_ADD_USER_STEP_CODE: 'Enter code',
        STR_ADD_USER_WAITING: 'Waiting…',
        STR_ADD_USER_NEW_CODE: 'New code…',
        STR_ADD_USER_RETRY: 'Retrying…',
        AddUser_CodeRenewed: false,
        AddUser_DeviceCode: null,
        AddUser_getCodeErrorId: null,
        AddUser_RetryDelay: 5000,
        AddUser_IsInUserScreen: () => true,
        Main_HideLoadDialog() {},
        Main_isElementShowing: id => id === 'add_user_text_holder' && holderVisible,
        Main_ShowElement: id => {
            if (id === 'add_user_text_holder') holderVisible = true;
        },
        Main_getElementById: () => null,
        Main_textContent() {},
        Main_AddClass: (id, cls) => {
            if (cls === 'hide') hidden.add(id);
        },
        Main_RemoveClass: (id, cls) => {
            if (cls === 'hide') hidden.delete(id);
        },
        Main_setTimeout: () => 1,
        PhoneChat_IsQrLibraryAvailable: () => false
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    s.AddUser_getCodeError();
    check(hidden.has('add_user_list') && hidden.has('add_user_code') && hidden.has('add_user_qr'), 'offline sign-in error hides empty steps list, code pill, and QR');
    s.AddUser_ShowCode('WXYZ5678', 'https://www.twitch.tv/activate');
    check(!hidden.has('add_user_list') && !hidden.has('add_user_code'), 'receiving a code reveals steps list and code pill');
}

// 4. Empty screen resets position counter & live cell wraps streamer header (Screens.js behavioral test)
{
    const fns = extractFns([built ? bundleJs : 'app/specific/Screens.js'], /^(Screens_addrowEnd|Screens_createCellLive)$/);
    check(fns.length === 2, 'extracted Screens_addrowEnd and Screens_createCellLive');

    let counterReset = 0;
    let counterSet = 0;
    const s = {
        Main_values: {Main_Go: 1},
        Settings_isVisible: () => false,
        Screens_ApplySubFocus() {},
        Main_CounterDialogRst() {
            counterReset++;
        },
        Main_CounterDialog() {
            counterSet++;
        },
        Screens_ObjNotNull: () => false,
        ScreenObj: {
            1: {
                emptyContent: true,
                posX: 0,
                posY: 0,
                ColumnsCount: 3,
                itemsCount: 1,
                screenType: 0,
                Cells: [true],
                ids: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
                addFocus() {}
            }
        }
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    s.Screens_addrowEnd(true, 1);
    check(counterReset === 1 && counterSet === 0, 'Screens_addrowEnd calls Main_CounterDialogRst when emptyContent is true');
    s.ScreenObj[1].emptyContent = false;
    s.Screens_addrowEnd(true, 1);
    check(counterReset === 1 && counterSet === 1, 'Screens_addrowEnd updates counter normally when content exists');
    check(fns.some(fn => fn.indexOf('stream_info_live_row') !== -1), 'Screens_createCellLive wraps streamer header in .stream_info_live_row');
}

// 5. 1-second jump step uses singular STR_SECOND (PlayVod_jumpSteps behavioral test)
{
    const fns = extractFns([built ? bundleJs : 'app/specific/PlayVod.js'], /^PlayVod_jumpSteps$/);
    check(fns.length === 1, 'extracted PlayVod_jumpSteps');
    let rendered = '';
    const s = {
        PlayVod_addToJump: false,
        PlayVod_PanelY: 0,
        PlayVod_isOn: false,
        PlayVod_jumpStepsIncreaseLock: false,
        PlayVod_last_multiplier: '',
        Play_BottonIcons_Progress_Steps: {style: {}},
        Settings_value: {vod_seek_min: {values: ['5s']}},
        STR_JUMPING_STEP: 'Step: ',
        STR_SECOND: ' second',
        STR_SECONDS: ' seconds',
        STR_BR: '<br>',
        STR_LOCKED: 'Locked',
        STR_UP_LOCKED: 'Up',
        Main_innerHTMLWithEle: (el, html) => {
            rendered = html;
        }
    };
    vm.createContext(s);
    vm.runInContext(fns[0], s);
    s.PlayVod_jumpSteps(0, '+');
    check(rendered === 'Step: +1 second', 'PlayVod_jumpSteps uses singular "1 second" when PlayVod_isOn is false');
}

// 6. Minifier-safe CSS & HTML contracts in app/index.html (and built release/index.html)
{
    const html = fs.readFileSync(htmlFile, 'utf8');
    check(/\.navigation-rail\.navigation-expanded\s*~\s*\.navigation-footer\s*{[^}]*left:\s*26\.5%/.test(html), 'expanded rail shifts footer clear of rail');
    check(/\.navigation-rail\s+\.navigation-button\[aria-current=['"]?page['"]?\]::before/.test(html), 'collapsed rail active indicator uses straight ::before pill');
    check(/#navigation-tabs:empty\s*\+\s*#navigation-refresh/.test(html), 'orphan refresh divider hidden when tabs are empty');
    check(/\.navigation-enabled\s+#dialog_counter\s*>\s*div\s*{[^}]*background:\s*(?:none|0 0)\s*!important/.test(html), 'navigation counter strips legacy black gradient box');
    check(/\.navigation-enabled\s+\.stream_info_live_row\s+\.stream_info_live_name\s*{[^}]*text-overflow:\s*ellipsis/.test(html), 'live card streamer name clips cleanly on one line');
    check(/\.navigation-enabled\s+#dialog_hist_setting\s+#dialog_hist_setting_3\s+\.hist_name\s*{[^}]*white-space:\s*normal/.test(html), 'history settings row 3 allows summary text to wrap');
    check(/\.navigation-enabled\s+#dialog_hist_setting\s+\.hist_name\s+\.settings_summary\s*{[^}]*white-space:\s*normal/.test(html), 'history settings summary resets nowrap');
    check(/\.player-ui-drawer-open\s+#scene_channel_panel\s+#stream_info\s+#stream_live_time:before\s*{[^}]*content:\s*none/.test(html), 'open player drawer suppresses orphan leading dot on wrapped header');
    check(/#scene2\.player-ui-active\s+#chat_container0/.test(html), 'active player UI gently dims live chat behind controls');
    check(/#dialog_color\s+\.stream_thumbnail_focused_no_ani\s+\.icon-circle\.live_icon/.test(html), 'color picker keeps status dots visible on Current focus style');
    check(/id=["']?add_user_list["']?/.test(html), 'add_user_list has id for offline hiding');
    check(/\.about_close\s*{/.test(html), 'About/Welcome close hint uses dedicated calm .about_close style');
}

// 7. Localization compact-card & typography checks (source AND built, scoped per language function)
{
    const en = extractFns([built ? bundleJs : 'app/languages/en_US.js'], /^en_USLang$/)[0] || '';
    const fr = extractFns([built ? bundleJs : 'app/languages/fr_FR.js'], /^fr_FRLang$/)[0] || '';
    const de = extractFns([built ? bundleJs : 'app/languages/de_DE.js'], /^de_DELang$/)[0] || '';
    check(en.indexOf('PayPal donations') !== -1 && en.indexOf('Paypal') === -1, 'en_US fixes PayPal capitalization');
    check(en.indexOf('QR Code:') === -1, 'en_US fixes QR code capitalization');
    check(en.indexOf('Enter your search…') !== -1, 'en_US search placeholder uses clean ellipsis');
    check(en.indexOf('start a a lower') === -1 && en.indexOf('that is way this value') === -1, 'en_US fixes Settings summary typos');
    check(/liveFor:\s*['"]En live ['"]/.test(fr) && /durationMinute:\s*['"]m['"]/.test(fr), 'fr_FR uses compact live-card format so spectateurs fits');
    check(/compactK:\s*['"](?:\\u00a0|\u00a0)k['"]/.test(fr), 'fr_FR compactK uses bundled-Roboto U+00A0 instead of missing U+202F');
    check(/compactM:\s*['"](?:\\u00a0|\u00a0)M['"]/.test(fr), 'fr_FR compactM uses bundled-Roboto U+00A0 instead of missing U+202F');
    check(/durationUnderMinute:\s*['"]<1(?:\\u00a0|\u00a0)min['"]/.test(fr), 'fr_FR durationUnderMinute uses bundled-Roboto U+00A0');
    check(/compactK:\s*['"](?:\\u00a0|\u00a0)Tsd\.['"]/.test(de), 'de_DE uses non-breaking space before Tsd.');
}

// 8. PhoneChat CSS & HTML contracts (source AND built)
{
    const pcCss = fs.readFileSync(pcCssFile, 'utf8');
    const pcHtml = fs.readFileSync(pcHtmlFile, 'utf8');
    check(pcCss.indexOf('#7d7396') === -1, 'PhoneChat replaces low-contrast #7d7396 with Meta Grey #9a90b3');
    check(/\.pc-tab\s*{[^}]*min-height:\s*44px/.test(pcCss), 'PhoneChat emote tabs meet 44px touch target');
    check(/\.pc-muted-unmute\s*{[^}]*min-height:\s*44px/.test(pcCss), 'PhoneChat Unmute button meets 44px touch target');
    check(/#pc-picker-tabs\s*{[^}]*flex:\s*0\s+0\s+auto/.test(pcCss), 'PhoneChat picker tab strip does not shrink when emote grid overflows');
    check(/#pc-picker-grid\s*{[^}]*min-height:\s*0/.test(pcCss), 'PhoneChat picker grid shrinks cleanly inside 45vh');
    const userBtnBlocks = pcCss.match(/button\.pc-user\s*{[^}]*}/g) || [];
    check(
        userBtnBlocks.length > 0 && userBtnBlocks.every(b => !/min-height:\s*44px|margin:\s*-6px/.test(b)),
        'PhoneChat inline username button neither inflates line-1 height nor overlaps adjacent rows by 6px'
    );
    check(pcHtml.indexOf('<svg ') !== -1 && pcHtml.indexOf('&#9786;') === -1, 'PhoneChat emote button uses crisp SVG instead of &#9786;');
    check(/<div[^>]*id=["']?pc-chat-tabs["']?[^>]*\bhidden\b/.test(pcHtml), 'PhoneChat #pc-chat-tabs ships hidden until a channel is active');
}

console.log(checks + ' polish regression checks passed' + (built ? ' (built)' : ' (source)'));
