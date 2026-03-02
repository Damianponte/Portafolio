document.addEventListener("DOMContentLoaded", () => {

    const cantidad = 200;

    for (let i = 0; i < cantidad; i++) {
        const drop = document.createElement("div");
        drop.className = "raindrop";

        drop.style.left = Math.random() * window.innerWidth + "px";
        drop.style.animationDuration = (Math.random() * 1 + 0.5) + "s";
        drop.style.animationDelay = Math.random() * 2 + "s";
        drop.style.opacity = Math.random();

        document.body.appendChild(drop);
    }

});