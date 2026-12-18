/* Deterministic, procedural breakfast. All distances are in scene units, Y up.
   The meal controls move each cake vertically. The glaze belongs to the assembled dish. */
function plateBreakfast(scene) {
  const T = THREE, tau = Math.PI*2, {sin,cos,abs,min,max,pow,exp,sqrt} = Math;
  let seed=570;
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const hash = Float32Array.from({length:65536}, rand);
  const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>min(1,max(0,t)), smooth=t=>t*t*(3-2*t);
  function noise(x,y){
    const a=Math.floor(x),b=Math.floor(y),i=a&255,j=(a+1)&255,k=(b&255)*256,l=((b+1)&255)*256;
    const u=smooth(x-a),v=smooth(y-b);
    return mix(mix(hash[k+i],hash[k+j],u),mix(hash[l+i],hash[l+j],u),v);
  }
  function grain(x,y){
    return (noise(x,y)-.5)*.51+(noise(3*x,3*y)-.5)*.31+(noise(10*x,10*y)-.5)*.21+
      (noise(22*x,22*y)-.5)*.16+(rand()-.5)*.16;
  }
  function texture(w,h,paint){
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d'), buffer=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const rgb=paint(x/w,y/h);
      buffer.data.set(rgb,(y*w+x)*4);buffer.data[(y*w+x)*4+3]=255;
    }
    ctx.putImageData(buffer,0,0);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.anisotropy=4;
    return map;
  }
  const mat=(color,roughness,opts={})=>new T.MeshStandardMaterial({color,roughness,...opts});
  function mesh(parent,geo,material,x=0,y=0,z=0){
    const m=new T.Mesh(geo,material);
    m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;
    parent.add(m);return m;
  }
  function group(parent,x=0,y=0,z=0){
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
  }
  // Parametric surface around the vertical axis. Weld the seam normals after UV assignment.
  function surface(cols,rows,sample,reverse=false){
    const geo=new T.BufferGeometry(), pos=[],uv=[],colors=[],idx=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols,v=j/rows,[x,y,z,s=u,t=v,c=1]=sample(u*tau,v,j);
      pos.push(x,y,z);uv.push(s,t);colors.push(c,c,c);
      const a=j*(cols+1)+i,b=a+cols+1;
      if(i<cols&&j<rows)idx.push(...(reverse?[a,b,a+1,b,b+1,a+1]:[a,a+1,b,b,a+1,b+1]));
    }
    for(const [name,arr,size] of [['position',pos,3],['uv',uv,2],['color',colors,3]])
      geo.setAttribute(name,new T.Float32BufferAttribute(arr,size));
    geo.setIndex(idx);geo.computeVertexNormals();
    const n=geo.attributes.normal;
    for(let j=0;j<=rows;j++){
      const i=j*(cols+1),k=i+cols;
      const vec=new T.Vector3().fromBufferAttribute(n,i).add(new T.Vector3().fromBufferAttribute(n,k)).normalize();
      n.setXYZ(i,vec.x,vec.y,vec.z);n.setXYZ(k,vec.x,vec.y,vec.z);
    }
    return geo;
  }
  // Soft contact occlusion remains visible under the raised rim and individual garnishes.
  const shade=texture(128,128,(u,v)=>{
    const d=clamp(1-Math.hypot(2*u-1,2*v-1));
    return [0,255*smooth(d),0];
  });
  shade.colorSpace=T.NoColorSpace;
  function shadow(parent,x,y,z,w,h,opacity){
    const m=mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
      color:0x200900,alphaMap:shade,transparent:true,opacity,depthWrite:false}),x,y,z);
    m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;return m;
  }
  const slate=texture(1024,1024,(u,v)=>{
    const g=grain(u*13,v*13)*22+grain(u*98,v*98)*20+(rand()-.5)*9;
    return [52+g,46+g,42+g];
  });
  slate.wrapS=slate.wrapT=T.MirroredRepeatWrapping;
  slate.repeat.set(18,18);
  const table=mesh(scene,new T.PlaneGeometry(180,180),mat(0xffffff,.92,{map:slate,bumpMap:slate,bumpScale:.09}),0,-.25);
  table.rotation.x=-Math.PI/2;table.castShadow=false;
  shadow(scene,.18,-.246,.13,10,10,1);
  shadow(scene,0,-.245,0,8,8,1);
  const china=texture(512,512,(u,v)=>{
    const n=grain(u*7,v*7)*11-(rand()>.994?rand()*95:0);
    return [209+n,200+n,181+n];
  });
  const plate=group(scene);
  const profile=[[0,-.23],[2.55,-.23],[2.7,-.2],[2.93,-.14],[3.26,.018],[3.53,.17],[3.64,.24],[3.68,.29],[3.68,.322],[3.655,.35],[3.61,.358],[3.53,.34],[3.39,.287],[3.13,.17],[2.95,.083],[2.78,.024],[2.64,.005],[2.55,0],[0,0]];
  const ceramic=mesh(plate,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),192),mat(0xffffff,.34,{map:china,bumpMap:china,bumpScale:.003}));
  const blockers=[ceramic];
  for(const [r,y,t] of [[3.644,.352,.011],[3.56,.349,.005]]){
    const rim=mesh(plate,new T.TorusGeometry(r,t,8,200),mat(0x956236,.33),0,y);
    rim.rotation.x=Math.PI/2;blockers.push(rim);
  }
  const baseShadow=shadow(plate,0,.008,0,5.4,5.4,1);
  baseShadow.material.alphaMap=texture(128,128,(u,v)=>{
    const d=Math.hypot(u-.5,v-.5)*5.4;
    return [0,190*smooth(clamp((2.58-d)/.87)),0];
  });
  baseShadow.material.alphaMap.colorSpace=T.NoColorSpace;
  // Heat mottling, pale air pockets, caramelized griddle marks and torn edges.
  const crust=texture(1024,1024,(u,v)=>{
    const x=u*2-1,z=v*2-1,d=sqrt(x*x+z*z),g=grain(x*6,z*6);
    const b=grain(x*27,z*27),pore=noise(x*130,z*130);
    const toast=clamp(.46+g*.85+b*.42+max(0,d-.80)*1.7-.48*smooth(clamp((d-.953)*32)));
    const n=(rand()-.5)*12+(pore>.8?-26:0)+max(0,b-.15)*100;
    return [254-94*toast+n,190-125*toast+n,92-73*toast+n*.65];
  });
  const crumb=texture(1024,192,(u,v)=>{
    const g=grain(u*18,v*5),b=grain(u*75,v*12),d=v+g*.16;
    const color=clamp(.24+g*.64+.38*b+max(0,.30-d)*2.05+max(0,d-.70)*1.88);
    const h=noise(u*175,v*40)+b*.28;
    const n=(rand()-.5)*18-(h>.73?(h-.73)*330:0);
    return [255-111*color+n,213-153*color+n,140-127*color+n];
  });
  const face=mat(0xffffff,.74,{map:crust,bumpMap:crust,bumpScale:.014,vertexColors:true});
  const edge=mat(0xffffff,.84,{map:crumb,bumpMap:crumb,bumpScale:.017,vertexColors:true});
  const layers=[],step=.488,top=step*4;
  function radius(a,k){
    return 1.91+.04*sin(3*a+1.7*k)+.022*cos(7*a+3*k)+.014*sin(13*a-k)
      +.009*sin(21*a+4*k)+.012*cos(2*a)+.05*sin(a+2*k)+.06*cos(a-1.5*k);
  }
  const wave=(a,k)=>.018*sin(4*a+k*3)+.009*cos(10*a+k*2)+.006*sin(23*a-k);
  for(let k=0;k<4;k++){
    const cake=group(plate,0,k*step);
    layers.push(cake);
    const side=surface(288,36,(a,v)=>{
      const f=noise(126+42*sin(a)+k*5,58+42*cos(a)+v*9)-.5;
      const r=radius(a,k)-.142*(1-sqrt(1-(2*v-1)**2))+.013*f+.003*sin(17*v+a*8)*sin(v*Math.PI)+.012*(rand()-.5)*sin(v*Math.PI);
      const y=step*v+mix(wave(a,k-1),wave(a,k),v)+.007*f;
      const c=.21+.76*pow(sin(Math.PI*v),.63);
      return [sin(a)*r,y,cos(a)*r,a*2/tau,v,c];
    });
    mesh(cake,side,edge);
    for(const up of [true,false]){
      const geo=surface(288,37,(a,v)=>{
        const r=(radius(a,k)-.142)*v,x=r*sin(a),z=r*cos(a);
        const y=(up?step:0)+wave(a,up?k:k-1)*v*v+(up?1:-1)*(.022*(1-v*v)+.009*(noise(8+x*7,8+z*7)-.5));
        const b=a+k*1.93;
        return [x,y,z,.5+.499*v*sin(b),.5+.499*v*cos(b),1-.35*pow(v,16)];
      },up);
      mesh(cake,geo,face);
    }
  }
  // The glaze is one continuous radial sheet. Its edge travels around the top lip,
  // follows each cake's profile, then fans out onto the plate at the longest runs.
  const syrup=group(plate);
  const amber=mat(0x852c01,.12,{envMapIntensity:1.16,vertexColors:true,transparent:true,opacity:.77});
  const runs=[[-.99,.088,2.56],[-.58,.041,.88],[-.205,.106,2.27],[-.048,.036,1.58],[.48,.04,.67],[.82,.077,2.31],[1.59,.062,1.69],[2.26,.13,2.26],[3.09,.067,1.31],[-2.73,.118,2.32],[-1.83,.089,1.11],[-1.39,.07,1.69]];
  function stream(a,v){
    let path=1.19+.26*sin(4*a)+.14*cos(7*a)+.04*sin(14*a)+.023*cos(22*a);
    const R=radius(a,3);
    let offset=0,nearest=Infinity;
    for(const [center,width,length] of runs){
      const d=Math.acos(clamp((1+cos(a-center))/2)*2-1)/width;
      if(d<nearest){nearest=d;offset=Math.sin(a-center)/width;}
      path=max(path,R+length-.25*d*d-.73*pow(d,4),R-.04-.18*d*d);
    }
    // Even radial intervals keep the specular reflection smooth across narrow rivulets.
    const s=min(v*4.72,path),cap=R-.142;
    const depth=max(0,s-cap);
    a+=smooth(clamp(s/1.8))*(.033*sin(s*5+a*6)+.013*cos(s*8-a*2)
      +clamp(offset)*.026*sin(8*depth+3*a)+.009*sin(a*17+s*5));
    let r=s,y=top+.048+wave(a,3)*min(1,s*s/(cap*cap))-.006*s+.004*sin(9*s+a*5)*min(1,s*s),c=1;
    if(s>cap){
      const turn=min(Math.PI/2,(s-cap)/.193);
      r=cap+.193*sin(turn);
      y=top+.038+wave(a,3)-.193*(1-cos(turn));
      if(turn>=Math.PI/2){
        const drop=s-cap-.193*Math.PI/2;
        y-=drop;
        const h=max(0,y/step),k=min(3,Math.floor(h)),f=h-k;
        const rr=mix(radius(a,max(k-1,0)),radius(a,min(k+1,3)),smooth(clamp(f)))*.29+radius(a,k)*.71;
        const bulge=.048*exp(-offset*offset*1.8);
        r=mix(r,rr+.042+bulge-.086*pow(cos(h*Math.PI),4),smooth(clamp(drop*5)));
        c=.62+.21*sin(h*Math.PI)**2;
        if(y<.175){
          const t=.175-y;
          r+=t*.63;y=.023+.15*exp(-t*12);c=.94;
        }
      }
    }
    const bevel=smooth(clamp(1-(path-s)*12));
    if(s>cap&&y>.15)r-=.041*pow(clamp(nearest*.84),3);
    if(s<cap||y<.12)y-=.031*bevel;
    else r-=.079*bevel;
    return [r*sin(a),y,r*cos(a),0,0,c*(1-.45*bevel)*(.92+.08*cos(5*a+3*s))];
  }
  const glaze=mesh(syrup,surface(576,115,stream,true),amber);
  glaze.castShadow=false;
  glaze.renderOrder=1;
  const ball=new T.SphereGeometry(1,36,24);
  for(const [a,d,x,z] of [[-.2,2,.47,.38],[-1,2,.52,.35],[.85,2,.63,.39],[2.28,2,.53,.36],[-2.7,2,.55,.36],[-.49,2.48,.086,.065],[.28,2.27,.12,.094],[.40,2.45,.05,.045]]){
    const pool=ball.clone(),vertices=pool.attributes.position;
    for(let i=0;i<vertices.count;i++){
      const u=vertices.getX(i),v=vertices.getZ(i),b=Math.atan2(u,v);
      const scale=1+(u*u+v*v)*(.12*cos(b*3+a*7)+.055*sin(b*7+a));
      vertices.setXYZ(i,u*scale,vertices.getY(i),v*scale);
    }
    pool.computeVertexNormals();
    const m=mesh(syrup,pool,mat(0x9e3a02,.15,{transparent:true,opacity:.83}),sin(a)*d,.009,cos(a)*d);
    m.rotation.y=a;m.scale.set(x,.037,z);
  }
  // Round off the corners of two slightly softened pats.
  const crown=layers[3], dairy=mat(0xffdc81,.57);
  const garnishes=[],butterParts=[];
  function butter(x,y,z,w,h,d,yaw){
    const box=new T.BoxGeometry(w,h,d,24,8,24),p=box.attributes.position,b=.06;
    const half=new T.Vector3(w/2-b,h/2-b,d/2-b),low=half.clone().negate();
    for(let i=0;i<p.count;i++){
      const point=new T.Vector3().fromBufferAttribute(p,i),q=point.clone().clamp(low,half);
      point.sub(q).normalize().multiplyScalar(b).add(q);
      const lip=pow(abs(2*point.x/w),4)+pow(abs(2*point.z/d),4);
      const slump=lip*(.017+.013*sin(9*point.x+3*point.z));
      p.setXYZ(i,point.x*(1-point.y*.36),point.y+.006*sin(point.x*11+point.z*4)-slump,point.z*(1-point.y*.4));
    }
    box.computeVertexNormals();
    const pat=mesh(crown,box,dairy,x,y,z);pat.rotation.y=yaw;butterParts.push(pat);
  }
  butter(.01,step+.139,.03,1.02,.18,.88,-.31);
  butter(.06,step+.29,-.035,.91,.15,.81,.18);
  const melt=mesh(crown,ball,mat(0xffc43b,.27,{transparent:true,opacity:.76}),.06,step+.043,.02);
  melt.scale.set(.666,.037,.52);melt.rotation.y=-.42;melt.renderOrder=2;
  const butterShadow=shadow(crown,0,step+.065,0,1.94,1.65,.68);
  butterShadow.renderOrder=3;
  garnishes.push({x:0,z:0,margin:.38,items:[...butterParts,melt,butterShadow]});

  // A dusty bloom, an inset crown and five curled sepals on each blueberry.
  const skin=texture(256,128,(u,v)=>{
    const n=grain(u*9,v*5)*54+(rand()-.5)*13;
    return [47+n,60+n,94+n*1.15];
  });
  const blue=mat(0xffffff,.36,{map:skin,bumpMap:skin,bumpScale:.003,vertexColors:true});
  const blossom=mat(0x191527,.84,{side:T.DoubleSide});
  const berryShape=surface(44,28,(a,v)=>{
    const t=v*Math.PI,r=sin(t)*(1+.027*cos(5*a)*v);
    return [r*sin(a),-.93*cos(t)-.18*pow(v,23),r*cos(a),a/tau,v,.49+.68*v-.97*pow(v,17)];
  });
  const flower=surface(40,6,(a,v)=>{
    const p=pow(.5+.5*cos(5*a),2),r=.044+.134*v+.147*p*v*v;
    return [r*sin(a),.76+.14*v+.095*v*p,r*cos(a)];
  },true);
  function berry(parent,x,y,z,r){
    const fruit=group(parent,x,y+r*.91,z);
    fruit.rotation.set(.32+rand()*1.55,rand()*5,(rand()-.5)*2.3);
    fruit.scale.setScalar(r);mesh(fruit,berryShape,blue);mesh(fruit,flower,blossom);
    const ao=shadow(parent,x,y+(parent===crown?.036:.009),z,3.8*r,3.8*r,.86);
    ao.renderOrder=3;
    garnishes.push({x,z,margin:r*.6,items:[fruit,ao]});
  }
  for(const [x,z,r] of [[-1.03,.21,.204],[-1.4,.011,.19],[-1.14,-.216,.224],[-.81,-.49,.186],[.71,-.75,.181],[1.09,-.64,.203],[1.19,-.24,.175]]){
    berry(crown,x,step+.023,z,r);
  }
  for(const [x,z,r] of [[-2.16,.88,.216],[-2.27,1.30,.236],[-1.83,1.38,.186],[-2.52,.64,.164],[-1.55,1.94,.187],[1.98,1.29,.241],[2.29,1,.196],[2.18,.61,.195],[2.48,1.46,.162],[1.07,2.25,.214],[-1.24,-1.97,.211],[.51,-2.23,.19],[.92,-2.35,.211]]){
    berry(plate,x,Math.hypot(x,z)>2.7?.066:.008,z,r);
  }
  const leafMap=texture(256,512,(u,v)=>{
    const d=abs(2*u-1),ridge=abs(sin(20*(v+.14*d+.03*d*d)));
    const n=grain(14*u,20*v)*44+max(0,1-16*ridge)*49+max(0,1-d*24)*86;
    return [50+n,107+n,16+.72*n];
  });
  const herb=mat(0xffffff,.64,{map:leafMap,bumpMap:leafMap,bumpScale:.012,side:T.DoubleSide});
  function mint(parent,x,y,z,yaw,len,rise){
    const geo=new T.PlaneGeometry(1,1,24,48),p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)*2,v=p.getY(i)+.5;
      const w=pow(max(0,sin(Math.PI*pow(v,.81))),.82)*(.32+.014*sin(91*v));
      p.setXYZ(i,len*w*u,len*(.18*sin(v*Math.PI)+rise*v+.085*abs(u)+.13*v*u+.017*sin(25*v+u)*u),-v*len);
    }
    geo.computeVertexNormals();
    const leaf=mesh(parent,geo,herb,x,y,z);
    leaf.rotation.y=yaw;
    garnishes.push({x,z,margin:.12,items:[leaf]});
  }
  for(const [yaw,len,rise] of [[.12,.94,.34],[1.23,.84,.32],[.69,1.02,.54],[-.78,.79,.47]]){
    mint(crown,-.94,step+.125,-.41,yaw,len,rise);
  }
  // Loose crumbs have real silhouettes even at low viewing angles.
  const crumbs=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),mat(0xc47d33,.87),165);
  const dummy=new T.Object3D();
  for(let i=0;i<crumbs.count;i++){
    const a=rand()*tau,r=2.05+.65*rand(),s=.009+.029*pow(rand(),4);
    dummy.position.set(sin(a)*r,.006+s*.42,cos(a)*r);
    dummy.scale.set(s,s*.6,s*.74);dummy.rotation.set(rand(),rand()*5,rand());dummy.updateMatrix();
    crumbs.setMatrixAt(i,dummy.matrix);crumbs.setColorAt(i,new T.Color().setScalar(.6+rand()*.8));
  }
  plate.add(crumbs);
  // A sparse scattering of fine sugar catches the key light along the toasted edge.
  const dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat(0xfff3dc,.91),1700);
  for(let i=0;i<dust.count;i++){
    const a=rand()*tau,v=.65+.345*sqrt(rand()),r=(radius(a,3)-.142)*v;
    const x=sin(a)*r,z=cos(a)*r;
    dummy.position.set(x,step+.022*(1-v*v)+wave(a,3)*v*v+.004,z);
    dummy.scale.setScalar(.002+rand()**3*.011);
    dummy.updateMatrix();dust.setMatrixAt(i,dummy.matrix);
  }
  crown.add(dust);
  // A porous, pale crumb is visible along the actual edge of each missing piece.
  const inside=texture(384,192,(u,v)=>{
    const n=grain(19*u,9*v)*55+(rand()-.5)*17;
    const pore=smooth(clamp((noise(47*u,21*v)-.67)*4))*92;
    return [255+n-pore,215+n-pore,148+n-pore*.85];
  });
  const interior=mat(0xffffff,.95,{map:inside,bumpMap:inside,bumpScale:.016,
    side:T.DoubleSide,vertexColors:true});

  // Convert an XZ outline to a strip between the two toasted faces. Taper the
  // strip against the rolled outer rim at the same radius as the baked mesh.
  function wall(k){
    const panel=new T.Mesh(new T.BufferGeometry(),interior);
    panel.castShadow=panel.receiveShadow=true;
    panel.userData.rebuild=segments=>{
      const pos=[],uv=[],colors=[],indices=[];
      const heights=[0,.055,.12,.23,.34,.46,.58,.71,.83,.92,.96,1];
      function column([x,z]){
        const a=Math.atan2(x,z),r=Math.hypot(x,z),R=radius(a,k);
        const f=min(1,r/(R-.142)),round=clamp((R-r)/.142);
        const tuck=.5*step*(1-sqrt(1-(1-round)**2));
        const thickness=.022*(1-f*f)+.009*(noise(8+x*7,8+z*7)-.5);
        const low=wave(a,k-1)*f*f-thickness+tuck;
        const high=step+wave(a,k)*f*f+thickness-tuck;
        for(const t of heights){
          const c=(.19+.81*pow(sin(t*Math.PI),.37))*(.75+.43*noise(46*x+19*t,46*z+13*t));
          pos.push(x,mix(low,high,t),z);
          uv.push(.86*x+.62*z+1.1*k+.015*sin(11*z+7*t),.84*t+.32*z-.21*x+.22*k);
          colors.push(c,c*(.76+.24*sin(t*Math.PI)),c*(.4+.6*sin(t*Math.PI)));
        }
      }
      for(const [a,b] of segments){
        const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
        if(Math.hypot(x,z)>radius(Math.atan2(x,z),k))continue;
        const i=pos.length/3;
        column(a);column(b);
        const rows=heights.length;
        for(let j=i;j<i+rows-1;j++)indices.push(j,j+rows,j+1,j+1,j+rows,j+rows+1);
      }
      panel.geometry.dispose();
      const geometry=new T.BufferGeometry();
      for(const [name,arr,size] of [['position',pos,3],['uv',uv,2],['color',colors,3]])
        geometry.setAttribute(name,new T.Float32BufferAttribute(arr,size));
      geometry.setIndex(indices);geometry.computeVertexNormals();
      panel.geometry=geometry;
    };
    return panel;
  }
  const meal=edibleDish({plate,blockers,layers,syrup,baseShadow,crumbs,dust,garnishes,wall,step});
  meal.separate=amount=>{
    layers.forEach((cake,i)=>{cake.position.y=i*(step+amount*.79);});
    syrup.visible=!meal.done&&amount<.025;
    baseShadow.material.opacity=1-amount*.14;
  };
  return meal;
}
