// Tạo 30 hạt ánh sáng bay lên
for (let i = 0; i < 30; i++) {
    let p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(p);
}

color: {
    value: "#c400ff"
}

line_linked: {
    enable: true,
    distance: 150,
    color: "#c400ff",   // tím neon
    opacity: 0.6,
    width: 1.5
}

shadow: {
    enable: true,
    color: "#ff00ff",
    blur: 15
}

particles: {
    ...
   shadow: {
        enable: true,
        color: "#ff00ff",
        blur: 15
   }
}