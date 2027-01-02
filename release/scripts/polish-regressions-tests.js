/* Polish pass regressions: custom-theme boot guard, light/custom palette coverage,
 * large-font footer clearance, offline sign-in panel hiding, empty-screen counter reset,
 * single-line live card header, French/German compact units, 1-second jump grammar,
 * Color Picker HTML balance, player header/switcher CSS, and PhoneChat a11y/layout contracts.
 * Run with --built after `npm run build` to test the generated bundle as well. */
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const UglifyJS = require('uglify-js');

const built = process.argv.includes('--built');
const htmlFile = built ? 'release/index.html' : 'app/index.html';
const mainJsFiles = built
    ? ['release/githubio/js/main_uncompressed.js']
    : ['app/general/resize.js', 'app/specific/SettingsColor.js', 'app/specific/AddUser.js', 'app/specific/Screens.js', 'app/specific/PlayVod.js'];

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

// 1. Custom RGB theme boot guard & light/custom palette coverage (SettingsColor.js)
{
    const colorSrc = fs.readFileSync(built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/SettingsColor.js', 'utf8');
    const fns = extractFns(
        [built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/SettingsColor.js'],
        /^(SettingsColor_ColorExtrackRGB|SettingsColor_RestoreCustomColors|SettingsColor_SetAnimationStyleRestore|SettingsColor_ParseRgb|SettingsColor_BlendRgba|SettingsColor_IsLight|SettingsColor_SetAnimationStyle|SettingsColor_SetAnimationStyleTest|SettingsColor_DivResultUpdate)$/
    );
    check(fns.length === 9, 'extracted all 9 SettingsColor helper functions');

    let writtenCss = '';
    let resultHtml = '';
    const storage = {
        SettingsColor_ColorsObj2: 1,
        SettingsColor_DefaultColorsPos_check: 1,
        colo_rgb5: [10, 245, 0, 255],
        colo_rgb6: [25, 240, 191, 107],
        colo_rgb7: [47, 230, 165, 107]
    };
    const scene1 = {style: {}};
    const s = {
        Math,
        parseInt,
        String,
        LINK_COLOR: '#f5f1fa',
        Main_ColorIndicatorLive: 'ff4d4d',
        Main_ColorIndicatorHosting: 'FED000',
        Main_ColorIndicatorVod: '00a94b',
        STR_SPACE_HTML: '&nbsp;',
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
        SettingsColor_ColorsObjR: 5,
        SettingsColor_ColorsObjB: 7,
        Settings_Obj_default: () => 0,
        Main_getItemInt: (k, def) => (k in storage ? storage[k] : def),
        Main_getItemJson: (k, def) => (k in storage ? storage[k] : def),
        Main_setItem: (k, v) => {
            storage[k] = v;
        },
        Main_getElementById: () => scene1,
        Main_innerHTML: (id, html) => {
            if (id === 'focus_class_holder') writtenCss = html;
            if (id === 'color_thumb0_text') resultHtml = html;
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

    // White theme emits tonal Focus Fill, Settings/Search/Exit/Counter/Update/PhoneChat/Color rules, and dark alert red
    s.SettingsColor_SetAnimationStyle(2);
    check(writtenCss.indexOf('rgba(212,212,212,1)') !== -1, 'white theme derives a distinct tonal focusSurface');
    check(writtenCss.indexOf('body .navigation-settings .settings_name') !== -1, 'white theme styles settings row names');
    check(writtenCss.indexOf('body .settings_summary') !== -1, 'white theme styles settings descriptions');
    check(writtenCss.indexOf('body .left{border-right-color:') !== -1, 'white theme styles spinner arrows');
    check(writtenCss.indexOf('body #search_button_holder .button_search{color:') !== -1, 'white theme styles search buttons');
    check(writtenCss.indexOf('body #update_dialog .button_dialog') !== -1, 'white theme styles update dialog buttons');
    check(writtenCss.indexOf('body #dialog_color .color_options') !== -1, 'white theme styles color picker panel');
    check(writtenCss.indexOf('body #dialog_phone_chat .phone_chat_card') !== -1, 'white theme styles phone chat QR card');
    check(writtenCss.indexOf('body .navigation-enabled #dialog_counter .counter_class') !== -1, 'white theme styles position counter');
    check(writtenCss.indexOf('#c62828') !== -1, 'light theme deepens alert red for WCAG contrast');

    // Color picker preview HTML has balanced <i> tags and no hardcoded #FFFFFF
    s.SettingsColor_DivResultUpdate('color_thumb0_text', 'Current focus style');
    check((resultHtml.match(/<i\b/g) || []).length === (resultHtml.match(/<\/i>/g) || []).length, 'color preview icons have balanced <i> tags');
    check(resultHtml.indexOf('#FFFFFF') === -1, 'color preview refresh icon does not hardcode #FFFFFF');
    check(colorSrc.length > 0, 'SettingsColor source readable');
}

// 2. Large-font footer clearance (resize.js)
{
    const fns = extractFns([built ? 'release/githubio/js/main_uncompressed.js' : 'app/general/resize.js'], /^calculateFontSize$/);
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
    const fns = extractFns([built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/AddUser.js'], /^(AddUser_ShowCode|AddUser_getCodeError)$/);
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

// 4. Empty screen resets position counter instead of showing 1/1 (Screens.js)
{
    const screensSrc = fs.readFileSync(built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/Screens.js', 'utf8');
    check(/if \(ScreenObj\[key\]\.emptyContent\) Main_CounterDialogRst\(\);/.test(screensSrc), 'Screens_addFocus resets counter on emptyContent');
    check(/class="stream_info_live_row"/.test(screensSrc), 'live card wraps streamer header in single-line stream_info_live_row');
}

// 5. 1-second jump step uses singular STR_SECOND (PlayVod.js)
{
    const vodSrc = fs.readFileSync(built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/PlayVod.js', 'utf8');
    check(vodSrc.indexOf("'1' + STR_SECONDS") === -1 && vodSrc.indexOf('"1" + STR_SECONDS') === -1, 'no plural "1 seconds" jump step');
    check(/['"]1['"]\s*\+\s*STR_SECOND\b/.test(vodSrc), '1-second jump step uses singular STR_SECOND');
}

// 6. CSS contracts in app/index.html (or built release/index.html)
{
    const html = fs.readFileSync(htmlFile, 'utf8');
    check(/\.navigation-rail\.navigation-expanded\s*~\s*\.navigation-footer\s*{[^}]*left:\s*26\.5%/.test(html), 'expanded rail shifts footer clear of rail');
    check(/\.navigation-rail\s+\.navigation-button\[aria-current=['"]page['"]\]::before/.test(html), 'collapsed rail active indicator uses straight ::before pill');
    check(/#navigation-tabs:empty\s*\+\s*#navigation-refresh/.test(html), 'orphan refresh divider hidden when tabs are empty');
    check(/\.navigation-enabled\s+#dialog_counter\s*>\s*div\s*{[^}]*background:\s*none\s*!important/.test(html), 'navigation counter strips legacy black gradient box');
    check(/\.navigation-enabled\s+\.stream_info_live_row\s+\.stream_info_live_name\s*{[^}]*text-overflow:\s*ellipsis/.test(html), 'live card streamer name clips cleanly on one line');
    check(/\.player-ui-drawer-open\s+#scene_channel_panel\s+#stream_info\s+#stream_live_time:before\s*{[^}]*content:\s*none/.test(html), 'open player drawer suppresses orphan leading dot on wrapped header');
    check(/#scene2\.player-ui-active\s+#chat_container0/.test(html), 'active player UI gently dims live chat behind controls');
    check(/#dialog_color\s+\.stream_thumbnail_focused_no_ani\s+\.icon-circle\.live_icon/.test(html), 'color picker keeps status dots visible on Current focus style');
    check(/id="add_user_list"/.test(html), 'add_user_list has id for offline hiding');
    check(/\.about_close\s*{/.test(html), 'About/Welcome close hint uses dedicated calm .about_close style');
}

// 7. Localization compact-card & typography checks (source)
if (!built) {
    const en = fs.readFileSync('app/languages/en_US.js', 'utf8');
    const fr = fs.readFileSync('app/languages/fr_FR.js', 'utf8');
    const de = fs.readFileSync('app/languages/de_DE.js', 'utf8');
    check(en.indexOf('PayPal donations') !== -1 && en.indexOf('Paypal') === -1, 'en_US fixes PayPal capitalization');
    check(en.indexOf('QR Code:') === -1, 'en_US fixes QR code capitalization');
    check(en.indexOf('Enter your search…') !== -1, 'en_US search placeholder uses clean ellipsis');
    check(en.indexOf('start a a lower') === -1 && en.indexOf('that is way this value') === -1, 'en_US fixes Settings summary typos');
    check(fr.indexOf("liveFor: 'En live '") !== -1 && fr.indexOf("durationMinute: 'm'") !== -1, 'fr_FR uses compact live-card format so spectateurs fits');
    check(de.indexOf("compactK: '\\u00a0Tsd.'") !== -1, 'de_DE uses non-breaking space before Tsd.');

    // 8. PhoneChat CSS & HTML & JS polish checks
    const pcCss = fs.readFileSync('app/PhoneChat/phonechat.css', 'utf8');
    const pcHtml = fs.readFileSync('app/PhoneChat/index.html', 'utf8');
    const pcJs = fs.readFileSync('app/PhoneChat/main.js', 'utf8');
    check(pcCss.indexOf('#7d7396') === -1, 'PhoneChat replaces low-contrast #7d7396 with Meta Grey #9a90b3');
    check(/\.pc-tab\s*{[^}]*min-height:\s*44px/.test(pcCss), 'PhoneChat emote tabs meet 44px touch target');
    check(/\.pc-muted-unmute\s*{[^}]*min-height:\s*44px/.test(pcCss), 'PhoneChat Unmute button meets 44px touch target');
    check(!/\.pc-msg button\.pc-user\s*{[^}]*min-height:\s*44px/.test(pcCss), 'PhoneChat inline username button does not inflate line-1 height');
    check(pcHtml.indexOf('<svg ') !== -1 && pcHtml.indexOf('&#9786;') === -1, 'PhoneChat emote button uses crisp SVG instead of &#9786;');
    check(/if \(tabs\) tabs\.hidden = !S\.channel;/.test(pcJs), 'PhoneChat hides chat filter tabs when no channel is loaded');
    check(/function openPicker\(\)\s*{\s*el\('pc-picker'\)\.hidden = false;\s*el\('pc-jump-latest'\)\.hidden = true;/.test(pcJs), 'PhoneChat hides Jump to latest while emote picker is open');
}

console.log(checks + ' polish regression checks passed');
