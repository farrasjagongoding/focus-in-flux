(function () {
    'use strict';

    var CANVAS_W = 1280;
    var CANVAS_H = 800;
    var LETTERS = ['A', 'B', 'C', 'D'];

    var canvas = document.getElementById('canvas');
    var screens = Array.prototype.slice.call(document.querySelectorAll('.screen'));

    /* Scale Canvas */
    function fitCanvas() {
        var scale = Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H);
        var offsetX = (window.innerWidth - CANVAS_W * scale) / 2;
        var offsetY = (window.innerHeight - CANVAS_H * scale) / 2;
        canvas.style.transform = 'translate(' + offsetX + 'px,' + offsetY + 'px) scale(' + scale + ')';
    }
    window.addEventListener('resize', fitCanvas);
    window.addEventListener('orientationchange', fitCanvas);
    fitCanvas();

    /* Audio Suasana */
    var LOOP_AUDIO = true;              
    var CONTINUE_AUDIO_IN_QUIZ = true;  
    var currentAudio = null;

    function stopAudio() {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentAudio = null;
        }
    }

    function playAudio(src) {
        stopAudio();
        currentAudio = new Audio(src);
        currentAudio.loop = false;      
        var p = currentAudio.play();
        if (p && p.catch) {
            p.catch(function (err) { console.warn('Audio gagal diputar:', err); });
        }
    }
    
    /* MUSIK LATAR */
    var BGM_SRC = 'assets/audio/audio-karya-rev.mpeg';
    var BGM_VOLUME = 0.6;                                   
    var BGM_SCREENS = ['home', 'sapaan', 'guide', 'result'];

    var bgm = new Audio(BGM_SRC);
    bgm.loop = true;
    bgm.preload = 'auto';

    var bgmFadeTimer = null;

    function fadeBgm(target, ms, done) {
        clearInterval(bgmFadeTimer);
        var steps = 20;
        var start = bgm.volume;
        var i = 0;
        bgmFadeTimer = setInterval(function () {
            i++;
            bgm.volume = Math.max(0, Math.min(1, start + (target - start) * (i / steps)));
            if (i >= steps) {
                clearInterval(bgmFadeTimer);
                if (done) done();
            }
        }, ms / steps);
    }

    function startBgm(onPlaying) {
        if (bgm.paused) bgm.volume = 0;
        var p = bgm.play();
        if (p && p.then) {
            p.then(function () {
                fadeBgm(BGM_VOLUME, 900);
                if (onPlaying) onPlaying();
            }).catch(function () {});           
        }
    }

    function stopBgm() {
        fadeBgm(0, 500, function () { bgm.pause(); });
    }

    var UNLOCK_EVENTS = ['pointerdown', 'mousedown', 'touchend', 'click', 'keydown'];

    function removeUnlockListeners() {
        UNLOCK_EVENTS.forEach(function (ev) {
            document.removeEventListener(ev, unlockBgm, true);
        });
    }
    function unlockBgm() {
        if (BGM_SCREENS.indexOf(current) === -1) return;
        startBgm(removeUnlockListeners);
    }
    UNLOCK_EVENTS.forEach(function (ev) {
        document.addEventListener(ev, unlockBgm, true);
    });

    startBgm(removeUnlockListeners);

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            bgm.pause();
        } else if (BGM_SCREENS.indexOf(current) > -1) {
            startBgm();
        }
    });

    /* Navigasi Layar */
    var order = ['home', 'sapaan', 'guide', 'audio', 'quiz', 'result'];
    var tapToNext = [];   
    var current = 'home';

    function hasScreen(name) {
        return screens.some(function (s) { return s.getAttribute('data-screen') === name; });
    }

    var navLocked = false;
    var NAV_LOCK_MS = 700;      

    function go(name) {
        if (!hasScreen(name) || name === current || navLocked) return;
        navLocked = true;
        setTimeout(function () { navLocked = false; }, NAV_LOCK_MS);

        if (name === 'audio') resetPreview();
        if (name !== 'quiz') stopAudio();       
        if (name === 'quiz') startQuiz();
        if (name === 'result') bgm.currentTime = 0;
        current = name;
        canvas.setAttribute('data-current', name);
        if (BGM_SCREENS.indexOf(name) > -1) startBgm(); else stopBgm();
        screens.forEach(function (s) {
            s.classList.toggle('is-active', s.getAttribute('data-screen') === name);
        });
    }

    screens.forEach(function (screen) {
        var i = 0;
        Array.prototype.forEach.call(screen.children, function (el) {
            if (el.matches('.logo, .header-tag, .line')) return;
            el.style.setProperty('--i', i++);
        });
    });

    function next() {
        var i = order.indexOf(current);
        if (i > -1 && i < order.length - 1) go(order[i + 1]);
    }
    function prev() {
        var i = order.indexOf(current);
        if (i > 0) go(order[i - 1]);
    }

    screens.forEach(function (screen) {
        screen.addEventListener('click', function (e) {
            if (e.target.closest('[data-goto]')) return;      
            if (tapToNext.indexOf(screen.getAttribute('data-screen')) > -1) next();
        });
    });

    document.querySelectorAll('[data-next]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.stopPropagation();
            next();
        });
    });

    document.querySelectorAll('[data-goto]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.stopPropagation();
            go(el.getAttribute('data-goto'));
        });
    });
    
    document.addEventListener('keydown', function (e) {
        if (
            e.target.tagName === 'INPUT' ||
            e.target.tagName === 'TEXTAREA'
        ) return;

        const current = canvas.getAttribute('data-current');

        if (e.key === 'ArrowRight') {
            if (current === 'quiz') return;

            next();
        }

        if (e.key === 'ArrowLeft') {
            if (current === 'result') return;

            prev();
        }
    });

    /* Layar Audio */
    var audioButtons = Array.prototype.slice.call(document.querySelectorAll('.audio-item'));
    var previewTimer = null;
    var previewBtn = null;
    var selectedMood = '';

    function resetPreview() {
        clearTimeout(previewTimer);
        previewTimer = null;
        previewBtn = null;
        audioButtons.forEach(function (b) { b.classList.remove('is-playing'); });
    }

    function continueToQuiz(btn) {
        if (btn && previewBtn !== btn) startPreview(btn);   
        if (btn) selectedMood = btn.getAttribute('data-mood') || '';
        clearTimeout(previewTimer);
        previewTimer = null;
        audioButtons.forEach(function (b) { b.classList.remove('is-playing'); });
        previewBtn = null;

        if (currentAudio && CONTINUE_AUDIO_IN_QUIZ) {
            currentAudio.loop = LOOP_AUDIO;
            if (currentAudio.paused) {
                currentAudio.currentTime = 0;
                var p = currentAudio.play();
                if (p && p.catch) p.catch(function () {});
            }
        } else {
            stopAudio();
        }
        go('quiz');
    }

    function startPreview(btn) {
        resetPreview();
        playAudio(btn.getAttribute('data-audio'));
        if (currentAudio) currentAudio.loop = true;     
        previewBtn = btn;
        selectedMood = btn.getAttribute('data-mood') || '';
        btn.classList.add('is-playing');
    }

    /* Tap Kartu */
    audioButtons.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (previewBtn === btn && currentAudio) {
                if (currentAudio.paused) {
                    var p = currentAudio.play();
                    if (p && p.catch) p.catch(function () {});
                    btn.classList.add('is-playing');
                } else {
                    currentAudio.pause();
                    btn.classList.remove('is-playing');
                }
            } else {
                startPreview(btn);
            }
        });
    });

    document.querySelectorAll('.audio-go').forEach(function (go_btn) {
        go_btn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (navLocked) return;
            continueToQuiz(audioButtons[Number(go_btn.getAttribute('data-index'))]);
        });
    });

    /*  Quiz */
    var data = window.QUIZ_DATA || [];
    var quizIndex = 0;
    var answers = [];

    var elText = document.getElementById('quizText');
    var elNumber = document.getElementById('quizNumber');
    var elTotal = document.getElementById('quizTotal');
    var elProgress = document.getElementById('quizProgress');
    var elOptions = Array.prototype.slice.call(document.querySelectorAll('.quiz-option'));

    function pad2(n) { return n < 10 ? '0' + n : String(n); }

    function renderQuiz() {
        var q = data[quizIndex];
        if (!q) return;

        elText.textContent = q.question;
        elNumber.textContent = pad2(quizIndex + 1);
        elTotal.textContent = 'DARI ' + data.length + ' SOAL';

        elOptions.forEach(function (btn, i) {
            btn.textContent = LETTERS[i] + '. ' + q.options[i];
        });

        if (elProgress.children.length !== data.length) {
            elProgress.innerHTML = '';
            for (var i = 0; i < data.length; i++) {
                var seg = document.createElement('span');
                seg.className = 'seg';
                elProgress.appendChild(seg);
            }
        }
        Array.prototype.forEach.call(elProgress.children, function (seg, i) {
            seg.classList.toggle('is-active', i <= quizIndex);
        });
    }

    var elCard = document.querySelector('.quiz-card');
    var swapping = false;

    function swapToNext() {
        swapping = true;
        elCard.classList.add('is-swapping');
        elNumber.classList.add('is-swapping');
        setTimeout(function () {
            quizIndex++;
            renderQuiz();
            elCard.classList.remove('is-swapping');
            elNumber.classList.remove('is-swapping');
            setTimeout(function () { swapping = false; }, 200);
        }, 200);
    }

    function clearResult() {
        document.getElementById('resultScore').textContent = '';
        document.getElementById('resultTotal').textContent = '';
        document.getElementById('resultMood').textContent = '';
    }

    function startQuiz() {
        quizIndex = 0;
        answers = [];
        clearResult();
        renderQuiz();
    }

    function renderResult() {
        var finalScore = window.FocusInFlux.getScore();
        var finalTotal = data.length;
        var finalMood = selectedMood || 'Belum memilih suasana';
        document.getElementById('resultScore').textContent = finalScore;
        document.getElementById('resultTotal').textContent = finalTotal;
        document.getElementById('resultMood').textContent = finalMood;
    }

    function finishQuiz() {
        renderResult();
        go('result');
    }

    elOptions.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (swapping) return;
            answers[quizIndex] = LETTERS[Number(btn.getAttribute('data-index'))];

            if (quizIndex < data.length - 1) {
                swapToNext();
            } else {
                finishQuiz();
            }
        });
    });

    document.getElementById('btnResultHome').addEventListener('click', function (e) {
        e.stopPropagation();
        stopAudio();
        resetPreview();
        selectedMood = '';
        clearResult();
        go('home');
    });

    window.FocusInFlux = {
        go: go,
        data: data,
        getAnswers: function () { return answers.slice(); },
        getScore: function () {
            return data.reduce(function (sum, q, i) {
                return sum + (q.answer && answers[i] === q.answer ? 1 : 0);
            }, 0);
        }
    };

    renderQuiz();
})();