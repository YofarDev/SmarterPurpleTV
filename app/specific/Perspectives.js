// The two original chat trees remain authoritative for deletions, bans and sending.
var PerspectiveChat = {mode: 0, lines: [], timer: null, panel: null, slot: 1};
function PerspectiveChat_Stop() {
    var state = PerspectiveChat;
    clearTimeout(state.timer);
    if (state.panel) Main_RemoveClass('scene2', 'merged-chat');
    if (state.panel && state.panel.parentNode) state.panel.parentNode.removeChild(state.panel);
    state.panel = null;
    state.lines = [];
    state.mode = 0;
}
function PerspectiveChat_Start(mode, slot) {
    var state = PerspectiveChat;
    PerspectiveChat_Stop();
    if (Play_MultiEnable) ChatLive_Clear(1);
    if (!mode) return;
    if (Play_MultiEnable) {
        if (!Play_MultiArray[slot] || !Play_MultiArray[slot].data || !Play_MultiArray[slot].data.length) return;
        ChatLive_Init(1, false, Play_MultiArray[slot].data);
    } else if (!Chat_Id[1]) ChatLive_Init(1);
    state.mode = mode;
    state.slot = slot;
    state.panel = document.createElement('div');
    state.panel.style.cssText =
        'position:absolute;bottom:17%;right:2%;width:30%;max-height:53%;overflow:hidden;background:rgba(12,9,23,.92);color:white;font-size:2.1vh;padding:1vh;z-index:15;word-wrap:break-word';
    Main_AddClass('scene2', 'merged-chat');
    Main_getElementById('scene2').appendChild(state.panel);
    PerspectiveChat_Draw();
}
function PerspectiveChat_Add(msg) {
    var state = PerspectiveChat;
    if (!state.mode || !msg.nick || (state.mode === 2 && !msg.atuser)) return;
    state.lines.push({el: msg.element, channel: ChatLive_selectedChannel[msg.chat_number], number: msg.chat_number});
    if (state.lines.length > 14) state.lines.shift();
}
function PerspectiveChat_Draw() {
    var state = PerspectiveChat;
    if (!state.mode) return;
    if (!Play_isOn || (!Play_MultiEnable && !PlayExtra_PicturePicture) || Main_values.Play_ChatForceDisable) return PerspectiveChat_Stop();
    if (Play_MultiEnable) {
        var source = Play_MultiArray[state.slot] && Play_MultiArray[state.slot].data;
        if (!source || !source[14] || source[14] === Play_data.data[14]) return PerspectiveChat_Start(0, 0);
        if (String(source[14]) !== String(ChatLive_selectedChannel_id[1])) ChatLive_Init(1, false, source);
    }
    state.panel.style.visibility = PlayerUI_State.frames.length ? 'hidden' : 'visible';
    var lines = [],
        kept = [],
        i,
        item;
    for (i = 0; i < state.lines.length; i++) {
        item = state.lines[i];
        if (Chat_div[item.number] && Chat_div[item.number].contains(item.el)) kept.push(item);
    }
    state.lines = kept;
    for (i = Math.max(0, kept.length - 8); i < kept.length; i++) {
        item = kept[i];
        lines.push('#' + item.channel + '  ' + item.el.textContent.slice(0, 110));
    }
    var text = '#' + ChatLive_selectedChannel[0] + '  +  #' + ChatLive_selectedChannel[1] + ' · Read only\n' + lines.join('\n');
    if (state.panel.textContent !== text) {
        state.panel.style.whiteSpace = 'pre-line';
        state.panel.textContent = text;
        state.panel.scrollTop = state.panel.scrollHeight;
    }
    state.timer = setTimeout(PerspectiveChat_Draw, 350);
}

