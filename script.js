const buildingTree = {
    "always": ["always", ">", ">=", "==", "<=", "<"],
    ">": ["always", ">", ">=", "==", "<=", "<"],
    ">=": ["always", ">", ">=", "==", "<=", "<"],
    "==": ["always", ">", ">=", "==", "<=", "<"],
    "<=": ["always", ">", ">=", "==", "<=", "<"],
    "<": ["always", ">", ">=", "==", "<=", "<"],
    "0": ["0", "1", "2", "3", "4", "5"],
    "1": ["0", "1", "2", "3", "4", "5"],
    "2": ["0", "1", "2", "3", "4", "5"],
    "3": ["0", "1", "2", "3", "4", "5"],
    "4": ["0", "1", "2", "3", "4", "5"],
    "5": ["0", "1", "2", "3", "4", "5"],
    "answer": ["answer", "quiet"],
    "quiet": ["answer", "quiet"]
}

let strategies = {
    "player1": [
        ["se", 1, true, false]
    ],
    "player2": [
        ["always", true],
        ["always", true],
        ["always", false]
    ],
    "player3": [
        ["ge", 2, true, false]
    ],
    "player4": [
        ["always", true],
        ["always", false],
        ["always", false],
        ["always", false]
    ],
    "player5": [
        ["always", true],
        ["always", false]
    ]
}
let playernames = ["The Chad", "The Nerd", "The Struggler", "The Distracted", "The Idiot"]
let playerdescriptions = [
    "He is a genius. Knows the answer, but doesn't say it because everybody knows he knows it, and he wants to let the class flow. Will say the answer if no people knew the one before.",
    "Knows the answer. Of course. Loves showing everyone that he knows the answers. Nobody really likes him giving the answer every time, so sometimes he stays silent.",
    "Really studies and tries to give it all, but is still really insecure. Knows the answers, but doesn't have the courage to say them until he is convinced that he won't be the only person answering, saving an akward moment.",
    "This guy doesn't go to class to learn. He will literally do anything but take part in class (but given the fact that this is a mathematical game, he will answer one turn and then rest).",
    "This guys IQ is something special. It is not that he doesn't want to study or take part in class, it is that his mind is comparable of that of a caveman. Just sometimes answers and sometimes does not."
]
let tabPlayer = 0;
let chosenImages = [1, 2, 3, 4, 5]
const selectableImages = ["st1.png", "st2.png", "st3.png", "st4.png", "st5.png"]

function addLine() {
    strategies["player" + tabPlayer][strategies["player" + tabPlayer].length] = strategies["player" + tabPlayer][strategies["player" + tabPlayer].length - 1].slice();
    changeStudentTab(tabPlayer);
}

function removeLine() {
    if (strategies["player" + tabPlayer].length > 1) {
        strategies["player" + tabPlayer].splice(strategies["player" + tabPlayer].length - 1, 1)
    }
    changeStudentTab(tabPlayer);
}

function selectImages() {
    const selecterDiv = document.getElementById("selecterDiv");
    selecterDiv.innerHTML = "";
    selecterDiv.style.display = "grid";
    selectableImages.forEach(img => {
        const image = document.createElement("img");
        image.src = "images/" + img;
        image.width = 90;
        image.className = "imageForSelection";
        image.onclick = () => {
            selecterDiv.style.display = "none";
            chosenImages[tabPlayer - 1] = img.slice(2, img.length - 4);
            changeStudentTab(tabPlayer);
            document.getElementById("student" + tabPlayer).getElementsByTagName("img")[0].src = "images/" + img;
        }
        selecterDiv.appendChild(image);
    })
}

function changePlayerName() {
    const playerTitle = document.getElementById("playerTitle");
    const titleForm = document.getElementById("titleForm");

    playerTitle.style.display = "none";
    titleForm.style.display = "block";
    titleForm.getElementsByTagName("input")[0].value = playerTitle.textContent;

    titleForm.addEventListener('submit', function(event){
        event.preventDefault();
        playernames[tabPlayer - 1] = titleForm.getElementsByTagName("input")[0].value;
        document.getElementById(`student${tabPlayer}nameP`).textContent = titleForm.getElementsByTagName("input")[0].value;
        playerTitle.style.display = "block";
        playerTitle.textContent = titleForm.getElementsByTagName("input")[0].value;
        titleForm.style.display = "none";
    })
}

