/* A shared bite field for dishes composed of upright layers. Coordinates are
   world X/Z in scene units. Height and crust shape belong to the recipe. */
function createBiteField(span, radius, portionRadius) {
  const T=THREE, n=384, cell=span/n, half=span/2;
  const data=new Uint8Array(n*n*4);
  const map=new T.DataTexture(data,n,n,T.RGBAFormat);
  map.magFilter=map.minFilter=T.LinearFilter;
  const samples=[];
  for(let z=-20;z<=20;z++)for(let x=-20;x<=20;x++){
    if(x*x+z*z<=400)samples.push({x:x*portionRadius/20,z:z*portionRadius/20});
  }
  let remaining;
  function reset(){
    data.fill(255);map.needsUpdate=true;remaining=samples;
  }
  reset();
  const pixel=a=>Math.max(0,Math.min(n-1,Math.floor((a+half)/cell)));
  const eaten=(x,z)=>data[(pixel(z)*n+pixel(x))*4]<128;

  // Use the same world coordinates for color, contact shadows, instancing and depth.
  function clip(material){
    material.onBeforeCompile=shader=>{
      shader.uniforms.portions={value:map};
      shader.vertexShader='varying vec2 plateUV;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',`#include <project_vertex>
          vec4 dishPoint = vec4(transformed,1.0);
          #ifdef USE_INSTANCING
            dishPoint = instanceMatrix * dishPoint;
          #endif
          plateUV = (modelMatrix * dishPoint).xz / ${span.toFixed(3)} + 0.5;`);
      shader.fragmentShader='varying vec2 plateUV; uniform sampler2D portions;\n'+
        shader.fragmentShader.replace('void main() {','void main() {\n if(texture2D(portions,plateUV).r < 0.5) discard;');
    };
    material.customProgramCacheKey=()=>'dish-cut-'+span;
    return material;
  }
  const depth=clip(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}));
  function prepare(mesh){
    clip(mesh.material);
    if(mesh.castShadow)mesh.customDepthMaterial=depth;
  }

  // Union with a slightly scalloped circle. Keep a narrow signed-distance band
  // so the CPU wall endpoints agree with the linearly filtered GPU contour.
  function cut(x,z){
    const margin=radius+cell*4;
    for(let j=pixel(z-margin);j<=pixel(z+margin);j++){
      const dz=(j+.5)*cell-half-z;
      for(let i=pixel(x-margin);i<=pixel(x+margin);i++){
        const dx=(i+.5)*cell-half-x, k=(j*n+i)*4;
        const a=Math.atan2(dx,dz);
        const d=Math.hypot(dx,dz)-radius-.023*Math.cos(9*a)-.011*Math.sin(17*a);
        data[k]=Math.min(data[k],Math.max(0,Math.round(127.5+62*d/cell)));
      }
    }
    map.needsUpdate=true;
    remaining=remaining.filter(p=>!eaten(p.x,p.z));
    return remaining.length/samples.length;
  }
  // Prefer a substantial portion on the near side. Selecting an uneaten
  // sample guarantees progress even with several tiny islands left.
  function next(yaw){
    let best,score=-Infinity;
    const dx=Math.sin(yaw),dz=Math.cos(yaw);
    for(let i=0;i<remaining.length;i+=3){
      const p=remaining[i];
      let rank=155*(p.x*dx+p.z*dz);
      for(const q of remaining){
        if((p.x-q.x)**2+(p.z-q.z)**2<radius*radius)rank++;
      }
      if(rank>score){best=p;score=rank;}
    }
    return best;
  }
  // Trace only the boundary of the union. Internal walls disappear on overlap.
  function contour(){
    const result=[];
    for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){
      const k=(j*n+i)*4;
      const a=data[k]-127.5,b=data[k+4]-127.5,c=data[k+4*n+4]-127.5,d=data[k+4*n]-127.5;
      if(Math.min(a,b,c,d)>0||Math.max(a,b,c,d)<0)continue;
      const points=[];
      const point=(u,v)=>points.push([(i+.5+u)*cell-half,(j+.5+v)*cell-half]);
      if(a*b<0)point(a/(a-b),0);
      if(b*c<0)point(1,b/(b-c));
      if(c*d<0)point(d/(d-c),1);
      if(d*a<0)point(0,a/(a-d));
      for(let p=0;p<points.length;p+=2)result.push([points[p],points[p+1]]);
    }
    return result;
  }
  return {prepare,cut,contour,reset,next,eaten};
}

