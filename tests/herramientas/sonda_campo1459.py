async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(3);})()")
    r = await pg.evaluate("""(()=>{ const d=__dbg, P=d.PLAYER, S=d.SUNK.find(s=>s.ramps), R=S.ramps[0];
      const W=(u,v)=>[S.cx+S.ux*u+S.vx*v, S.cz+S.uz*u+S.vz*v], LW=(a,c)=>R.au?W(a,c):W(c,a), cm=(R.c0+R.c1)/2;
      const [x0,z0]=LW(R.g,cm); const log=[];
      log.push(['h', d.heightAt(x0,z0), S.y, R]);
      Object.assign(P,{x:x0,z:z0,y:d.heightAt(x0,z0)+0.17,vy:0,low:null,speed:0,onGround:true}); log.push(['set', P.x,P.y,P.z]);
      __step(2,1/30); log.push(['step', P.x,P.y,P.z, P.car?'car':'', P.dead]);
      for (let i=0;i<5;i++){ __step(1,1/30,['KeyW']); log.push(['w', P.x,P.y,P.z]); }
      return JSON.stringify(log); })()""")
    print(r)
