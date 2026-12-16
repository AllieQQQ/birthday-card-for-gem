// A pose is a set of independent, continuous joint weights. Resting,
// looking at someone and blinking can overlap without restarting a clip.
function makeExpression(id,offset){
  const girl=id==='girl',leo=id==='leo',q={star:0};
  let previous=-1,next=offset,last=-10;
  const rate={tight:2.2,walk:7,star:1.14,sit:1.28,lie:1.28,loaf:1.7,sleep:1.4,side:1.05,roll:.86,
    wash:2.3,stretch:1.35,look:3.6,lift:2.7,tilt:1.05,wave:3.2,turn:1.27,tail:1.58,lean:1.22};
  function update(t,dt,desire){
    if(t>=next){
      last=t;next=t+(girl?2.5:leo?4.3:3.5)+(1+Math.sin(3.49*t+offset))*1.65;
    }
    const duration=girl?.231:leo?.65:.89;
    const k=(t-last)/duration;
    const blink=k>=0&&k<1?Math.sin(Math.PI*k)**1.55:0;
    for(const name in rate){
      const value=Number(desire[name]||0);
      const was=q[name]||0,delta=value-was;
      const amount=previous<0?1:Math.min(1,rate[name]*dt/Math.max(Math.abs(delta),.21));
      q[name]=was+amount*delta;
    }
    // First fold the limbs, then roll. On waking, unwind in reverse.
    if(q.roll>.01)q.side=Math.max(q.side,q.roll);
    if(q.side>.01)q.lie=Math.max(q.lie,q.side);
    if(q.wash>.01)q.sit=Math.max(q.sit,q.wash);
    if(q.sit+q.lie>1)q.sit=1-q.lie;
    q.stride=desire.stride||0;q.stair=desire.stair;
    q.blink=Math.max(blink,q.sleep,desire.blink||0);
    q.land=desire.land||0;q.jump=desire.jump||0;q.jumpPhase=desire.jumpPhase||0;q.crouch=desire.crouch||0;
    if(!girl){
      // Finish a settled blend exactly, including paws resting on the basket rim.
      for(const name of ['side','roll','loaf','lie','sit','stretch','wash','turn']){
        if(!desire[name]&&q[name]<.00001)q[name]=0;
      }
      q.press=desire.press||0;q.hind=desire.hind||0;q.hipDip=desire.hipDip||0;
      // Filter a moving target a second time to ease into and out of a glance.
      // Keep its side while the cat is looking back over its shoulder.
      if(q.turn<.015||q.overShoulder==null)
        q.overShoulder=desire.shoulder??(q.look<0?-1:1);
      q.gaze=(q.gaze??q.look)+(q.look-(q.gaze??q.look))*(1-Math.exp(-dt*11.5));
      q.pitch=(q.pitch??q.lift)+(q.lift-(q.pitch??q.lift))*(1-Math.exp(-dt*12));
    }
    previous=t;return q;
  }
  return {q,update};
}

