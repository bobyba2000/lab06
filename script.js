const imageInput = document.getElementById('imageInput');
const uploadButton = document.getElementById('uploadButton');
const resultDiv = document.getElementById('result');
const imagePreview = document.getElementById('imagePreview');

uploadButton.disabled = true;

imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
        uploadButton.disabled = false;
        resultDiv.textContent = '';
    }
});

uploadButton.addEventListener('click', () => {
    const file = imageInput.files[0];
    if (file) {
        predictAge(file);
    } else {
        resultDiv.textContent = 'Please choose an image first!';
    }
});

async function predictAge(file) {
    const formData = new FormData();
    formData.append('file', file);

    resultDiv.textContent = 'Thinking... 🤔';
    uploadButton.disabled = true;
    uploadButton.textContent = 'Predicting...';

    try {
        const response = await fetch('https://age-api-882642815476.asia-southeast1.run.app/predict', {
            method: 'POST',
            body: formData,
        });

        if (response.ok) {
            const data = await response.json();
            resultDiv.innerHTML = `Our guess is... <strong>${data.age.toFixed(1)}</strong> years old!`;
        } else {
            resultDiv.textContent = 'Hmm, we had trouble with that image. Please try another one!';
            console.error(await response.text());
        }
    } catch (error) {
        resultDiv.textContent = 'Oops! Something went wrong. Please check your connection.';
        console.error(error);
    } finally {
        uploadButton.disabled = false;
        uploadButton.textContent = 'Predict Age';
    }
}
