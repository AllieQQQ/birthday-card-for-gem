// Construct one household, after the room has been batched. The cast is
    // parented to the concealed scene and retains its state on every exit.
    if(roomReady&&!residents){
      cast??=makeHousehold(T,S,house,print);
      if(sequence||indoors)cast.build();
      if(cast.prepare())residents=makeLife(house,cast,rug);
    }
    if(residents&&(indoors||sequence)){
      const p=nav.local(H),a=hero.rotation.y-azimuth;
      p.u=up;
      const ahead={x:p.x+sin(a)*speed*.88,z:p.z+cos(a)*speed*.88};
      const axis=look.set(0,0,1).applyQuaternion(cam.quaternion);
      const context={hero:p,bed:bedtime&&!bedtime.menu&&!rest?bedtime:null,partner:bedtime?.pose||pair?.pose,passage:!!sequence,ahead,moving:speed>.08,hiking:!!steps,flight:!!steps||onArrival===beginSteps||onArrival===waitForFlight,chair:rest,seat:pair?.kind==='lean'?'sofa':rest?.kind||pending?.id,angle:atan2(axis.x,axis.z)-azimuth};
      context.reserved=pair?.reserved||(petVisit?.goal?[petVisit.goal]:null);
      context.approachingStairs=onArrival===beginSteps;
    const live=indoors||H.z>doorZ+.64;
      if(live||!residents.elapsed)residents.update(live?dt:0,context);
    }
