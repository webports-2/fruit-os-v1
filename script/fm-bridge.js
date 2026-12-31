/* Runs Fruit Messages in the background: call bar at the top, new texts in notifications. */
(function () {
    var f = document.createElement('iframe');
    f.src = 'script/Apps/Messages/messages.html?bg=1';
    f.allow = 'camera; microphone; autoplay';
    f.title = 'Fruit Messages calls';
    f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483646;visibility:hidden';
    var bar = document.createElement('div');
    bar.setAttribute('role', 'alertdialog');
    bar.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;display:none;align-items:center;gap:12px;width:min(400px,calc(100vw - 24px));box-sizing:border-box;padding:12px 14px;border-radius:24px;background:rgba(22,22,24,.94);color:#fff;font:14px system-ui,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.5)';
    var phone = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.3.2 2.500.6 3.600.1.300 0 .700-.2 1z"/></svg>';
    var round = 'width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;color:#fff;flex:none;';
    bar.innerHTML = '<div data-av style="width:44px;height:44px;border-radius:50%;background:#77777d;display:grid;place-items:center;font-weight:700;flex:none"></div>' +
        '<div style="flex:1;min-width:0"><b data-name style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></b><span data-kind style="color:#a1a1a8"></span></div>' +
        '<button type="button" data-no aria-label="Decline" style="' + round + 'background:#e5484d;transform:rotate(135deg)">' + phone + '</button>' +
        '<button type="button" data-yes aria-label="Answer" style="' + round + 'background:#30a46c">' + phone + '</button>';
    document.body.append(f, bar);
    function q(s) { return bar.querySelector(s); }
    function send(type) { f.contentWindow.postMessage({ type: type }, '*'); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
    q('[data-yes]').onclick = function () { bar.style.display = 'none'; f.style.visibility = 'visible'; send('FM_ANSWER'); };
    q('[data-no]').onclick = function () { bar.style.display = 'none'; send('FM_DECLINE'); };
    window.addEventListener('message', function (e) {
        var d = e.data || {};
        if (e.source !== f.contentWindow) return;
        if (d.type === 'FM_CALL') {
            q('[data-name]').textContent = d.name;
            q('[data-av]').textContent = String(d.name).charAt(0).toUpperCase();
            q('[data-kind]').textContent = d.kind === 'video' ? 'Incoming FaceTime call' : 'Incoming call';
            bar.style.display = 'flex';
        } else if (d.type === 'FM_END') {
            bar.style.display = 'none'; f.style.visibility = 'hidden';
        } else if (d.type === 'FM_TEXT' && window.Hubertshownotiieee) {
            window.Hubertshownotiieee(esc(d.name), esc(d.body), 'messages');
        }
    });
})();
