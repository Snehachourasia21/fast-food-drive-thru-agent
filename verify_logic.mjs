import { parseMessage, INITIAL_ORDER } from './src/lib/orderParser.js';

console.log("Starting Logic Verification (Expanded Menu)...");

let order = JSON.parse(JSON.stringify(INITIAL_ORDER));

function step(userMessage) {
    console.log(`\nUser: "${userMessage}"`);
    const result = parseMessage(order, userMessage);
    order = result.newOrder;
    console.log(`Agent: "${result.agentResponse}"`);
    console.log("Current Order JSON:");
    console.log(JSON.stringify(order, null, 2));
}

// Scenario
step("I want a Taco and some Pizza");
step("And a Coffee");
step("No sugar");
step("Complete");
