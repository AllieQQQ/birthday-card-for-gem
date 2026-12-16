const pi=Math.PI, rad=pi/180, tau=2*pi, V=(...a)=>new T.Vector3(...a);
const W=0xb56b38,D=0x784125,L=0xe9a761,R=0xb33733,C=0xffe6b7,B=0xe1a544;
function G(parent,x=0,y=0,z=0,rotY=0){
 const obj=new T.Group();parent.add(obj);obj.position.set(x,y,z);obj.rotation.y=rotY;return obj;
}
const azimuth=-83*rad;
const baseY=.041, doorZ=cake.z-4.54;
const scene=G(day,cake.x,baseY,cake.z,azimuth),portalGroup=G(day,0,baseY,doorZ,pi);
const bottom=G(scene),topStory=G(scene,0,3.29,0);
let level=bottom;
function wall(ang,r=level===bottom?4.36:2.38){
 const a=ang*rad,g=G(level,r*Math.sin(a),0,-r*Math.cos(a),-a);
 return g;
}
let seed=4707;
function random(){return (seed=seed*16807%2147483647)/2147483647}
function texture(w,h,draw){
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
 draw(sheet.getContext('2d'),w,h);
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
const check=new T.MeshStandardMaterial({roughness:.9,side:T.DoubleSide,map:texture(512,512,c=>{
 c.fillStyle='#fff3dd';c.fillRect(0,0,512,512);c.fillStyle='#bd241cb0';
 for(let k=0;k<8;k++){c.fillRect(k*64,0,32,512);c.fillRect(0,k*64,512,32)}
 weave(c,512,512);
})});
const glow=new T.MeshStandardMaterial({color:0xffedd5,emissive:0xffbd74,emissiveIntensity:.7});
const colors=new Map(),geos=new Map();
function mat(c){
 if(c.isMaterial)return c;
 if(!colors.has(c))colors.set(c,new T.MeshStandardMaterial({color:c,roughness:c===B?.46:.86,metalness:c===B?.16:0}));
 return colors.get(c);
}
function geom(key,fn){if(!geos.has(key))geos.set(key,fn());return geos.get(key)}
function M(p,c,x,y,z,g){
 const o=new T.Mesh(g,mat(c)); o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;
}
function box(p,c,x,y,z,w,h,d,rr=0){
 const r=Math.min(w*.49,h*.49,d*.49,rr);
 let geo=geom([w,h,d,r].join('/'),()=>{
  if(!r)return new T.BoxGeometry(w,h,d);
  const n=r<.016?3:5;
  const a=new T.BoxGeometry(w,h,d,n,n,n),{position:v,normal:norm}=a.attributes;
  for(let i=0;i<v.count;i++){
   const l=[w,h,d],e=[v.getX(i),v.getY(i),v.getZ(i)];
   const core=e.map((t,k)=>Math.sign(t)*(l[k]*.5-r));
   const nr=V(...e.map((t,k)=>Math.sign(t)*Math.round(n*Math.abs(t)/l[k]-.5))).normalize();
   norm.setXYZ(i,nr.x,nr.y,nr.z);
   v.setXYZ(i,core[0]+r*nr.x,core[1]+r*nr.y,core[2]+r*nr.z);
  }
  return a;
 });
 return M(p,c,x,y,z,geo);
}
function ball(p,c,x,y,z,a,b=a,d=a){
 const o=M(p,c,x,y,z,geom(a>.15?'big':a<.085?'tiny':'small',()=>new T.SphereGeometry(.5,a>.15?22:a<.085?8:12,a>.15?14:a<.085?5:7)));
 o.scale.set(a,b,d);return o;
}
function cyl(p,c,x,y,z,r,h,s=r,n=32){
 return M(p,c,x,y,z,geom('cy'+[r,h,s,n].join(' '),()=>new T.CylinderGeometry(r,s,h,n===32&&Math.max(r,s)<.09?14:n)));
}
function rod(p,c,a,b,r){
 const dir=V(...b).sub(V(...a)),o=cyl(p,c,...a,r,dir.length(),r,12);
 o.position.addScaledVector(dir,.5);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o;
}
function tube(p,c,pts,r){
 const a=new T.CatmullRomCurve3(pts.map(pt=>V(...pt)));return M(p,c,0,0,0,new T.TubeGeometry(a,r<.011?Math.max(10,pts.length*2):Math.max(14,pts.length*3),r,r<.011?6:8,false));
}
function ring(p,c,x,y,z,r,f){return M(p,c,x,y,z,geom('tor'+[r,f].join(' '),()=>new T.TorusGeometry(r,f,r<.12?6:8,r>.25?48:r<.12?16:24)))}
function lamp(parent,color,intensity,decay,x,y,z){
 const l=new T.PointLight(color,intensity,decay,1.6);l.position.set(x,y,z);parent.add(l);return l
}
