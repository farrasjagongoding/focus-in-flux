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

    /* Sound effect klik: dibuat secara sintetis agar aplikasi tetap offline
       dan tidak membutuhkan file audio tambahan. */
    var clickAudioContext = null;
    var lastClickSoundAt = 0;

    function playClickSound() {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        try {
            if (!clickAudioContext) clickAudioContext = new AudioContextClass();
            if (clickAudioContext.state === 'suspended') {
                clickAudioContext.resume().catch(function () {});
            }

            var now = clickAudioContext.currentTime;
            if (now - lastClickSoundAt < 0.045) return;
            lastClickSoundAt = now;

            var oscillator = clickAudioContext.createOscillator();
            var gain = clickAudioContext.createGain();
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(740, now);
            oscillator.frequency.exponentialRampToValueAtTime(520, now + 0.045);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.12, now + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
            oscillator.connect(gain);
            gain.connect(clickAudioContext.destination);
            oscillator.start(now);
            oscillator.stop(now + 0.06);
        } catch (err) {
            console.warn('Sound effect klik tidak dapat diputar:', err);
        }
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('button, [data-goto], [data-next]')) playClickSound();
    }, true);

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
    
    /* Musik Latar */
    var BGM_SRC = 'assets/audio/audio-karya-rev.mp3';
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

    function go(name, force) {
        if (!hasScreen(name) || name === current || (!force && navLocked)) return;
        if (current === 'quiz' && name !== 'quiz') stopTimer();   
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
            go(el.getAttribute('data-goto'), true);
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
    var selectedSet = '';

    function resetPreview() {
        clearTimeout(previewTimer);
        previewTimer = null;
        previewBtn = null;
        audioButtons.forEach(function (b) { b.classList.remove('is-playing'); });
    }

    function continueToQuiz(btn) {
        if (btn && previewBtn !== btn) startPreview(btn);   
        if (btn) {
            selectedMood = btn.getAttribute('data-mood') || '';
            selectedSet = btn.getAttribute('data-set') || '';
        }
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
        selectedSet = btn.getAttribute('data-set') || '';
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

    /* Quiz */
    var QUIZ_DEFAULT_SECONDS = 300;    

    var data = [];                     
    var quizIndex = 0;
    var answers = [];
    var quizSeconds = QUIZ_DEFAULT_SECONDS;
    var quizUsed = 0;
    var swapping = false;

    var elText = document.getElementById('quizText');
    var elNumber = document.getElementById('quizNumber');
    var elTotal = document.getElementById('quizTotal');
    var elProgress = document.getElementById('quizProgress');
    var elTimer = document.getElementById('quizTimer');
    var elBack = document.getElementById('quizBack');
    var elCard = document.querySelector('.quiz-card');
    var elOptions = Array.prototype.slice.call(document.querySelectorAll('.quiz-option'));

    function pad2(n) { return n < 10 ? '0' + n : String(n); }
    function fmtTime(s) { return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }

    /* ---- timer total untuk seluruh soal ---- */
    var timerEnd = 0;
    var timerId = null;

    function stopTimer() {
        clearInterval(timerId);
        timerId = null;
    }

    function tickTimer() {
        var left = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000));
        elTimer.textContent = fmtTime(left);
        if (left <= 0) finishQuiz();            /* waktu habis: langsung ke hasil */
    }

    function startTimer(seconds) {
        stopTimer();
        quizSeconds = seconds;
        timerEnd = Date.now() + seconds * 1000;
        elTimer.textContent = fmtTime(seconds);
        timerId = setInterval(tickTimer, 250);
    }

    /* ---- paket soal ---- */
    function currentSet() {
        var sets = window.QUIZ_SETS || {};
        if (selectedSet && sets[selectedSet]) return sets[selectedSet];
        return { mood: selectedMood || 'Suasana', duration: QUIZ_DEFAULT_SECONDS, questions: [] };
    }

    function renderQuiz() {
        var q = data[quizIndex];
        if (!q) return;

        elText.textContent = q.question;
        elNumber.textContent = pad2(quizIndex + 1);
        elTotal.textContent = 'DARI ' + data.length + ' SOAL';

        elOptions.forEach(function (btn, i) {
            btn.textContent = LETTERS[i] + '. ' + q.options[i];
            btn.classList.toggle('is-selected', answers[quizIndex] === LETTERS[i]);
        });

        elBack.classList.toggle('is-hidden', quizIndex === 0);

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

    /* pindah soal (maju atau mundur) dengan fade */
    function swapTo(newIndex) {
        swapping = true;
        elCard.classList.add('is-swapping');
        elNumber.classList.add('is-swapping');
        setTimeout(function () {
            quizIndex = newIndex;
            renderQuiz();
            elCard.classList.remove('is-swapping');
            elNumber.classList.remove('is-swapping');
            setTimeout(function () { swapping = false; }, 200);
        }, 200);
    }

    function startQuiz() {
        var set = currentSet();
        data = set.questions || [];
        if (!data.length) {
            console.error('Paket soal tidak ditemukan untuk pilihan audio:', selectedSet);
            stopTimer();
            return;
        }
        quizIndex = 0;
        answers = [];
        renderQuiz();
        startTimer(set.duration || QUIZ_DEFAULT_SECONDS);
    }

    function renderResult() {
        var set = currentSet();
        document.getElementById('resultScore').textContent = window.FocusInFlux.getScore();
        document.getElementById('resultTotal').textContent = data.length;
        document.getElementById('resultMood').textContent = selectedMood || set.mood || '';
    }

    function finishQuiz() {
        if (current !== 'quiz') return;         /* cegah dipanggil dua kali */
        var left = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000));
        quizUsed = quizSeconds - left;
        stopTimer();
        renderResult();
        go('result');
    }

    elOptions.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (swapping) return;
            answers[quizIndex] = LETTERS[Number(btn.getAttribute('data-index'))];

            if (quizIndex < data.length - 1) {
                swapTo(quizIndex + 1);
            } else {
                finishQuiz();
            }
        });
    });

    elBack.addEventListener('click', function (e) {
        e.stopPropagation();
        if (swapping || quizIndex === 0) return;
        swapTo(quizIndex - 1);                  /* jawaban sebelumnya tetap tersimpan */
    });

    /* Tombol kembali ke Home dari halaman hasil */
    var btnResultHome = document.getElementById('btnResultHome');
    if (btnResultHome) {
        btnResultHome.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            stopTimer();
            stopAudio();
            resetPreview();
            go('home', true);
        });
    }

    window.FocusInFlux = {
        go: go,
        getAnswers: function () { return answers.slice(); },
        getUsedSeconds: function () { return quizUsed; },
        getScore: function () {
            return data.reduce(function (sum, q, i) {
                return sum + (q.answer && answers[i] === q.answer ? 1 : 0);
            }, 0);
        }
    };
})();