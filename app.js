document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('post-text');
    const charCurrent = document.getElementById('char-current');
    const postBtn = document.getElementById('post-btn');
    const toggleBtns = document.querySelectorAll('.toggle-btn');

    // Config
    const limits = { x: 280, threads: 500 };
    let activePlatforms = { x: true, threads: true };

    // toggle handlers
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Prevent default label click behavior triggering twice if not handled carefully, 
            // but here we just toggle the class and update internal state
            e.preventDefault();
            const platform = btn.dataset.platform;
            const checkbox = btn.querySelector('input');

            // Toggle
            const newState = !activePlatforms[platform];
            activePlatforms[platform] = newState;
            checkbox.checked = newState;

            if (newState) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    });

    // Char count logic
    textInput.addEventListener('input', () => {
        const len = textInput.value.length;
        charCurrent.textContent = len;

        // Simple visual feedback based on general limit (using 280 as baseline warning)
        if (len > 280) {
            charCurrent.parentElement.classList.add('warning');
        } else {
            charCurrent.parentElement.classList.remove('warning');
            charCurrent.parentElement.classList.remove('error');
        }
    });

    // Post logic
    postBtn.addEventListener('click', () => {
        const text = textInput.value;
        if (!text.trim()) {
            alert('投稿内容を入力してください。');
            return;
        }

        // Encode text
        const encodedText = encodeURIComponent(text);

        // Open X Intent
        if (activePlatforms.x) {
            window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, '_blank', 'width=550,height=420');
        }

        // Open Threads Intent
        // Note: Threads web intent url structure is typically handled via deep linking, 
        // but for web automated posting, opening the web create flow is best effort.
        // Currently threads.net/intent/post is supported by some mechanisms, 
        // or effectively opening the main create dialog.
        if (activePlatforms.threads) {
            // Threads currently supports basic text pre-fill via intent in some regions/devices
            // Fallback to just opening threads.net if intent fails, but try intent first.
            window.open(`https://www.threads.net/intent/post?text=${encodedText}`, '_blank', 'width=550,height=600');
        }
    });

    // Init focus
    textInput.focus();
});
