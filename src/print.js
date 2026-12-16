function makeCardPrint(T,renderer,roots){
  let seed=524;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const n=512,pigment=new Uint8Array(n*n*4),mix=(a,b,x)=>a+x*(b-a);
  function field(m){
    const vals=Float32Array.from({length:m*m},()=>rand()-.5);
    return (x,y)=>{
      x*=m/n;y*=m/n;
      const i=x|0,j=y|0,s=(i+1)%m,t=(j+1)%m;
      const u=x-i,v=y-j;
      return mix(mix(vals[j*m+i],vals[j*m+s],u),mix(vals[t*m+i],vals[t*m+s],u),v);
    };
  }
  const [a,b,c,d,e,f]=[8,17,45,89,131,236].map(field);
  for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++){
    const u=d(x,y),v=e(x,y),w=f(x,y);
    const pulp=.86*(rand()-.5)+.54*w+.27*v;
    const pool=.7*a(x,y)+.68*b(x,y)+.46*c(x,y)+.25*u;
    const edge=b(y,x)+.61*u+.3*w;
    pigment[k++]=128+166*pulp;
    pigment[k++]=Math.min(255,Math.max(0,128+130*pool));
    pigment[k++]=Math.min(255,Math.max(0,128+138*edge));
    pigment[k++]=255;
  }
  const grain=new T.DataTexture(pigment,n,n);
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.generateMipmaps=true;grain.minFilter=T.LinearMipmapLinearFilter;
  grain.magFilter=T.LinearFilter;grain.needsUpdate=true;
  const materials=new Set();
  for(const root of roots)root.traverse(o=>{
    if(o.isMesh)for(const m of [].concat(o.material))materials.add(m);
  });
  function paint(shader){
    shader.uniforms.gouache={value:grain};
    shader.vertexShader='varying vec2 inkPoint;\n#ifdef FIXED_COAT\nattribute vec3 coatBind;\n#endif\n#ifdef CARVED_WOOD\nattribute float woodShadow; varying float joinShade;\n#endif\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      #ifdef CARVED_WOOD
        joinShade=woodShadow;
        #ifdef FIXED_COAT
          inkPoint=vec2(coatBind.x+.52*coatBind.z,coatBind.y-.34*coatBind.z)/158.;
        #else
          inkPoint=vec2(position.x+.52*position.z,position.y-.34*position.z)/158.;
        #endif
        #ifdef HOUSE_SMALL
          inkPoint*=1000.;
        #endif
      #else
        inkPoint=vec2(position.x+.63*position.z,position.y-.48*position.z)*.58;
      #endif
    `);
    shader.fragmentShader='varying vec2 inkPoint; uniform sampler2D gouache;\n#ifdef CARVED_WOOD\nvarying float joinShade;\n#endif\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 wash=texture2D(gouache,inkPoint).rgb-.5;
      vec3 daub=texture2D(gouache,inkPoint.yx*vec2(2.0,.45)).rgb-.5;
      float paintDensity=dot(wash,vec3(.092,.28,.14))+.12*daub.g;
      outgoingLight*=1.+paintDensity+vec3(.103,-.035,-.092)*daub.b;
      outgoingLight+=vec3(.023,.015,.018)*max(0.,daub.g+wash.b-.12);
      #ifdef CARVED_WOOD
        // Elliptical growth rings and shorter flecks on the cut faces. The
        // material is fixed to each piece so it moves with the joints.
        vec2 grainUV=inkPoint*vec2(1.36,.38);
        vec3 pores=texture2D(gouache,grainUV).rgb-.5;
        float ring=length(vec2(grainUV.x+.57,grainUV.y*.62-.19))+.016*pores.g;
        float stripe=sin(74.*ring+1.74*sin(ring*6.7));
        float veil=1.-smoothstep(.006,.049,fwidth(ring));
        float line=smoothstep(.28,.98,stripe);
        float cut=dot(normal,normalize(vec3(.78,.52,.56)));
        vec3 timber=(outgoingLight*.72+diffuseColor.rgb*.25)*(.66+max(0.,cut)*.83);
        timber*=1.-vec3(.71,.82,.89)*smoothstep(-.08,.96,joinShade);
        outgoingLight=timber*(1.03+.16*pores.g+.15*pores.r-veil*line*vec3(.092,.146,.178));
        float rim=1.-smoothstep(.02,.38,abs(dot(normal,normalize(vViewPosition))));
        outgoingLight*=1.-rim*vec3(.19,.29,.36);
      #elif defined(PAPER_BALLOON)
        float facing=abs(dot(normal,normalize(vViewPosition)))+.075*wash.g;
        outgoingLight*=.82+.18*smoothstep(.26,.47,facing);
        outgoingLight=mix(outgoingLight,vec3(1.,.92,.87),1.-smoothstep(.2,.38,facing));
      #endif
      #include <opaque_fragment>
    `);
  }
  for(const m of materials){
    if(m.isMeshStandardMaterial){m.metalness=0;m.roughness=1}
    if(m.isMeshStandardMaterial||m.isMeshLambertMaterial)m.onBeforeCompile=paint;
  }
  const page=new T.WebGLRenderTarget(1,1,{colorSpace:renderer.capabilities.isWebGL2?T.SRGBColorSpace:T.NoColorSpace});
  // Use the same depth buffer for the open doorway, both rooms and
  // the carving. The ordinary card keeps its original paint treatment.
  const depth=renderer.capabilities.isWebGL2?new T.DepthTexture(1,1,T.UnsignedIntType):null;
  if(depth)page.depthTexture=depth;
  const detail={value:0},frustum={value:new T.Vector4()};
  const finish=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const pixel=new T.Vector2();
  const layer=new T.ShaderMaterial({
    uniforms:{depthMap:{value:depth},detail,frustum,page:{value:page.texture},grain:{value:grain},pixel:{value:pixel},density:{value:1},dayMix:{value:0}},
    depthTest:false,depthWrite:false,toneMapped:false,
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 st;
      uniform vec2 pixel;
      uniform sampler2D page,grain,depthMap;
      uniform vec4 frustum;uniform float detail;
      vec3 positionAt(vec2 uv){
        float z=frustum.z/(1.-texture2D(depthMap,uv).r*frustum.w);
        return vec3((uv-.5)*frustum.xy*z,-z);
      }
      float contact(){
        vec3 p=positionAt(st);
        vec2 h=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
        vec3 right=positionAt(st+h)-p,left=p-positionAt(st-h);
        vec3 up=positionAt(st+v)-p,down=p-positionAt(st-v);
        vec3 n=normalize(cross(abs(right.z)<abs(left.z)?right:left,abs(up.z)<abs(down.z)?up:down));
        float phi=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec2 dir=vec2(cos(phi),sin(phi)),scale=1./(-p.z*frustum.xy);
        float dark=0.;
        for(int i=0;i<16;i++){
          dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
          float u=(float(i)+.5)/16.;
          vec2 samplePoint=st+dir*scale*(.018+.54*u*u);
          vec3 d=positionAt(samplePoint)-p;
          float r=length(d)+.0001;
          dark+=max(0.,(dot(d,n)-.0028)/r-.062)*(1.-smoothstep(.063,.63,r));
        }
        return clamp(1.-dark*.175,.28,1.);
      }
      uniform float density,dayMix;
      vec3 colour(vec2 uv){return sqrt(max(texture2D(page,uv).rgb,vec3(0.)));}
      float value(vec3 c){return dot(c,vec3(.26,.59,.15));}
      void main(){
        vec2 p=gl_FragCoord.xy/density;
        vec3 fibre=texture2D(grain,p/512.).rgb-.5;
        vec3 fleck=texture2D(grain,p.yx/142.).rgb-.5;
        if(detail>.999){
          vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
          vec3 c=texture2D(page,st).rgb*.54+.115*(texture2D(page,st+x).rgb+
              texture2D(page,st-x).rgb+texture2D(page,st+y).rgb+texture2D(page,st-y).rgb);
          float ao=contact();
          c*=mix(vec3(.17,.04,0.),vec3(1.),ao)*vec3(.985,.995,1.);
          vec3 fine=linearToOutputTexel(vec4(c,1.)).rgb;
          gl_FragColor=vec4(fine+.046*fibre.r+.014*fleck.g,1.);
          return;
        }
        vec2 stroke=pixel*density;
        vec2 uv=st+stroke*(fibre.gb*1.36+fleck.bg*1.34+fibre.rr*.52)*(1.-.12*dayMix);
        vec2 h=vec2(stroke.x,0.),v=vec2(0.,stroke.y);
        vec3 base=colour(uv);
        vec3 l=colour(uv-h),r=colour(uv+h),u=colour(uv+v),d=colour(uv-v);
        vec3 soft=base*.35+(l+r+u+d)*.1625;
        vec3 one=colour(uv+(h+v)*2.);
        vec3 two=colour(uv-(h+v)*2.);
        vec3 three=colour(uv+(h-v)*2.);
        vec3 four=colour(uv-(h-v)*2.);
        vec3 pale=.25*(one+two+three+four);
        vec3 ink=mix(mix(soft,pale,.19),base,.15*dayMix);
        // A dry stroke inside each shadow, a broken edge of unpainted
        // paper on the light side, like the cut-out berries on the card.
        float shade=value(pale-soft);
        float outline=smoothstep(.028,.24,length(one-two)+length(three-four));
        float transfer=.8+.48*fibre.b+.5*fleck.g;
        ink=mix(ink,ink*vec3(.72,.57,.66),smoothstep(.025,.19,shade)*.81*transfer);
        ink=mix(ink,vec3(1.,.957,.904),smoothstep(.022,.18,-shade)*.77*transfer);
        ink+=.064*outline*(fibre.g+fleck.b);
        vec3 wide=.25*(colour(uv-6.*h)+colour(uv+6.*h)+colour(uv+6.*v)+colour(uv-6.*v));
        ink=mix(ink,wide,.058-.012*dayMix);
        ink=mix(ink,vec3(.37,.246,.405),.135*(1.-smoothstep(.06,.61,value(ink))));
        ink=ink*vec3(.967,.958,.958)+vec3(.039,.033,.043);
        if(dayMix>0.){
          // Lift middle values gently, tapering off at the candlelight
          // and at the deepest shadows. Preserve the texture on top.
          float y=clamp(value(ink),0.,1.);
          float lift=y*(1.-y)*(1.-smoothstep(.72,.97,y));
          ink+=dayMix*lift*vec3(.198,.115,.125);
        }
        ink+=fibre.r*.066+fleck.g*.019+fibre.g*.022;
        if(detail>0.){
          float ao=contact();
          vec3 c=texture2D(page,st).rgb*mix(vec3(.17,.04,0.),vec3(1.),ao);
          ink=mix(ink,linearToOutputTexel(vec4(c,1.)).rgb+.046*fibre.r,detail);
        }
        gl_FragColor=vec4(clamp(ink,0.,1.),1.);
      }
    `
  });
  finish.add(new T.Mesh(new T.PlaneGeometry(2,2),layer));
  let primed=false;
  return {
    paint,
    prime(day,cam){
      if(primed)return;
      primed=true;
      // Begin building the daylight shaders before the descent. Use
      // the paper target here too, so the shader colour space matches.
      renderer.setRenderTarget(page);
      renderer.compile(day,cam);
      renderer.setRenderTarget(null);
    },
    resize(){
      renderer.getDrawingBufferSize(pixel);
      page.setSize(pixel.x,pixel.y);
      layer.uniforms.density.value=Math.max(.94,renderer.getPixelRatio()*.81);
      pixel.set(1/pixel.x,1/pixel.y);
    },
    render(scene,cam,backdrop,offset=0,dayMix=0,detailMix=0){
      detail.value=depth?detailMix:0;
      frustum.value.set(2/cam.projectionMatrix.elements[0],2/cam.projectionMatrix.elements[5],cam.near,1-cam.near/cam.far);
      layer.uniforms.dayMix.value=dayMix;
      renderer.setRenderTarget(page);
      if(backdrop){
        cam.position.z+=offset;
        renderer.render(backdrop,cam);
        cam.position.z-=offset;
        const bg=scene.background;scene.background=null;
        renderer.autoClear=false;renderer.clearDepth();
        renderer.render(scene,cam);
        renderer.autoClear=true;scene.background=bg;
      }else renderer.render(scene,cam);
      renderer.setRenderTarget(null);renderer.render(finish,lens);
    }
  };
}
