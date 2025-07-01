// const menuIcon = document.querySelector('#menu-icon');
// const navLinks = document.querySelectorAll('.nav-links');


// menuIcon.onclick = () => {
//     navLinks.classList.toggle('active');
// }


//   Link btn  //

function redirectTo(url) {
    window.location.href = url;
}


// Scroll btn //
let span = document.querySelector(".up");

window.onscroll = function () {
    if (this.scrollY >= 600) {
        span.classList.add("show");
    } else {
        span.classList.remove("show");
    }

    // this.scrollY >= 600 ? span.classList.add("show") : span.classList.remove("show");   *An abbreviation of the same code*
};

span.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    })
};

// Download CV

function downloadCV() {
    const link = document.createElement('a');
    link.href = 'file:///C:/Users/Abdo/Desktop/portfoilo/CV/Mostafa%20Fathy%20..pdf';
    link.download = 'Mostafa fathy.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
