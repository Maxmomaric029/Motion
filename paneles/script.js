lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    /* --- 0-Latency Web Audio API Sounds --- */
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playHoverSound() {
        if(audioCtx.state === 'suspended') audioCtx.resume();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05);
        gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 0.05);
    }

    function playClickSound() {
        if(audioCtx.state === 'suspended') audioCtx.resume();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 0.1);
    }

    // Attach sounds to elements
    document.querySelectorAll('.sound-hover, .hover-trigger, select').forEach(el => {
        el.addEventListener('mouseenter', playHoverSound);
    });
    document.querySelectorAll('.sound-trigger, button, input[type="checkbox"], select').forEach(el => {
        el.addEventListener('mousedown', playClickSound);
    });

    /* --- DOM Logic --- */
    const targetSelect = document.getElementById('aimbot-target');
    const showFovToggle = document.getElementById('show-fov');
    const fovCircle = document.getElementById('fov-circle');
    const hitMarker = document.getElementById('hit-marker');
    
    // Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => {
                b.classList.remove('bg-white/10', 'shadow-md', 'text-white');
                b.classList.add('text-gray-400');
            });
            tabContents.forEach(content => {
                content.classList.remove('block');
                content.classList.add('hidden');
            });

            // Add active classes to clicked tab
            btn.classList.add('bg-white/10', 'shadow-md', 'text-white');
            btn.classList.remove('text-gray-400');

            // Show corresponding content
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('hidden');
            document.getElementById(targetId).classList.add('block');
        });
    });

    // Handle Aimbot Target selection
    targetSelect.addEventListener('change', (e) => {
        const selectedTarget = e.target.value; // 'head' or 'neck'
        hitMarker.className = `absolute z-20 w-5 h-5 border-[2px] border-primary rounded-full shadow-[0_0_15px_var(--tw-colors-primary)] before:content-[''] before:absolute before:inset-0 before:m-auto before:w-1.5 before:h-1.5 before:bg-white before:rounded-full transition-all duration-300 ${selectedTarget}-pos`;
    });

    // Handle FOV Toggle
    showFovToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            fovCircle.style.opacity = '1';
        } else {
            fovCircle.style.opacity = '0';
        }
    });

    // ThreeJS background removed
});