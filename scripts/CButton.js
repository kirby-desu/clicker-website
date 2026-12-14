import { addMoney, getMPC, update } from "./Economics.js";
const clickButton = document.querySelector("#cbutton");

function onButtonClick()
{
    let moneyPerClick = getMPC();
    addMoney(moneyPerClick);
    update();
}

clickButton.addEventListener("click", () => {
    onButtonClick();
});

update();