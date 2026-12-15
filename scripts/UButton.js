import { getMoney, getUpgradeCost, reduceFromMoney, addToMPC, getModifier, addToUpgradeCost } from "./Economics.js"

const upgradeButtonDocument = document.querySelector("#upgradeButton");

function Upgrade()
{

    if (isFinite(getMoney()) && isFinite(getUpgradeCost()))
    {
        if (getMoney() >= getUpgradeCost())
        {
            console.log("Upgrading...");

            reduceFromMoney(getUpgradeCost());
            addToMPC(getModifier(1));
            addToUpgradeCost(getModifier(2));
        }
    }
    else
    {

    }
}

upgradeButtonDocument.addEventListener("click", () => {
    Upgrade();
});