const button = document.getElementById("openBtn");

button.addEventListener("click", function () {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("letter").style.display = "block";

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function () {
    window.location.href = "memories.html";
});