// Count only complete, observed ten-second windows. Keep no chat content.
var PerspectivePeaks = {id: null};
function PerspectivePeaks_Clear() {
    if (PerspectivePeaks.layer && PerspectivePeaks.layer.parentNode) PerspectivePeaks.layer.parentNode.removeChild(PerspectivePeaks.layer);
    PerspectivePeaks = {id: null};
}
function PerspectivePeaks_Init() {
    var id = String(Main_values.ChannelVod_vodId);
    if (PerspectivePeaks.id === id) return;
    PerspectivePeaks_Clear();
    PerspectivePeaks = {id: id, points: [], history: [], bin: null, dirty: true};
    try {
        var cache = JSON.parse(localStorage.getItem('vodHighlights') || '{}');
        if (Array.isArray(cache[id]))
            PerspectivePeaks.points = cache[id]
                .filter(function (t) {
                    return typeof t === 'number' && t >= 0;
                })
                .slice(0, 80);
    } catch (e) {}
}
function PerspectivePeaks_Score(bin, history) {
    var sum = 0,
        squares = 0,
        i,
        value;
    for (i = 0; i < history.length; i++) {
        value = history[i];
        sum += value;
        squares += value * value;
    }
    var mean = sum / history.length;
    return history.length >= 6 && bin >= 8 && bin > mean + 2.5 * Math.max(1, Math.sqrt(Math.max(0, squares / history.length - mean * mean)));
}
function PerspectivePeaks_Observe(comment) {
    if (!PlayVod_isOn || PlayClip_isOn) return;
    PerspectivePeaks_Init();
    var s = PerspectivePeaks,
        t = Math.floor(comment.contentOffsetSeconds / 10) * 10,
        b = s.bin;
    if (!isFinite(t)) return;
    if (!b || b.t !== t) {
        if (!b || t !== b.t + 10) s.history = [];
        else if (b.complete) {
            var score = b.count + 0.6 * b.emotes + 0.4 * b.caps;
            if (PerspectivePeaks_Score(score, s.history) && s.points.indexOf(b.t) < 0 && s.points.length < 80) {
                s.points.push(b.t);
                s.points.sort(function (a, c) {
                    return a - c;
                });
                s.dirty = true;
                try {
                    var cache = JSON.parse(localStorage.getItem('vodHighlights') || '{}');
                    cache[s.id] = s.points;
                    var keys = Object.keys(cache);
                    if (keys.length > 30) delete cache[keys[0] === s.id ? keys[1] : keys[0]];
                    localStorage.setItem('vodHighlights', JSON.stringify(cache));
                } catch (e) {}
            }
            s.history.push(score);
            if (s.history.length > 30) s.history.shift();
        }
        b = s.bin = {t: t, count: 0, emotes: 0, caps: 0, complete: !!b && t === b.t + 10};
    }
    b.count++;
    var parts = (comment && comment.message && comment.message.fragments) || [],
        text = '',
        emote = false;
    for (var i = 0; i < parts.length; i++) {
        if (parts[i].emote) emote = true;
        else text += parts[i].text || '';
    }
    if (emote) b.emotes++;
    if (/[A-Z]{4}/.test(text) && text === text.toUpperCase()) b.caps++;
}
function PerspectivePeaks_Draw(duration) {
    if (!PlayVod_isOn || PlayClip_isOn || !duration || duration < 0) return;
    PerspectivePeaks_Init();
    var s = PerspectivePeaks,
        gap = Chat_VodGap();
    if (!s.points.length || (!s.dirty && s.duration === duration && Math.abs(s.gap - gap) < 1)) return;
    if (!s.layer) {
        s.layer = document.createElement('div');
        s.layer.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none';
        Main_getElementById('progress_bar_inner').appendChild(s.layer);
    }
    s.layer.textContent = '';
    s.duration = duration;
    s.gap = gap;
    s.dirty = false;
    var frag = document.createDocumentFragment();
    s.points.forEach(function (t) {
        if (t < gap || t - gap >= duration) return;
        var dot = document.createElement('span');
        dot.style.cssText = 'position:absolute;bottom:0;background:#ffca58;width:.35vh;height:100%;left:' + ((t - gap) * 100) / duration + '%';
        frag.appendChild(dot);
    });
    s.layer.appendChild(frag);
}
function PerspectivePeaks_Jump(dir) {
    if (!PlayVod_isOn || PlayClip_isOn || !Play_DurationSeconds) return;
    var points = PerspectivePeaks.points || [],
        gap = Chat_VodGap(),
        now = OSInterface_gettime() / 1000;
    for (var i = dir > 0 ? 0 : points.length - 1; i >= 0 && i < points.length; i += dir) {
        var target = Math.max(0, points[i] - gap - 6);
        if ((target - now) * dir > 2 && target < Play_DurationSeconds) {
            PlayerUI_Close(true);
            PlayVod_TimeToJump = target;
            PlayVod_jump();
            return;
        }
    }
    Play_showWarningDialog('No more peaks in loaded chat', 2500);
}

// A pin exists in RAM only. Never persist signed playlists or expose them to the DOM.
var PerspectivePin = null,
    PerspectivePinTimer;
