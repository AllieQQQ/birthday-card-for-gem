// Sole to crown in a neutral stance, measured from the carving vertices by
// qa/height.cjs. The party hat, bow and bun are separate meshes.
function carvedStature(){
  const boyCm=183,girlCm=153, boyHeight=1.1871887098746277;
  const crown=974.2803862612745,originalUnit=.001195;
  const unit=boyHeight*(girlCm/boyCm)/crown,ratio=unit/originalUnit;
  // Sofa and tread dimensions live in house units. The hem landmark, step
  // length, and star's resting position live in the doll's carving units.
  const hem=253,sofaTop=.624;
  return Object.freeze({boyCm,girlCm,unit,ratio,hem,seatY:sofaTop-hem*unit,
    seatZ:2.88+.09*ratio,cycle:.48*ratio,hover:.824*ratio,
    starRadius:.468*ratio,eyeGap:boyHeight*(1-girlCm/boyCm)*.78});
}
const homeSize=carvedStature();
