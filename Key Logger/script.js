const keyDisplay = document.getElementById("keyDisplay");
const keyElement = document.getElementById("key");
const codeElement = document.getElementById("code");
const eventTypeElement = document.getElementById("eventType");
const countElement = document.getElementById("count");
const logContainer = document.getElementById("logContainer");

const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

let logs = [];
let count = 0;

document.addEventListener("keydown", (event) => {

    count++;

    const time = new Date().toLocaleTimeString();

    keyDisplay.textContent = event.key;
    keyElement.textContent = event.key;
    codeElement.textContent = event.code;
    eventTypeElement.textContent = "keydown";
    countElement.textContent = count;

    const logEntry =
        `[${time}] Key: ${event.key} | Code: ${event.code}`;

    logs.push(logEntry);

    const div = document.createElement("div");
    div.className = "log-item";
    div.textContent = logEntry;

    logContainer.prepend(div);
});

downloadBtn.addEventListener("click", () => {

    const text = logs.join("\n");

    const blob = new Blob([text], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "keyboard-session-log.txt";

    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

clearBtn.addEventListener("click", () => {

    logs = [];
    count = 0;

    countElement.textContent = "0";
    logContainer.innerHTML = "";

    keyDisplay.textContent = "Press Any Key";
    keyElement.textContent = "-";
    codeElement.textContent = "-";
    eventTypeElement.textContent = "-";
});