function Perspective_Forget() {
    clearTimeout(PerspectivePinTimer);
    PerspectivePin = null;
}
function Perspective_Account() {
    return AddUser_UsernameArray[0] && AddUser_UsernameArray[0].id;
}
function Perspective_Overlap(data) {
    if (!PerspectivePin || !data || Date.now() > PerspectivePin.until) return false;
    var pin = PerspectivePin,
        start = Date.parse(data[12]);
    return pin && pin.account === Perspective_Account() && data[7] !== pin.id && start < pin.end && start + data[11] * 1000 > pin.clock;
}
function Perspective_Menu(entries, labels) {
    function add(key, label) {
        entries.push('perspective' + key);
        labels['perspective' + key] = label;
    }
    if (PlayerUI_State.mode === 1 && (PlayExtra_PicturePicture || Play_MultiEnable) && !Main_values.Play_ChatForceDisable) {
        if (PerspectiveChat.mode) add('Off', 'Close merged chat');
        for (var i = 1; i < 4; i++) {
            var channel = Play_MultiEnable ? Play_MultiArray[i].data : i === 1 ? PlayExtra_data.data : null;
            if (channel && channel[14] && channel[14] !== Play_data.data[14]) {
                add('All' + i, 'Merge chat with ' + channel[1]);
                add('Mentions' + i, 'Mentions with ' + channel[1]);
            }
        }
    }
    if (PlayerUI_State.mode !== 2) return;
    if (PerspectivePeaks.points && PerspectivePeaks.points.length) {
        add('Next', 'Next chat peak');
        add('Previous', 'Previous chat peak');
    }
    if (!OSInterface_PerspectiveAvailable()) return;
    var status = OSInterface_Perspective('status');
    if (status !== 'off') {
        add('Stop', 'Stop second view · ' + status);
        add('Earlier', 'Second view −0.5 s');
        add('Later', 'Second view +0.5 s');
        add('Align', 'Match shared audio');
        add('Reset', 'Reset timing');
    } else {
        if (PerspectivePin && (Date.now() > PerspectivePin.until || PerspectivePin.account !== Perspective_Account())) Perspective_Forget();
        if (Perspective_Overlap(Main_values_Play_data)) add('Start', 'Watch with ' + PerspectivePin.name);
        add('Pin', 'Pin this VOD for dual view');
        if (PerspectivePin) add('Forget', 'Remove pinned VOD');
    }
}
function Perspective_Action(key) {
    var action = key.slice(11),
        clock = Main_values_Play_data && Date.parse(Main_values_Play_data[12]),
        msg;
    if (action === 'Next' || action === 'Previous') return PerspectivePeaks_Jump(action === 'Next' ? 1 : -1);
    if (action === 'Off' || /^(All|Mentions)/.test(action)) {
        PerspectiveChat_Start(action === 'Off' ? 0 : action.indexOf('All') === 0 ? 1 : 2, Number(action.slice(-1)));
        return PlayerUI_Close(true);
    }
    if (action === 'Forget') Perspective_Forget();
    else if (action === 'Pin') {
        if (!clock || !PlayVod_autoUrl || !PlayVod_playlist || !Play_DurationSeconds) msg = 'VOD source or start time unavailable';
        else {
            Perspective_Forget();
            PerspectivePinTimer = setTimeout(Perspective_Forget, 900000);
            PerspectivePin = {
                account: Perspective_Account(),
                end: clock + Play_DurationSeconds * 1000,
                id: Main_values.ChannelVod_vodId,
                name: Main_values_Play_data[1] || Main_values.ChannelVod_vodId,
                clock: clock,
                url: PlayVod_autoUrl,
                playlist: PlayVod_playlist,
                until: Date.now() + 900000
            };
            msg = 'Pinned for 15 minutes. Open another VOD, then More.';
        }
    } else if (action === 'Start') {
        if (!clock || !Perspective_Overlap(Main_values_Play_data) || Date.now() > PerspectivePin.until) msg = 'Reopen and pin the first VOD';
        else msg = OSInterface_Perspective(action, PerspectivePin, clock);
    } else msg = OSInterface_Perspective(action);
    if (action === 'Start' || action === 'Stop') PlayerUI_Close(true);
    else {
        PlayerUI_Render();
        if (action !== 'Pin' && action !== 'Forget')
            setTimeout(function () {
                if (PlayerUI_Frame() && PlayerUI_Frame().group === 'more') PlayerUI_Render();
            }, 150);
    }
    if (msg) Play_showWarningDialog(msg, 3000);
}
