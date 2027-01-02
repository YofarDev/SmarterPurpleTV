const assert = require('assert');
const vm = require('vm');
const fs = require('fs');

const storage = {};
const s = {
    PlayVod_isOn: true,
    PlayClip_isOn: false,
    PlayerUI_State: {mode: 2, frames: []},
    Main_values: {ChannelVod_vodId: '42'},
    AddUser_UsernameArray: [],
    localStorage: {getItem: key => storage[key], setItem: (key, value) => (storage[key] = value)},
    OSInterface_PerspectiveAvailable: () => false,
    OSInterface_gettime: () => 0,
    Chat_VodGap: () => 10,
    PlayerUI_Close: () => {},
    PlayVod_jump: () => {},
    Play_DurationSeconds: 1000
};
vm.runInNewContext(fs.readFileSync('app/specific/Perspectives.js', 'utf8'), s);
function observe(t, count) {
    for (let i = 0; i < count; i++) s.PerspectivePeaks_Observe({contentOffsetSeconds: t, message: {fragments: [{text: 'fixture'}]}});
}
for (let t = 0; t <= 100; t += 10) observe(t, t === 80 ? 30 : 3);
assert.deepStrictEqual([...s.PerspectivePeaks.points], [80]);
s.PerspectivePeaks_Clear();
s.PerspectivePeaks_Init();
assert.deepStrictEqual([...s.PerspectivePeaks.points], [80]);
s.PerspectivePeaks_Jump(1);
assert.strictEqual(s.PlayVod_TimeToJump, 64);
observe(700, 100);
observe(710, 1);
assert.strictEqual(s.PerspectivePeaks.points.length, 1);
const entries = [];
s.Perspective_Menu(entries, {});
assert.deepStrictEqual(entries, ['perspectiveNext', 'perspectivePrevious']);
s.Main_values.ChannelVod_vodId = '43';
s.PerspectivePeaks_Init();
assert.strictEqual(s.PerspectivePeaks.points.length, 0);
s.PerspectivePin = {id: '42', clock: 100000, end: 200000};
const data = {7: '43', 11: 90, 12: new Date(190000).toISOString()};
assert(s.Perspective_Overlap(data));
data[12] = new Date(200000).toISOString();
assert(!s.Perspective_Overlap(data));
data[12] = new Date(190000).toISOString();
s.AddUser_UsernameArray = [{id: 'another'}];
assert(!s.Perspective_Overlap(data));

Object.assign(s, {
    Play_isOn: true,
    Play_MultiEnable: false,
    PlayExtra_PicturePicture: true,
    ChatLive_selectedChannel: ['a', 'b'],
    Chat_div: [0, 1].map(n => ({contains: el => el.owner === n})),
    setTimeout: () => 0,
    clearTimeout: () => {}
});
const panel = {style: {}};
Object.assign(s.PerspectiveChat, {mode: 2, panel});
const el = {owner: 1, textContent: 'hello'};
s.PerspectiveChat_Add({nick: 'u', element: el, chat_number: 1});
assert.strictEqual(s.PerspectiveChat.lines.length, 0);
for (let i = 0; i < 30; i++) s.PerspectiveChat_Add({nick: 'u', element: el, chat_number: 1, atuser: true});
assert.strictEqual(s.PerspectiveChat.lines.length, 14);
s.PerspectiveChat_Draw();
assert(panel.textContent.includes('#b  hello'));
el.owner = null;
s.PerspectiveChat_Draw();
assert(!panel.textContent.includes('hello'));
console.log('Perspective peak, overlap and merged feed checks passed');
