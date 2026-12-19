const magni = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object")
let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    switch (event.key) {
        case "ArrowUp": y -= 10; break;
        case "ArrowDown": y += 10; break;
        case "ArrowLeft": x -= 10; break;
        case "ArrowRight": x += 10; break;
    }
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    magni.style.left = x - 10 + "px";
    magni.style.top = y - 10 + "px";
    for (object of objects) {
        if (x === object.offsetLeft && y === object.offsetTop) { object.classList.add("big") }
        else { object.classList.remove("big") }
    }
};
