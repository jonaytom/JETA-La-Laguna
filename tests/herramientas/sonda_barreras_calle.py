"""v1.4.86: las barreras (muros, vallas, barandillas) que cruzan una calle con coches (auditRoadBarriers): cuántas y dónde."""
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("() => JSON.stringify((__dbg.auditRoadBarriers() || []).slice(0, 15))"))
    print('BARRERAS EN CALLE', len(r), json.dumps(r)[:1500])
