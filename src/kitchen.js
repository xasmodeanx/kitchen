/* Render on demand unless the camera, stack or crumbs are moving. */
(function start(){
  const get=id=>document.getElementById(id),canvas=document.querySelector('canvas');
  const status=get('loading');
  let interrupted=false;
  function unavailable(message){
    interrupted=true;
    status.hidden=false;status.textContent=message;
    document.querySelectorAll('button').forEach(b=>b.disabled=true);
  }
  try{
    const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,120);
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    scene.fog=new T.FogExp2(0x231e1a,.0105);
    renderer.setClearColor(0x2b2522);
    // A studio window and overhead strips reflected in syrup and the glazed rim.
    const w=256,h=128,data=new Float32Array(w*h*4);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=4*(x+w*y),u=x/w,v=y/h;
      const pane=(u>.53&&u<.68&&v>.55&&v<.85&&Math.abs(u-.605)>.004);
      const card=(u>.07&&u<.25&&v>.6&&v<.66)||(u>.79&&u<.87&&v>.52&&v<.78);
      const n=pane?4:card?2.3:v<.5?.03:.16;
      data.set([n,n*.968,n*.92,1],i);
    }
    const env=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType);
    env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true;
    scene.environment=env;
    scene.add(new T.HemisphereLight(0xfff8ed,0xc2a38d,.47));
    const key=new T.DirectionalLight(0xffe6c5,1.94);
    key.position.set(-5,6,1.5);key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;
    Object.assign(key.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.1,far:22});
    key.shadow.normalBias=.009;key.shadow.bias=-.00022;
    scene.add(key);
    const back=new T.DirectionalLight(0xfff7ec,.79);
    back.position.set(3,4,-5);scene.add(back);
    const meal=plateBreakfast(scene);
    const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
    let yaw=0,tilt=.52,zoom=1,split=0,target=0,spin=false,pending=false,last=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    function schedule(){
      if(!interrupted&&!pending){pending=true;requestAnimationFrame(draw);}
    }
    let shadowPose=-1;
    function draw(now){
      pending=false;
      if(interrupted)return;
      const dt=clamp((now-last)*.001,0,.68);last=now;
      if(spin)yaw+=Math.min(.18,dt)*.35;
      split+=clamp(target-split,-dt*1.65,dt*1.65);
      if(reduced.matches)split=target;
      const s=split*split*(3-2*split);
      if(s!==shadowPose){
        meal.separate(s);shadowPose=s;renderer.shadowMap.needsUpdate=true;
      }
      const width=canvas.clientWidth,height=canvas.clientHeight,aspect=width/height,mobile=aspect<=1;
      const span=(mobile?Math.max(7.87/aspect,13.1+1.15*s):Math.max(8.2,12.4/aspect))*(1+.13*s)/zoom;
      const distance=span/(2*Math.tan(camera.fov*Math.PI/360));
      const aim=.80+1.23*s;
      camera.aspect=aspect;
      camera.position.set(distance*Math.sin(yaw)*Math.cos(tilt),aim+distance*Math.sin(tilt),distance*Math.cos(yaw)*Math.cos(tilt));
      camera.lookAt(0,aim,0);
      camera.setViewOffset(width,height,mobile?0:-width*.175,mobile?-height*.119:0,width,height);
      const falling=meal.frame(now);
      renderer.render(scene,camera);
      status.hidden=true;
      if(falling||spin||target!==split)schedule();
    }
    function size(){
      if(interrupted)return;
      renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3500000/(canvas.clientWidth*canvas.clientHeight))));
      renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);schedule();
    }
    function rotate(value){
      spin=value;get('spin').setAttribute('aria-pressed',String(spin));schedule();
    }
    function layers(value){
      last=performance.now();target=value;get('layers').setAttribute('aria-pressed',String(!!value));
      get('layers').querySelector('span').textContent=value?'Restack':'See layers';
      schedule();
    }
    function reset(){yaw=0;tilt=.52;zoom=1;rotate(false);layers(0);}
    function magnify(factor){zoom=clamp(zoom*factor,.72,2.5);schedule();}
    function orbit(x,y){
      yaw-=x*.008;tilt=clamp(tilt+y*.006,.105,1.48);rotate(false);
    }
    get('layers').onclick=()=>layers(1-target);
    get('spin').onclick=()=>rotate(!spin);
    get('reset').onclick=reset;
    get('in').onclick=()=>magnify(1.18);
    get('out').onclick=()=>magnify(1/1.18);
    get('full').hidden=!document.fullscreenEnabled;
    get('full').onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      }catch{get('full').hidden=true;}
    };
    document.addEventListener('fullscreenchange',()=>{
      const label=document.fullscreenElement?'Exit full screen':'Enter full screen';
      get('full').title=label;get('full').setAttribute('aria-label',label);
    });
    const pointers=new Map();
    const gap=()=>{
      const [a,b]=pointers.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    };
    const description=get('description').textContent;
    const initialLabel=canvas.getAttribute('aria-label');
    function eat(point){
      if(interrupted||status.hidden===false)return;
      if(meal.done){
        if(point)return;
        meal.serve();reset();
      }else{
        rotate(false);
        meal.bite(point,yaw,reduced.matches);
        if(meal.done)reset();
      }
      const empty=meal.done;
      get('layers').hidden=empty;
      get('bite').querySelector('span').textContent=empty?'Seconds?':'Take a bite';
      get('hint').textContent=empty?'Drag to rotate':'Tap food to eat · Drag to rotate';
      get('description').textContent=empty?'Clean plate! Another stack is just a tap away.':description;
      get('announcement').textContent=empty?'Plate cleared. Choose Seconds for a fresh stack.':
        meal.count?'Bite '+meal.count+' taken.':'A fresh stack is ready.';
      canvas.setAttribute('aria-label',empty?'Empty ceramic plate. Choose Seconds to refill.':initialLabel);
      shadowPose=-1;schedule();
    }
    get('bite').onclick=()=>eat(null);
    let tap=null;
    const moved=e=>Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>7;
    canvas.onpointerdown=e=>{
      if(interrupted||e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      tap=pointers.size===0?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;
      pointers.set(e.pointerId,e);rotate(false);
    };
    canvas.onpointermove=e=>{
      const p=pointers.get(e.pointerId);if(!p)return;
      if(tap&&!moved(e))return;
      tap=null;
      const before=pointers.size===2?gap():0;
      pointers.set(e.pointerId,e);
      if(pointers.size===1)orbit(e.clientX-p.clientX,e.clientY-p.clientY);
      else if(before)magnify(gap()/before);
    };
    canvas.onpointercancel=canvas.onlostpointercapture=e=>{
      if(pointers.delete(e.pointerId))tap=null;
    };
    canvas.onpointerup=e=>{
      const single=tap&&tap.id===e.pointerId&&!moved(e)&&pointers.size===1;
      pointers.delete(e.pointerId);tap=null;
      if(!single||interrupted||meal.done||!status.hidden)return;
      const rect=canvas.getBoundingClientRect();
      const u=(e.clientX-rect.left)/rect.width,v=(e.clientY-rect.top)/rect.height;
      if(u<0||u>1||v<0||v>1)return;
      const point=meal.hit(camera,u,v);
      if(point)eat(point);
    };
    canvas.addEventListener('wheel',e=>{
      tap=null;e.preventDefault();magnify(Math.exp(-clamp(e.deltaY,-200,200)*.0016));
    },{passive:false});
    canvas.onkeydown=e=>{
      const action={ArrowLeft:()=>orbit(-20,0),ArrowRight:()=>orbit(20,0),ArrowUp:()=>orbit(0,20),
        ArrowDown:()=>orbit(0,-20),Home:reset,'+':()=>magnify(1.18),'=':()=>magnify(1.18),'-':()=>magnify(1/1.18)}[e.key];
      if(action){e.preventDefault();action();}
    };
    window.addEventListener('resize',size);
    canvas.addEventListener('webglcontextlost',()=>unavailable('The 3D view was interrupted. Reload to try again.'));
    size();
  }catch(error){
    console.error(error);unavailable('The 3D kitchen needs WebGL. Try a browser with hardware acceleration enabled.');
  }
})();
