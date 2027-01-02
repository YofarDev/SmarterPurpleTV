/* Run the production player header visibility & widened font offset logic (#76) against stub DOM:
 * backward-compatible global_font_offset range (-3..+6), calculateFontSize guard, Settings_UpdatePlayerHeader
 * class toggles, dialog scrolling wiring, localization coverage, and CSS contracts. */
const fs = require('fs'),
    vm = require('vm'),
    assert = require('assert'),
    UglifyJS = require('uglify-js');

const built = process.argv.includes('--built');
const jsFiles = built ? ['release/githubio/js/main_uncompressed.js'] : ['app/general/resize.js', 'app/specific/Settings.js'];
const htmlFile = built ? 'release/index.html' : 'app/index.html';

const wantedFns = /^(calculateFontSize|Settings_UpdatePlayerHeader|Settings_Obj_default)$/;
const wantedKeys = new Set(['global_font_offset', 'player_header_bg', 'player_header_size']);
const definitions = [];
const settingProps = [];

jsFiles.forEach(file => {
    const ast = UglifyJS.parse(fs.readFileSync(file, 'utf8'));
    ast.walk(
        new UglifyJS.TreeWalker(node => {
            if (node instanceof UglifyJS.AST_Defun && wantedFns.test(node.name.name)) {
                definitions.push(node.print_to_string());
            }
            if (node instanceof UglifyJS.AST_VarDef && node.name.name === 'Settings_value' && node.value instanceof UglifyJS.AST_Object) {
                node.value.properties.forEach(prop => {
                    if (wantedKeys.has(prop.key)) settingProps.push(prop.print_to_string());
                });
            }
        })
    );
});

if (definitions.length !== 3 || settingProps.length !== 3) {
    throw new Error('player header / font offset definitions not found' + (built ? '; rebuild first' : ''));
}

const settingsValueSource = 'var Settings_value = {' + settingProps.join(',') + '};';

let checks = 0;
function check(value, label) {
    assert.ok(value, label);
    checks++;
}

function makeSandbox(stored) {
    const classes = new Set();
    const playerinfo = {
        classList: {
            add: cls => classes.add(cls),
            remove: cls => classes.delete(cls),
            has: cls => classes.has(cls)
        }
    };
    const settingsScroll = {style: {}};
    const s = {
        Math,
        BodyfontSize: 0,
        scaleFactor: 1,
        currentHeight: 0,
        scaledWidth: 0,
        window: {innerWidth: 1920, innerHeight: 1080},
        document: {body: {style: {}}},
        BrowserTestSetVideoSize() {},
        Main_innerHTML() {},
        Main_getItemInt: (key, def) => (key in stored ? stored[key] : def),
        Main_getElementById: id => (id === 'playerinfo' ? playerinfo : id === 'settings_scroll' ? settingsScroll : null),
        Main_AddClassWithEle: (ele, cls) => ele.classList.add(cls),
        Main_RemoveClassWithEle: (ele, cls) => ele.classList.remove(cls)
    };
    vm.createContext(s);
    vm.runInContext(settingsValueSource + '\n' + definitions.join('\n'), s);
    return {s, classes, playerinfo};
}

// 1. Widened global_font_offset keeps 1-based backward compatibility for -3..+3 and adds +4..+6
{
    const {s} = makeSandbox({});
    const fontSetting = s.Settings_value.global_font_offset;
    check(
        JSON.stringify(fontSetting.values) === JSON.stringify([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]),
        'global_font_offset ranges from -3 to +6'
    );
    check(fontSetting.defaultValue === 4 && fontSetting.values[fontSetting.defaultValue - 1] === 0, 'default global_font_offset stays at 0');

    [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].forEach((expectedOffset, zeroIdx) => {
        const storedIndex = zeroIdx + 1;
        const {s: run} = makeSandbox({global_font_offset: storedIndex});
        run.calculateFontSize();
        check(
            run.BodyfontSize === 29 + expectedOffset,
            'stored index ' + storedIndex + ' computes BodyfontSize ' + (29 + expectedOffset) + 'px at 1080p'
        );
    });

    // Corrupt or out-of-range stored index must never yield NaN font size
    const {s: bad} = makeSandbox({global_font_offset: 99});
    bad.calculateFontSize();
    check(bad.BodyfontSize === 29, 'out-of-range global_font_offset falls back safely to 29px');
}

