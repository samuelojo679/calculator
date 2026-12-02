
let userinput = document.getElementById("input");

let newNumber = true;

function num(reg) {

    if (userinput.value === "Error") {
        userinput.value = "0";
    }

    if (newNumber) {
        userinput.value = "";
        newNumber = false;
    }

    if (userinput.value === "0" && ![".", "+", "-", "*", "/"].includes(String(reg))) {
        userinput.value = "";
    }

    userinput.value += reg;

}

function equal() {

    try {

        userinput.value = eval(userinput.value);

        if (!Number.isFinite(Number(userinput.value))) {
            userinput.value = "Error";
        }

    } catch {

        userinput.value = "Error";

    }

    newNumber = true;

}

function clearInput() {

    userinput.value = "0";
    newNumber = true;

}

function deleteNum() {

    if (newNumber || userinput.value === "Error") {
        userinput.value = "0";
        newNumber = true;
        return;
    }

    userinput.value = userinput.value.slice(0, -1);

    if (userinput.value === "") {
        userinput.value = "0";
    }

}

function percent() {

    let value = Number(userinput.value);

    if (Number.isFinite(value)) {
        userinput.value = value / 100;
    }

    newNumber = true;

}

function changeSign() {

    let value = Number(userinput.value);

    if (Number.isFinite(value)) {
        userinput.value = value * -1;
    }

}
