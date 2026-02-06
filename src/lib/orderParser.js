/**
 * Parses user input to update the current order state.
 * @param {Object} currentOrder - The current state of the order
 * @param {string} message - The user's natural language message
 * @returns {Object} - { newOrder, agentResponse }
 */
export function parseMessage(currentOrder, message) {
    const lowerMsg = message.toLowerCase();
    let newOrder = JSON.parse(JSON.stringify(currentOrder)); // Deep clone
    let response = "";

    // 1. Detect Intent: Finish Order
    if (lowerMsg.includes("complete") || lowerMsg.includes("finished") || lowerMsg.includes("that's all") || lowerMsg.includes("done")) {
        newOrder.status = "confirmed";
        return {
            newOrder,
            agentResponse: "Thank you! Your order has been placed. Please pull forward."
        };
    }

    // 2. Detect New Items
    // Map of keywords to item names
    const MENU = {
        burger: "Burger",
        cheeseburger: "Cheeseburger",
        fries: "Fries",
        drink: "Soda",
        coke: "Coke",
        pepsi: "Soda",
        water: "Water",
        shake: "Milkshake",
        vanilla: "Milkshake",
        // New Items
        pizza: "Pizza",
        taco: "Taco",
        salad: "Salad",
        wrap: "Wrap",
        coffee: "Coffee",
        tea: "Tea",
        ice: "Ice Cream", // Matches "ice cream"
        cream: "Ice Cream",
        rings: "Onion Rings"
    };

    const detectedItems = [];
    for (const [key, value] of Object.entries(MENU)) {
        if (lowerMsg.includes(key)) {
            // Heuristic: "ice cream" contains "ice" and "cream". 
            detectedItems.push(value);
        }
    }

    if (detectedItems.length > 0) {
        // Unique items only for now
        const uniqueItems = [...new Set(detectedItems)];

        uniqueItems.forEach(itemName => {
            newOrder.items.push({
                id: Date.now() + Math.random(),
                name: itemName,
                mods: []
            });
        });
        response = `Added ${uniqueItems.join(", ")} to your order. Anything else?`;
    }

    // 3. Detect Modifications
    if (newOrder.items.length > 0) {
        const lastItem = newOrder.items[newOrder.items.length - 1];

        // Mods patterns
        const noRegex = /(?:no|without|remove)\s+(\w+)/g;
        const extraRegex = /(?:add|extra|more)\s+(\w+)/g;

        let match;
        let modsAdded = false;

        // "No onions"
        while ((match = noRegex.exec(lowerMsg)) !== null) {
            const ingredient = match[1];
            if (!lastItem.mods.some(m => m.action === 'remove' && m.ingredient === ingredient)) {
                lastItem.mods.push({ action: "remove", ingredient: ingredient });
                modsAdded = true;
            }
        }

        // "Extra cheese"
        while ((match = extraRegex.exec(lowerMsg)) !== null) {
            const ingredient = match[1];
            if (!lastItem.mods.some(m => m.action === 'add' && m.ingredient === ingredient)) {
                lastItem.mods.push({ action: "add", ingredient: ingredient });
                modsAdded = true;
            }
        }

        if (modsAdded && !response) {
            response = `Updated your ${lastItem.name}.`;
        } else if (modsAdded) {
            response += " (Customized)";
        }
    }

    if (!response) {
        response = "I didn't quite catch that. Try saying 'I want a taco' or 'no cheese'.";
    }

    newOrder.total = calculateTotal(newOrder.items);

    return { newOrder, agentResponse: response };
}

function calculateTotal(items) {
    const PRICES = {
        "Burger": 5.00,
        "Cheeseburger": 6.00,
        "Fries": 3.00,
        "Soda": 2.00,
        "Coke": 2.00,
        "Water": 0.00,
        "Milkshake": 4.50,
        "Pizza": 8.00,
        "Taco": 3.50,
        "Salad": 5.50,
        "Wrap": 6.00,
        "Coffee": 2.50,
        "Tea": 2.50,
        "Ice Cream": 3.00,
        "Onion Rings": 3.50
    };

    return items.reduce((sum, item) => sum + (PRICES[item.name] || 0), 0);
}

export const INITIAL_ORDER = {
    status: 'ordering',
    items: [],
    total: 0
};
