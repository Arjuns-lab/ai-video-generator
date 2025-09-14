
const promptInput = document.getElementById('prompt');
const generateBtn = document.getElementById('generate-btn');
const videoContainer = document.getElementById('video-container');
const video = document.getElementById('video');
const loading = document.getElementById('loading');

generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value;
    if (!prompt) {
        alert('Please enter a prompt.');
        return;
    }

    loading.style.display = 'block';
    video.style.display = 'none';

    try {
        const response = await fetch('http://127.0.0.1:5001/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) {
            throw new Error('Failed to generate video.');
        }

        const text = await response.text();
        alert(text);

    } catch (error) {
        console.error(error);
        alert(error.message);
    } finally {
        loading.style.display = 'none';
    }
});
