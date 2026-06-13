let progress = 50;
const progressBar = document.getElementById("progressBar");

function updateBar() {
    progressBar.style.width = progress + "%";
    progressBar.textContent = progress + "%";

    if (progress <= 25) {
        progressBar.classList.remove("text-bg-success");
        progressBar.classList.add("text-bg-danger");
    } else if (progress <= 50 && progress > 25) {
        progressBar.classList.remove("text-bg-danger");
        progressBar.classList.add("text-bg-warning");
    } else if (progress <= 75 && progress > 50) {
        progressBar.classList.remove("text-bg-warning");
        progressBar.classList.add("text-bg-info");
    } else if (progress <= 99 && progress > 75) {
        progressBar.classList.remove("text-bg-info");
        progressBar.classList.add("text-bg-default");
    } else if (progress == 100) {
        progressBar.classList.remove("text-bg-default");
        progressBar.classList.add("text-bg-success");
    }
    
}

document.getElementById("increase").addEventListener("click", () => {
    if (progress < 100) {
        progress++;
        updateBar();
    }
});

document.getElementById("decrease").addEventListener("click", () => {
    if (progress > 0) {
        progress--;
        updateBar();
    }
});
