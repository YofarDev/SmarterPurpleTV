/* Run the production Settings -> General -> Back button on home screen logic (#77) against stub DOM:
 * default fallback to Open sidebar, all three actions on top-level screens, empty-screen goSidepanel
 * redirect safety, nested/search screen preservation, browser fallback, and localization coverage. */
const fs = require('fs'),
    vm = require('vm'),
    assert = require('assert'),
    UglifyJS = require('uglify-js');

const built = process.argv.includes('--built');
const jsFiles = built ? ['release/githubio/js/main_uncompressed.js'] : ['app/specific/Settings.js', 'app/specific/Screens.js', 'app/specific/ScreensObj.js'];

const wantedFns = /^(Settings_Obj_default|Screens_HomeBackAction)$/;
const definitions = [];
let homeBackProp = null;
let keyExitMethod = null;

jsFiles.forEach(file => {
    const ast = UglifyJS.parse(fs.readFileSync(file, 'utf8'));
    ast.walk(
        new UglifyJS.TreeWalker(node => {
            if (node instanceof UglifyJS.AST_Defun && wantedFns.test(node.name.name)) {
                definitions.push(node.print_to_string());
            }
            if (node instanceof UglifyJS.AST_VarDef && node.name.name === 'Settings_value' && node.value instanceof UglifyJS.AST_Object) {
                node.value.properties.forEach(prop => {
                    if (prop.key === 'home_back_action') homeBackProp = prop.print_to_string();
                });
            }
            if (
                node instanceof UglifyJS.AST_ObjectKeyVal &&
                node.key === 'key_exit' &&
                node.value instanceof UglifyJS.AST_Function &&
                node.value.argnames.length === 1 &&
                node.value.argnames[0].name === 'goSidepanel'
            ) {
                keyExitMethod = node.value.print_to_string();
            }
        })
    );
});

if (definitions.length !== 2 || !homeBackProp || !keyExitMethod) {
    throw new Error('home_back_action / Screens_HomeBackAction / key_exit definitions not found' + (built ? '; rebuild first' : ''));
}

const settingsValueSource = 'var Settings_value = {' + homeBackProp + '};';
const keyExitSource = 'var BaseKeyExit = ' + keyExitMethod + ';';

let checks = 0;
function check(value, label) {
    assert.ok(value, label);
    checks++;
}

function makeSandbox(actionIndex, onOSInterface) {
    const calls = [];
    const keyFun = function dummyKeyFun() {};
    const ScreenObj = {};
    [0, 1, 4, 7, 8, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 25, 26].forEach(id => {
        ScreenObj[id] = {screen: id, key_fun: keyFun};
    });

    const s = {
        Main_Search: 0,
        Main_Live: 1,
        Main_games: 4,
        Main_UserLive: 7,
        Main_usergames: 8,
        Main_SearchGames: 11,
        Main_SearchLive: 12,
        Main_SearchChannels: 13,
        Main_ChannelContent: 14,
        Main_ChannelVod: 15,
        Main_ChannelClip: 16,
        Main_aGame: 18,
        Main_AGameVod: 19,
        Main_AGameClip: 20,
        Main_HistoryLive: 21,
        Main_Blocked: 25,
        Main_SearchVod: 26,
        Main_IsOn_OSInterface: onOSInterface,
        Main_values: {
            Main_Go: 1,
            Games_return: false,
            Main_BeforeAgame: 4,
            Main_gameSelected_id: 'g1',
            gameSelected_IdOld: 'g0',
            Search_isSearching: true
        },
        ScreenObj: ScreenObj,
        Screens_RemoveAllFocus: screen => calls.push(['removeFocus', screen]),
        Screens_ClearAnimation: screen => calls.push(['clearAnim', screen]),
        Screens_OpenSidePanel: (forceFeed, screen) => calls.push(['openSidePanel', forceFeed, screen]),
        Screens_BasicExit: (to, from) => calls.push(['basicExit', to, from]),
        Screens_exit: screen => calls.push(['screensExit', screen]),
        Main_SwitchScreen: () => calls.push(['switchScreen']),
        Search_init: () => calls.push(['searchInit']),
        Main_removeEventListener: (ev, fn) => calls.push(['removeListener', ev, fn === keyFun]),
        Main_showExitDialog: () => calls.push(['showExitDialog']),
        OSInterface_mclose: close => calls.push(['mclose', close])
    };
    vm.createContext(s);
    vm.runInContext(settingsValueSource + '\n' + definitions.join('\n') + '\n' + keyExitSource, s);
    if (typeof actionIndex === 'number') {
        s.Settings_value.home_back_action.defaultValue = actionIndex;
    }
    return {s, calls};
}

