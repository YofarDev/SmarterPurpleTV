/* Regression tests for stability, chat, account, timer, and old-WebView compatibility fixes. */
const fs = require('fs'),
    vm = require('vm'),
    assert = require('assert'),
    UglifyJS = require('uglify-js');

let checks = 0;
function check(value, label) {
    assert.ok(value, label);
    checks++;
}

function extractFns(files, names) {
    const wanted = new Set(names);
    const out = [];
    files.forEach(file => {
        UglifyJS.parse(fs.readFileSync(file, 'utf8')).walk(
            new UglifyJS.TreeWalker(node => {
                if (node instanceof UglifyJS.AST_Defun && wanted.has(node.name.name)) {
                    out.push(node.print_to_string());
                }
            })
        );
    });
    return out;
}

// 1. Chat prototype-key words ("constructor", "toString", "valueOf") must never vanish, and emoteURLFromObj avoids Object.values
{
    const fns = extractFns(['app/specific/ChatLive.js', 'app/thirdparty/kapchat.js'], ['ChatLive_EmoteHas', 'emoteURLFromObj', 'extraMessageTokenize']);
    check(fns.length === 3, 'extracted chat emote helpers');
    const s = {
        extraEmotes: [{}],
        twemoji: {parse: w => w},
        chatMention: w => w,
        Main_A_includes_B: (a, b) => String(a).indexOf(b) !== -1,
        ChatLive_EmoteUsed() {}
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    const out = s.extraMessageTokenize('constructor toString valueOf hasOwnProperty ok', 0, 0);
    check(out === 'constructor toString valueOf hasOwnProperty ok', 'prototype-named words stay intact in chat: ' + out);
    check(s.emoteURLFromObj({url_1x: 'https://a/light/1.0', url_4x: 'https://a/light/3.0'}, true) === 'https://a/dark/3.0', 'emoteURLFromObj replaces light with dark without Object.values');
    check(s.emoteURLFromObj({}, false) === '' && s.emoteURLFromObj(null, false) === '', 'emoteURLFromObj handles empty/null safely');
}

// 2. Gifted sub notification matches recipientId to user id and recipient to user name (not swapped)
{
    const fns = extractFns(['app/specific/ChatLive.js'], ['ChatLive_CheckIfSub']);
    check(fns.length === 1, 'extracted ChatLive_CheckIfSub');
    const warns = [];
    const s = {
        ChatLive_Show_SUB: true,
        STR_BR: '<br>',
        STR_ANONYMOUS: 'Anon',
        STR_GIFT_SUB: ' gifted you a sub',
        ChatLive_sub_replace: /\\s/g,
        ChatLive_User_Set: true,
        AddUser_UsernameArray: [{id: '12345', name: 'viewername'}],
        Main_A_equals_B: (a, b) => a === b,
        Main_A_includes_B: (a, b) => String(a).indexOf(b) !== -1,
        ChatLive_CheckIfSubSend() {},
        ChatLive_Warn: msg => warns.push(msg)
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    s.ChatLive_CheckIfSub(
        {
            tags: {
                'msg-id': 'subgift',
                'system-msg': 'Gifter gifted a sub to ViewerName!',
                'display-name': 'Gifter',
                'msg-param-recipient-display-name': 'ViewerName',
                'msg-param-recipient-id': '12345'
            },
            params: ['#chan']
        },
        0
    );
    check(warns.length === 1 && warns[0] === 'Gifter gifted you a sub', 'gifted sub matches active user by id/name');
}

// 3. ChatLive_CleanUser cleans ALL messages even when getElementsByClassName returns a live shrinking HTMLCollection
{
    const fns = extractFns(['app/specific/ChatLive.js'], ['ChatLive_CleanUser']);
    check(fns.length === 1, 'extracted ChatLive_CleanUser');
    const liveList = [];
    const makeEl = id => ({
        id,
        innerHTML: 'msg ' + id,
        classes: new Set(['user42']),
        parentElement: {classes: new Set()}
    });
    for (let i = 0; i < 5; i++) liveList.push(makeEl(i));
    const s = {
        STR_CHAT_MESSAGE_DELETED_ALL: 'deleted',
        STR_CHAT_MESSAGE_DELETED_TIMEOUT: ' timeout ',
        STR_SECONDS: 's',
        STR_SECOND: 's',
        STR_BR: '<br>',
        ChatLive_ClearChatGrey: false,
        ChatLive_ClearChat: true,
        Chat_div: [{getElementsByClassName: () => liveList}],
        Main_AddClassWithEle: (el, cls) => el.classes.add(cls),
        Main_RemoveClassWithEle: (el, cls) => {
            el.classes.delete(cls);
            const idx = liveList.indexOf(el);
            if (idx !== -1) liveList.splice(idx, 1); // simulate live HTMLCollection shrink
        },
        Main_Log() {}
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    s.ChatLive_CleanUser(0, {tags: {'target-user-id': 'user42'}});
    check(liveList.length === 0, 'every message in live HTMLCollection was cleaned (none skipped)');
}

// 4. AddUser_SaveNewUser updates an existing account in place instead of creating duplicates
{
    const fns = extractFns(['app/specific/AddUser.js'], ['AddUser_SaveNewUser']);
    check(fns.length === 1, 'extracted AddUser_SaveNewUser');
    let refreshed = 0,
        cleared = [];
    const s = {
        AddUser_UsernameArray: [{id: '42', name: 'alice', display_name: 'Alice', access_token: 'old', timeout_id: 77}],
        AddUser_UsernameArrayRemoved: {'42': {id: '42'}},
        AddUser_getDeviceCodeToken: 'fresh-token',
        Main_values: {Main_Go: 0},
        Main_Users: 9,
        Main_values_History_data: {'42': {live: ['kept'], vod: [], clip: []}},
        Main_SafeJsonParse: str => JSON.parse(str),
        Main_A_equals_B: (a, b) => a === b,
        Main_clearTimeout: id => cleared.push(id),
        AddUser_SaveUserArray() {},
        AddUser_exit() {},
        Main_HideLoadDialog() {},
        AddUser_SaveNewUserRefreshTokens: pos => {
            if (pos === 0) refreshed++;
        },
        Main_SwitchScreen() {},
        AddUser_getCodeError() {}
    };
    vm.createContext(s);
    vm.runInContext(fns.join('\n'), s);

    s.AddUser_SaveNewUser(JSON.stringify({data: [{id: '42', login: 'alice', display_name: 'AliceNew', profile_image_url: 'img'}]}));
    check(s.AddUser_UsernameArray.length === 1, 're-adding existing account does not create a duplicate');
    check(s.AddUser_UsernameArray[0].access_token === 'fresh-token', 'existing account token updated in place');
    check(s.AddUser_UsernameArray[0].display_name === 'AliceNew', 'existing account profile updated in place');
    check(cleared.indexOf(77) !== -1, 'old refresh timeout cleared');
    check(refreshed === 1, 'main user tokens refreshed when main user re-added');
    check(s.Main_values_History_data['42'].live[0] === 'kept', 'existing user history preserved');
}

// 5. Delayed stream-ended timers (Play_ForbiddenLive, Play_PannelEndStart, PlayVod_loadDataErrorFinish) ignore stale loads
{
    const fns = extractFns(
        ['app/specific/Play.js', 'app/specific/PlayVod.js'],
        ['Play_ForbiddenLive', 'Play_PannelEndStart', 'PlayVod_loadDataErrorFinish']
    );
    check(fns.length === 3, 'extracted stream-ended timer functions');
    const timers = [];
    let endErrors = 0,
        endPlays = 0;
    const s = {
        Main_IsOn_OSInterface: true,
        Play_isOn: true,
        PlayVod_isOn: true,
        PlayClip_isOn: false,
        Play_loadDataId: 100,
        PlayVod_loadDataId: 200,
        Play_data: {data: {14: 'chanA'}},
        STR_FORBIDDEN: 'forbidden',
        STR_410_ERROR: '410',
        STR_PREVIEW_VOD_DELETED: '',
        Main_values: {Main_Go: 0},
        Main_HistoryLive: 99,
        ScreenObj: [{screen: 1}],
        Play_HideBufferDialog() {},
        Play_showWarningMiddleDialog() {},
        Play_showWarningDialog() {},
        PlayExtra_ClearExtra() {},
        Play_EndErrorStart: () => endErrors++,
        Play_PlayEndStart: () => endPlays++,
        Main_setTimeout: fn => {
            timers.push(fn);
            return timers.length;
        }
    };
    vm.createContext(s);
    vm.runInContext('var Play_ForbiddenLiveId, Play_PannelEndStartId, PlayVod_EndErrorId;\n' + fns.join('\n'), s);

    s.Play_ForbiddenLive();
    s.Play_PannelEndStart(1, 0, 0);
    s.PlayVod_loadDataErrorFinish();

    // Viewer moved to a new stream and a new VOD before timers fired
    s.Play_loadDataId = 101;
    s.Play_data.data[14] = 'chanB';
    s.PlayVod_loadDataId = 201;
    timers.forEach(fn => fn());

    check(endErrors === 0, 'stale live forbidden/panel-end timers never hit the next stream');
    check(endPlays === 0, 'stale VOD error timer never hits the next VOD');
}

// 6. Perspectives null safety & pruning detached lines
{
    const s = {
        Play_isOn: true,
        PlayVod_isOn: true,
        PlayClip_isOn: false,
        Play_MultiEnable: true,
        PlayExtra_PicturePicture: false,
        Play_MultiArray: [{data: []}, undefined],
        Play_data: {data: {14: '1'}},
        Main_values: {Play_ChatForceDisable: false, ChannelVod_vodId: '1'},
        PlayerUI_State: {frames: []},
        ChatLive_selectedChannel: ['a', 'b'],
        ChatLive_selectedChannel_id: ['1', '2'],
        ChatLive_Clear() {},
        ChatLive_Init() {},
        Chat_div: [null, null],
        Main_RemoveClass() {},
        Main_AddClass() {},
        setTimeout: () => 1,
        clearTimeout() {},
        localStorage: {getItem: () => '{}', setItem() {}}
    };
    vm.runInNewContext(fs.readFileSync('app/specific/Perspectives.js', 'utf8'), s);
    // Must not throw on undefined multistream slot or null comment.message or null Chat_div
    s.PerspectiveChat_Start(1, 1);
    check(s.PerspectiveChat.mode === 0, 'PerspectiveChat_Start guards missing multistream slot');
    s.PerspectivePeaks_Observe({contentOffsetSeconds: 10, message: null});
    check(true, 'PerspectivePeaks_Observe guards null message');
}

// 7. Old WebView compatibility & wiring source invariants
{
    const kapchat = fs.readFileSync('app/thirdparty/kapchat.js', 'utf8');
    const screensObj = fs.readFileSync('app/specific/ScreensObj.js', 'utf8');
    const chatLive = fs.readFileSync('app/specific/ChatLive.js', 'utf8');
    const settings = fs.readFileSync('app/specific/Settings.js', 'utf8');
    const play = fs.readFileSync('app/specific/Play.js', 'utf8');
    const playExtra = fs.readFileSync('app/specific/PlayExtra.js', 'utf8');
    const playMulti = fs.readFileSync('app/specific/PlayMulti.js', 'utf8');

    check(!/Object\.values\(/.test(kapchat), 'kapchat.js does not rely on Object.values');
    check(!/Object\.values\(/.test(screensObj), 'ScreensObj.js does not rely on Object.values');
    check(!/theme_mode\.includes\(/.test(chatLive), 'ChatLive.js does not rely on Array.prototype.includes');
    check(!/Settings_DisableCodecs\.includes\(/.test(settings), 'Settings.js does not rely on Array.prototype.includes');
    check(/Play_ResetAdLoadState\(\);[\s\S]{0,160}Play_data\.AutoUrl = Play_PreviewURL;/.test(play), 'preview open resets previous stream ad/load state');
    check(/function PlayExtra_UnSetPanel\(\)[\s\S]{0,900}PlayRaid_SetChannel/.test(playExtra), 'leaving PiP re-arms raid follower');
    check(/function Play_Multi_UnSetPanel\([\s\S]{0,2000}PlayRaid_SetChannel/.test(playMulti), 'leaving multistream re-arms raid follower');
}

console.log(checks + ' stability fix checks passed');