// 2. Settings_UpdatePlayerHeader toggles dark backdrop and size classes cleanly
{
    const {s, classes} = makeSandbox({});
    // Simulate Settings_SetDefaults 0-based runtime indexing
    s.Settings_value.player_header_bg.defaultValue = 0;
    s.Settings_value.player_header_size.defaultValue = 0;
    s.Settings_UpdatePlayerHeader();
    check(classes.size === 0, 'default header has neither dark nor enlarged classes');

    s.Settings_value.player_header_bg.defaultValue = 1;
    s.Settings_UpdatePlayerHeader();
    check(classes.has('playerinfo-dark') && classes.size === 1, 'dark backdrop sets playerinfo-dark');

    s.Settings_value.player_header_size.defaultValue = 1;
    s.Settings_UpdatePlayerHeader();
    check(
        classes.has('playerinfo-dark') && classes.has('playerinfo-size-large') && !classes.has('playerinfo-size-xlarge'),
        'large size sets playerinfo-size-large alongside dark backdrop'
    );

    s.Settings_value.player_header_size.defaultValue = 2;
    s.Settings_UpdatePlayerHeader();
    check(
        classes.has('playerinfo-dark') && classes.has('playerinfo-size-xlarge') && !classes.has('playerinfo-size-large'),
        'extra large size replaces large with playerinfo-size-xlarge'
    );

    s.Settings_value.player_header_bg.defaultValue = 0;
    s.Settings_value.player_header_size.defaultValue = 0;
    s.Settings_UpdatePlayerHeader();
    check(classes.size === 0, 'returning to gradient + normal clears all header classes');

    // Missing DOM element must not throw
    s.Main_getElementById = () => null;
    s.Settings_UpdatePlayerHeader();
    check(true, 'missing #playerinfo element is handled safely');
}

// 3. Settings dialog scrolling and wiring contracts
const settingsSrc = fs.readFileSync(built ? 'release/githubio/js/main_uncompressed.js' : 'app/specific/Settings.js', 'utf8');
check(/Settings_DialogShow\(obj,\s*STR_UI_SETTINGS,\s*click,\s*true\)/.test(settingsSrc), 'UI settings dialog enables scrolling');
check(/Settings_UpdatePlayerHeader\(\)/.test(settingsSrc), 'Settings_UpdatePlayerHeader is invoked from Settings');

// 4. CSS contracts in HTML
const html = fs.readFileSync(htmlFile, 'utf8');
check(/#playerinfo\.playerinfo-dark/.test(html), 'dark backdrop CSS rule present');
check(/#playerinfo\.playerinfo-size-large/.test(html), 'large header text CSS rule present');
check(/#playerinfo\.playerinfo-size-xlarge/.test(html), 'extra large header text CSS rule present');
check(/\.player-ui-drawer-open\s+#scene_channel_panel\s+#stream_info\s+\.playmaininfo/.test(html), 'drawer-open header width guard present');
check(/\.navigation-settings\s+#dialog_settings\s+\.settings_scroll_container/.test(html), 'settings dialog scroll max-height rule present');

// 5. Localization declarations and English/French definitions (source check)
if (!built) {
    const requiredStrings = [
        'STR_PLAYER_HEADER_BG',
        'STR_PLAYER_HEADER_BG_SUMMARY',
        'STR_PLAYER_HEADER_BG_GRADIENT',
        'STR_PLAYER_HEADER_BG_DARK',
        'STR_PLAYER_HEADER_SIZE',
        'STR_PLAYER_HEADER_SIZE_SUMMARY',
        'STR_PLAYER_HEADER_SIZE_ARRAY'
    ];
    const decl = fs.readFileSync('app/languages/0_Strings.js', 'utf8');
    const en = fs.readFileSync('app/languages/en_US.js', 'utf8');
    const fr = fs.readFileSync('app/languages/fr_FR.js', 'utf8');
    requiredStrings.forEach(name => {
        check(new RegExp('\\b' + name + '\\b').test(decl), name + ' declared in 0_Strings.js');
        check(new RegExp('\\b' + name + '\\s*=').test(en), name + ' defined in en_US.js');
        check(new RegExp('\\b' + name + '\\s*=').test(fr), name + ' defined in fr_FR.js');
    });
}

console.log(checks + ' player header checks passed');
