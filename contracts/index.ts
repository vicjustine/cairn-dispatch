export type Depot = "north" | "south" | "west";
type Identity = { id: string; depot: Depot};

export type Dispatch =
  | (Identity & { kind: "delivery"; units: number })
  | (Identity & { kind: "pickup"; units: number })
  | (Identity & { kind: "cancel" });

export type Parsed = 
  | { ok: true; event: Dispatch }
  | { ok: false; reason: string };

function isDepot(text: string): text is Depot {
    return text === "north" || text === "south" || text === "west";
}

export function parseDispatch(line: string): Parsed {
    const fields = line.trim().split(",");
    if (fields.length !== 4){
        return { ok: false, reason: "wrong field count"};
    }
    const [id, depot, kind, raw] = fields;
    if (!/^CD-\d{2}$/.test(id)){
        return { ok: false, reason: "bad event ID"}
    }
    if (!isDepot(depot)) {
        return { ok: false, reason: "unknown depot"}
    }
    if (kind === "cancel") {
        if (raw !== "") {
            return { ok: false, reason: "cancel carries units" };
        }
        return { ok: true, event: { id, depot, kind}};
    }
    if (kind !== "delivery" && kind !== "pickup") {
        return { ok: false, reason: "unknown kind"}
    }
    const units = Number(raw)
    if (!/^\d+$/.test(raw) || !Number.isSafeInteger(units) || units < 1){
        return { ok: false, reason: "invalid units"}  
    }
    return { ok: true, event: {id, depot, kind, units }};
}
    