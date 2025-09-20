const btnStrip = document.querySelector("#btnStrip");
const userInputData = document.querySelector("#userInputData");
const resultsContainer = document.querySelector("#resultsContainer");

function stripHtml(data = "") {
    let leftAngularBrac = true;
    let rightAngularBrac = false;

    let leftBrac = 0;
    let rightBrac = 0;

    let foundSlash = true;

    const tempResults = [];
    const results = [];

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

            if (data[i] === "\\") {
                foundSlash = true;
                continue;
            }

            if (foundSlash && data[i] === "n") {
                tempResults.push("<br>");
                foundSlash = false;
                continue;
            }

            tempResults.push(data[i]);
        }
    }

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

    resultsContainer.innerHTML = results.join("");
};

btnStrip.addEventListener("click", () => {
    const data = JSON.stringify(userInputData.value);
    userInputData.value = "";
    stripHtml(data);
});