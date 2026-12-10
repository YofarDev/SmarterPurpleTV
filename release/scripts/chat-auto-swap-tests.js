/* Run the production auto chat swap (OLED burn-in option) against stub player state: where the chat
 * goes for every position and layout, and how the setting drives the interval. */
const fs = require('fs'),
    vm = require('vm'),
    assert = require('assert'),
    UglifyJS = require('uglify-js');
const built = process.argv.includes('--built');
const files = built ? ['release/githubio/js/main_uncompressed.js'] : ['app/specific/PlayEtc.js', 'app/specific/Play.js', 'app/specific/Settings.js'];
const wanted = /^(Play_ChatAutoSwapSide|Play_ChatPosition|Settings_ChatAutoSwapStart)$/;
const wantedVars = /^(Play_ChatPositionVal|Play_ChatMirrorPositions|Play_ChatMirrorPositionsFullHeight|Settings_ChatAutoSwapMinutes|Settings_ChatAutoSwapId)$/;
const definitions = [];
files.forEach(file => {
    UglifyJS.parse(fs.readFileSync(file, 'utf8')).walk(
        new UglifyJS.TreeWalker(node => {
            if (node instanceof UglifyJS.AST_Defun && wanted.test(node.name.name)) definitions.push(node.print_to_string());
            if (node instanceof UglifyJS.AST_VarDef && wantedVars.test(node.name.name)) definitions.push('var ' + node.print_to_string() + ';');
        })
    );
});
if (definitions.length !== 8) throw new Error('chat swap code not found' + (built ? '; rebuild first' : ''));

let checks = 0;
function check(value, label) {
    assert.ok(value, label);
    checks++;
}

function sandbox(state) {
    const s = Object.assign(
        {
            Play_isOn: true,
            PlayVod_isOn: false,
            PlayClip_isOn: false,
            Play_MultiEnable: false,
            Play_Multi_MainBig: false,
            PlayExtra_PicturePicture: false,
            Play_isFullScreen: true,
            Play_MaxChatSizeValue: 4,
            Play_ChatSizeValue: 3,
            Play_ChatPositions: 0,
            shown: true,
            sideSwaps: 0,
            Play_chat_container: {style: {}},
            Play_controlsChatPos: 0,
            Play_controls: [{defaultValue: null, setLabel() {}}],
            Main_setItem() {}
        },
        state
    );
    s.Play_isChatShown = () => s.shown;
    s.Play_ChatFullScreenKeyRight = () => s.sideSwaps++;
    vm.createContext(s);
    vm.runInContext(definitions.join('\n'), s);
    return s;
}

//Positions 0..7 go counterclockwise from bottom right, 3 and 7 are centered
[6, 5, 4, 3, 2, 1, 0, 7].forEach((mirror, position) => {
    const s = sandbox({Play_ChatPositions: position});
    s.Play_ChatAutoSwapSide();
    check(s.Play_ChatPositions === mirror && s.Play_controls[0].defaultValue === mirror, 'position ' + position + ' swaps to ' + mirror);
    const left = s.Play_ChatPositionVal.map(value => value.left);
    check(left[mirror] === [75.1, 38.3, 0.2][2 - [75.1, 38.3, 0.2].indexOf(left[position])], 'position ' + position + ' lands on the other side');
    check(s.Play_ChatPositionVal[mirror].top === s.Play_ChatPositionVal[position].top, 'position ' + position + ' keeps its height');
    s.Play_ChatAutoSwapSide();
    check(s.Play_ChatPositions === position, 'position ' + position + ' comes back on the next swap');
});

//Full height chat only has right, center, left
['0.2', '38.3', '75.1'].forEach((left, position) => {
    const s = sandbox({Play_ChatSizeValue: 4, Play_ChatPositions: position});
    s.Play_ChatAutoSwapSide();
    check(s.Play_chat_container.style.left === left + '%', 'full height position ' + position);
});

[
    ['no player', {Play_isOn: false}],
    ['chat hidden', {shown: false}],
    ['multistream with big main window', {Play_MultiEnable: true, Play_Multi_MainBig: true}],
    ['side by side picture in picture', {Play_isFullScreen: false, PlayExtra_PicturePicture: true}]
].forEach(([label, state]) => {
    const s = sandbox(state);
    s.Play_ChatAutoSwapSide();
    check(s.Play_ChatPositions === 0 && s.sideSwaps === 0, label + ' is left alone');
});

[{PlayVod_isOn: true}, {PlayClip_isOn: true}, {Play_isOn: true, Play_MultiEnable: true, Play_isFullScreen: false}].forEach(state => {
    const s = sandbox(Object.assign({Play_isOn: false}, state));
    s.Play_ChatAutoSwapSide();
    check(s.Play_ChatPositions === 6 && s.sideSwaps === 0, 'overlay chat swaps with ' + Object.keys(state).join(', '));
});

{
    const s = sandbox({Play_isFullScreen: false});
    s.Play_ChatAutoSwapSide();
    check(s.sideSwaps === 1 && s.Play_ChatPositions === 0, 'side by side swaps the video and chat, not the overlay position');
}

[0, 1, 3, 5, 10, 15].forEach((minutes, index) => {
    const calls = [];
    const s = sandbox({
        Settings_Obj_default: () => index,
        Main_setInterval: (fun, time, id) => {
            calls.push({fun, time, id});
            return time ? 42 : undefined;
        }
    });
    s.Settings_ChatAutoSwapStart();
    check(calls[0].fun === s.Play_ChatAutoSwapSide && calls[0].time === minutes * 60000, 'option ' + index + ' runs every ' + minutes + ' minutes');
});

console.log(checks + ' chat auto swap checks passed');
