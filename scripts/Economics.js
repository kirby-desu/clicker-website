const coinsDocument = document.querySelector("#coins");
const upgradeCostDocument = document.querySelector("#cupgrade");

let money = 0;
let moneyPerClick = 1;

let upgradeCost = 50;
const upgradeModifier = 2; /* To MPC, true */

const costModifier = 75; /* To upgradeCost, false */

export function update() {
    if (coinsDocument != null && upgradeCostDocument != null)
    {
        coinsDocument.textContent = "$ " + money;
        upgradeCostDocument.textContent = "Cost: $ " + upgradeCost;
    }
    else
    {
        console.error('Somebody is null! Script: "Economics.js"');
    }
}

export function getMoney() {
    return money;
}
export function getMPC() {
    return moneyPerClick;
}
export function getModifier(value /* must be boolean! */) {
    if (value)
    {
        return upgradeModifier;
    }
    else if (!value)
    {
        return costModifier;
    }
    else
    {
        console.error('`value` isn\'t a boolean! Script: "Economics.js"');
        return null;
    }
}

export function addMoney(value) {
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
}
export function reduceMoney(value) {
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
}