import { rows } from "../fixtures/dispatch";
import { routes } from "./route";

const { total, byDepot, rejected } = routes(rows);
const lines = rejected.map(({ line }) => line).join(",");
if (total.events !== 12 || total.received !== 58 ||
    total.collected !==23 || total.cancelled !== 3 ||
    lines !== "13,14,15,16,17,18") {
    throw new Error("Dispatch fixture totals or quarantine lines changed");   
    }

console.log(`Accepted ${total.events} / rejected ${rejected.length}`);
console.log(`Received ${total.received} / collected ${total.collected}`);
console.log(`Cancellations ${total.cancelled}`);
console.table(byDepot);
console.table(rejected);

