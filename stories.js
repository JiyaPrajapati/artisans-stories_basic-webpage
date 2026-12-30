document.addEventListener('DOMContentLoaded', function() {
    // Load stored stories and images from localStorage (if any)
    loadStories();

    // Handle form submission
    const form = document.getElementById('storyForm');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const storyContent = document.getElementById('storyContent').value;
        const storyImage = document.getElementById('storyImage').files[0]; // Get the image file

        if (storyContent || storyImage) {
            // If an image is selected, read it as a base64 string
            let imageBase64 = '';
            if (storyImage) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    imageBase64 = e.target.result;

                    // Save the story and image
                    saveStory(storyContent, imageBase64);

                    // Clear the form
                    document.getElementById('storyContent').value = '';
                    document.getElementById('storyImage').value = '';

                    // Reload the stories to show the new one
                    loadStories();
                };
                reader.readAsDataURL(storyImage); // Convert the image to base64
            } else {
                // Save the story without an image
                saveStory(storyContent, imageBase64);

                // Clear the form
                document.getElementById('storyContent').value = '';
                loadStories();
            }
        }
    });
});

// Function to save the story and image to localStorage
function saveStory(content, image) {
    const stories = JSON.parse(localStorage.getItem('stories')) || [];
    const story = {
        content: content,
        image: image
    };
    stories.push(story);
    localStorage.setItem('stories', JSON.stringify(stories));
}

// Function to load and display stories from localStorage
function loadStories() {
    const stories = JSON.parse(localStorage.getItem('stories')) || [];
    const storyList = document.getElementById('storyList');
    storyList.innerHTML = '';

    // Loop through all stored stories and display them
    stories.forEach(story => {
        const storyDiv = document.createElement('div');
        storyDiv.classList.add('story-item');

        // Display the story content
        const storyContentDiv = document.createElement('p');
        storyContentDiv.textContent = story.content;
        storyDiv.appendChild(storyContentDiv);

        // If an image is present, display it
        if (story.image) {
            const storyImage = document.createElement('img');
            storyImage.src = story.image;
            storyImage.alt = 'Story image';
            storyImage.style.width = '100px'; // Optional: size the image
            storyDiv.appendChild(storyImage);
        }

        // Append the story div to the list
        storyList.appendChild(storyDiv);
    });
}
// Function to load and display stories from localStorage
function loadStories() {
    const stories = JSON.parse(localStorage.getItem('stories')) || [];
    const storyList = document.getElementById('storyList');
    storyList.innerHTML = ''; 

    // Loop through all stored stories and display them
    stories.forEach(story => {
        const storyDiv = document.createElement('div');
        storyDiv.classList.add('story-item'); 

        // Display the story content
        const storyContentDiv = document.createElement('p');
        storyContentDiv.textContent = story.content;
        storyDiv.appendChild(storyContentDiv);

        // If an image is present, display it with a circular style
        if (story.image) {
            const storyImage = document.createElement('img');
            storyImage.src = story.image;
            storyImage.alt = 'Story image';
            storyImage.classList.add('story-image'); // Add the class here for styling
            storyDiv.appendChild(storyImage);
        }

        // Append the story div to the list
        storyList.appendChild(storyDiv);
    });
}
