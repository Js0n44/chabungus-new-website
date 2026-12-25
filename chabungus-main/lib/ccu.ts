import { PORTFOLIO_GAMES } from "./portfolio";
import { fetchUniverseIdsFromPlaceIds, fetchGameData } from "./roblox";

export async function ccuResponse(category: "all" | "developed" | "invested") {
    try {
        const places = [...new Set(PORTFOLIO_GAMES.filter(g => category === "all" || g.type === category).map(g => g.id))];
        if (!places.length) return new Response("0", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=30" } });
        const resolved = await fetchUniverseIdsFromPlaceIds(places);
        const mapping = new Map(resolved.map(g => [g.placeId, g.universeId]));
        const ids = [...new Set(places.map(p => mapping.get(p)))];
        if (ids.some(id => !Number.isSafeInteger(id) || !id || id <= 0)) throw new Error("Incomplete universe resolution");
        const universeIds = ids as number[];
        const games = await fetchGameData(universeIds);
        const counts = new Map(games.map(g => [g.id, g.playing]));
        let total = 0;
        for (const id of universeIds) {
            const count = counts.get(id);
            if (count === undefined || !Number.isSafeInteger(count) || count < 0) throw new Error("Incomplete CCU data");
            total += count;
        }
        return new Response(String(total), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=30" } });
    } catch (error) {
        console.error("CCU lookup failed", error);
        return new Response("CCU unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
    }
}
