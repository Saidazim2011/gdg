let voices = [];

    function loadVoices() {
        voices = speechSynthesis.getVoices();
        let voiceSelect = document.getElementById("voiceSelect");
        voiceSelect.innerHTML = '';
        voices.forEach((voice, i) => {
            let option = document.createElement("option");
            option.value = i;
            option.textContent = `${voice.name} (${voice.lang})`;
            voiceSelect.appendChild(option);
        });
    }

    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }

    function speakText() {
        let text = document.getElementById("text").value;
        let voiceIndex = document.getElementById("voiceSelect").value;
        let utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voices[voiceIndex];
        speechSynthesis.speak(utterance);
    }