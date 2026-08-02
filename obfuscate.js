const fs = require("fs");
const path = require("path");
const JavaScriptObfuscator = require("javascript-obfuscator");

const files = [
    "main.js",
    "public/js/app.js",
    "public/js/auth.js",
    "public/js/admin.js",
    "public/js/adminjs.js",
    "public/js/inventory.js",
    "public/js/maintenance.js",
    "public/js/security.js",
    "public/js/firebase.js",
    "public/js/firebase-service.js",
    "public/js/azkar.js",
    "public/js/azkar-manager.js"
];

files.forEach(file => {

    if (!fs.existsSync(file)) {
        console.log("Skipped:", file);
        return;
    }

    const code = fs.readFileSync(file, "utf8");

    const result = JavaScriptObfuscator.obfuscate(code, {

        compact: true,
        controlFlowFlattening: true,
        deadCodeInjection: false,
        stringArray: true,
        stringArrayEncoding: ["base64"],
        rotateStringArray: true,
        simplify: true

    });

    fs.writeFileSync(file, result.getObfuscatedCode());

    console.log("Protected:", file);

});