function changePlayerDesc() {
    const playerDescription = document.getElementById("playerDescription");
    const descForm = document.getElementById("descForm");

    playerDescription.style.display = "none";
    descForm.style.display = "block";
    descForm.getElementsByTagName("textarea")[0].value = playerDescription.textContent;

    descForm.addEventListener('submit', function(event){
        event.preventDefault();
    })
}

function submitTextarea() {
    const playerDescription = document.getElementById("playerDescription");
    const descForm = document.getElementById("descForm");

    playerdescriptions[tabPlayer - 1] = descForm.getElementsByTagName("textarea")[0].value;
    document.getElementById("playerDescription").textContent = descForm.getElementsByTagName("textarea")[0].value;
    playerDescription.style.display = "block";
    playerDescription.textContent = descForm.getElementsByTagName("textarea")[0].value;
    descForm.style.display = "none";
}

function updateTable(results) {
    const gameTable = document.getElementById("gameTable");
    gameTable.innerHTML = "";
    const headerTr = document.createElement("tr")
    for (let i = 0; i < results.length + 1; i++) {
        const td = document.createElement("td");
        td.textContent = i;
        if (i == 0) {
            td.textContent = "";
        }
        headerTr.appendChild(td);
    }
    gameTable.appendChild(headerTr);

    for (let i = 0; i < results[0].length; i++) {
        const tr = document.createElement("tr");
        let itd = document.createElement("td");
        itd.textContent = "S" + String(i + 1);
        itd.style = "border: 1px solid rgb(197, 202, 227); width: 30px; text-align: center;"
        tr.appendChild(itd);
        for (let j = 0; j < results.length; j++) {
            const td = document.createElement("td");
            td.className = "gameTableCell";
            if (results[j][i]) {
                td.innerHTML = "<img src='images/tick.png' style='background-color: rgb(42, 99, 157)'>";
            }
            td.style.width = 50;
            tr.appendChild(td);
        }
        tr.style.height = 53.6;
        gameTable.appendChild(tr);
    }
}

function replaceStrat(path, obj) {
    let strat = strategies[path[0]][path[1]];
    if (obj !== "always") {
        const translated = {
            ">": "gr",
            ">=": "ge",
            "==": "e",
            "<=": "se",
            "<": "sm"
        }
        const nums = ["0", "1", "2", "3", "4", "5"];
        if (translated[obj]) {
            strat[0] = translated[obj];
            strat[1] = 0;
            strat[2] = true;
            strat[3] = false;
        } else if (nums.includes(obj)) {
            strat[1] = obj;
        } else {
            strat[path[2]] = (obj == "answer");
        }
    } else {
        strat[0] = "always";
        strat[1] = true;
    }
    strategies[path[0]][path[1]] = strat;
    changeStudentTab(tabPlayer);
}

function buildTree(forr, lineNumber, col) {
    const helpList = document.getElementById("floatingHelp")
    helpList.innerHTML = "";
    buildingTree[forr].forEach(branch => {
        const p = document.createElement("p");
        p.className = "helpListOption";
        p.onclick = () => replaceStrat(["player" + tabPlayer, lineNumber, col], branch);
        p.textContent = branch;
        helpList.appendChild(p);
    })
    helpList.style.display = "block";
    helpList.style.top = 24.8 * lineNumber + 60;
}

function changeStudentTab(n) {
    tabPlayer = n;

    const playerDivStyle = document.getElementById("playerDiv").style;
    playerDivStyle.display = "grid";
    playerDivStyle.marginTop = "20px";
    playerDivStyle.padding = "30px";

    document.getElementById("floatingHelp").style.display = "none";

    document.getElementById("playerTitle").textContent = playernames[n - 1];
    document.getElementById("playerDescription").textContent = playerdescriptions[n - 1];
    document.getElementById("playerPhoto").getElementsByTagName("img")[0].src = "images/st" + chosenImages[n - 1] + ".png";

    let lines = []
    let lineNumber = 0;
    strategies["player" + n].forEach(line => {
        function genDiv(content, type = "var", col) {
            return `<div class=${type + "Code"} onclick='buildTree("${content}", ${lineNumber}, ${col})'>${content}</div>`
        }
        let currentLine = "";
        if (line[0] == "always") {
            currentLine += genDiv("always", "function", 0);
            if (line[1]) {
                currentLine += genDiv("answer", "call", 1);
            } else {
                currentLine += genDiv("quiet", "uncall", 1);
            }
        } else {
            const translated = {
                "gr": ">",
                "ge": ">=",
                "e": "==",
                "se": "<=",
                "sm": "<"
            }
            for (let i = 0; i < line.length; i++) {
                const synt = line[i];
                if (translated[synt]) {
                    currentLine += genDiv(translated[synt], "function", 0);
                } else if ([true, false].includes(synt)) {
                    if (synt) {
                        currentLine += genDiv("answer", "call", i);
                    } else {
                        currentLine += genDiv("quiet", "uncall", i);
                    }
                } else {
                    currentLine += genDiv(synt, "int", i);
                }
            }
        }
        lines.push(currentLine);
        lineNumber++;
    })

    const stratList = document.getElementById("stratList")
    stratList.innerHTML = "";
    lines.forEach(line => {
        const li = document.createElement("li");
        const div = document.createElement("div");
        div.style.display = "flex";
        div.innerHTML = line;
        li.appendChild(div);
        stratList.appendChild(li);
    })
}

