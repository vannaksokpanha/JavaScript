const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const countt = document.getElementById("countt"); // Get the count display element

let count = 0;

increase.onclick = function () {
    count++;
    countt.textContent = count;
};

decrease.onclick = function () {
    count--;
    countt.textContent = count;
};

reset.onclick = function () {
    count = 0;
    countt.textContent = count;
};
