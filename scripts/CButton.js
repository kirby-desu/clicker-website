import { addToMoney, getMPC, update } from "./Economics.js";

const clickButton = document.querySelector("#clickButton");

function onButtonClick()
{
    let moneyPerClick = getMPC();
    addToMoney(moneyPerClick);
}

clickButton.addEventListener("click", () => {
    onButtonClick();
});

update();