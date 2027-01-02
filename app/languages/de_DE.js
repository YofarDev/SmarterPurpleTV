/*
 * Copyright (c) 2017–present Felipe de Leon <fglfgl27@gmail.com>
 *
 * This file is part of SmartTwitchTV <https://github.com/fgl27/SmartTwitchTV>
 *
 * SmartTwitchTV is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * SmartTwitchTV is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with SmartTwitchTV.  If not, see <https://github.com/fgl27/SmartTwitchTV/blob/master/LICENSE>.
 *
 */

//Spacing for release maker not trow errors from jshint
function de_DELang() {
    STR_UI = {
        following: 'Gefolgt',
        browse: 'Durchsuchen',
        library: 'Mediathek',
        account: 'Konto',
        switchAccount: 'Konto wechseln',
        liveNow: 'Jetzt live',
        recommended: 'Empfohlen',
        categories: 'Kategorien',
        noAccount: 'Kein Konto',
        welcomeTitle: 'Deine Kanäle, alle an einem Ort',
        welcomeCopy: 'Füge ein Konto hinzu, um zu sehen, wem du folgst, oder durchsuche Live-Kanäle auch ohne Konto.',
        //Key hints: keep {ok} {up} {down} {left} {right} {back} as is, they are drawn as remote key glyphs
        browseHelp: '{up}{down} Blättern    {left}{right} Navigieren    {ok} Ansehen    {up} halten Aktualisieren    {ok} halten Optionen    {back} Zurück',
        channelHelp: '{ok} Ansehen    {up} Tabs    {up} halten Aktualisieren    {left} Navigation    {back} Zurück',
        browseHelpDirect: '{up}{down} Blättern    {left}{right} Navigieren    {ok} Ansehen    {ok} halten Optionen    {back} Zurück',
        railHelp: '{up}{down} Navigieren    {ok} Auswählen    {back} Zurück',
        tabsHelp: '{left}{right} Tabs wechseln    {ok} Auswählen    {back} Zurück',
        recoveryHelp: '{left}{right} Wählen    {ok} Auswählen    {back} Navigation',
        searchHelp: '{ok} Suche bearbeiten / tippen    {left}{right} Typ wählen    {up}{down} Eingabe / Ergebnisse    {back} Zurück',
        settingsNavHelp: '{ok} Auswählen    {left}{right} Ändern    {up} Navigation    {back} Zurück',
        playerHelp: '{up}{down} Wählen    {left}{right} Ändern    {ok} Übernehmen    {back} Zurück',
        playerHelpMenu: '{up}{down} Wählen    {ok} Öffnen    {back} Zurück',
        playerHelpList: '{up}{down} Wählen    {ok} Auswählen    {back} Zurück',
        playerHelpAction: '{up}{down} Wählen    {ok} Übernehmen    {back} Zurück',
        loadingQualities: 'Qualitäten werden geladen…',
        switchTo: 'OK wechselt zu ',
        liveFor: 'Live seit ',
        separator: ' · ',
        watching: 'Zugeschaut ',
        paused: 'Pausiert',
        chat: 'Chat',
        layout: 'Layout',
        more: 'Mehr',
        playback: 'Wiedergabe',
        audio: 'Audio',
        preview: 'Vorschau',
        diagnostics: 'Diagnose',
        channelContent: 'Kanal / Inhalte',
        playPause: 'Wiedergabe / Pause',
        play: 'Abspielen',
        pause: 'Pause',
        channels: 'Kanäle',
        quality: 'Qualität',
        //{quality} is the selected option (Auto), {playing} the quality it is currently playing, e.g. 1080p60 | source
        qualityAutoPlaying: '{quality} ({playing})',
        unavailable: 'In diesem Wiedergabemodus nicht verfügbar',
        settingsHelp: 'Info, Steuerung und Updates',
        loading: 'Deine Kanäle werden geladen…',
        retry: 'Erneut versuchen',
        nobodyLive: 'Gerade ist niemand live. Aktualisiere oder durchsuche Live-Kanäle.',
        authNeeded: 'Verbinde dein Konto erneut, um gefolgte Kanäle zu laden.',
        reconnect: 'Konto neu verbinden',
        error: 'Kanäle konnten nicht geladen werden. Prüfe deine Verbindung und versuche es erneut.',
        //Compact live-card units: Main_formatLiveDuration/Main_formatCompactViewers build the
        //card metadata line from these, no Intl; decimalSeparator is the decimal point only
        compactK: '\u00a0Tsd.',
        compactM: '\u00a0Mio.',
        decimalSeparator: ',',
        durationUnderMinute: '<1\u00a0min',
        durationMinute: '\u00a0min',
        durationHour: '\u00a0h'
    };
    // This is a false/true var change if day comes first in your language eg (27/12/2010) day 27 month 12 year 2010
    //Then copy this and set it to true, if doesn't don't copy it
    Main_IsDayFirst = true;

    // This is the size of side pannel a adjustments may be needed here so it can fit all words in the horizontal axis
    // If it need ajustment or yours language just copy the below line and change it value until it does
    Sidepannel_MoveldefaultMargin = 17;

    //Below are variables to translate
    STR_NUMBER_SEPARATOR = '.';
    STR_KEY_UP_DOWN = 'Bild auf/ab';
    STR_KEY_MEDIA_FF = 'oder Medientasten Vor-/Zurückspulen';
    STR_GUIDE_EXTRA = 'oder Taste 2 drücken';
    STR_GUIDE_EXTRA2 = 'oder Medientaste Nächster Titel';
    STR_REFRESH = 'Aktualisieren';
    STR_SEARCH = 'Suche';
    STR_SETTINGS = 'Einstellungen';
    STR_CONTROLS = 'Steuerung';
    STR_ABOUT = 'Info';
    STR_HIDE = 'Ausblenden';
    STR_SEARCH_EMPTY = 'Du hast keinen Suchbegriff eingegeben';
    STR_SEARCH_RESULT_EMPTY = 'Keine Suchergebnisse gefunden';
    STR_SWITCH = 'Ansicht wechseln';
    STR_SWITCH_USER = 'Benutzeransicht wechseln';
    STR_SWITCH_VOD = 'VODs oder Highlights';
    STR_SWITCH_CLIP = 'Zeitraum ändern';
    STR_GO_TO = 'Gehe zu';
    STR_USER = 'Benutzer';
    STR_LIVE = 'Live';
    STR_GAMES = 'Spiele';
    STR_PLAYING = 'Spielt';
    STR_FOR = 'für';
    STR_WATCHING = 'Zuschauzeit';
    STR_WAITING = 'Wartezeit';
    STR_SINCE = 'Seit';
    STR_AGAME = 'Ein Spiel';
    STR_PLACEHOLDER_PASS = 'Passwort eingeben...';
    STR_PLACEHOLDER_SEARCH = 'Suchbegriff eingeben ...';
    STR_PLACEHOLDER_OAUTH = 'Autorisierungsschlüssel eingeben ...';
    STR_PLACEHOLDER_USER = 'Benutzernamen eingeben und Enter drücken ...';
    STR_PLACEHOLDER_PRESS = 'Drücke Enter oder die Auswahltaste, um';
    STR_CHANNELS = 'Kanäle';
    STR_CHANNEL = 'Kanal';
    STR_GOBACK_START = 'Zurück zur vorherigen Ansicht: Zurück drücken';
    STR_IS_OFFLINE = 'ist beendet';
    STR_CHECK_HOST = ', prüfe Host';
    STR_IS_SUB_ONLY = 'Dieses Video ist nur für Abonnenten verfügbar';
    STR_IS_SUB_ONLY_ERROR = 'ist nur für Abonnenten.';
    STR_NOKEY_GENERAL_WARN = ' Öffne „Konto“ im Menü.';
    STR_REFRESH_PROBLEM = 'Verbindung fehlgeschlagen oder keine Inhalte verfügbar. Versuche zu aktualisieren';
    STR_REFRESH_PROBLEM_ENTER = 'Verbindung fehlgeschlagen oder keine Inhalte verfügbar. Versuche zu aktualisieren.';
    STR_REFRESH_PROBLEM_ENTER_LANG =
        'Verbindung fehlgeschlagen oder keine Inhalte in dieser Sprache. Ändere die Inhaltssprache (links halten) oder drücke OK zum Aktualisieren';
    STR_NO = 'Nein';
    STR_FOR_THIS = 'für diesen Inhalt';
    STR_PLAYER_PROBLEM = 'Verbindung fehlgeschlagen, Videoinhalt kann nicht geladen werden, wird beendet ...';
    STR_VODS = 'VODs';
    STR_HIGHLIGHTS = 'Highlights';
    STR_CLIPS = 'Clips';
    STR_CONTENT = 'Inhalte';
    STR_STREAM_ON = 'Gestreamt am';
    STR_DURATION = 'Dauer';
    STR_VIEW = 'Anzeigen';
    STR_VIEWS = 'Aufrufe';
    STR_VIEW_ONE = 'Aufruf';
    STR_VIEWER = 'Zuschauer';
    STR_VIEWERS = 'Zuschauer';
    STR_EXIT_AGAIN = 'Zum Beenden erneut drücken';
    STR_EXIT_AGAIN_PICTURE = 'Erneut drücken, um Bild-in-Bild zu beenden';
    STR_EXIT_AGAIN_MULTI = 'Erneut drücken, um Multistream zu beenden';
    STR_EXIT_MESSAGE = 'Möchtest du Smarter Purple TV wirklich beenden?';
    STR_EXIT = 'Beenden';
    STR_CHANGELOG = 'Änderungsprotokoll';
    STR_FULL_CHANGELOG = 'Vollständiges Änderungsprotokoll';
    STR_CHANGELOG_SUMMARY = 'Das sind die neuesten Änderungen. Die vollständige Liste findest du unter diesem Link:';
    STR_UPDATE = 'Zum Aktualisieren klicken';
    STR_UPDATE_CHECK = 'Nach Updates suchen';
    STR_UPDATE_CHECKING = 'Suche nach Updates ...';
    STR_UPDATE_CHECKING_FAIL = 'Update-Prüfung fehlgeschlagen';
    STR_NO_UPDATES = 'Die App ist auf dem neuesten Stand';
    STR_UPDATE_CHANGELOG = 'Updates & Änderungen';
    STR_UPDATE_LATEST = 'Letzte Änderung:';
    STR_UPDATE_FAIL = 'Update fehlgeschlagen, bitte manuell versuchen!';
    STR_UPDATE_FAIL_DOWNLOAD = 'Update konnte nicht heruntergeladen werden. Bitte manuell versuchen';
    STR_UPDATE_AVAILABLE = 'APK-Update verfügbar';
    STR_WEB_UPDATE_AVAILABLE = 'Web-Update verfügbar';
    STR_UPDATE_CHECK_SIDE = ', Updates findest du in der Seitenleiste';
    STR_UPDATE_LAST_CHECK = 'Zuletzt geprüft:';
    STR_UPDATE_OPT = 'Update-Optionen';
    STR_UPDATE_CHECK_FOR = 'Im Hintergrund nach Updates suchen';
    STR_UPDATE_SHOW = 'Update-Dialog anzeigen, wenn Updates verfügbar sind';
    STR_UPDATE_SHOW_ARRAY = ['Ja', 'Nur eine Kurzmeldung', 'Nein'];
    STR_UPDATE_START = 'Update gestartet. Das kann einige Sekunden dauern, bitte warten!';
    STR_UPDATE_PLAY = 'Wenn der Play Store das Update nicht anzeigt, versuche es in ein paar Minuten erneut!';
    STR_UPDATE_ERROR = 'Dafür brauchst du die APK-Version 3.0.303 oder neuer, bitte aktualisiere auf dem alten Weg!';
    STR_UPDATE_WARNING_OK = 'App erfolgreich aktualisiert';
    STR_CLOSE = 'Schließen';
    STR_MINIMIZE = 'Minimieren';
    STR_CANCEL = 'Abbrechen';
    STR_RERUN = 'Wiederholung';
    STR_LIVE_CHANNELS = 'Kanäle live';
    STR_LIVE_HOSTS = 'Hosts';
    STR_LIVE_GAMES = 'Spiele live';
    STR_USER_CHANNEL = 'Gefolgte Kanäle';
    STR_USER_MY_CHANNEL = 'Mein Kanal';
    STR_USER_ADD = 'Benutzer hinzufügen';
    STR_USER_REMOVE = 'Benutzer entfernen';
    STR_USER_ERROR = 'Benutzer existiert nicht';
    STR_USER_HOSTING = 'hostet';
    STR_USER_HOSTED_BY = 'gehostet von';
    STR_USER_SET = 'bereits gesetzt';
    STR_USER_MAKE_ONE = 'Wechseln zu';
    STR_USER_NUMBER_ONE = 'Der erste Benutzer sieht den Live-Kanal-Feed und kann folgen/entfolgen';
    STR_ADD_USER_SH = 'Füge einen Twitch-Benutzer hinzu, um hier seine gefolgten Inhalte zu sehen';
    STR_CLIP_DAY = '24 Std';
    STR_CLIP_WEEK = '7 Tage';
    STR_CLIP_MONTH = '30 Tage';
    STR_CLIP_ALL = 'alle';
    STR_JUMP_TIME = 'Springe';
    STR_JUMP_TIME_CLICK_AGAIN = 'Zum Springen erneut drücken';
    STR_JUMP_T0 = 'zu';
    STR_JUMP_CANCEL = 'Sprung abgebrochen';
    STR_JUMP_TIME_BIG = ', Sprungzeit länger als die Dauer';
    STR_SEC = 'Sek';
    STR_MIN = 'Min';
    STR_MS = 'ms';
    STR_HR = 'Std';
    STR_SOURCE = 'Quelle';
    STR_TWITCH_TV = 'Smarter Purple TV';
    STR_CLOSE_THIS = 'Zurück oder OK drücken, um das zu schließen';
    STR_CLOSE_THIS2 = 'Zurück drücken, um das zu schließen';
    STR_CLOSE_THIS3 = 'Zurück drücken, um den Update-Dialog anzuzeigen, oder OK, um das zu schließen';
    STR_PLAYER = 'Player:';
    STR_CHAT = 'Chat:';
    STR_CHAT_SHOW = 'Chat anzeigen';
    STR_CURRENT_VERSION = 'Installierte Version';
    STR_LATEST_VERSION = 'neueste verfügbare Version';
    STR_CONTROLS_MAIN_2 =
        'Video abspielen: Mit dem Steuerkreuz (hoch/runter/links/rechts) navigieren, OK, Wiedergabe/Pause, Medientaste Vorheriger Titel oder Taste 1 drücken';
    STR_CONTROLS_MAIN_3 = 'Inhalt der Ansicht aktualisieren:';
    STR_CONTROLS_MAIN_4 = 'App beenden: In der Seitenleiste auf „Beenden“ klicken';
    STR_CONTROLS_MAIN_5 = 'App zwangsweise schließen: Zurück halten, bis sie automatisch geschlossen wird';
    STR_CONTROLS_MAIN_6 = 'Ansicht wechseln: Zurück drücken, dann Steuerkreuz hoch/runter oder ' + STR_KEY_UP_DOWN + ' ' + STR_KEY_MEDIA_FF;
    STR_CONTROLS_MAIN_10 =
        'Suche starten: In der Seitenleiste auf „Suche“ klicken, Suchbegriff eingeben und auf der Bildschirmtastatur Enter drücken, dann eine der Suchoptionen wählen';
    STR_CONTROLS_MAIN_14 = 'Über diese App: In der Seitenleiste auf „Info“ klicken';
    STR_ABOUT_INFO_1 = 'Dies ist ein Twitch-Client für Android TV, kostenlos für alle, die ihn nutzen möchten.';
    STR_ABOUT_INFO_2 =
        'Diese App steht in keiner Verbindung zu Twitch. Sie ist von Nutzern entwickelt und nur möglich, weil Twitch die gesamte API bereitstellt, mit der die App Twitch-Inhalte anzeigen kann.';
    STR_ABOUT_INFO_2_SOURCE = 'Diese Version der App ist nur zum Testen im Browser gedacht!';
    STR_ABOUT_INFO_3 = 'Kontakt:';
    STR_ABOUT_INFO_4 = 'Dies ist eine Open-Source-App unter der GNU General Public License v3.0, schau sie dir auf GitHub an:';

    STR_ABOUT_INFO_6 = 'Die Abhängigkeiten der App findest du unter diesem Link:';
    STR_ABOUT_INFO_18 = 'Unterstützung für Smartphones und Tablets:';
    STR_ABOUT_INFO_19 =
        'Die App lässt sich auf Smartphones und Tablets nutzen, ist aber hauptsächlich für Fernseher gedacht. Die Unterstützung anderer Geräte ist eingeschränkt, deshalb gibt es die App nicht im Play Store. Über den Link unten kannst du die neueste APK herunterladen und die App manuell auf einem Smartphone oder Tablet installieren:';

    STR_CONTROLS_PLAY_0 = 'oder über die Steuerung unten im Player';
    STR_CONTROLS_PLAY_1 = 'Infobereich anzeigen: OK oder Steuerkreuz drücken, wenn Chat und Live-Kanal-Feed nicht angezeigt werden';
    STR_CONTROLS_PLAY_2 = 'Video schließen: Zweimal Zurück oder die Medientaste Stopp drücken';
    STR_CONTROLS_PLAY_3 = 'Video pausieren/abspielen: Infobereich öffnen und auf das Pause-Symbol klicken';
    STR_CONTROLS_PLAY_4 = 'Vorschau-Feed anzeigen: Steuerkreuz hoch';
    STR_CONTROLS_PLAY_5 = 'Videoqualität ändern: Unten im Player die Option „Qualität“ wählen';
    STR_CONTROLS_PLAY_6 = 'Video neu laden (falls es hängt): Videoqualität auf dieselbe Qualität setzen';
    STR_CONTROLS_PLAY_7 = 'Chat ein- oder ausblenden: Steuerkreuz runter oder Taste 3 ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_8 = 'Chatposition ändern: Steuerkreuz links, Bild auf oder die Zurückspultasten (nur VODs und Clips) ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_9 = 'Chatgröße ändern: Steuerkreuz rechts, Bild ab ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_10 = 'Helligkeit des Chat-Hintergrunds ändern: Über die Steuerung unten im Player';
    STR_CONTROLS_PLAY_11 =
        'Chat in einem Live-Stream neu laden (falls er hängt oder nicht lädt): Unten im Player die Option „Chat erzwungen deaktivieren“ wählen (zweimal klicken)';
    STR_CONTROLS_PLAY_12 = 'Suche starten: Infobereich öffnen, mit dem Steuerkreuz (links/rechts) zu „Suche“ navigieren und OK drücken';
    STR_CONTROLS_PLAY_13 =
        'Alle Medientasten werden unterstützt (Wiedergabe, Pause, Stopp, Nächster Titel, Vorspulen usw. ...), manche dienen als Kurzbefehle für Audio- und Videomodi';
    STR_CONTROLS_PLAY_14 =
        'Chat und Video (nebeneinander): Taste 2 oder die Medientaste Vorspulen. Wechselt außerdem zwischen Bild-in-Bild und dem 50/50-Modus';
    STR_CONTROLS_PLAY_15 = 'Letztes VOD des Kanals öffnen: Taste 7 (beim Ansehen eines Live-Streams oder in einem Kanal)';
    STR_F_DISABLE_CHAT = 'Chat erzwungen deaktivieren';
    STR_OAUTH_IN =
        'Mit einem Schlüssel kann die App mit deinem Benutzer auf den Chat zugreifen, um Nachrichten zu senden und deine Emote-Liste abzurufen (so kannst du im Chat verschenkte Abos erhalten), Kanälen folgen/entfolgen und manche Benutzerinhalte schneller laden.<br><br>Ein Schlüssel ist nicht zwingend und kann jederzeit später hinzugefügt werden.<br><br>Im Zweifel lies den Inhalt dieses Links:<br><br>%x<br><br>Auf manchen Geräten brauchst du eine Maus, um die Autorisierung abzuschließen, da du bestimmte Aktionen eventuell manuell per Klick bestätigen musst.<br><br>Schlüssel hinzufügen für';
    STR_USER_CODE = 'Autorisierungsschlüssel hinzufügen';
    STR_USER_CODE_OK = 'Schlüssel erfolgreich hinzugefügt';
    STR_KEY_BAD = 'Schlüsseltest fehlgeschlagen, ein neuer Schlüssel muss hinzugefügt werden';
    STR_OAUTH_WRONG = 'Du versuchst, einen Schlüssel hinzuzufügen für Benutzer';
    STR_OAUTH_WRONG2 = 'aber dieser Schlüssel gehört zu Benutzer';
    STR_FOLLOWING = 'Gefolgt';
    STR_FOLLOW = 'Nicht gefolgt';
    STR_IS_SUB_NOOAUTH = 'und du hast keinen Autorisierungsschlüssel hinzugefügt, daher kann die App deinen Abo-Status nicht prüfen.';
    STR_IS_SUB_NOT_SUB = 'und du hast diesen Kanal nicht abonniert';
    STR_IS_SUB_IS_SUB = 'Du hast diesen Kanal abonniert, aber ein unbekanntes Problem verhindert die Wiedergabe.';
    STR_OAUTH_FAIL = 'Autorisierungsprüfung mit dem angegebenen Schlüssel fehlgeschlagen, bitte prüfen und erneut versuchen';
    STR_OAUTH_FAIL_USER = 'Der hinzugefügte Schlüssel gehört nicht zum Benutzer';
    STR_NOKEY = 'Anmelden';
    STR_NOKEY_WARN = 'Du musst einen Benutzer festlegen, um Kanälen zu folgen oder zu entfolgen.';
    STR_FOLLOW_ISSUE =
        'Drittanbieter-Apps können Kanälen nicht mehr folgen oder entfolgen. Die Schaltfläche erscheint nur, wenn du einem Kanal bereits folgst.';
    STR_NOKUSER_WARN = 'Melde dich an, um die Kanäle zu sehen, denen du folgst.';
    STR_RESET = 'Neustart von';
    STR_CLIP = 'Clip';
    STR_CHANNEL_CONT = 'Kanalinhalte';
    STR_NET_DOWN = 'Keine Netzwerkverbindung. Die App benötigt eine Internetverbindung.';
    STR_NET_UP = 'Netzwerkverbindung wiederhergestellt';
    STR_FOLLOWERS = 'Follower';
    STR_FOLLOWER = 'Follower';
    STR_CANT_FOLLOW = ', um Kanälen zu folgen oder zu entfolgen';
    STR_GAME_CONT = 'Spielinhalte';
    STR_YES = 'Ja';
    STR_REMOVE_USER = 'Möchtest du diesen Benutzer wirklich entfernen';
    STR_PLACEHOLDER_PRESS_UP = 'Drücke Hoch, um';
    STR_FOLLOW_GAMES = 'Gefolgte Live-Spiele';
    STR_USER_GAMES_CHANGE = 'Wechseln zwischen';
    STR_GUIDE = 'Hoch halten';
    STR_MONTHS = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'];
    STR_DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    STR_STARTED = 'Gestartet:';
    STR_VIDEOS = 'Videos';
    STR_REPLAY = 'Wiederholen';
    STR_STREAM_END = 'Beenden in';
    STR_STREAM_END_EXIT = '„Zurück“ drücken zum Beenden';
    STR_FEATURED = 'Startseite';
    STR_CREATED_AT = 'Erstellt';
    STR_OPEN_BROADCAST = 'VOD öffnen';
    STR_OPEN_LAST_BROADCAST = 'Letztes VOD öffnen';
    STR_IS_LIVE = 'Ist jetzt live';
    STR_OPEN_REWIND = 'Rückblick öffnen';
    STR_OPEN_REWIND_SUMMARY = 'Das vollständige VOD zum Zurückspulen öffnen';
    STR_OPEN_REWIND_FAIL = 'Kein Rückblick für diesen Live-Stream';
    STR_SHOW_ISLIVE_WARNING = 'Hinweis „Streamer ist live“ anzeigen';
    STR_SHOW_ISLIVE_WARNING_SUMMARY =
        'Beim Ansehen eines Clips oder VODs kann die App prüfen, ob der Streamer live ist. Wenn aktiviert, erscheint ein Hinweis. Den Live-Stream öffnest du über die Steuerung unten im Player.';
    STR_OPEN_CHAT = 'Klicke, um den Chat zu öffnen, oder warte, bis der Stream wieder live ist.';
    STR_STAY_OPEN = 'Im Stream bleiben';
    STR_STAY_OPEN_SUMMARY = 'Im Stream bleiben; die App prüft regelmäßig, ob er wieder live ist.';
    STR_STAY_CHECK = 'Prüfe, ob der Stream live ist, in:';
    STR_STAY_CHECKING = 'Prüfe, ob der Stream live ist ...';
    STR_STAY_CHECK_LAST = 'Letztes Ergebnis:';
    STR_STAY_IS_OFFLINE = 'Der Stream war offline';
    STR_NO_BROADCAST = 'Kein VOD';
    STR_NO_BROADCAST_WARNING = 'Für diesen Clip gibt es keine VODs';
    STR_LAST_VOD_NOT_FOUND = 'Für diesen Kanal gibt es keine VODs';
    STR_NO_CHAT = 'und deshalb keinen Chat';
    STR_IS_NOW = 'ist jetzt';
    STR_OPEN_HOST = 'Gehosteten Kanal öffnen';
    STR_SETTINGS_PLAYER = 'Player';
    STR_SETTINGS_BUFFER_SIZE = 'Start-Puffergröße:';
    STR_SETTINGS_BUFFER_SIZE_SHORT_SUMMARY = 'Legt die Start-Puffergröße fest';
    STR_SETTINGS_BUFFER_SIZE_SUMMARY =
        'Legt fest, wie viele Daten vor dem Start der Wiedergabe gepuffert werden. Dieser Wert hat nichts mit der maximalen Puffergröße zu tun, die vom verfügbaren RAM des Geräts abhängt. Ein niedrigerer Wert startet die Wiedergabe schneller und wird allgemein empfohlen. Ein höherer Wert verbessert die Leistung selten und kann Verzögerungen verursachen.';
    STR_SETTINGS_BUFFER_LIVE = 'Start-Puffer für Live-Streams';
    STR_SETTINGS_BUFFER_VOD = 'Start-Puffer für Videos (vergangene Übertragungen und Highlights)';
    STR_SETTINGS_BUFFER_CLIP = 'Start-Puffer für Clips';
    STR_SETTINGS_LANG = 'Sprache';
    STR_LOADING_CHAT = 'Chat: Verbinde mit';
    STR_LOADING_FAIL = 'Zeitüberschreitung bei der Verbindung, Anmeldung fehlgeschlagen ...';
    STR_CHAT_CONNECTED = 'Chat: Verbunden';
    STR_CHAT_SEND_DELAY = 'Nachricht gesendet. Wegen der Chat-Verzögerung erscheint sie gleich im Chat.';
    STR_CHAT_DELAY = 'Chat: Verzögerung';
    STR_VOD_HISTORY_BASE = 'Wiedergabe von vorne starten oder dort fortsetzen, wo du zuletzt aufgehört hast.';
    STR_VOD_HISTORY = STR_VOD_HISTORY_BASE + ' VOD?';
    STR_VOD_HISTORY_FORM_LIVE = STR_VOD_HISTORY_BASE + ' LIVE?';
    STR_FROM = 'Ab:' + STR_BR;
    STR_FROM_START = STR_FROM + 'Anfang';
    STR_CHAT_END = 'Chat: Der Chat ist beendet!';
    STR_RECENT = ', Neueste';
    STR_VIWES = ', Meiste Aufrufe';
    STR_NOKEY_VIDEO_WARN = 'Füge einen Benutzer hinzu, um auf gefolgte Videos zuzugreifen.';
    STR_SWITCH_TYPE = 'Neueste oder meistgesehene';
    STR_ENABLE = 'Aktivieren';
    STR_ENABLED = 'Aktiviert';
    STR_DISABLE = 'Deaktivieren';
    STR_DISABLED = 'Deaktiviert';
    STR_DARK_MODE = 'Dunkler Modus';
    STR_BRIGHT_MODE = 'Heller Modus';
    STR_RESTORE_PLAYBACK_WARN = 'Die App wurde während der Wiedergabe geschlossen. Vorherige Sitzung wird wiederhergestellt...';
    STR_RESTORE_PLAYBACK = 'Vorherige Wiedergabe wiederherstellen';
    STR_RESTORE_PLAYBACK_SUMMARY =
        'Die App speichert den Wiedergabefortschritt, falls sie unbeabsichtigt geschlossen wird. Beim Wechsel zwischen Apps kann dem System der Speicher ausgehen, wodurch die App geschlossen wird. Beim erneuten Öffnen wird die vorherige Wiedergabe fortgesetzt.';
    STR_CHAT_FONT = 'Chat-Schriftgröße';
    STR_VIDEOS_ANIMATION = 'Animierte Video-Vorschaubilder';
    STR_VIDEOS_ANIMATION_SUMMARY =
        'Wenn ein VOD oder Highlight ausgewählt ist, wird das Vorschaubild animiert, sofern es eine animierte Version gibt (Hinweis: nicht jedes Video hat eine).';
    STR_SIDE_PANEL = 'Seitenleiste: Steuerkreuz links oder Zurück drücken';
    STR_SIZE = 'Größe';
    STR_BRIGHTNESS = 'Helligkeit';
    STR_FORBIDDEN = 'Dieser Inhalt ist in deiner Region eingeschränkt oder nur über die offizielle Twitch-App verfügbar.';
    STR_JUMPING_STEP = 'Sprungweite';
    STR_SECOND = 'Sekunde';
    STR_SECONDS = 'Sekunden';
    STR_MINUTE = 'Minute';
    STR_MINUTES = 'Minuten';
    STR_CLOCK_OFFSET = 'Uhrzeit-Versatz';
    STR_CLOCK_OFFSET_SUMMARY = 'Passt die Hauptuhr der App an deinen gewünschten Zeitversatz an.';
    STR_CLOCK_AM_PM = 'Uhrzeitformat';
    STR_CLOCK_AM_PM_SUMMARY = '24 Std., 12 Std. mit AM/PM oder 12 Std. einstellen.';
    STR_CONTENT_LANG = 'Inhaltssprache';
    STR_CONTENT_LANG_SUMMARY = 'Die Sprache der angezeigten Inhalte: Live-Streams, VODs, Clips.';
    STR_APP_LANG = 'App-Sprache';
    STR_APP_LANG_SUMMARY = 'Die Sprache der App-Texte.';
    STR_LANG_ALL = 'Alle';
    STR_NO_GAME = 'Kein Spiel dafür gefunden';
    STR_EMPTY = 'Leer';
    STR_JUMP_BUFFER_WARNING = 'Springen ist während des Pufferns nicht möglich';
    STR_CHAT_DISABLE = 'Der Chat ist derzeit deaktiviert. Du kannst ihn mit der Option „Chat erzwungen deaktivieren“ unten im Player aktivieren.';
    STR_CLIP_FAIL = 'Dieser Clip bzw. dieses Video konnte nicht geladen werden. Wiederholen nicht möglich';
    STR_CHAT_BRIGHTNESS = 'Helligkeit des Chat-Hintergrunds';
    STR_PLAY_NEXT = 'Als Nächstes abspielen';
    STR_PLAY_NEXT_IN = 'Nächstes startet in';
    STR_PLAY_ALL = 'Alle abspielen';
    STR_AUTO_PLAY_NEXT = 'Nächsten Clip automatisch abspielen';
    STR_SIDE_PANEL_BACK_MAIN_MENU = 'Zurück zum Hauptmenü';
    STR_UP = 'Hoch drücken';
    STR_HOLD_UP = '{up} halten';
    STR_LIVE_FEED = 'Live-Feed';
    STR_VOD_DIALOG = 'VOD-Startdialog';
    STR_VOD_DIALOG_SUMMARY = 'Legt fest, wie VODs aus deinem Verlauf abgespielt werden. „Immer von Anfang an“ gilt auch für VOD-Vorschauen.';
    STR_VOD_DIALOG_START = 'Immer von Anfang an';
    STR_VOD_DIALOG_LAST = 'Immer ab der letzten Stelle';
    STR_VOD_DIALOG_SHOW = 'Immer fragen';
    STR_END_DIALOG_OPT = 'Optionen für den Player-Enddialog';
    STR_END_DIALOG_SETTINGS = 'Zeitlimit des Player-Enddialogs';
    STR_END_DIALOG_SETTINGS_SUMMARY =
        'Wenn ein Live-Stream, VOD oder Clip endet, erscheint ein Dialog mit Optionen für das, was als Nächstes passiert. Lege die Zeit (in Sekunden) fest, nach der die Standardoption ausgeführt wird.';
    //TODO improve more after this
    STR_END_DIALOG_DISABLE = 'Timer deaktivieren';
    STR_CHAT_SIZE = 'Chatgröße';
    STR_CHAT_POS = 'Chatposition';
    STR_CHAT_VIDEO_MODE = 'Videomodus';
    STR_CHAT_SIDE_FULL = 'Vollbild';
    STR_CHAT_PP_SIDE_FULL = 'Groß plus kleines Bild';
    STR_CHAT_SIDE = 'Nebeneinander, Video und Chat';
    STR_CHAT_5050 = '50/50 und Chats';
    STR_SPEED = 'Geschwindigkeit';
    STR_QUALITY = 'Qualität';
    STR_NORMAL = 'Normal';
    STR_AUTO = 'Auto';
    STR_VERY_LOW = 'Sehr niedrig';
    STR_LOW = 'Niedrig';
    STR_HIGH = 'Hoch';
    STR_VERY_HIGH = 'Sehr hoch';
    STR_THUMB_RESOLUTION = 'Qualität der Vorschaubilder';
    STR_THUMB_RESOLUTION_SUMMARY =
        'Standardauflösung der Vorschaubilder für Live-Streams, Videos und Spiele (gilt nicht für Clips). Ein niedrigerer Wert lässt die App schneller laden, die Vorschaubilder können aber unscharf wirken.';
    STR_PAYPAL_SUMMARY = 'Spenden per PayPal, über den Link oder QR-Code:';
    STR_BITCOIN_SUMMARY = 'Spenden per Bitcoin, über die Wallet-Adresse oder den QR-Code:';
    STR_PLAYER_PROBLEM_2 = 'Verbindung fehlgeschlagen, Stream-Infos können nicht geladen werden';
    STR_PLAYER_RESYNC = 'Player neu starten';
    STR_PLAYER_MULTI_ALL = 'Alle';
    STR_QUALITY_PP = ['Klein', 'Groß', STR_PLAYER_MULTI_ALL];
    STR_QUALITY_MULTI = [STR_PLAYER_MULTI_ALL, 'Oben links', 'Oben rechts', 'Unten links', 'Unten rechts'];
    STR_QUALITY_MULTI_BIG = [STR_PLAYER_MULTI_ALL, 'Oben', 'Unten links', 'Unten Mitte', 'Unten rechts'];
    STR_PLAYER_BITRATE_UNLIMITED = 'Unbegrenzt';
    STR_PLAYER_BITRATE = 'Maximale Auflösung/Bitrate für automatische Qualität';
    STR_PLAYER_BITRATE_SHORT_SUMMARY = 'Legt die maximale Auflösung/Bitrate für die automatische Qualität fest';
    STR_PLAYER_BITRATE_SUMMARY =
        'Verhindert Ruckeln auf schwächeren Geräten, wenn mehrere Videos gleichzeitig laufen (die meisten Geräte überspringen dann Frames, da sie nur für ein einzelnes Video ausgelegt sind). Hilft auch, die Internet-Bandbreite zu begrenzen, wenn du ein Limit brauchst; dafür muss auch die „Standard-Player-Qualität“ auf automatische Qualität stehen. Für die meisten schwächeren Geräte empfohlen: 720p/3 Mbit/s für alle kleinen Player und unbegrenzt für den Haupt- bzw. großen Player.';
    STR_PLAYER_BITRATE_SUMMARY_ETC =
        'Unterschiedliche Werte für Auflösung und/oder Bitrate von Haupt- und kleinem Player können kurzes Puffern/Laden verursachen, wenn du im Bild-in-Bild-Modus die Player tauschst (mit Runter). Um das zu vermeiden, setze beide Werte gleich, auf Kosten möglichen Ruckelns. Das deutlichste Zeichen für eine zu hohe Bitrate sind ständig steigende übersprungene Frames oder ständiges Puffern des Streams.';
    STR_PLAYER_MAIN = 'Haupt-Player, für den großen Player bei Bild-in-Bild oder den oberen Player bei 50/50';
    STR_PLAYER_RES_SMALL = 'Kleine Player, für den kleinen Player bei Bild-in-Bild und alle Multistream-Player';
    STR_PLAYER_BITRATE_MAIN = 'Bitrate - ' + STR_PLAYER_MAIN;
    STR_PLAYER_BITRATE_SMALL = 'Bitrate - ' + STR_PLAYER_RES_SMALL;
    STR_PLAYER_RES_MAIN = 'Auflösung - ' + STR_PLAYER_MAIN;
    STR_PLAYER_RES_SMALL = 'Auflösung - ' + STR_PLAYER_RES_SMALL;
    STR_BLOCK_RES = 'Gesperrte Auflösungen';
    STR_BLOCK_RES_SHORT_SUMMARY = 'Erlaubt es, eine oder mehrere Auflösungen nie zu verwenden';
    STR_BLOCK_RES_SUMMARY =
        'Bei automatischer Qualität kannst du eine oder mehrere Auflösungen komplett sperren. Das hilft bei Geräten, die bei einer bestimmten Auflösung ruckeln. Da Clips nicht im Automodus laufen können, wird damit auch die automatische Auswahl dieser Auflösung in einem Clip gesperrt.';
    STR_BLOCK_RES_SUMMARY_EXTRA =
        'Du kannst die Auswahl während der Wiedergabe manuell überschreiben.<br><br>XX bedeutet, dass alle Auflösungen, die mit dem Wert vor XX beginnen, gesperrt werden, wenn diese Auflösung als gesperrt markiert ist.';
    STR_BLOCKED = 'Gesperrt';
    STR_BLOCKED_NOT = 'Nicht gesperrt';
    STR_AUDIO_SOURCE = 'Audioquelle';
    STR_VOLUME_CONTROLS = 'Audio & Lautstärke';
    STR_AUDIO_ALL = 'Audio für alle aktivieren';
    STR_AUDIO_ALL_ENA = 'Alle Audioquellen aktiviert';
    STR_AUDIO_ALL_100 = 'Alle Lautstärken auf 100 %';
    STR_AUDIO_ALL_100_SET = 'Lautstärke aller Player auf 100 % gesetzt';
    STR_VOLUME = 'Lautstärke -';
    STR_AUDIO = 'Audio -';
    STR_DEF_QUALITY = 'Standard-Player-Qualität';
    STR_DEF_QUALITY_SUMMARY =
        'Diese Option hat bei der Wiedergabe eines einzelnen Videos Vorrang vor allen anderen. In Mehrfach-Player-Modi muss die Wiedergabe die automatische Qualität nutzen. Den Grund findest du unter der Einstellung „' +
        STR_PLAYER_BITRATE +
        '“.';
    STR_PICTURE_PICTURE = 'Bild-in-Bild, 50/50 oder Multistream (nur für Live-Streams):';
    STR_PICTURE_CONTROLS1 =
        'Bild-in-Bild aktivieren: Während der Wiedergabe Hoch drücken. Um den Vorschau-Feed anzuzeigen, einen Stream wählen und zum Starten OK halten oder Taste 1 drücken';
    STR_PICTURE_CONTROLS2 =
        'Videoinhalt wechseln: Im Mehrfach-Player-Modus immer einmal in der Player-Vorschau klicken. Bei Bild-in-Bild oder 50/50 ändert ein Klick das große bzw. obere Video; OK halten oder Taste 1 ändert das kleine bzw. untere Video';
    STR_PICTURE_CONTROLS4 = 'Inhalte zwischen Videos tauschen (nur Bild-in-Bild): Steuerkreuz runter. Groß wird klein und umgekehrt';
    STR_PICTURE_CONTROLS5 = 'Position des kleinen Videos ändern (nur Bild-in-Bild): Steuerkreuz links';
    STR_PICTURE_CONTROLS6 = 'Größe des kleinen Videos ändern (nur Bild-in-Bild): Steuerkreuz rechts';
    STR_PICTURE_CONTROLS7 =
        'Audioquelle ändern: Unten im Player die Option „Audioquelle“ wählen. Bei 50/50 oder Multistream Steuerkreuz links/rechts. Bei Bild-in-Bild die Medientasten Vorheriger/Nächster Titel';
    STR_PICTURE_CONTROLS3 = 'Audioquelle für alle Videos ändern: Steuerkreuz runter halten.';
    STR_PICTURE_CONTROLS8 =
        'Player neu starten: Unten im Player die Option „Player neu starten“ wählen. Damit werden nur die Player neu gestartet, was hilft, Player und Chat zu synchronisieren. Die Inhalte mehrerer Player werden dadurch nicht miteinander synchronisiert';
    STR_PICTURE_CONTROLS9 =
        'Player manuell synchronisieren: Als Workaround unten im Player die Option „Geschwindigkeit“ wählen, um den vorauslaufenden Stream zu verlangsamen oder umgekehrt. Funktioniert nur bei Bild-in-Bild';
    STR_PICTURE_CONTROLS10 = 'Videoqualität bei Bild-in-Bild: Siehe die App-Einstellung „' + STR_PLAYER_BITRATE + '“';
    STR_PICTURE_CONTROLS11 =
        'Kleines bzw. unteres Video schließen (nur Bild-in-Bild): Zweimal Zurück drücken beendet Bild-in-Bild oder den 50/50-Modus';
    STR_PICTURE_CONTROLS12 =
        '50/50-Modus aktivieren (zwei Streams und zwei Chats): Bei aktivem Bild-in-Bild Taste 2, die Medientaste Vorspulen oder die Option „Videomodus“ unten im Player nutzen; ist bereits „Nebeneinander“ aktiv, OK auf einer Kachel im Vorschau-Feed halten';
    STR_PICTURE_CONTROLS13 = 'Multistream aktivieren: Über die Steuerung unten im Player oder die Medientaste Zurückspulen';
    STR_PLAYER_INFO_VISIBILITY_ARRAY = ['Wenn Player-Infos sichtbar sind', 'Immer sichtbar', 'Nie sichtbar'];
    STR_SINGLE_EXIT = 'Einmal Zurück drücken';
    STR_SINGLE_EXIT_SUMMARY = 'Player, Bild-in-Bild, 50/50 oder Multistream mit einem einzigen Druck auf Zurück beenden.';
    STR_NOTIFICATION_OPT = 'Benachrichtigungsoptionen';
    STR_NOW_LIVE_SHOW = 'Benachrichtigung „Streamer ist live“ für gefolgte Kanäle anzeigen';
    STR_TITLE_CHANGE_SHOW = 'Benachrichtigung „Streamer hat Titel geändert“ für gefolgte Kanäle anzeigen';
    STR_GAME_CHANGE_SHOW = 'Benachrichtigung „Streamer hat Spiel geändert“ für gefolgte Kanäle anzeigen';
    STR_NOW_LIVE_GAME_SHOW = 'Benachrichtigung „Spiel ist live“ für gefolgte Spiele anzeigen';
    STR_NOTIFICATION_BACKGROUND = 'Benachrichtigung über anderen Apps, wenn die App im Hintergrund läuft';
    STR_NOTIFICATION_BACKGROUND_SUMMARY =
        'Damit das funktioniert, braucht die App in den Android-Einstellungen die Berechtigung für Benachrichtigungen. Ab Android 11 zeigt die App im Hintergrund eine einfache, einzeilige Benachrichtigung.';
    STR_NOTIFICATION_BACKGROUND_WARNING = 'Android-Berechtigung für Benachrichtigungen fehlt!';
    STR_NOTIFICATION_REPEAT = 'Wie oft eine einzelne Benachrichtigung angezeigt wird';
    STR_NOTIFICATION_REPEAT_SUMMARY =
        'Eine einzelne Benachrichtigung wird etwa 3 Sekunden lang angezeigt. Diese Dauer legt das System fest und lässt sich nicht ändern, aber mit dieser Option kannst du festlegen, wie oft dieselbe Benachrichtigung erscheint.';
    STR_NOTIFICATION_SINCE = 'Keine „Streamer ist live“-Benachrichtigung für Streams, die schon länger live sind als';
    STR_NOTIFICATION_SINCE_SUMMARY =
        'Verhindert eine lange Liste von Benachrichtigungen, wenn die App eine Weile nicht genutzt wurde, z. B. nach dem Ausschalten des Geräts oder bei ausgeschaltetem Bildschirm (die App zeigt keine Benachrichtigungen, wenn das Gerät an, der Bildschirm aber aus ist).';
    STR_GLOBAL_FONT = 'Globale Anpassung der Schriftgröße';
    STR_GLOBAL_FONT_SUMMARY =
        'Ändert die Größe aller Texte und der meisten Symbole in der App (außer der Chat-Schrift, die eine eigene Einstellung hat). Zu kleine Werte sind eventuell nicht lesbar, zu große lassen den Text aus seinem Feld laufen, deshalb ist der Wert begrenzt. Eine Änderung aktualisiert alle Ansichten.';
    STR_MAIN_MENU = 'Hauptmenü';
    STR_USER_MENU = 'Benutzermenü';
    STR_CH_IS_OFFLINE = 'Ist offline';
    STR_ROUND_IMAGES = 'Runde Kanalbilder';
    STR_ROUND_IMAGES_SUMMARY = 'Da die meisten Kanalbilder quadratisch sind, sehen manche Bilder eventuell nicht gut aus.';
    STR_SCREEN_COUNTER = 'Zähler Position/Gesamt ausblenden';
    STR_SCREEN_COUNTER_SUMMARY =
        'Ein Positionszähler zeigt in Ansichten mit abspielbaren Inhalten die aktuelle Position und die Gesamtzahl der geladenen Inhalte. Beim Scrollen werden weitere Inhalte geladen und die Gesamtzahl wird aktualisiert.';
    STR_SWITCH_POS = 'Wechseln: Versatz der Startposition';
    STR_SWITCH_POS_SUMMARY =
        'Statt beim ersten möglichen Video weiter unten in der Liste beginnen, damit du nicht erst nach unten scrollen musst, um ein älteres Video zu finden.';
    STR_USER_OPTION = 'Wähle eine Option für Benutzer';
    STR_MAIN_USER = 'Hauptbenutzer';
    STR_USER_TOP_LABEL = 'Klicke auf einen Benutzer, um Optionen zu sehen';
    STR_USER_EXTRAS = 'Benutzer: Wechseln, hinzufügen, Schlüssel';
    STR_LOW_LATENCY = 'Niedrige Latenz';
    STR_LOW_LATENCY_SUMMARY =
        'Wenn Pufferprobleme auftreten, deaktiviere ' +
        STR_LOW_LATENCY +
        '<br>Damit das wirkt, setze ' +
        STR_SETTINGS_BUFFER_LIVE +
        ' auf 1 oder weniger';
    STR_GAME_SORT = 'Sortierung der Spielvorschau';
    STR_LIVE_FEED_SORT = 'Sortierung von Seitenleiste und Player-Vorschau';
    STR_LIVE_FEED_SORT_SUMMARY =
        'Sortiert den Live-Feed der Seitenleiste und die Player-Vorschau. In der Vorschau gilt das nur für die Live-Kanäle des Benutzers und die Startseite (alles außer dem Verlauf ist nach Zuschauern sortiert, der Verlauf nach zuletzt gesehen, VODs nach neuestem).';
    STR_A_Z = 'Alphabetisch A - Z';
    STR_Z_A = 'Alphabetisch Z - A';
    STR_APP_ANIMATIONS = 'App-Animationen aktivieren';
    STR_APP_ANIMATIONS_SUMMARY = 'Aktiviert Animationen der Seitenleiste, beim Scrollen und ähnliche.';
    STR_UI_SETTINGS = 'Oberfläche, Farbstil, Animationen und mehr anpassen';
    STR_GENERAL_CUSTOM = 'Inhalte, Sortierung, automatische Aktualisierung, Zeitlimits und mehr anpassen';
    STR_RUNNINGTIME = 'App läuft seit:';
    STR_410_ERROR = 'Videolink konnte nicht abgerufen werden';
    STR_PRESS_ENTER_TO_CHANGE = 'OK drücken zum Wechseln zu -';
    STR_CLICK_UNFOLLOW = '(OK drücken zum Entfolgen)';
    STR_CLICK_FOLLOW = '(OK drücken zum Folgen)';
    STR_TODAY = 'Heute';
    STR_DROOPED_FRAMES = 'Übersprungene Frames:';
    STR_BUFFER_HEALT = 'Puffergröße (Sek):';
    STR_NET_ACT = 'Netzaktivität (Mb):';
    STR_NET_SPEED = 'Netzgeschwindigkeit (Mb):';
    STR_LATENCY_TO_BROADCASTER = 'Latenz zum Streamer';
    STR_LATENCY = 'Latenz zum Streamer (Sek):';
    STR_CHAT_DELAY_LATENCY_TO_BROADCASTER = 'Basierend auf ' + STR_LATENCY_TO_BROADCASTER;
    STR_PING = 'Ping zu Twitch (ms):';
    STR_WARNINGS = 'Warnungen';
    STR_WELCOME = 'Willkommen bei';
    STR_WELCOME_SUMMARY =
        '„Steuerung“ unten im Menü zeigt, was jede Taste der Fernbedienung macht. Alles Weitere findest du in den Einstellungen; für alles andere nutze die Kontaktdaten unten.';
    STR_WARNING_PHONE = 'Hinweis für Smartphones';
    STR_WARNING_PHONE_SUMMARY =
        'Diese App ist hauptsächlich für Fernseher gedacht; die Unterstützung anderer Geräte ist eingeschränkt und wird eventuell nie besser. Wenn du keine Tastatur oder keinen Controller mit Steuerkreuz, OK und Zurück hast (ESC dient am Computer als Zurück), nutze die virtuellen Bildschirmtasten zum Navigieren (nur auf Smartphones/Tablets sichtbar). In den Einstellungen kannst du Position und Deckkraft des virtuellen Steuerkreuzes ändern. Tippe irgendwo auf den Bildschirm, um es anzuzeigen. Ist es ausgeblendet, funktioniert es nicht.';
    STR_DPAD_POSTION = 'Position des Steuerkreuzes';
    STR_DPAD_OPACITY = 'Deckkraft des Steuerkreuzes';
    STR_DPAD_OPT = 'Steuerkreuz-Optionen';

    STR_MAX_RES = 'Max. Auflösung:';
    STR_MAX_BIT = 'Max. Bitrate:';
    STR_MAX_LEVEL = 'Max. Level:';
    STR_MAX_FPS = 'Max. FPS pro Auflösung:';
    STR_MAX_INSTANCES = 'Max. Instanzen:';
    STR_UNKNOWN = 'Unbekannt';
    STR_USER_LIVE = 'Live-Seitenleiste des Benutzers: Steuerkreuz links in der Seitenleiste oder überall Taste 3';
    STR_PP_WORKAROUND = 'Workaround für Mehrfach-Player, BiB und Vorschau';
    STR_PP_WORKAROUND_SUMMARY =
        'Auf manchen Geräten muss das aktiviert sein, damit der Mehrfach-Player-Modus richtig funktioniert. Meist wird sonst einer der beiden Player schwarz. Aktiviere es nicht, wenn du keine Probleme hast, da es die Bildqualität und Leistung verschlechtert.';
    STR_HISTORY = 'Verlauf';
    STR_WATCHED = 'Gesehen am';
    STR_UNTIL = 'bis';
    STR_SORTING = 'Sortierung';
    STR_DELETE_HISTORY = 'Diesen Verlauf löschen';
    STR_DELETE_UNREACHABLE = 'Nicht erreichbare Inhalte automatisch löschen';
    STR_DELETE_UNREACHABLE_SUMMARY =
        'Bei JA entfernt die App nicht erreichbare VODs und Clips (vom Streamer/Ersteller gelöscht) automatisch aus dem Verlauf';
    STR_NAME_A_Z = 'Name A - Z';
    STR_NAME_Z_A = 'Name Z - A';
    STR_GAME_A_Z = 'Spiel A - Z';
    STR_GAME_Z_A = 'Spiel Z - A';
    STR_VIWES_MOST = 'Meiste Aufrufe';
    STR_VIWES_LOWEST = 'Wenigste Aufrufe';
    STR_CHANNELS_MOST = 'Meiste Kanäle';
    STR_CHANNELS_LOWEST = 'Wenigste Kanäle';
    STR_NEWEST = 'Zuletzt gesehen';
    STR_OLDEST = 'Am längsten her';
    STR_PRESS_ENTER_D = 'OK drücken zum Löschen';
    STR_LIVE_VOD = 'Dieser Live-Stream ist jetzt ein VOD<br>Das VOD wird dort geöffnet, wo du den Live-Stream zuletzt verlassen hast:<br>';

    STR_DELETE_SURE = 'Wirklich alles löschen:';
    STR_CREATED_NEWEST = 'Erstellt / Laufzeit: neueste';
    STR_CREATED_OLDEST = 'Erstellt / Laufzeit: älteste';
    STR_THUMB_OPTIONS = 'Optionen';
    STR_HISTORY_LIVE_DIS = 'Live-Verlauf aktivieren';
    STR_HISTORY_VOD_DIS = 'VOD-Verlauf aktivieren';
    STR_HISTORY_CLIP_DIS = 'Clip-Verlauf aktivieren';
    STR_OPEN_GAME = 'Spiel öffnen';
    STR_OPEN_CHANNEL = 'Kanal öffnen';
    STR_THUMB_OPTIONS_KEY = 'OK auf einer Aktion drücken (zum Öffnen oder Übernehmen), Zurück zum Beenden ohne Übernehmen';
    STR_DELETE_FROM_HISTORY = 'Aus dem Verlauf löschen';
    STR_CHECK_FOLLOW = 'Folge-Status wird geprüft ...';
    STR_REFRESH_DELETE = 'Aktualisiere die Ansicht nach dem Löschen, um die Änderung zu sehen.';
    STR_THUMB_OPTIONS_TOP = 'OK halten für Kachel-Optionen';
    STR_REPLACE_MULTI = 'Welchen Stream durch den obigen ersetzen?';
    STR_REPLACE_MULTI_ENTER = 'OK zum Ersetzen oder Zurück zum Beenden ohne Änderung.';
    STR_ALREDY_PLAYING = 'Wird bereits abgespielt';
    STR_STREAM_ERROR = 'Vorschau kann nicht geöffnet werden';
    STR_PP_MODO = 'Bild-in-Bild-Modus';
    STR_4_WAY_MULTI_INSTANCES = 'Dein Gerät unterstützt nur %x Codec-Instanzen (aktive Player) gleichzeitig, nicht nutzbar:';
    STR_MULTI_EMPTY = 'Beendet und/oder leer';
    STR_4_WAY_MULTI = '4-fach-Multistream';
    STR_CONTROLS_MULTI_0 = 'Multistream-Hilfe:';
    STR_CONTROLS_MULTI_1 =
        'Wenn es nach dem Aktivieren von Multistream ruckelt, senke in den Einstellungen die Bitrate der kleinen Player. Ständig steigende übersprungene Frames oder ständiges Puffern deuten auf eine zu hohe Bitrate oder zu langsames Internet hin';
    STR_CONTROLS_MULTI_2 = 'Streams hinzufügen: Vorschau-Feed mit Hoch öffnen und auf einen Live-Stream klicken';
    STR_CONTROLS_MULTI_3 =
        'Streams ersetzen: Ist der Multistream voll, einen Stream im Vorschau-Feed wählen und im Dialog den zu ersetzenden auswählen';
    STR_CONTROLS_MULTI_4 =
        'Audioquelle ändern: Steuerkreuz links/rechts oder Medientasten Vorheriger/Nächster Titel; Runter halten für Audio aller Videos';
    STR_CONTROLS_MULTI_5 = 'Multistream beenden: Zweimal Zurück drücken oder über die Option unten im Player beenden.';
    STR_CONTROLS_MULTI_6 = 'Öffne 4 Live-Streams, um das zu schließen';
    STR_PICTURE_LIVE_FEED = 'Bild-in-Bild: {ok} halten. Danach {left} zum Verschieben, {right} für die Größe oder {down} zum Tauschen der Videos';
    STR_MULTI_TITLE = '. Klicke auf eine Kachel, um einen Stream zu öffnen oder zu ersetzen; Steuerkreuz links/rechts ändert die Audioquelle';
    STR_FEED_END_DIALOG = '. Zurück drücken, um zum oberen Menü zu gelangen';
    STR_BACK_USER_GAMES = 'Zurück drücken, um zurückzukehren zu';
    STR_SHOW_LIVE_PLAYER = 'Vorschau in den Live-Ansichten anzeigen';
    STR_SHOW_VOD_PLAYER_WARNING = 'Wiedergabe ab der letzten Stelle:';
    STR_SHOW_VOD_PLAYER = 'Vorschau in den VOD-Ansichten anzeigen';
    STR_SHOW_CLIP_PLAYER = 'Vorschau in den Clip-Ansichten anzeigen';
    STR_PREVIEW_CLIP_NEXT = 'Wenn eine Clip-Vorschau endet, automatisch zum nächsten verfügbaren Clip wechseln.';
    STR_SHOW_SIDE_PLAYER = 'Vorschau in der Seitenleiste anzeigen';
    STR_SHOW_FEED_PLAYER = 'Vorschau in den Vorschaubildern des Players anzeigen';
    STR_SHOW_FEED_PLAYER_SUMMARY = 'Wenn du das nicht möchtest oder dein Gerät mit mehreren aktiven Playern ruckelt, setze das auf NEIN.';
    STR_DISABLED_FEED_PLAYER_MULTI = 'Vorschau bei aktivem Multistream deaktivieren';
    STR_DISABLED_FEED_PLAYER_MULTI_SUMMARY =
        'Aus Leistungsgründen können manche Geräte mit mehreren Playern ruckeln. Wenn deins mit Multistream gut klarkommt, aber ruckelt, sobald Vorschau-Player und Multistream aktiv sind, setze diese Option auf NEIN.';
    STR_PREVIEW_ERROR_LOAD = 'Vorschau konnte nicht geladen werden:';
    STR_PREVIEW_ERROR_LINK = 'nicht erreichbar';
    STR_PREVIEW_VOD_DELETED = ', dieses VOD wurde eventuell gelöscht';
    STR_PREVIEW_END = 'Vorschauvideo ist beendet';
    STR_PLAYER_LAG_ERRO = 'Player kann wegen eines Netzwerkproblems nicht abspielen';
    STR_PLAYER_ERROR = 'Player kann wegen eines Player-Fehlers nicht abspielen';
    STR_PLAYER_ERROR_MULTI = ', senke in den Einstellungen die Bitrate der kleinen Player';
    STR_PREVIEW_SIZE = 'Größe der Player-Vorschau';
    STR_PREVIEW_SIZE_SUMMARY =
        'Legt die Größe des kleinen Vorschau-Players fest, der erscheint, wenn du bei geöffnetem Live-Stream, VOD oder Clip Hoch drückst.';
    STR_PREVIEW_SIZE_ARRAY = ['Klein', 'Mittel', 'Groß', 'Sehr groß'];
    STR_PREVIEW_SIZE_SCREEN = 'Größe der Ansichtsvorschau';
    STR_PREVIEW_SIZE_SCREEN_SUMMARY = 'Legt die Größe des Vorschau-Players fest, der über den Hauptansichten der App erscheint.';
    STR_PREVIEW_VOLUME_SCREEN = 'Lautstärke der Ansichtsvorschau';
    STR_PREVIEW_VOLUME_SCREEN_SUMMARY = 'Legt die Lautstärke des Vorschau-Players über den Hauptansichten der App und der Seitenleiste fest.';
    STR_PREVIEW_SIZE_SCREEN_ARRAY = ['Größe des Vorschaubilds', 'Größer'];
    STR_SIDE_PANEL_PLAYER_DELAY = 'Vorschau-Verzögerung';
    STR_SIDE_PANEL_PLAYER_DELAY_SUMMARY =
        'Legt fest, wie lange die Vorschau nach der Auswahl eines Vorschaubilds wartet, bevor sie lädt. Das hilft langsamen Geräten, die beim Scrollen ruckeln.';
    STR_PREVIEW_VOLUME = 'Lautstärke der Player-Vorschau';
    STR_PREVIEW_VOLUME_SUMMARY =
        'Legt die Lautstärke des kleinen Vorschau-Players fest, der erscheint, wenn du bei geöffnetem Live-Stream, VOD oder Clip Hoch drückst.';
    STR_PREVIEW_OTHERS_VOLUME = 'Lautstärke des Haupt-Players (bei sichtbarer Vorschau)';
    STR_PREVIEW_OTHERS_VOLUME_SUMMARY =
        'Die Lautstärke des Haupt-Players (aller Bild-in-Bild- und Multistream-Player) kann gesenkt werden, während der Vorschau-Player angezeigt wird.';
    STR_SIDE_PANEL_PLAYER = 'Einstellungen des Vorschaubild-Players';
    STR_START_AT_USER = 'App immer in der Benutzeransicht starten';
    STR_START_AT_USER_SUMMARY = 'Deaktiviert die Option „Wiedergabe wiederherstellen“, dafür kannst du beim Öffnen der App den Benutzer wählen.';
    STR_LAST_REFRESH = 'Zuletzt aktualisiert:';
    STR_PP_VOD_ERROR = 'Beende Bild-in-Bild oder Multistream, um dieses VOD zu öffnen';
    STR_SETTINGS_ACCESSIBILITY = 'Hinweis „Bedienungshilfe aktiv“ anzeigen';
    STR_SETTINGS_ACCESSIBILITY_SUMMARY =
        'Wenn auf dem Gerät eine Bedienungshilfe aktiv ist, zeigt die App einen Hinweis. Es ist ein bekanntes Android-Problem, dass Bedienungshilfen manche Geräte verlangsamen und in dieser App Hänger oder Ruckler verursachen können.';
    STR_ACCESSIBILITY_WARN = 'Bedienungshilfe(n) erkannt';
    STR_ACCESSIBILITY_WARN_EXTRA = 'Mehr dazu unter diesem Link:';
    STR_ACCESSIBILITY_WARN_EXTRA2 =
        'Wenn die App hängt oder ruckelt, schließe sie und deaktiviere alle Bedienungshilfen; danach sollten alle Probleme behoben sein.<br>Um diesen Hinweis nie wieder zu sehen, deaktiviere ihn in den Einstellungen.';
    STR_AUTO_REFRESH = 'Intervall für automatisches Aktualisieren';
    STR_AUTO_REFRESH_SUMMARY = 'Wenn aktiviert, aktualisiert die App die Inhalte automatisch im Hintergrund.';
    STR_AUTO_REFRESH_BACKGROUND = 'Automatisch im Hintergrund aktualisieren';
    STR_AUTO_REFRESH_BACKGROUND_SUMMARY =
        'Wenn ein Intervall für automatisches Aktualisieren eingestellt und diese Option aktiv ist, wird im Hintergrund aktualisiert (aber nur bei sichtbarer App, da Android uneingeschränkte Hintergrundaktivität nicht erlaubt, um andere Apps nicht auszubremsen). Das betrifft Ansichten, die nicht sichtbar sind oder zu denen du zurückkehrst, ohne dass sie vorher aktualisiert wurden. Vorsicht: Hat die App bei aktiver Option sehr viele Ansichten, kann das auf schwächeren Geräten gelegentlich zu Rucklern führen.';
    STR_MAIN_WINDOW = 'Hauptvideo';
    STR_MULTI_MAIN_WINDOW = 'Multistream-Hauptvideo';
    STR_MAIN_MULTI_BIG =
        STR_MULTI_MAIN_WINDOW + ' größer und Chat: Runter drücken und danach mit links/rechts das große Video wechseln';
    STR_SOURCE_CHECK = 'Player-Qualität bei Rucklern automatisch von Quelle auf Auto umstellen';
    STR_SOURCE_CHECK_SUMMARY =
        'Wenn aktiviert und keine automatische Qualität genutzt wird, wechselt der Player bei Rucklern auf automatische Qualität und weist darauf hin. Ein Ruckler liegt vor, wenn der Player einige Sekunden lang nicht abspielen kann (der Algorithmus ist komplexer als nur die Zeit). Spielst du etwas anderes ab, wird wieder die ursprüngliche Qualität genutzt.';
    STR_AD_FILTER = 'Werbung blockieren';
    STR_AD_FILTER_SUMMARY =
        'Wenn aktiviert, werden in den Stream eingefügte Werbespots aus den Wiedergabelisten entfernt. Während einer blockierten Werbung pausiert der Stream kurz und läuft dort weiter, wo die Werbung endet. Das funktioniert direkt mit den Twitch-Servern, ohne Proxy.';
    STR_AD_SHIELD = 'Werbepausen überbrücken';
    STR_AD_SHIELD_SECONDS = 'Pufferdauer bei Werbung';
    STR_AD_SHIELD_CUSTOM_SUMMARY =
        'Bei aktivem „Werbung blockieren“ überbrückt der Puffer kurze Werbepausen. Ein längerer Puffer verzögert das Bild und der Chat kann vorauseilen. Nach einer Pause spielt der Player etwas langsamer, um den Puffer wieder zu füllen.';
    STR_AD_SHIELD_SUMMARY =
        'Bei aktivem „Werbung blockieren“ läuft der Stream etwa 20 Sekunden hinter dem Live-Punkt statt nah daran, sodass eine Werbepause durch den Vorrat im Puffer überbrückt wird: Pausen bis etwa 20 Sekunden werden ohne Standbild übersprungen, bei längeren steht das Bild nur noch für den Rest der Pause. Nach einer längeren Pause spielt der Player etwas langsamer, bis der Puffer wieder aufgebaut ist. Der Chat läuft dann dem Video voraus. Benötigt APK 408, ältere APKs behalten das bisherige Verhalten';
    STR_AD_IN_PROGRESS = 'Werbung läuft';
    STR_MENU_AUTO_HIDE = 'Menü automatisch ausblenden';
    STR_MENU_AUTO_HIDE_SUMMARY =
        'Wie lange das Player-Menü auf eine Taste wartet, bevor es sich schließt. Stelle „Nie“ ein, damit das Menü offen bleibt, bis Zurück gedrückt wird, falls es sich auf einem langsameren Fernseher schließt, während du noch navigierst.';
    STR_MENU_AUTO_HIDE_5S = '5 Sekunden';
    STR_MENU_AUTO_HIDE_15S = '15 Sekunden';
    STR_MENU_AUTO_HIDE_NEVER = 'Nie';
    STR_MENU_AUTO_HIDE_TOAST = 'Menü automatisch ausgeblendet';
    STR_MENU_KEY_CLOSE_TOAST = 'Menü durch Tastencode %x geschlossen';
    STR_DEBUG_LOG = 'Debug-Protokolle';
    STR_DEBUG_LOG_SUMMARY =
        'Wenn aktiviert, speichert die App ihre eigenen Protokolle und stellt sie im lokalen Netzwerk bereit (HTTP-Port 8977), damit sie zur Fehlersuche von einem Computer im selben Netzwerk gelesen werden können. Nur die Protokolle dieser App werden freigegeben, und nur innerhalb deines Netzwerks.';
    STR_DEBUG_LOG_TOKEN = 'Kopplungs-Token für Debug-Protokolle';
    STR_DEBUG_LOG_TOKEN_SUMMARY =
        'Gib dieses Token für die aktuelle Sitzung unter http://<TV-IP>:8977/ ein (oder sende Authorization: Bearer <token>), um Protokolle herunterzuladen. Ändert sich bei jedem Neustart.';
    STR_HIDE_LIVE_SEEK_BAR = 'Zeitleiste bei Live-Streams ausblenden';
    STR_HIDE_LIVE_SEEK_BAR_SUMMARY =
        'Wenn aktiviert, zeigen Live-Streams bei geöffnetem Player-Menü keine Zeitleiste mehr, und ihre sekündliche Aktualisierung entfällt, was auf langsameren Fernsehern Frame-Verluste verhindern kann. VODs und Clips behalten ihre Leiste.';
    STR_PLAYER_LAG = 'Player ruckelt, Qualität auf „Automodus“ geändert';
    STR_PLAYER_SOURCE = 'Player ruckelt, Qualität wurde gesenkt';
    STR_TOO_ERRORS = 'oder zu viele Fehler';
    STR_STREAM_ERROR_SMALL = 'Vorschau, Stream beendet' + STR_TOO_ERRORS;
    STR_CONTROLS_MEDIA_FF = 'Vor- oder zurückspulen (nur VODs und Clips): Steuerkreuz links/rechts oder die Medientasten Vor-/Zurückspulen';
    STR_VOD_MUTED =
        'Ein Teil davon ist stummgeschaltet, da er urheberrechtlich geschützte Inhalte enthält; erkennbar an den dunkleren Abschnitten der Wiedergabeleiste';
    STR_GIFT_SUB = 'hat dir ein Abo geschenkt!';
    STR_ANONYMOUS = 'Anonym';
    STR_CHAT_BANNED = 'Du bist dauerhaft vom Chat gesperrt bei';
    STR_CHAT_WRITE = 'In den Chat schreiben';
    STR_CHAT_EXTRA = 'Weitere Chat-Einstellungen';
    STR_PLACEHOLDER_CHAT =
        'Wenn das ausgewählt ist, drücke OK für die Bildschirmtastatur. Ist eine physische Tastatur angeschlossen, blende die Bildschirmtastatur mit Zurück oder ESC aus';
    STR_CHAT_ROOMSTATE = 'Chat ROOMSTATE:';
    STR_CHAT_NO_RESTRICTIONS = 'Keine Einschränkungen';
    STR_OPTIONS = 'Optionen';
    STR_CHAT_DELL_ALL = 'Alles löschen';
    STR_CHAT_UNICODE_EMOJI = 'Unicode-Emoji';
    STR_CHAT_TW_EMOTES = 'Twitch-Emotes';
    STR_CHAT_BTTV_GLOBAL = 'BTTV global';
    STR_CHAT_BTTV_STREAM = 'BTTV Streamer';
    STR_CHAT_FFZ_GLOBAL = 'FFZ global';
    STR_CHAT_FFZ_STREAM = 'FFZ Streamer';
    STR_CHAT_SEVENTV_GLOBAL = '7TV global';
    STR_CHAT_SEVENTV_STREAM = '7TV Streamer';
    STR_CHAT_AT_STREAM = '@streamer';
    STR_CHAT_RESULT = 'Erwartetes Ergebnis im Chat:';
    STR_CHAT_SEND = 'Senden';
    STR_CHAT_EMOTE_EMPTY = 'Diese Emote-Liste ist leer';
    STR_CHAT_FOLLOWER_ONLY = 'Der Chat ist im Nur-Follower-Modus und du bist kein Follower von';
    STR_CHAT_FOLLOWER_ONLY_USER_TIME = 'und du folgst erst seit';
    STR_CHAT_EMOTE_ONLY = 'Twitch-Nur-Emote-Modus';
    STR_CHAT_CHOOSE = 'Wähle, in welchen Chat du schreibst, oder drücke Zurück zum Schließen';
    STR_CHAT_OPTIONS_TITLE = 'Optionen für das Schreiben im Chat';
    STR_CHAT_OPTIONS_KEYBOARD = 'Bildschirmtastatur automatisch ausblenden';
    STR_CHAT_OPTIONS_KEYBOARD_SUMMARY =
        'Steuert das Verhalten der Bildschirmtastatur. Ist eine physische Tastatur angeschlossen, nutze sie; wenn nicht, wähle „Nie“';
    STR_CHAT_OPTIONS_KEYBOARD_1 = 'Nie';
    STR_CHAT_OPTIONS_KEYBOARD_2 = 'Wenn Tastatur erkannt';
    STR_CHAT_OPTIONS_KEYBOARD_3 = 'Immer';
    STR_CHAT_OPTIONS_EMOTE_SORT = 'Emote-Sortierung';
    STR_CHAT_OPTIONS_EMOTE_SORT_SUMMARY = 'Wenn deaktiviert, werden die Emote-Listen in der vom Server gelieferten Reihenfolge angezeigt.';
    STR_CHAT_OPTIONS_FORCE_SHOW = 'Chat immer anzeigen';
    STR_CHAT_OPTIONS_FORCE_SHOW_SUMMARY = 'Aktiviere das, wenn du den Chat beim Schreiben im Chat sehen möchtest';
    STR_NOKEY_CHAT_WARN = 'Füge einen Autorisierungsschlüssel für den Benutzer hinzu, um dich im Chat anzumelden und zu schreiben';
    STR_CHAT_NOT_READY = 'Chat noch nicht bereit zum Senden! Versuche es in ein, zwei Sekunden erneut.';
    STR_CHAT_REDEEMED_MESSAGE_HIGH = 'Eingelöst: Meine Nachricht hervorheben';
    STR_CHAT_FIRST_MESSAGE_HIGH = 'ERSTE NACHRICHT';
    STR_CHAT_REDEEMED_MESSAGE_SUB = 'Eingelöst: Nachricht im Nur-Abonnenten-Modus senden';
    STR_CHAT_OPTIONS = 'Chat-Optionen';
    STR_CHAT_HIGHLIGHT_STREAMER_MSG = 'Nachrichten des Streamers hervorheben (dunkelrosa Hintergrund)';
    STR_CHAT_HIGHLIGHT_MOD_MSG = 'Nachrichten von Moderatoren hervorheben (dunkelcyan Hintergrund)';
    STR_CHAT_HIGHLIGHT_VERIFIED = 'Nachrichten verifizierter Benutzer hervorheben (lila Hintergrund)';
    STR_CHAT_HIGHLIGHT_REDEEMED = 'Belohnungsnachrichten hervorheben (lila Hintergrund, nur Nachricht)';
    STR_CHAT_HIGHLIGHT_FIRST = 'Erstmalige Chatter hervorheben (dunkelrosa Hintergrund)';
    STR_CHAT_HIGHLIGHT_STREAMER = 'Nachrichten mit @streamer hervorheben (dunkelroter Hintergrund, das „@“ ist blau)';
    STR_CHAT_HIGHLIGHT_USER = 'Nachrichten mit deinem @Benutzernamen hervorheben (dunkelgrüner Hintergrund, das „@“ ist blau)';
    STR_CHAT_HIGHLIGHT_USER_SEND = 'Deine gesendeten Nachrichten hervorheben (dunkelgrüner Hintergrund)';
    STR_CHAT_SHOW_SUB = 'Abo-Nachrichten im Chat anzeigen (dunkelorangefarbener Hintergrund)';
    STR_CHAT_HIGHLIGHT_BIT = 'Bits-Nachrichten hervorheben (dunkelgelber Hintergrund)';
    STR_CHAT_HIGHLIGHT_ACTIONS = 'Action-Nachrichten anzeigen (meist von Stream-Bots)';
    STR_CHAT_HIGHLIGHT_ACTIONS_SUMMARY =
        'Diese Nachrichten entsprechen meist den Abo-Nachrichten, werden aber über einen Stream-Bot gesendet. Ist „Abo-Nachrichten ...“ aktiviert, sind sie also überflüssig.';
    STR_CHAT_INDIVIDUAL_BACKGROUND = 'Unterschiedliche Hintergrundfarbe für einzelne Nachrichten';
    STR_CHAT_INDIVIDUAL_BACKGROUND_SUMMARY =
        'Modi sind „Deaktivieren“, „Aktivieren“ (automatisch), Hell oder Dunkler. Im Automodus wechseln die Nachrichten zwischen dunkleren und helleren Akzenten, wenn der Chat über dem Stream liegt; sonst ist der Hintergrund hell.';
    STR_CHAT_INDIVIDUAL_LINE = 'Trennlinie zwischen einzelnen Chat-Nachrichten einfügen';
    STR_CHAT_LINE_ANIMATION = 'Animiertes Scrollen bei neuen Chat-Nachrichten';
    STR_CHAT_ANIMATED_EMOTES = 'Animierte Emotes';
    STR_CHAT_ANIMATED_EMOTES_SUMMARY =
        'Solange ein animiertes Emote zu sehen ist, zeichnet die App ständig neu, was auf langsameren Fernsehern viel Prozessorzeit kostet. „Nein“ zeigt sie als Standbilder.';
    STR_CHAT_LOGGING = 'Mit dem aktuellen Benutzer im Chat anmelden';
    STR_CHAT_LOGGING_SUMMARY =
        'Ist ein Autorisierungsschlüssel vorhanden, meldet sich die App als aktueller Benutzer im Chat an, sofern der Chat nicht in der Player-Steuerung deaktiviert ist. Bei NEIN meldet sie sich anonym an: Nachrichten sind sichtbar, Sperren und ROOMSTATE aber nicht.';
    STR_CHAT_BOTS = 'Bots und Bot-Befehle (!befehl) im Chat ausblenden';
    STR_CHAT_TIMESTAMP = 'Zeitstempel der Nachrichten anzeigen';
    STR_CHAT_USER_NOTICE = 'Chat-Benutzerhinweise anzeigen';
    STR_CHAT_USER_NOTICE_SUMMARY =
        'Zeigt einen Hinweis auf dem Bildschirm, wenn der Chat eine indirekte Benutzerbenachrichtigung erhält. Z. B.: Chat: Dieser Raum ist jetzt im Nur-Emote-Modus.';
    STR_CHAT_NICK_COLOR = 'Gut lesbare Namensfarben';
    STR_CHAT_NICK_COLOR_SUMMARY =
        'Statt der Standard-Namensfarbe, die auf dunklem Hintergrund manchmal schlecht lesbar ist, eine eigene, gut sichtbare Farbe verwenden.';
    STR_CHAT_CLEAR_MSG = 'Chat leeren, Benutzernachrichten löschen';
    STR_CHAT_SHOW_BADGES = 'Benutzer-Abzeichen anzeigen (außer den folgenden)';
    STR_CHAT_SHOW_BADGES_MOD = 'Moderator-Abzeichen anzeigen';
    STR_CHAT_SHOW_BADGES_VIP = 'VIP-Abzeichen anzeigen';
    STR_CHAT_SHOW_BADGES_SHARED = 'Abzeichen für geteilten Chat anzeigen';
    STR_CHAT_MESSAGE_DELETED = 'Für diese einzelne Nachricht wurde die Löschung angefordert';
    STR_CHAT_MESSAGE_DELETED_ALL = 'Für alle Nachrichten dieses Benutzers wurde die Löschung angefordert';
    STR_CHAT_MESSAGE_DELETED_TIMEOUT = ', der Benutzer wurde gesperrt für';
    STR_CHAT_CLEAR_MSG_SUMMARY =
        'Was passiert, wenn eine Nachricht oder ein Benutzer aus dem Chat gelöscht wird. „Ja“ ersetzt die Nachricht durch einen Löschhinweis, „Nein“ behält sie mit Löschvermerk auf blauem Hintergrund, „Ausgegraut behalten“ lässt sie verblasst stehen.';
    STR_CHAT_CLEAR_MSG_GREY = 'Ausgegraut behalten';
    STR_OPEN_HOST_SETTINGS = 'Am Ende des Streams immer den gehosteten Live-Kanal öffnen, falls verfügbar';
    STR_RAID_FOLLOW = 'Raids folgen';
    STR_RAID_FOLLOW_SUMMARY =
        'Wenn der Streamer, den du schaust, einen anderen Kanal raidet, wechselt der Player zum geraideten Kanal. Funktioniert bei der Live-Wiedergabe eines einzelnen Streams und erfordert eine Anmeldung.';
    STR_RAID_AUTO = 'Automatisch wechseln';
    STR_RECOMMENDED_LIVE = 'Empfohlene Live-Kanäle';
    STR_RECOMMENDED_LIVE_SUMMARY =
        'Zeigt Live-Kanäle, die Twitch deinem Konto empfiehlt und denen du noch nicht folgst, als Tab unter „Gefolgt“ und als Reihe im Live-Feed des Players. Erfordert ein angemeldetes Konto';
    STR_RAID_SWITCHING = ' raidet, wechsle zu ';
    STR_POINTS_OPT = 'Kanalpunkte und Drops';
    STR_POINTS_WATCH = 'Kanalpunkte durch Zuschauen sammeln';
    STR_POINTS_WATCH_SUMMARY =
        'Teilt Twitch mit, dass du zuschaust, damit du Kanalpunkte sammelst. Pausierte Zeit zählt nicht. Erfordert eine Anmeldung.';
    STR_POINTS_BONUS = 'Bonus-Kanalpunkte automatisch abholen';
    STR_POINTS_BONUS_SUMMARY =
        'Holt Bonuspunkte beim Zuschauen automatisch ab. Verfügbar, solange Punkte durch Zuschauen aktiv sind. Erfordert eine Anmeldung.';
    STR_POINTS_DROPS = 'Drops automatisch abholen';
    STR_POINTS_DROPS_SUMMARY = 'Holt fertig verdiente Drops automatisch ab, geprüft alle paar Minuten. Erfordert eine Anmeldung.';
    STR_POINTS_NOTIFY_BONUS = 'Hinweis beim Abholen von Bonuspunkten anzeigen';
    STR_POINTS_NOTIFY_BONUS_SUMMARY =
        'Zeigt eine Kurzmeldung, wenn Bonus-Kanalpunkte abgeholt wurden. Verfügbar, solange das automatische Abholen von Bonuspunkten aktiv ist.';
    STR_POINTS_NOTIFY_DROPS = 'Hinweis beim Abholen eines Drops anzeigen';
    STR_POINTS_NOTIFY_DROPS_SUMMARY =
        'Zeigt eine Kurzmeldung, wenn ein Drop abgeholt wurde. Verfügbar, solange das automatische Abholen von Drops aktiv ist.';
    STR_POINTS_BONUS_CLAIMED = 'Bonus-Kanalpunkte abgeholt: +%x';
    STR_POINTS_BONUS_CLAIMED_NO_COUNT = 'Bonus-Kanalpunkte abgeholt';
    STR_POINTS_DROP_CLAIMED = 'Drop abgeholt: %x';
    STR_ALWAYS_STAY = 'Nach dem Ende eines Live-Streams immer im geöffneten Player bleiben';
    STR_PING_WARNING = 'Hinweis „Ping zu Twitch fehlgeschlagen“ anzeigen';
    STR_PING_WARNING_SUMMARY =
        'Die App prüft die Verbindung zu Twitch ständig per Ping. Schlägt das zu oft fehl, erscheint ein Hinweis. Wenn du glaubst, dass der Hinweis grundlos erscheint, setze diese Option auf NEIN.';
    STR_KEY_UP_TIMEOUT = 'Haltedauer für Tasten (in Millisekunden)';
    STR_KEY_UP_TIMEOUT_SUMMARY =
        'Wie lange du eine Taste halten musst, bis eine Halte-Aktion ausgelöst wird. Aktionen wie Ansicht aktualisieren, Kachel-Optionen anzeigen usw.';
    STR_CURRENT_THUMB_STYLE = 'Aktueller Fokusstil';
    STR_NEW_THUMB_STYLE = 'Neuer Fokusstil';
    STR_COLOR_STYLE_TEXT =
        'Hoch/Runter drücken, um eine Option zu wählen, Zurück zum Beenden, OK auf „Änderungen übernehmen“ zum Bestätigen vor dem Beenden.';
    STR_SHADOWS = 'Schatten';
    STR_SHADOWS_NONE = 'Keine';
    STR_SHADOWS_WHITE = 'Weiß';
    STR_SHADOWS_GRAY = 'Grau';
    STR_SHADOWS_BLACK = 'Schwarz';
    STR_COLORS = 'Farben';
    STR_RESULT = 'Ergebnis';
    STR_APPLY = 'Änderungen übernehmen';
    STR_COLOR_TYPE = 'Farbtyp';
    STR_STYLES = 'Stile';
    STR_ENTER = 'OK drücken';
    STR_COLOR_ARRAY = 'Hintergrund,Text,Rahmen,Fortschrittsbalken (gesehen)';
    STR_STYLES_ARRAY = 'Standard,Eigener,Weiß,Grau,Rot,Orange,Gelb,Grün,Blau,Lila,Pink';
    STR_ENTER_RGB = STR_ENTER + ', um die RGB-Änderung zu übernehmen';
    STR_THUMB_STYLE = 'Stil der ausgewählten Kachel';
    STR_OPEN_EXTERNAL_PLAYER = 'In externem Player öffnen';
    STR_CHAT_SIDE_ARRAY = ['Links', 'Rechts'];
    STR_CHAT_BASE_ARRAY = ['Unten rechts', 'Mitte rechts', 'Oben rechts', 'Oben Mitte', 'Oben links', 'Mitte links', 'Unten links', 'Unten Mitte'];
    STR_CHAT_100_ARRAY = ['Rechts', 'Mitte', 'Links'];
    STR_NOTIFICATION_POS = 'Position der Benachrichtigungen auf dem Bildschirm';
    STR_NOTIFICATION_POS_ARRAY = ['Oben rechts', 'Oben Mitte', 'Oben links', 'Unten links', 'Unten Mitte', 'Unten rechts'];
    STR_LOWLATENCY_ARRAY = [STR_DISABLE, 'Normaler Modus, kann Nachpuffern verursachen', 'Niedrigster Modus, kann noch mehr Nachpuffern verursachen'];
    STR_LOWLATENCY_ENABLE_ARRAY = [
        STR_LOW_LATENCY + ' - ' + STR_DISABLED,
        STR_LOW_LATENCY + ' - Normaler Modus',
        STR_LOW_LATENCY + ' - Niedrigster Modus'
    ];
    STR_VOD_SEEK = 'Steuerung für schnelles Vor-/Zurückspulen bei VODs';
    STR_VOD_SEEK_SUMMARY =
        'Legt fest, wie schnell die Schritte beim Vor-/Zurückspulen sind. Wenn du links/rechts gedrückt hältst, wird die Schrittweite größer. Nach Ablauf der Steigerungszeit wächst sie bis zur maximalen Schrittweite. Lässt du die Taste los und drückst eine Sekunde lang nichts, wird die Schrittweite wieder auf das Minimum zurückgesetzt.<br><br>Hoch drücken überschreibt den Min./Max.-Wert, sodass du alle möglichen Schritte durchgehen und den Wert festsetzen kannst, bis die Fortschrittsleiste ausgeblendet wird.<br><br>Einzelne Klicks ohne Halten erhöhen die Zeit nicht.<br><br>Diese Optionen gelten nur für VODs. Bei Clips ist der Schritt immer 1 Sekunde.';
    STR_VOD_SEEK_MIN = 'Minimale Schrittweite (Start)';
    STR_VOD_SEEK_MAX = 'Maximale Schrittweite';
    STR_VOD_SEEK_TIME = 'Steigerung nach Halten für';
    STR_UP_LOCKED = 'Hoch drücken, um die Schrittweite festzusetzen';
    STR_LOCKED = 'festgesetzt, Hoch drücken zum Ändern';
    STR_IN_CHAT = 'Im Chat';
    STR_IN_SHARED_CHAT = 'Im geteilten Chat';
    STR_SHOW_IN_CHAT = 'Anzahl angemeldeter Benutzer oder Zuschauer über dem Chat anzeigen';
    STR_SHOW_IN_CHAT_SUMMARY =
        'Zeigt, ob der Offline-Chat aktive Benutzer hat, und macht den Unterschied zwischen Zuschauern insgesamt und Chat-Benutzern sichtbar.';
    STR_SHOW_IN_CHAT_VIEWERS = 'Zuschauer anzeigen';
    STR_SHOW_IN_CHAT_CHATTERS = 'Chatter anzeigen';
    STR_PLAYED = 'Gespielt';
    STR_CHAPTERS = 'Kapitel';
    STR_FROM_SIMPLE = 'ab';
    STR_HIDE_MAIN_CLOCK = 'Uhr in der Hauptansicht ausblenden';
    STR_HIDE_PLAYER_CLOCK = 'Uhr im Player ausblenden';
    STR_HIDE_MAIN_SCREEN_TITLE = 'Titel der Hauptansicht ausblenden';
    STR_HIDE_MAIN_SCREEN_TITLE_SUMMARY = 'Der mittlere Titel: Live, Clips, Einstellungen usw. ...';
    STR_HIDE_ETC_HELP_INFO = 'Navigationstipps auf dem Bildschirm ausblenden';
    STR_HIDE_ETC_HELP_INFO_SUMMARY = 'Navigationstipps wie „Taste halten für eine Aktion“ und ähnliche.';
    STR_INACTIVE_SETTINGS = 'App bei Inaktivität automatisch minimieren nach';
    STR_INACTIVE_SETTINGS_SUMMARY =
        'Verhindert, dass die App weiterläuft, wenn niemand zuschaut. Vorher erscheint ein Hinweis, und du hast 15 Sekunden Zeit, eine beliebige Taste zu drücken, um das Minimieren zu verhindern.';
    STR_INACTIVE_WARNING = 'Die App wird wegen Inaktivität automatisch minimiert in<br><br>%x<br><br>Drücke eine beliebige Taste zum Abbrechen';
    STR_REMAINING = 'Verbleibend:';
    STR_PLAYER_INFO_VISIBILITY = 'Sichtbarkeit des Player-Status';
    STR_PREVIEW_SET = 'Vorschau-Einstellungen';
    STR_PREVIEW_SHOW = 'Vorschau anzeigen';
    STR_PREVIEW_SIZE_CONTROLS = 'Vorschaugröße';
    STR_OLED_BURN_IN = 'OLED-Einbrennschutz';
    STR_OLED_BURN_IN_SUMMARY =
        'Wenn aktiviert, wird der Bildschirm alle 20 Minuten für 50 ms komplett schwarz. Nur nötig bei Geräten mit OLED-Display, die zum Einbrennen neigen.';
    STR_AS = 'als';
    STR_MILLISECONDS = 'Millisekunden';
    STR_HOUR = 'Stunde';
    STR_HOURS = 'Stunden';
    STR_RIGHT = 'Rechts';
    STR_LEFT = 'Links';
    STR_BOTTOM = 'Unten';
    STR_TOP = 'Oben';
    STR_AVG = 'Ø';
    STR_OFFSET = 'Versatz';

    STR_HISTORY_EMPTY_CONTENT = 'Der App-Verlauf zeigt, was du in der App angesehen hast, sofern der Verlauf aktiviert ist';
    STR_PREVIEW = 'die Vorschau';

    STR_EMBED = 'Eingebetteter Player ';
    STR_CLICK_EXIT = 'Hier klicken, um den Player zu beenden';
    STR_GO_FULL = 'Vollbild';
    STR_GO_FULL_HELP = 'Klicken, 9 oder F11 drücken';
    STR_NOT_SUPPORT_BROWSER = 'Im Browser nicht unterstützt';

    STR_WARNING_BROWSER = 'Hinweis zum Browser';
    STR_WARNING_BROWSER_SUMMARY =
        'Diese App ist hauptsächlich für Fernseher gedacht; die Unterstützung anderer Geräte ist eingeschränkt. Du kannst die App mit der Maus bedienen, besser funktionieren aber die Tasten Hoch, Runter, Links, Rechts, Enter und Zurück (ESC dient als Zurück).';
    STR_THUMB_OPTIONS_CLICK =
        'Zweimal auf eine Aktion klicken (zum Öffnen oder Übernehmen), außerhalb des Dialogs klicken zum Beenden ohne Übernehmen';
    STR_CLOSE_THIS_BROWSER = 'Zurück, Enter oder Mausklick außerhalb drücken, um das zu schließen';

    STR_DISABLE_EMBED = 'Twitch-Player für Live und VOD aktivieren';
    STR_DISABLE_EMBED_SUMMARY =
        'Bei Nein wird der Twitch-Player im Browser ausgeblendet und stattdessen das Layout des Android-Players gezeigt. Nur nützlich, um beim Testen dieses Layout, seine Texte und Einstellungen zu prüfen.';

    STR_SPECIAL_FEATURE = 'Nutze für diese Funktion die Tastatur';
    STR_FAIL_VOD_INFO = 'VOD-Infos konnten nicht geladen werden';

    STR_PROXY_DONATE_SUMMARY = 'Wenn du mehr erfahren oder dem Betreiber des Proxy-Servers danken möchtest, nutze den Link:';

    STR_PROXY_TIMEOUT = 'Proxy-Zeitlimit (in Sekunden)';
    STR_PROXY_TIMEOUT_SUMMARY =
        'Wenn der Proxy-Server nicht erreichbar ist, ist das die Zeit, nach der die Verbindung „aufgegeben“ und auf die Standard-Implementierung von Twitch zurückgegriffen wird';

    PROXY_SERVICE = 'Proxy: ';
    PROXY_SERVICE_STATUS = 'Aktiviert und funktioniert';
    PROXY_SERVICE_OFF = 'In den Einstellungen deaktiviert';
    PROXY_SERVICE_FAIL = 'Funktioniert nicht, %x-mal fehlgeschlagen';

    PROXY_SETTINGS = 'Proxy-Einstellungen (Internetzensur und zugehöriger Proxy)';
    PROXY_SETTINGS_SUMMARY =
        'Es kann nur ein Proxy aktiv sein. Damit werden Stream-Links über einen anderen Server abgerufen, was Inhalte zugänglich machen kann, die in deiner Region gesperrt sind, und Werbung vermeiden kann. Deaktiviere das, wenn du Probleme mit Live-Streams hast: zu viel oder zu langes Puffern, Hänger oder eine langsame Verbindung, durch die die Stream-Qualität sinkt.';
    SEEK_PREVIEW = 'Spul-Vorschau';
    SEEK_PREVIEW_SUMMARY = 'Steuert das Vorschaubild beim Vor- oder Zurückspulen von VODs; die Spul-Vorschau ist nicht für alle VODs verfügbar.';
    SEEK_PREVIEW_SINGLE = 'Einzelbild';
    SEEK_PREVIEW_CAROUSEL = 'Bilder-Karussell';

    OPEN_NEW_ISSUE = '(Auf „New issue“ klicken)';

    STR_CONFIRM = 'Bestätigen';

    STR_MATURE_NO_CHANGES = 'Keine Änderungen an Inhalten für Erwachsene, da das Passwort fehlt';
    STR_MATURE_PROTECT = 'Änderungen an Inhalten für Erwachsene mit Passwort schützen';
    STR_MATURE_HELP_SET_PASS =
        'Lege ein Passwort fest und klicke auf „Bestätigen“; Beenden setzt die Einstellungen für Inhalte für Erwachsene zurück';
    STR_MATURE_HELP_CHECK_PASS =
        'Gib das gespeicherte Passwort ein und klicke auf „Bestätigen“; Beenden setzt die Einstellungen für Inhalte für Erwachsene zurück';

    STR_MATURE_DISABLED = 'Inhalte für Erwachsene sind deaktiviert';
    STR_ENABLE_MATURE = 'Inhalte für Erwachsene';
    STR_ENABLE_MATURE_SUMMARY =
        'Wenn deaktiviert, blockiert die App alle als nicht jugendfrei markierten Inhalte, auch gefolgte Inhalte. Das betrifft als nicht jugendfrei markierte Live-Streams und alle Inhalte der Clip- und VOD-Bereiche';

    STR_SCREEN_OFF = 'Bildschirm aus (nur Audio)';

    STR_UNBLOCK_CHANNEL = 'Kanal entsperren';
    STR_UNBLOCK_GAME = 'Spiel entsperren';
    STR_BLOCK_CHANNEL = 'Kanal sperren';
    STR_BLOCK_GAME = 'Spiel sperren';
    STR_BLOCK_NO_USER = 'Füge zuerst einen Benutzer hinzu, um sperren zu können';
    STR_BLOCK_NO_CHANNEL = 'Kanal dafür nicht gefunden';
    STR_FAVORITE_CHANNEL = 'Kanal favorisieren';
    STR_UNFAVORITE_CHANNEL = 'Aus Favoriten entfernen';
    STR_FAVORITE_NO_USER = 'Melde dich an, um Kanäle zu favorisieren';
    STR_FAVORITE = 'Favorisieren';
    STR_FAVORITED = 'Favorisiert';
    STR_SIGN_IN_TO_FAVORITE = 'Anmelden zum Favorisieren';
    STR_FAVORITE_ADDED = '%x oben in Gefolgt › Jetzt live angeheftet';
    STR_FAVORITE_REMOVED = '%x aus den Favoriten entfernt';
    STR_SAVE_POSITION_NO_USER = 'Melde dich an, um Positionen zu speichern';
    STR_SAVED = 'Gespeichert';
    STR_SAVE_POSITION = 'Position speichern';
    STR_SAVE_POSITION_SUMMARY = 'Setze diesen Stream später unter Mediathek › Gespeichert fort';
    STR_SAVED_POSITION_CONFIRM = 'Position gespeichert. Fortsetzen unter Mediathek › Gespeichert';
    STR_SAVED_VOD_NOT_YET = 'Das VOD dieses Streams ist noch nicht verfügbar, versuche es später erneut';
    STR_HISTORY_SAVED_DIS = 'Liste gespeicherter Streams aktivieren';
    STR_BLOCK_OVERWRITE = 'Gesperrte anzeigen';
    STR_BLOCK_SORT_DATE = 'Nach Sperrdatum sortiert';
    STR_BLOCK_SORT_NAME = 'Nach Name A bis Z sortiert';
    STR_BLOCK_EMPTY_CONTENT = 'Es gibt keine gesperrten Inhalte dieses Typs';

    STR_NO_TOKEN_WARNING = 'Ohne hinzugefügten Benutzer kann die App Inhalte eventuell nicht laden, das ist eine Einschränkung der Twitch-API';
    STR_NO_TOKEN_WARNING_429 = 'Die App kann wegen einer Einschränkung der Twitch-API keine Inhalte laden. Füge zur Behebung einen Benutzer hinzu.';

    STR_ADD_USER_TEXT = 'Rufe %site auf einem anderen Gerät auf und gib den Code ein: %code';
    STR_ADD_USER_TEXT_COUNTER = 'Prüfe Zugriffsbestätigung in %d...';
    STR_ADD_USER_TEXT_COUNTER_NOW = 'Wird jetzt geprüft!';
    STR_ADD_ERROR = 'Kein Zugriff auf den Dienst zum Hinzufügen von Benutzern';
    STR_USER_TOKEN_ERROR = 'Zugriff auf den aktuellen Benutzer verloren, bitte prüfe den Benutzerbereich';

    STR_WRONG_PASS = 'Falsches Passwort!';
    STR_PASS_MATURE_ENABLED = 'Inhalte für Erwachsene sind aktiviert, altes Passwort gelöscht';

    STR_PLAYER_EXTRA_CODEC = 'Enhanced Broadcasting: Unterstützung für HEVC, AV1, 1440p, 4K';
    STR_PLAYER_EXTRA_CODEC_SUMMARY =
        'Die meisten Streams nutzen AVC (H.264) bis 1080p60; HEVC/AV1 ermöglichen 1440p, 4K und mehr als 60 fps, wo verfügbar.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY1 =
        'Diese Funktion gibt es nur für angemeldete Benutzer. Nicht alle Streams werden unterstützt. Es hängt davon ab, ob der Streamer sie aktiviert und ob Twitch sie in deiner Region anbietet.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA = 'Die App prüft, ob dein Gerät HEVC oder AV1 für Streams in höherer Qualität unterstützt.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA2 =
        'Ohne Geräteunterstützung ist die Wiedergabe eingeschränkt und funktioniert bei Enhanced-Streams eventuell nicht.';

    STR_PLAYER_CODEC_SUPPORTED = 'vom Gerät unterstützt';
    STR_PLAYER_CODEC_NOT_SUPPORTED = 'Vom Gerät nicht unterstützt! Das Aktivieren dieses Codecs kann Wiedergabefehler verursachen.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA3 = 'Mehr über die Fähigkeiten des Geräts erfährst du in der Einstellung: ';

    STR_BLOCKED_CODEC = 'Codec-Fähigkeiten & gesperrte Codecs';
    STR_BLOCKED_CODEC_SUMMARY = 'Listet die genutzten Codec-Fähigkeiten auf und erlaubt, Codecs zu sperren.';

    STR_CODEC_DIALOG_SUMMARY_1 = 'Hier sind alle vom Gerät unterstützten Codec-Typen aufgeführt, die diese App nutzt: AVC H.264, HEVC H.265 und AV1.';

    STR_CODEC_DIALOG_SUMMARY_2 =
        'Software-Codecs (OMX.google) sind standardmäßig deaktiviert, wenn ein Hardware-Codec verfügbar ist. Bei Wiedergabeproblemen deaktiviere den Software-Codec und aktiviere den Hardware-Codec oder umgekehrt (ständig steigende übersprungene Frames deuten auf ein Codec-Problem hin).';

    STR_CODEC_DIALOG_SUMMARY_3 = 'Von jedem Typ muss immer mindestens ein Codec aktiviert sein.';

    STR_SPEED_ADJUST = 'Aufholen bei niedriger Latenz';
    STR_SPEED_ADJUST_SUMMARY =
        'Bei aktiver niedriger Latenz wird die Latenz automatisch angepasst, wenn sie vom Zielwert abweicht, indem der Stream um 1 % verlangsamt oder beschleunigt wird. Die Geschwindigkeitsänderung kann während der Anpassung leichte Tonstörungen verursachen.';

    STR_SW_CODEC = 'Software-Codec';
    STR_HW_CODEC = 'Hardware-Codec';

    STR_LOAD_ALL_LANG = 'Inhalte automatisch auf Sprache „Alle“ umstellen';
    STR_LOAD_ALL_LANG_SUMMARY =
        'Wechselt automatisch zur Sprache „Alle“, wenn es in der aktuellen Sprache keine Inhalte gibt. Gilt nur für die Ansicht ohne Inhalte und nur für einige Ansichten (Spiele und Startseite)';
    STR_LOAD_ALL_LANG_WARNING = STR_LOAD_ALL_LANG + ', da keine Inhalte vorhanden sind';

    STR_DISABLE_SHARED_CHAT = 'Geteilten Chat deaktivieren';
    STR_DISABLE_SHARED_CHAT_SUMMARY = 'Bei Ja werden nur Chat-Nachrichten des geöffneten Streams angezeigt';

    STR_BACKUP_ACCOUNT_REMOVE = 'Google-Drive-Konto entfernen';
    STR_BACKUP_ACCOUNT_ADD = 'Google-Drive-Konto für Backups hinzufügen';
    STR_BACKUP_ACCOUNT_ADD_SUMMARY = 'Um ein Backup wiederherzustellen, füge ein Konto hinzu; die App zeigt dir dann die verfügbaren Optionen.';
    STR_BACKUP_ACCOUNT_DIALOG_TITLE = 'Google-Drive-Konto hinzufügen';

    STR_BACKUP_ACCOUNT_DIALOG_BODY = 'API-Informationen werden abgerufen, bitte warten...';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_FAIL = 'Zugriff verweigert';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS = 'Zugriff erteilt, bitte warte, während die App prüft...';

    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS_END = 'Die App stellt wieder her und schließt diesen Dialog in wenigen';
    STR_BACKUP_NO_BACKUP_FOUND = 'Kein früheres Backup gefunden, Backup erfolgreich erstellt';
    STR_BACKUP_ACCOUNT_REFRESH_ERROR = 'Zugriff auf das Konto für Backup und Sync verloren, Backup-Konto entfernt!';

    STR_BACKUP_SIZE = 'Backup-Größe:';
    STR_BACKUP_NAME = 'Backup-Name:';
    STR_BACKUP_SYNC = 'Sync, Backup und Wiederherstellung';
    STR_BACKUP_SYNC_SUMMARY =
        'Die App kann nur die Google-Drive-Dateien ansehen, erstellen, bearbeiten und löschen, die sie selbst anlegt. Andere Dateien in deinem Google Drive kann sie NICHT ansehen, ändern oder löschen.' +
        '<br><br>' +
        'Außerdem kann sie deine E-Mail-Adresse und dein Profilbild lesen, um das aktive Konto anzuzeigen. Diese Informationen werden nur angezeigt und NICHT verändert.';

    STR_BACKUP_USER_INFO = '(Benutzerinfos: Benutzer, Verlauf, Gesperrtes und Einstellungen)';

    STR_BACKUP_SYNC_USER = 'Benutzer synchronisieren';
    STR_BACKUP_SYNC_HISTORY = 'Verlauf und Sperrliste der Benutzer synchronisieren.';
    STR_BACKUP_SYNC_SETTINGS = 'Einstellungen synchronisieren';
    STR_BACKUP_RESTORE_USER = 'Benutzer wiederherstellen';
    STR_BACKUP_RESTORE_HISTORY = 'Verlauf und Sperrliste der Benutzer wiederherstellen.';
    STR_BACKUP_RESTORE_SETTINGS = 'Einstellungen wiederherstellen';
    STR_BACKUP_RESTORE_SUMMARY =
        'Wenn nach der Wiederherstellung Probleme auftreten, lösche die App-Daten und stelle erneut wieder her, diesmal ohne eine der Optionen.';

    STR_BACKUP_SYNC_SETTINGS_SUMMARY =
        'Das Backup enthält nur einen gemeinsamen Satz Einstellungen für alle deine Geräte. Änderungen werden auf deinen anderen Geräten übernommen, sobald du dort die App das nächste Mal öffnest.';
    STR_BACKUP_SYNC_RESTORE = 'Backup gefunden';
    STR_BACKUP_SYNC_RESTORE_SUMMARY = 'Backup gefunden. Wähle die Elemente zum Wiederherstellen und bestätige dann mit Zurück oder OK.';
    STR_BACKUP_SYNC_RESTORE_SUCCESS = 'Wiederherstellung erfolgreich!';
    STR_BACKUP_RESTORE_FAIL = 'Backup konnte nicht wiederhergestellt werden';

    STR_PHONE_CHAT_OPEN = 'Chat auf dem Handy';
    STR_PHONE_CHAT_NO_CHANNEL = 'Kein gültiger Kanal gefunden, um den Chat auf dem Handy zu öffnen';
    STR_PHONE_CHAT_INSTRUCTION =
        'Verbinde dein Handy mit demselben WLAN, scanne dann den Code, um den Chat zu öffnen und dich bei Twitch anzumelden.';
    STR_PHONE_CHAT_RESCAN = 'Nach einem Stream-Wechsel erneut scannen.';
    STR_PHONE_CHAT_CLOSE = 'Schließen';
    STR_PHONE_CHAT_FAIL = 'QR-Code konnte nicht erstellt werden';
    STR_PHONE_CHAT_LOCAL_FAIL =
        'Der lokale Handy-Chat benötigt APK 386 oder neuer und eine WLAN- oder Ethernet-Verbindung. Aktualisiere die TV-App oder prüfe ihre Netzwerkverbindung.';
    STR_PHONE_CHAT_FOLLOWS = 'Dein Handy folgt Stream-Wechseln automatisch. Lass SPTV auf dem Fernseher geöffnet.';
    STR_PHONE_CHAT_SHORTCUT = 'QR-Code für Handy-Chat: Während eines Live-Streams 6 drücken, um ihn ein- oder auszublenden.';
    STR_EDIT_SEARCH = 'Suche bearbeiten';
    STR_REMOTE_CONTROLS = 'Fernbedienung beim Stöbern';
    STR_REMOTE_CONTROLS_SUMMARY =
        'OK tippen zum Ansehen; OK halten öffnet die Kachel-Optionen. „Klassisch“ öffnet die Optionen auch durch Halten von Links. „Direkt“ bewegt sich bei jedem Druck.';
    STR_REMOTE_CONTROLS_LEGACY = 'Klassisch';
    STR_REMOTE_CONTROLS_DIRECT = 'Direkt (sofort)';

    STR_BACKUP_ENABLE = 'Backup aktivieren';
    STR_BACKUP_ENABLE_SUMMARY = 'Bei JA bewahrt die App ein Backup aller Benutzerinfos auf ' + STR_BACKUP_USER_INFO;

    STR_BACKUP_SYNC_ENABLE = 'Zwischen Geräten synchronisieren';
    //Signed-out Library panel and the follow buttons of channel and category pages without an account
    STR_LIBRARY_WELCOME_TITLE = 'Mach dort weiter, wo du aufgehört hast';
    STR_LIBRARY_WELCOME_COPY = 'Füge ein Konto hinzu, um deinen Wiedergabeverlauf zu behalten, oder durchsuche Live-Kanäle auch ohne Konto.';
    STR_SIGN_IN_TO_FOLLOW = 'Anmelden zum Folgen';
    STR_SEARCH_TYPE_FIRST = 'Gib zuerst einen Suchbegriff ein';
    //Search results heading: keep %x, it is replaced by the searched text
    STR_SEARCH_RESULTS_FOR = 'Ergebnisse für „%x“';
    //Account sign-in panel: keep %site, it is replaced by the activation address (twitch.tv/activate)
    STR_ADD_USER_TITLE = 'Mit dem Handy anmelden';
    STR_ADD_USER_STEP_SCAN = 'Scanne den QR-Code oder rufe %site auf';
    STR_ADD_USER_STEP_CODE = 'Gib diesen Code ein';
    STR_ADD_USER_WAITING = 'Warte auf deine Anmeldung…';
    STR_ADD_USER_NEW_CODE = 'Der Code ist abgelaufen, hier ist ein neuer. Warte auf deine Anmeldung…';
    STR_ADD_USER_RETRY = 'Twitch ist gerade nicht erreichbar. Neuer Versuch…';
    //About: heading over the donation links, which belong to the original app's author
    STR_ABOUT_UPSTREAM = 'Unterstütze fgl27, den Autor des ursprünglichen SmartTwitchTV';
    //Footer hint on the sign-in panel: keep {left} and {back}, they are drawn as remote key glyphs
    STR_ADD_USER_HELP = '{left} Navigation    {back} Zurück';
    //Controls dialog ('Remote basics'): one label per remote key; STR_REMOTE_HOLD_OK keeps {ok}
    STR_REMOTE_BASICS = 'Fernbedienung: Grundlagen';
    STR_REMOTE_BROWSING = 'Stöbern';
    STR_REMOTE_WATCHING = 'Ansehen';
    STR_REMOTE_HOLD_OK = '{ok} halten';
    STR_REMOTE_MOVE = 'Zwischen Kacheln wechseln';
    STR_REMOTE_OPEN = 'Ansehen oder öffnen';
    STR_REMOTE_OPTIONS = 'Optionen der Kachel';
    STR_REMOTE_TABS = 'Tabs, aus der obersten Reihe';
    STR_REMOTE_MENU = 'Menü, von der ersten Kachel';
    STR_REMOTE_BACK = 'Zurück';
    STR_REMOTE_PLAYER_BAR = 'Player-Leiste anzeigen';
    STR_REMOTE_PLAYER_FEED = 'Reihe mit Live-Kanälen';
    STR_REMOTE_PLAYER_CHAT = 'Chat ein oder aus';
    STR_REMOTE_PLAYER_CLOSE = 'Video schließen (zweimal drücken)';
    //Settings groups; the Advanced row folds the expert options (Show/Hide is its value)
    STR_SETTINGS_GENERAL = 'Allgemein';
    STR_SETTINGS_PLAYBACK = 'Wiedergabe';
    STR_SETTINGS_INTERFACE = 'Oberfläche';
    STR_SETTINGS_APP = 'Sync und Updates';
    STR_SETTINGS_ADVANCED = 'Erweitert';
    STR_SETTINGS_ADVANCED_SUMMARY = 'Codecs, Limits für Qualität und Bitrate, Warnungen und Diagnose';
    STR_SETTINGS_SHOW = 'Anzeigen';
    STR_SETTINGS_HIDE = 'Ausblenden';

    STR_BACKUP_SYNC_ENABLE_SUMMARY =
        'Wenn aktiviert, startet die App etwas langsamer; bei Nutzung auf nur einem Gerät ist das unnötig. Die App synchronisiert alle unten aktivierten Optionen zwischen diesem Gerät und anderen mit demselben Google-Drive-Konto. Um das Gerät zu wechseln und dort weiterzuschauen, wo du aufgehört hast, minimiere die App auf dem aktuellen Gerät mit der Home-Taste. Achte dann darauf, dass die App auf dem anderen Gerät vollständig geschlossen ist, bevor du sie öffnest.';
}
