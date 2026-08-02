// منع كليك يمين
document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
});

// منع اختصارات أدوات المطور
document.addEventListener("keydown", (e) => {

    if (e.key === "F12") {
        e.preventDefault();
    }

    if (
        e.ctrlKey &&
        e.shiftKey &&
        ["I", "J", "C"].includes(e.key.toUpperCase())
    ) {
        e.preventDefault();
    }

    if (
        e.ctrlKey &&
        e.key.toUpperCase() === "U"
    ) {
        e.preventDefault();
    }

});