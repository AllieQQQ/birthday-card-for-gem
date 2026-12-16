// Local origin is the brass ferrule on the rear left corner of the shelf.
function buildFeatherSpring(p,stuffedStar){
  const brass=color=>new T.MeshStandardMaterial({color,metalness:.16,roughness:.46});
  const bronze=brass(0x784728),rim=brass(0xb06d2e);
  cyl(p,rim,0,.006,0,.048,.012,.049,24);
  cyl(p,B,0,.022,0,.042,.03,.047,24);
  ring(p,B,0,.035,0,.037,.006).rotation.x=pi/2;
  cyl(p,rim,0,.039,0,.023,.009,.027,20);

  // Wind one continuous wire in the plane normal to the bent spring.
  const axis=new T.CubicBezierCurve3(V(0,.031,0),V(-.019,.21,0),V(.01,.33,.011),V(.11,.46,.018));
  class Coil extends T.Curve {
    getPoint(t,out=V()){
      const dir=axis.getTangentAt(t),u=V(dir.y,-dir.x,0).normalize();
      const v=V().crossVectors(u,dir),a=24*tau*t;
      return axis.getPointAt(t,out).addScaledVector(u,.015*Math.cos(a)).addScaledVector(v,.015*Math.sin(a));
    }
  }
  const wire=new Coil();
  wire.arcLengthDivisions=576;
  M(p,bronze,0,0,0,new T.TubeGeometry(wire,288,.0045,7,false));

  // Each tapered barb sweeps outwards from the quill. The roots overlap
  // while the tips split apart, keeping both edges light against the wall.
  function plume(curve,width,color,shaft){
    const pos=[],tone=[],tri=[],count=18;
    for(const side of [-1,1])for(let i=0;i<count;i++){
      const phase=i*7.43+side*3.27,trim=1+.063*Math.sin(phase);
      for(let j=0;j<=4;j++)for(let k=0;k<=2;k++){
        const f=j/4,q=k/2;
        const s=(i+.94*f*f+q*(1.08-.99*f*f))/(count+.08);
        const spread=Math.sin(pi*s),t=s+spread*(.12+.074*f)*f*trim;
        const point=curve.getPoint(t),dir=curve.getTangent(t);
        const d=width*trim*spread**.81*(1.13-.25*s)*f;
        point.addScaledVector(V(-dir.y,dir.x,0).normalize(),side*d);
        point.z-=d*(.19*f+.135*side)+.0012*q;
        point.toArray(pos,pos.length);
        tone.push(.78+.11*(1-q)+.07*Math.cos(phase)+.035*side);
        if(j&&k){
          const n=pos.length/3-1;
          if(side>0)tri.push(n-4,n-3,n,n-4,n,n-1);
          else tri.push(n-4,n,n-3,n-4,n-1,n);
        }
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('occlusion',new T.Float32BufferAttribute(tone,1));
    g.setIndex(tri);g.computeVertexNormals();
    M(p,new T.MeshStandardMaterial({color,side:T.DoubleSide}),0,0,0,g);
    const spine=new T.TubeGeometry(curve,20,.0034,6,false),a=spine.attributes.position;
    for(let j=0;j<=20;j++){
      const center=curve.getPointAt(j/20);
      for(let k=j*7;k<j*7+7;k++){
        const point=V().fromBufferAttribute(a,k).lerp(center,.86*j/20);
        a.setXYZ(k,point.x,point.y,point.z);
      }
    }
    M(p,shaft,0,0,0,spine);
  }
  plume(new T.CubicBezierCurve3(V(.11,.46,0),V(.127,.555,-.01),V(.213,.655,.004),V(.294,.641,.029)),.036,0xfff3d9,0xfff6dc);
  plume(new T.CubicBezierCurve3(V(.11,.46,.012),V(.166,.578,.045),V(.29,.607,.026),V(.368,.521,.02)),.038,0xce503a,0xffb97d);
  stuffedStar(p,.11,.46,.018,.096,.27);
}
