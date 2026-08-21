const btn = document.getElementById("toggleCompatibles");
const content = document.getElementById("compatiblesContent");

btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    content.style.maxHeight
        ? content.style.maxHeight = null
        : content.style.maxHeight = content.scrollHeight + "px";
});