// 1. Default setting contract (1-based before Settings_SetDefaults -> 0 at runtime)
{
    const {s} = makeSandbox(null, true);
    const setting = s.Settings_value.home_back_action;
    check(JSON.stringify(setting.values) === JSON.stringify(['sidebar', 'dialog', 'exit']), 'home_back_action exposes 3 options');
    check(setting.defaultValue === 1, 'home_back_action defaults to 1 (Open sidebar after Settings_SetDefaults)');
}

// 2. Top-level screens follow the configured action when Back is pressed
[1, 7, 4, 21, 25].forEach(screenId => {
    // 0 = Open sidebar
    const run0 = makeSandbox(0, true);
    run0.s.BaseKeyExit.call(run0.s.ScreenObj[screenId]);
    check(
        run0.calls.some(c => c[0] === 'openSidePanel' && c[1] === false && c[2] === screenId) &&
            !run0.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
        'screen ' + screenId + ' with Open sidebar opens sidebar'
    );

    // 1 = Show exit dialog
    const run1 = makeSandbox(1, true);
    run1.s.BaseKeyExit.call(run1.s.ScreenObj[screenId]);
    check(
        run1.calls.some(c => c[0] === 'clearAnim' && c[1] === screenId) &&
            run1.calls.some(c => c[0] === 'removeListener' && c[1] === 'keydown' && c[2] === true) &&
            run1.calls.some(c => c[0] === 'showExitDialog') &&
            !run1.calls.some(c => c[0] === 'openSidePanel' || c[0] === 'mclose'),
        'screen ' + screenId + ' with Show exit dialog shows exit dialog cleanly'
    );

    // 2 = Exit immediately on Android
    const run2 = makeSandbox(2, true);
    run2.s.BaseKeyExit.call(run2.s.ScreenObj[screenId]);
    check(
        run2.calls.some(c => c[0] === 'clearAnim' && c[1] === screenId) &&
            run2.calls.some(c => c[0] === 'mclose' && c[1] === true) &&
            !run2.calls.some(c => c[0] === 'openSidePanel' || c[0] === 'showExitDialog'),
        'screen ' + screenId + ' with Exit immediately closes app via OSInterface_mclose(true)'
    );

    // 2 = Exit immediately in desktop browser falls back to exit dialog without throwing
    const run2Web = makeSandbox(2, false);
    run2Web.s.BaseKeyExit.call(run2Web.s.ScreenObj[screenId]);
    check(
        run2Web.calls.some(c => c[0] === 'showExitDialog') && !run2Web.calls.some(c => c[0] === 'mclose'),
        'screen ' + screenId + ' with Exit immediately in browser falls back to exit dialog'
    );
});

// 3. Empty-screen focus redirect (goSidepanel = true) ALWAYS opens sidebar, never exits or opens exit dialog
[1, 2].forEach(actionIndex => {
    const run = makeSandbox(actionIndex, true);
    run.s.BaseKeyExit.call(run.s.ScreenObj[7], true);
    check(
        run.calls.some(c => c[0] === 'openSidePanel' && c[1] === false && c[2] === 7) &&
            !run.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
        'empty-screen goSidepanel=true still opens sidebar when action=' + actionIndex
    );
});

