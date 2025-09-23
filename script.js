// targetting necessary elements
const btnClearAll = document.querySelector("#btnClearAll");
const btnStripHTML = document.querySelector("#btnStripHTML");
const keepLineBreak = document.querySelector("#keepLineBreak");
const userInputData = document.querySelector("#userInputData");
const btnCopyResults = document.querySelector("#btnCopyResults");
const displayResults = document.querySelector("#displayResults");

// function which strips the html
function stripHtml(data = "", removeExtraSpace = false) {
    // local variables to cache the data
    let leftAngularBrac = true;
    let rightAngularBrac = false;

    let leftBrac = 0;
    let rightBrac = 0;

    const tempResults = [];
    const results = [];

    // for loop which removes all html tags
    for (let i = 0; i < data.length; i++) {

        if (leftAngularBrac) {
            if (data[i] === "<") {
                leftBrac++;
                rightAngularBrac = true;
                leftAngularBrac = false;
                continue;
            }
        }

        if (rightAngularBrac) {
            if (data[i] === ">") {
                rightBrac++;
                leftAngularBrac = true;
                rightAngularBrac = false;
                continue;
            }
        }

        if ((leftBrac + rightBrac) % 2 === 0) {

            if (!removeExtraSpace && data[i] === "\n") {
                tempResults.push("<br>");
                continue;
            }

            tempResults.push(data[i]);
        }
    }

    // for loop to remove extra space and <br> tag
    for (let i = 1; i < tempResults.length - 1; i++) {
        if (tempResults[i] === "<br>" && tempResults[i + 1] === "<br>") {
            continue;
        }
        else if (tempResults[i] === " " && tempResults[i + 1] === " ") {
            continue;
        }
        else {
            results.push(tempResults[i]);
        }
    }

    // condition to display results based on keep line breaks
    if (results.includes("<br>")) {
        stripHtml(results.join(""), removeExtraSpace);
    }
    else {
        displayResults.value = results.join("");
    }
};

// Add eventlistner to strip html from user input
btnStripHTML.addEventListener("click", () => {
    stripHtml(userInputData.value, keepLineBreak.checked);
    userInputData.value = "";
});

// Add eventlistner to clear user input and results
btnClearAll.addEventListener("click", () => {
    userInputData.value = displayResults.value = "";
});

// Add eventlistner to copy results to clipboard
btnCopyResults.addEventListener("click", () => {
    navigator.clipboard.writeText(displayResults.value);
    btnCopyResults.innerText = "Copied!";
    setTimeout(() => btnCopyResults.innerText = "Copy", 2000);
});