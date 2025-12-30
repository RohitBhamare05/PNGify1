// Count images with class "png-image"
    const totalPNGs = document.querySelectorAll('.png-image').length;

// Show the count in the text
    document.getElementById('image-count').innerText = `${totalPNGs} PNGs Available`;