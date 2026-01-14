document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Profile Picture Logic ---
    const fileInput = document.getElementById('file-upload');
    const profileImagePreview = document.getElementById('profile-image-preview');
    const profilePlaceholder = document.getElementById('profile-placeholder');

    // LOAD saved image on startup
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImagePreview.src = savedImage;
        profileImagePreview.style.display = 'block';
        profilePlaceholder.style.display = 'none';
    }

    fileInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const imageData = e.target.result;
                // Update UI
                profileImagePreview.src = imageData;
                profileImagePreview.style.display = 'block';
                profilePlaceholder.style.display = 'none';
                
                // SAVE image to localStorage
                try {
                    localStorage.setItem('profileImage', imageData);
                } catch (error) {
                    console.log("Image is too large to save to local storage.");
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // --- 2. Text Input Persistence Logic ---
    
    // Define all the fields we want to save
    const fields = {
        fullName: document.getElementById('fullName'),
        gender: document.getElementById('gender'),
        username: document.getElementById('username'),
        email: document.getElementById('email')
    };

    // Loop through each field to Load and Save data
    for (const [key, element] of Object.entries(fields)) {
        if (element) {
            // LOAD: Check if data exists and fill the input
            const savedValue = localStorage.getItem('profile_' + key);
            if (savedValue) {
                element.value = savedValue;
            }

            // SAVE: Listen for typing/changes and save instantly
            element.addEventListener('input', () => {
                localStorage.setItem('profile_' + key, element.value);
            });
        }
    }
});