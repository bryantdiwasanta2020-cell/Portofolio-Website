const marker = document.getElementById("marker");
const navLinks = document.querySelectorAll("#nav .nav-link");
const nav = document.getElementById("nav");
const sections = document.querySelectorAll("section");

function moveMarker(el){
    const nav = document.getElementById("nav");
    const navRect=nav.getBoundingClientRect();
    const elRect=el.getBoundingClientRect();

    marker.style.left = (elRect.left-navRect.left)  + "px";
    marker.style.width = elRect.width + "px";
}

// posisi awal
window.addEventListener("load", () => {
    moveMarker(navLinks[0]);
});

// hover
navLinks.forEach(link => {
    link.addEventListener("mouseenter", function(){
        moveMarker(this);
    });

    // klik
    link.addEventListener("click", function(){
        moveMarker(this);
    });
});
// scroll section detector
window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        if(link.getAttribute("href") === "#" + current){
            moveMarker(link);
        }
    });

});