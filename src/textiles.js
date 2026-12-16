// All of the small surface patterns are generated locally. Loom coordinates
// are in the object's own frame so the grain turns with a board or drawer.
function weave(c,w,h){
  c.save();
  for(let i=0;i<w;i+=3){
    c.fillStyle=i%2?'#63241529':'#fff5e639';c.fillRect(i,0,1,h);
    c.fillStyle=i%2?'#6f332426':'#fffbea3e';c.fillRect(0,i,w,1);
  }
  c.restore();
}
function workshop(){
  let r=4217;
  const pick=()=>((r=r*16807%2147483647)/2147483647);
  // R: fine wood fibres, G: homespun cloth, B: stippled paper.
  const n=512,a=new Uint8Array(n*n*4);
  for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++){
    const u=tau*x/n,v=tau*y/n;
    const fibre=y+2.35*Math.sin(2*u+Math.cos(4*v))+.83*Math.sin(3*u+4*v)+1.57*Math.sin(5*v-u);
    const grain=Math.sin(tau*fibre/16)+.61*Math.sin(tau*fibre/4+.9*Math.sin(5*v));
    const noise=pick()-.5;
    a[i++]=Math.max(8,Math.min(246,143+19*grain-51*Math.pow(.5+.5*Math.cos(tau*fibre/16),7)+noise*57));
    a[i++]=135+25*Math.sin(u*128)+29*Math.cos(v*128)+17*Math.cos(64*(u+v))+noise*70;
    a[i++]=130+noise*115+14*Math.sin(v*16+Math.sin(5*u))+11*Math.cos(u*11+Math.sin(3*v));
    a[i++]=255;
  }
  const tex=new T.DataTexture(a,n,n);tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
  return tex;
}
const stock=workshop(),twilight={value:0};
function surfaceType(m){
  const c=m.color.getHex(),red=c>>16,gr=c>>8&255,bl=c&255;
  if(m.userData.glaze)return 4;
  if(m.map)return 0;
  if(m.metalness>.11||c===B||c===0xe9b356||c===0xc7682c||c===0xf2b763)return 3;
  if(red>125&&gr<red*.42&&bl>gr*.65)return 2;
  if(red>75&&gr>red*.4&&gr<red*.81&&bl<gr*.79)return 1;
  return 0;
}
const houseShader=`
  varying vec3 vPoint,vGrain,vFace;
  uniform sampler2D loom;uniform float lampPower,sconcePower,twilight;
  float pool(vec3 d,vec3 n,float k){
    float r=dot(d,d);
    return max(0.,dot(d,n)*inversesqrt(.025+r))/(1.+k*r);
  }
  vec3 interiorLight(vec3 diffuse){
    vec3 n=normalize(vFace);
    if(!gl_FrontFacing)n=-n;
    vec3 p=vPoint;
    float level=step(3.26,p.y);
    float y=p.y-3.29*level;
    vec3 local=vec3(p.x,y,p.z);
    vec3 grain=texture2D(loom,vGrain.xy).rgb-.5;
    float kind=vGrain.z;
    vec3 textureTint=vec3(1.+grain.b*.18);
    if(kind>.5 && kind<1.5)textureTint=vec3(1.)+grain.r*vec3(.55,.73,.93)+grain.b*.11;
    if(kind>1.5 && kind<2.5)textureTint=vec3(1.+grain.g*.79+.19*grain.b);
    // Indirect light fades at the junctions of the floor, cornice and walls.
    float edge=mix(4.40,2.42,level)-length(p.xz);
    float ao=1.-.25*exp(-max(.0,edge)*3.7);
    ao*=1.-.22*exp(-5.*abs(y))*(1.-max(.0,n.y));
    ao*=1.-.22*exp(-6.*abs(3.09-.18*level-y))*(1.-max(.0,-n.y));
    vec3 key=mix(vec3(-1.6,2.75,1.45),vec3(.81,2.63,.19),level);
    vec3 light=vec3(.62,.516,.46)+vec3(.36,.35,.35)*n.y;
    light+=vec3(.60,.55,.49)*pool(key-local,n,.10);
    light+=vec3(.57,.45,.34)*pool(vec3(1.28,2.5,-1.58)-local,n,.18);
    // Soft bounce from the cream ceiling. The old backlit panes are gone.
    vec3 bounce=mix(vec3(.18,2.77,2.61),vec3(-.43,2.47,-.88),level);
    light+=vec3(.73,.61,.48)*pool(bounce-local,n,.35);
    float gold=0.;
    gold+=pool(vec3(-1.62,1.65,-.77)-local,n,2.4)*1.65*level*sconcePower;
    gold+=(1.-level)*(pool(vec3(-1.65,2.03,-2.36)-p,n,1.06)*1.88+
      pool(vec3(1.87,1.119,-3.03)-p,n,7.1)*2.73*lampPower);
    light+=vec3(1.,.65,.30)*gold;
    light+=vec3(.29,.22,.17)*max(0.,-n.y);
    vec3 shaded=diffuse*textureTint*light*ao;
    if(kind>2.5){
      // A soft spot from the lamp and broader reflection on glazed pottery.
      vec3 viewN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*n);
      if(kind>3.5){
        float gloss=pow(max(0.,dot(viewN,normalize(vec3(-.39,.42,1.)))),72.);
        float sheen=pow(max(0.,dot(viewN,normalize(vec3(.66,.24,1.)))),21.);
        shaded+=vec3(1.,.86,.69)*(.54*gloss+.12*sheen+.049*pow(1.-abs(viewN.z),2.));
      }else{
        float stripe=pow(1.-abs(dot(viewN,vec3(.4,-.75,.28))),8.);
        shaded=shaded*(.7+.82*stripe)+vec3(1.,.76,.46)*(.47*stripe+.065);
      }
    }
    // A cool wash on the wallpaper, with warm reflected light near the pillows.
    float dusk=level*twilight;
    vec3 nightTint=vec3(.095,.124,.35)+vec3(.23,.105,.038)*exp(-.92*length(local-vec3(-1.,1.,-.2)));
    return mix(shaded,shaded*nightTint+vec3(.009,.014,.052),dusk);
  }
`;
// Opaque geometry is combined by floor, region and material. Each region
// retains its own bounds and can be culled while looking around the house.
function batch(parent,indoors=false){
  parent.updateWorldMatrix(true,true);
  const inverse=parent.matrixWorld.clone().invert(),buckets=new Map(),sources=[];
  const base=new T.Matrix4(),center=V(),scale=V();
  parent.traverseVisible(o=>{
    if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;
    const m=o.material,g=o.geometry;
    if(m.transparent||!g.attributes.normal)return;
    base.multiplyMatrices(inverse,o.matrixWorld);
    center.setFromMatrixPosition(base);
    const emissive=m.emissive?.getHex()||0;
    const custom=!!(m.map||m.matcap||emissive||!m.isMeshStandardMaterial);
    const zone=indoors&&!parts.has(parent)?Math.round(Math.atan2(center.z,center.x)*4/pi):0;
    const k=zone+'/'+(custom?m.id+'m':m.side+'/'+m.roughness+'/'+m.metalness);
    if(!buckets.has(k))buckets.set(k,{m,custom,list:[],n:0,f:0});
    const b=buckets.get(k);
    b.n+=g.attributes.position.count;b.f+=g.index?g.index.count:g.attributes.position.count;
    b.list.push([o,base.clone()]);sources.push(o);
  });
  const v=V(),nrm=V(),size=V(),nm=new T.Matrix3();
  for(const {m,custom,list,n,f} of buckets.values()){
    if(!indoors&&custom&&list.length===1)continue;
    const pos=new Float32Array(3*n),normal=new Float32Array(3*n),uv=new Float32Array(n*2);
    const grain=indoors?new Float32Array(n*3):null,col=new Uint8Array(n*3);
    const tri=n>65535?new Uint32Array(f):new Uint16Array(f);
    let j=0,k=0;
    for(const [o,transform] of list){
      const g=o.geometry,attr=g.attributes,c=o.material.color;
      if(!g.boundingBox)g.computeBoundingBox();
      g.boundingBox.getSize(size);scale.setFromMatrixScale(transform);size.multiply(scale);
      const yLong=size.y>size.x&&size.y>size.z, type=surfaceType(o.material);
      const ix=g.index;
      for(let a=0,end=ix?ix.count:attr.position.count;a<end;a++)tri[k++]=j+(ix?ix.array[a]:a);
      nm.getNormalMatrix(transform);
      const tr=custom?1:c.r,tg=custom?1:c.g,tb=custom?1:c.b;
      for(let i=0;i<attr.position.count;i++,j++){
        v.fromBufferAttribute(attr.position,i);
        nrm.fromBufferAttribute(attr.normal,i);
        if(indoors){
          const x=v.x*scale.x,y=v.y*scale.y,z=v.z*scale.z;
          grain[j*3]=(yLong?y+.31*z:x+.51*z)*.74+.16*transform.elements[12];
          grain[j*3+1]=(yLong?x+.59*z:y+.67*z)*.97+.23*transform.elements[14];
          grain[j*3+2]=type;
        }
        v.applyMatrix4(transform).toArray(pos,3*j);
        nrm.applyNormalMatrix(nm).toArray(normal,3*j);
        if(attr.uv){uv[j*2]=attr.uv.getX(i);uv[j*2+1]=attr.uv.getY(i)}
        const tone=attr.occlusion?255*attr.occlusion.getX(i):255;
        col[j*3]=Math.round(tone*tr);col[j*3+1]=Math.round(tone*tg);col[j*3+2]=Math.round(tone*tb);
      }
      o.removeFromParent();
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(pos,3));
    g.setAttribute('normal',new T.BufferAttribute(normal,3));
    g.setAttribute('uv',new T.BufferAttribute(uv,2));
    g.setAttribute('color',new T.BufferAttribute(col,3,true));
    g.setIndex(new T.BufferAttribute(tri,1));
    const material=m.clone();
    material.vertexColors=true;
    if(!custom)material.color.setHex(0xffffff);
    if(indoors&&!m.emissive?.getHex()&&m.isMeshStandardMaterial){
      g.setAttribute('grain',new T.BufferAttribute(grain,3));
      material.onBeforeCompile=shader=>{
        shader.uniforms.loom={value:stock};shader.uniforms.roomFrame=worldToRoom;
        shader.uniforms.lampPower=deskLight;shader.uniforms.sconcePower=sconceLight;shader.uniforms.twilight=twilight;
        shader.vertexShader='attribute vec3 grain; varying vec3 vPoint,vGrain,vFace;uniform mat4 roomFrame;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          mat4 space=roomFrame*modelMatrix;
          vPoint=(space*vec4(position,1.)).xyz;vGrain=grain;vFace=mat3(space)*normal;`);
        shader.fragmentShader=houseShader.replace('mat3(modelMatrix)','mat3(0.1218693,0.,.9925462,0.,1.,0.,-.9925462,0.,.1218693)')+shader.fragmentShader.replace('#include <opaque_fragment>',`
          outgoingLight=interiorLight(diffuseColor.rgb)+totalEmissiveRadiance;
          #include <opaque_fragment>`);
      };
    }
    const part=new T.Mesh(g,material);
    parent.add(part);
  }
}
