// Maximum characters allowed
const maxLength = 200;


const nearLimitThreshold = 180;


const messageBox = document.getElementById("messageBox");
const counter = document.getElementById("counter");
const warning = document.getElementById("warning");
const progressBar = document.getElementById("progressBar");


messageBox.addEventListener("input", function () {

    let currentLength = messageBox.value.length;

   
    if (currentLength > maxLength) {
        messageBox.value = messageBox.value.substring(0, maxLength);
        currentLength = maxLength;
        warning.textContent = "Character limit reached! You cannot type more.";
    } else {
        warning.textContent = "";
    }

   
    counter.textContent = currentLength + "/" + maxLength + " characters";

    
    let percentUsed = (currentLength / maxLength) * 100;
    progressBar.style.width = percentUsed + "%";

   
    counter.classList.remove("near-limit", "at-limit");

    
    if (currentLength >= maxLength) {
        counter.classList.add("at-limit");
        progressBar.style.background = "red";
    } else if (currentLength >= nearLimitThreshold) {
        counter.classList.add("near-limit");
        progressBar.style.background = "#e69500"; 
    } else {
        progressBar.style.background = "#4caf50"; 
    }
});
