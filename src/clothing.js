  // Two stitched outfits on the original rail. The patterns are the owner's
  // two swatches, embedded losslessly. Their pixel coordinates double as
  // tailoring measurements so small details stay registered on the cloth.
  {
    const loader=new T.TextureLoader();
    const {sin,cos,abs,exp,pow,min,max}=Math;
    const fade=(x,a,b)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
    function tailor(left,source,w,h,cx,sx,sy,top){
      const root=G(cupboard,left?-.231:.232,0,.287,left?.069:-.066);
      const point=(x,y,z)=>[(x-cx)*sx,top-y*sy,z*sy];
      const map=loader.load(source);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
      map.name=left?'Kitten corduroy':'Honey duffle';
      const textile=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide});
      // Both garments sit on bowed wooden shoulders. The hooks wrap
      // over the existing brass rail and finish behind it.
      tube(root,B,[[0,1.522,0],[0,1.581,0],[0,1.628,.037],[0,1.678,.033],
        [0,1.691,-.006],[0,1.673,-.033],[0,1.647,-.033]],.0073);
      const wood=left?[[110,79],[138,58],[163,46],[191,40],[221,45],[245,57],[269,79]]:
        [[99,72],[127,47],[154,30],[184,23],[213,27],[244,44],[271,69]];
      tube(root,0xe49b50,wood.map(([x,y])=>point(x,y,0)),left?.017:.015);
      for(const [x,y] of [wood[0],wood[wood.length-1]])ball(root,0xe49b50,...point(x,y,0),left?.034:.03);
      // Loft a closed tube along pairs of pattern edges. Each row specifies
      // the two edge positions, the half-depth and its fore/aft offset.
      // Sleeves, turned cuffs, hood and torso have separate cross-sections.
      function sew(rows,segments,profile,mirror=false,neckline=false){
        const vertices=[],uv=[],index=[],stride=segments+1;
        function append(a,b,f){
          const [xl,yl,xr,yr,deep,shift=0,bow=0]=a.map((v,j)=>v+((b[j]||0)-v)*f);
          for(let i=0;i<=segments;i++){
            const t=(i/segments-.5)*tau,q=sin(t),c=cos(t),r=(1+q)*.5;
            const x0=xl+(xr-xl)*r, x=mirror?2*cx-x0:x0;
            let y=yl+(yr-yl)*r+bow*(1-q*q);
            if(neckline)y-=(1-fade(y,70,96))*10.7*exp(-(((abs(x-cx)-46)/20)**4));
            const rise=profile?profile(x,y,q):0;
            const z=shift+Math.sign(c)*pow(abs(c),.76)*deep+rise*max(c,0);
            vertices.push(...point(x,y,z));
            uv.push(x/w,1-y/h);
          }
        }
        for(let i=1;i<rows.length;i++){
          const a=rows[i-1],b=rows[i],n=Math.max(1,Math.ceil(Math.max(abs(a[1]-b[1]),abs(a[3]-b[3]))/(segments>=64?6:11)));
          for(let k=0;k<n;k++)append(a,b,k/n);
        }
        append(rows.at(-1),rows.at(-1),0);
        const n=vertices.length/3;
        for(let i=0;i<n-stride;i++)if(i%stride!==segments){
          const j=i+stride;
          index.push(i,j,i+1,i+1,j,j+1);
        }
        for(const start of [0,n-stride]){
          for(let i=1;i<segments-1;i++){
            if(start===0)index.push(start,start+i,start+i+1);
            else index.push(start,start+i+1,start+i);
          }
        }
        if(mirror)index.reverse();
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(index);geo.computeVertexNormals();panel(root,geo,textile);
      }
      return sew;
    }
    const frock=tailor(true,'@@dress@@',370,620,189,.001302,.001403,1.565);
    // Bell skirt, gathered waist, knitted neckline and pinafore bib.
    frock([
      [114,70,264,70,13,2,1],[114,75,264,74,23,0,4],[113,87,265,87,33,0,3],
      [119,124,259,124,41,0,4],[121,142,257,142,43,0,2],[123,185,256,185,40,0,6],
      [122,191,256,191,41,0,8],[120,196,258,196,39,0,7],
      [109,226,269,226,44,0,7],[88,290,289,290,48,0,8],[65,370,312,370,51,0,9],
      [41,468,335,468,54,0,12],[19,554,353,554,56,0,22],
      [15,571,357,571,56,0,24],[15,579,357,579,50,0,24],[23,583,347,583,29,0,22],
      [27,584,343,584,4,0,21]
    ],88,(x,y,q)=>{
      const pleat=fade(y,194,302)*(3.7*sin(q*13+.3)+1.4*sin(q*24));
      const strap=5*(1-fade(y,128,140))*(1-fade(abs(abs(x-189)-(61-.18*(y-60))),10,17));
      const stud=9*exp(-((abs(x-189)-48)**2+(y-138)**2)/90);
      const patch=6.5*(1-fade(((x-250)/57)**4+((y-487)/45)**4,.68,1.38));
      const ears=5*exp(-(((abs(x-250)-35)/11)**2+((y-440)/17)**2));
      const tail=5*exp(-(((x-302+((y-416)/11)**2)/8)**2+((y-412)/44)**4));
      return pleat+strap+stud+patch+ears+tail;
    },false,true);
    for(const right of [false,true]){
      frock([
        [104,80,122,80,11,-2],[100,86,130,89,18,-2],[94,98,127,107,22,-3],[82,128,124,148,25,-2],
        [67,172,110,185,26,-1],[47,222,96,236,26,1],[32,263,85,281,26,3],
        [30,271,82,289,22,3],[32,274,80,290,13,3]
      ],24,null,right);
      frock([[31,269,82,285,21,3],[30,271,82,287,27,3],[26,286,78,302,27,3],
        [27,291,75,304,22,3],[30,292,73,305,8,3]],24,null,right);
    }
    const coat=tailor(false,'@@coat@@',384,418,185,.001302,.00137,1.542);
    coat([
      [134,57,234,57,12,-8,-3],[122,64,246,64,24,-4,-3],[104,80,264,80,37,-2,-3],
      [87,95,283,95,46,0,0],[104,131,265,131,48,0,0],[107,161,263,161,49,0,0],
      [100,205,271,205,50,0,2],[88,251,282,251,50,0,4],[79,300,292,300,50,0,9],
      [70,337,299,337,48,0,13],[71,344,298,344,39,0,14],
      [76,347,293,347,20,0,13],[88,350,280,350,4,0,10]
    ],80,(x,y,q)=>{
      const edge=abs(x-186);
      const placket=4*(1-fade(edge,18,23))*fade(y,106,116);
      const pocket=7*(1-fade(((edge-69)/34)**6+((y-294)/38)**6,.4,1.45));
      let frog=0;
      for(const v of [150,227]){
        const a=x-191+.47*(y-v);
        frog+=9*exp(-((a/9)**2+((y-v)/22)**4))+5*exp(-(((x-186)/37)**6+((y-v)/9)**2));
      }
      return placket+pocket+frog+1.4*cos(q*10);
    });
    for(const right of [false,true]){
      coat([
        [94,85,124,103,19,-1],[86,98,124,112,25,0],[81,107,123,126,26,-1],[70,131,114,158,30,-3],
        [53,174,105,192,31,0],[39,213,95,235,32,2],
        [25,255,84,277,32,3],[24,263,82,284,25,3]
      ],24,null,right);
      coat([[24,256,83,278,27,3],[21,259,82,280,33,3],[13,284,73,306,33,3],
        [14,289,69,311,30,3],[16,291,66,312,8,3]],24,null,right);
      // The two rolled edges meet underneath the exposed striped lining.
      coat([
        [140,21,146,21,4,-17],[110,26,128,26,12,-12],[96,34,114,39,17,-6],
        [90,49,122,49,24,6],[79,73,136,61,27,14],[78,95,144,70,25,21],
        [83,102,151,77,24,25],[100,91,160,85,22,34],[138,100,171,96,16,41],
        [173,111,183,109,8,47]
      ],28,null,right);
    }
  }
