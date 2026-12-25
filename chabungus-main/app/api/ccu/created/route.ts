import { ccuResponse } from "../../../../lib/ccu";

export const dynamic = "force-dynamic";

export async function GET() {
    return ccuResponse("developed");
}