function playGame() {
    document.getElementById("gameDiv").style.display = "flex";
    let results = [];

    function countLastRoundAnswers() {
        if (results.length == 0) {
            return 0;
        }
        let value = 0;
        //console.log(results, results[results.length - 1])
        results[results.length - 1].forEach(answer => {
            if (answer) {
                value++;
            }
            //console.log(value)
        })
        return value;
    }

    for (let i = 0; i < 10; i++) {
        let newRound = [];
        Object.keys(strategies).forEach(player => {
            const currentPlayer = strategies[player];
            let strat = (currentPlayer[i % currentPlayer.length]);
            switch (strat[0]) {
                case "gr":
                    if (countLastRoundAnswers() > strat[1]) {
                        newRound.push(strat[2]);
                    } else {
                        newRound.push(strat[3]);
                    }
                    break;
                case "ge":
                    if (countLastRoundAnswers() >= strat[1]) {
                        newRound.push(strat[2]);
                    } else {
                        newRound.push(strat[3]);
                    }
                    break;
                case "e":
                    if (countLastRoundAnswers() == strat[1]) {
                        newRound.push(strat[2]);
                    } else {
                        newRound.push(strat[3]);
                    }
                    break;
                case "se":
                    if (countLastRoundAnswers() <= strat[1]) {
                        newRound.push(strat[2]);
                    } else {
                        newRound.push(strat[3]);
                    }
                    break;
                case "sm":
                    if (countLastRoundAnswers() < strat[1]) {
                        newRound.push(strat[2]);
                    } else {
                        newRound.push(strat[3]);
                    }
                    break;
                case "always":
                    newRound.push(strat[1]);
                    break;
            }
        });
        results.push(newRound);
    }

    updateTable(results);

    let points = [0, 0, 0, 0, 0]
    results.forEach(result => {
        let value = 0;
        result.forEach(answer => {
            if (answer) {
                value++;
            }
        })

        if (value == 0) {
            for (let i = 0; i < points.length; i++) {
                points[i] -= 3
            }
        } else if (value == 1) {
            for (let i = 0; i < result.length; i++) {
                if (result[i]) {
                    points[i] += 3;
                }
            }
        } else if (value == 2) {
            for (let i = 0; i < result.length; i++) {
                if (result[i]) {
                    points[i] += 1;
                }
            }
        } else if (value > 2) {
            for (let i = 0; i < result.length; i++) {
                if (result[i]) {
                    points[i]--;
                }
            }
        }
    })

    let newPoints = points;
    let newNames = playernames.slice();
    for (let i = 0; i < newPoints.length; i++) {
        for (let j = 0; j < newPoints.length - 1; j++) {
            if (newPoints[j + 1] > newPoints[j]) {
                const newLast = newPoints[j];
                newPoints[j] = newPoints[j + 1];
                newPoints[j + 1] = newLast;

                const newName = newNames[j];
                newNames[j] = newNames[j + 1];
                newNames[j + 1] = newName;
            }
        }
    }
    points = newPoints;


    const ol = document.getElementById("scoreList");
    ol.innerHTML = "";
    for (let i = 0; i < points.length; i++) {
        const li = document.createElement("li");
        const div = document.createElement("div");
        div.style.display = "flex";

        const strong = document.createElement("strong");
        strong.style.marginRight = "10px";
        if (points[i] == points[0]) {
            strong.style.color = "gold";
        } else if (points[i] < 0) {
            strong.style.color = "red";
        }
        strong.textContent = points[i] + " points";
        div.appendChild(strong);

        const p = document.createElement("p");
        p.style.margin = "0px";
        p.textContent = newNames[i];
        div.appendChild(p);

        li.appendChild(div);
        ol.appendChild(li);
    }
}