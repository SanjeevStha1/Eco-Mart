
// Highlight Active Page in Navigation

const navLinks = document.querySelectorAll('.navigation a'); //selects all a tags from navigation class.
const currentUrl = window.location.href; // gets the full url of the current page

navLinks.forEach(link => { // for each link in navLinks
link.classList.remove('active'); // Remove 'active' class from all links first 
if (link.href === currentUrl) { // Check if the link's href matches the current URL
    link.classList.add('active'); // Add 'active' class to the matching link
}
});

// Image Slider

const track = document.getElementById('sliderTrack'); //contains all the slides from sliderTrack id
const prevBtn = document.getElementById('prevBtn');  //gets  the buttons from prevBtn id
const nextBtn = document.getElementById('nextBtn');  //gets  the buttons from nextBtn id

if (track && prevBtn && nextBtn) {  // checks if all required elements exist
    const slides = Array.from(track.children); //makes an array of all the slides
    let currentIndex = 0;

    function updateSlider() {
        //moves the track leftwards from the current index showing next image
        track.style.transform = `translateX(-${currentIndex * 100}%)`;  
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length; //moves to next image if next button clicked
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length; //moves to previous image if previous button clicked
        updateSlider();
    });

    // Auto-play (optional, can be removed if strictly manual)
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    }, 3000);
}