// 4. Nested and search screens keep existing Back behavior even when action = Show exit dialog or Exit immediately
[1, 2].forEach(actionIndex => {
    // aGame -> Main_BeforeAgame
    const gameRun = makeSandbox(actionIndex, true);
    gameRun.s.BaseKeyExit.call(gameRun.s.ScreenObj[18]);
    check(
        gameRun.calls.some(c => c[0] === 'basicExit' && c[1] === 4 && c[2] === 18) &&
            gameRun.calls.some(c => c[0] === 'switchScreen') &&
            !gameRun.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
        'Main_aGame returns to parent screen when action=' + actionIndex
    );

    // AGameVod / AGameClip -> Main_aGame
    [19, 20].forEach(id => {
        const r = makeSandbox(actionIndex, true);
        r.s.BaseKeyExit.call(r.s.ScreenObj[id]);
        check(
            r.calls.some(c => c[0] === 'basicExit' && c[1] === 18 && c[2] === id) &&
                !r.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
            'screen ' + id + ' returns to Main_aGame when action=' + actionIndex
        );
    });

    // ChannelVod / ChannelClip -> Main_ChannelContent
    [15, 16].forEach(id => {
        const r = makeSandbox(actionIndex, true);
        r.s.BaseKeyExit.call(r.s.ScreenObj[id]);
        check(
            r.calls.some(c => c[0] === 'basicExit' && c[1] === 14 && c[2] === id) &&
                !r.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
            'screen ' + id + ' returns to Main_ChannelContent when action=' + actionIndex
        );
    });

    // Search result screens -> Main_Search
    [11, 12, 13, 26].forEach(id => {
        const r = makeSandbox(actionIndex, true);
        r.s.BaseKeyExit.call(r.s.ScreenObj[id]);
        check(
            r.calls.some(c => c[0] === 'screensExit' && c[1] === id) &&
                r.calls.some(c => c[0] === 'searchInit') &&
                !r.calls.some(c => c[0] === 'showExitDialog' || c[0] === 'mclose'),
            'search result screen ' + id + ' returns to search form when action=' + actionIndex
        );
    });
});

// 5. Settings -> General wiring & language declarations
{
    const settingsSrc = fs.readFileSync('app/specific/Settings.js', 'utf8');
    const generalStart = settingsSrc.indexOf("Settings_DivTitle('general'");
    const playStart = settingsSrc.indexOf("Settings_DivTitle('play'");
    const generalBlock = settingsSrc.slice(generalStart, playStart);
    check(
        generalStart !== -1 &&
            playStart > generalStart &&
            generalBlock.indexOf("'home_back_action'") !== -1 &&
            generalBlock.indexOf('STR_HOME_BACK_ACTION_SIDEBAR') !== -1 &&
            generalBlock.indexOf('STR_HOME_BACK_ACTION_DIALOG') !== -1 &&
            generalBlock.indexOf('STR_HOME_BACK_ACTION_EXIT') !== -1,
        'home_back_action is registered under Settings > General with all 3 option strings'
    );

    const strings = [
        'STR_HOME_BACK_ACTION',
        'STR_HOME_BACK_ACTION_SUMMARY',
        'STR_HOME_BACK_ACTION_SIDEBAR',
        'STR_HOME_BACK_ACTION_DIALOG',
        'STR_HOME_BACK_ACTION_EXIT'
    ];
    const zeroSrc = fs.readFileSync('app/languages/0_Strings.js', 'utf8');
    const enSrc = fs.readFileSync('app/languages/en_US.js', 'utf8');
    const frSrc = fs.readFileSync('app/languages/fr_FR.js', 'utf8');
    strings.forEach(name => {
        check(zeroSrc.indexOf(name) !== -1, name + ' declared in 0_Strings.js');
        check(enSrc.indexOf(name + ' =') !== -1, name + ' defined in en_US.js');
        check(frSrc.indexOf(name + ' =') !== -1, name + ' defined in fr_FR.js');
    });
}

console.log(checks + ' home-back-action checks passed' + (built ? ' (built)' : ''));
