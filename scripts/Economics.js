const coinsDocument = document.querySelector("#coins");
const upgradeCostDocument = document.querySelector("#costUpgrade");

let money = 0;
let moneyPerClick = 1;

let upgradeCost = 50;
const upgradeModifier = 2;

const costModifier = 75;

export function update() {
    if (coinsDocument != null && upgradeCostDocument != null)
    {
        coinsDocument.textContent = "$ " + money;
        upgradeCostDocument.textContent = "Cost: $ " + upgradeCost;
    }
    else
    {
        console.error("Somebody is null! Script: \"Economics.js\"");
    }
}

export function getMoney() {
    return money;
}
export function getMPC() {
    return moneyPerClick;
}
export function getModifier(value /* must be string! */) {
    if (value === "upgrade" || value == 1) {
        return upgradeModifier;
    }
    else if (value === "cost" || value == 2)
    {
        return costModifier;
    }
    else
    {
        console.error("Something went wrong! Script: \"Economics.js\"");
        return NaN;
    }
}
export function getUpgradeCost()
{
    return upgradeCost;
}

export function addToMoney(value) {
    if (value > 0)
    {
        money += value;
    }
    else if (value <= 0)
    {
        reduceMoney(value);
    }
    else
    {
        console.error("`value` isn't a number(maybe). Script: \"Economics.js\"")
    }

    update();
}
export function reduceFromMoney(value) {
    if (value < 0)
    {
        addMoney(value);
    }
    else if (value >= 0)
    {
        if (money >= value)
        {
            money -= value;
        }
        else
        {
            console.warn('`money` cannot be a negative! Script: "Economics.js"');
        }
    }
    else
    {
        console.error('`value` isn\'t a number(maybe). Script: "Economics.js"');
    }
    update();
}
export function addToMPC(value)
{
    if (isFinite(value))
    {
        moneyPerClick += value;
    }
    else
    {
        console.log("`value` isn\'t finite! Script: \"Economics.js\"");
        return NaN;
    }
}
export function addToUpgradeCost(value)
{
    if (isFinite(value))
    {
        upgradeCost += value;
    }
    update();
}