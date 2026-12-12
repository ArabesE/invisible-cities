// CSS pixels define a phone's portrait page. The engine chooses the screens.
(() => {
    const resize = () => {
        const w = innerWidth, h = innerHeight;
        const phone = navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches || w <= 620;
        window.folioHeight = phone && h > w ? Math.min(1730,Math.max(1320,Math.round(h*780/w))) : 0;
    };
    resize();
    let timer;
    addEventListener('resize', () => { clearTimeout(timer); timer=setTimeout(resize,235); });
})();
// Keep the SDK's progress and error reporting in sync with the cover.
(() => {
    const front = document.getElementById('front');
    const art = document.getElementById('presplash');
    const line = document.getElementById('fill');
    const message = document.getElementById('progressLabel');
    let complete = 0;
    window.folioProgress = (bytes, size) => {
        if (!size || document.documentElement.classList.contains('failed')) return;
        complete = Math.max(complete, Math.min(100, Math.floor(100 * bytes / size)));
        line.style.width = complete + '%';
        message.textContent = complete >= 100 ? '正在展开图册' : '正在载入　' + complete + '%';
    };
    function reopen(state) {
        document.documentElement.classList.add(state);
        if (!art.isConnected) document.body.appendChild(art);
        front.hidden = false;
        front.querySelector('a').hidden = false;
    }
    window.folioError = () => {
        message.textContent = '未能载入，请检查网络或重新打开。';
        reopen('failed');
    };
    window.closeFolio = () => {
        window.folioClosed = true;
        reopen('closed');
    };
})();