// Small bounded pool. A new bite may recycle the oldest crumbs, never the plate.
function fallingCrumbs(plate){
  const T=THREE;
  const geometry=new T.DodecahedronGeometry(1);
  const colors=[0xce8535,0xffd18a].map(color=>new T.MeshStandardMaterial({color,roughness:.94}));
  const pieces=Array.from({length:48},(_,i)=>{
    const mesh=new T.Mesh(geometry,colors[i%2]);
    mesh.visible=false;plate.add(mesh);
    return {mesh,start:null};
  });
  let cursor=0;
  function clear(){
    for(const p of pieces){p.start=null;p.mesh.visible=false;}
  }
  function drop(x,y,z,yaw,reduced){
    const angle=Math.hypot(x,z)<.2?yaw:Math.atan2(x,z);
    for(let i=0;i<9;i++){
      const p=pieces[cursor++%pieces.length],a=angle+(Math.random()-.5)*.54;
      const r=2.08+Math.random()*.5;
      p.mesh.scale.setScalar(.018+Math.random()*.032);
      p.mesh.rotation.set(i,2*i,i*.38);p.mesh.visible=true;
      p.start=performance.now();p.origin=new T.Vector3(x,y+.08,z);
      p.end=new T.Vector3(Math.sin(a)*r,p.mesh.scale.x*.7,Math.cos(a)*r);
      p.duration=1000*Math.sqrt((y+.45)/10);
      if(reduced){p.mesh.position.copy(p.end);p.start=null;}
    }
  }
  function frame(now){
    let active=false;
    for(const p of pieces){
      if(p.start===null)continue;
      const t=Math.min(1,Math.max(0,(now-p.start)/p.duration));
      p.mesh.position.lerpVectors(p.origin,p.end,t);
      p.mesh.position.y+=10*(p.duration/1000)**2*t*(1-t);
      p.mesh.rotation.x=9*t;
      if(t===1)p.start=null;
      else active=true;
    }
    return active;
  }
  return {drop,frame,clear};
}

/* Connect dish meshes, removable garnish groups and a recipe's cross-section builder.
   raycast returns the nearest visible edible point, or null for plate/table misses. */
function edibleDish({plate,blockers,layers,syrup,baseShadow,crumbs,dust,garnishes,wall,step}){
  const T=THREE, radius=.72, field=createBiteField(7,radius,1.91);
  const particles=fallingCrumbs(plate);
  const food=[...layers,syrup,baseShadow,crumbs],targets=[...blockers],walls=[];
  const ray=new T.Raycaster();
  const whole=new Map();
  for(const g of garnishes){
    for(const item of g.items)item.traverse(obj=>{
      if(!obj.isMesh)return;
      whole.set(obj,g);
      if(!obj.material.isMeshBasicMaterial)targets.push(obj);
    });
  }
  for(const group of food)group.traverse(obj=>{
    if(!obj.isMesh||whole.has(obj))return;
    field.prepare(obj);
    if(obj!==baseShadow&&obj!==dust&&obj!==crumbs)targets.push(obj);
  });
  for(let k=0;k<layers.length;k++){
    const panel=wall(k);
    panel.visible=false;layers[k].add(panel);
    targets.push(panel);walls.push(panel);
  }
  let done=false,count=0;
  function hit(camera,u,v){
    if(done)return null;
    plate.updateMatrixWorld(true);
    ray.setFromCamera({x:2*u-1,y:1-2*v},camera);
    for(const result of ray.intersectObjects(targets,false)){
      let node=result.object;
      while(node&&node.visible)node=node.parent;
      if(node)continue;
      if(blockers.includes(result.object))return null;
      const {x,y,z}=result.point,garnish=whole.get(result.object);
      if(garnish||walls.includes(result.object)||!field.eaten(x,z))
        return {x,y,z,garnish};
    }
    return null;
  }
  function rebuild(segments){
    walls.forEach(panel=>{
      panel.visible=segments.length>0;
      panel.userData.rebuild(segments);
    });
  }
  function serve(){
    count=0;done=false;
    field.reset();particles.clear();rebuild([]);
    for(const item of food)item.visible=true;
    for(const g of garnishes)for(const item of g.items)item.visible=true;
  }
  function bite(point,yaw,reduced){
    if(done)return;
    const {x,z,y=layers.at(-1).position.y+step,garnish}=point||field.next(yaw);
    const fraction=field.cut(x,z);
    count++;
    // Finish the last mouthful together with any remaining loose fruit and crumbs.
    done=fraction<.04;
    for(const g of garnishes){
      if(done||g===garnish||Math.hypot(x-g.x,z-g.z)<radius+g.margin){
        for(const item of g.items)item.visible=false;
      }
    }
    if(done){
      for(const item of food)item.visible=false;
      particles.clear();rebuild([]);
    }else{
      rebuild(field.contour());
      particles.drop(x,y,z,yaw,reduced);
    }
  }
  return {hit,bite,serve,frame:particles.frame,get done(){return done;},get count(){return count;}};
}
