import { parseDispatch, type Depot, type Dispatch } from "../contracts";

type Totals = { events: number; received: number; collected: number; cancelled: number };

function empty (): Totals {
    return { events: 0, received: 0, collected: 0, cancelled: 0};
    }

function apply(totals: Totals, event: Dispatch): void {
    totals.events++;
    switch (event.kind) {
        case "delivery": 
            totals.received += event.units;
            return;
        case "pickup":
            totals.collected += event.units;
            return;
        case "cancel": 
            totals.cancelled++;
            return;
    }
    const missed: never = event;
    throw new Error(`unhandled dispatch: ${JSON.stringify(missed)}`);
}

export function routes(lines: readonly string[]) {
    const byDepot: Record<Depot, Totals> = {
        north: empty(),
        south: empty(),
        west: empty(),
    };
    const rejected: {line: number; reason: string } [] = [];
    const total = empty();
    for (const [offset, text] of lines.entries()){
        const result = parseDispatch(text);
        if (!result.ok){
            rejected.push({ line: offset +1, reason: result.reason });
            continue;
        }
        apply(total, result.event);
        apply(byDepot[result.event.depot], result.event);
    }
    return { total, byDepot, rejected};
 }