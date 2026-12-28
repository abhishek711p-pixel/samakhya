(() => {
  const canvas=document.querySelector('#flow-field');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // The light scene also runs on browsers without WebGL.
  function softwareFlow(){
    const surface=canvas.cloneNode(false);canvas.replaceWith(surface);
    surface.classList.remove('flow-fallback');
    const ctx=surface.getContext('2d',{alpha:false});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const table=new Float32Array(128*128);
    let seed=72341;
    for(let i=0;i<table.length;i++){seed=(seed*1664525+1013904223)>>>0;table[i]=seed/4294967296}
    function noise(x,y){
      const ix=Math.floor(x),iy=Math.floor(y);
      let fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
      const a=table[(ix&127)+((iy&127)<<7)],b=table[((ix+1)&127)+((iy&127)<<7)];
      const c=table[(ix&127)+(((iy+1)&127)<<7)],d=table[((ix+1)&127)+(((iy+1)&127)<<7)];
      return (a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;
    }
    function fbm(x,y){return noise(x,y)*.57+noise(x*2.03+7.1,y*2.03+3.7)*.29+noise(x*4.13+2.2,y*4.13+8.4)*.14}
    let image,w,h,frame=0;
    function resize(){
      const scale=Math.min(480/innerWidth,330/innerHeight,1);
      w=surface.width=Math.max(1,Math.round(innerWidth*scale));
      h=surface.height=Math.max(1,Math.round(innerHeight*scale));
      image=ctx.createImageData(w,h);schedule();
    }
    function render(){
      frame=0;
      // A pure function of scroll position: reversing scroll retraces the scene.
      const t=reduced.matches?0:scrollY/Math.max(1,innerHeight)*1.65;
      const aspect=Math.min(w/h,1.8),data=image.data;
      for(let j=0;j<h;j++){
        const y=1-j/h;
        const center=.35+.40*y+.13*Math.sin(y*5.1-1.4+t*.28)+(.15*(Math.sin(t*1.1+y*2.2)-Math.sin(y*2.2)));
        const width=.115+.095*(.5+.5*Math.sin(y*5.8+1.4+t*.26));
        const variation=.72+.28*Math.sin(y*5.7+1.2+t*.35);
        for(let i=0;i<w;i++){
          const x=i/w,d=(x-center)*aspect;
          const warp=fbm(d*3.4+1.7,y*2.1-t*.20);
          const fold=fbm(d*5-warp*1.8,y*2.8+t*.16);
          const dd=d+(warp-.46)*.24+(fold-.48)*.07;
          const veil=Math.exp(-Math.pow(dd/(width*2.5),2));
          const body=Math.exp(-Math.pow(dd/width,2));
          const core=Math.exp(-Math.pow((dd+.026*Math.sin(y*9+t))/(width*.48),2));
          const strand=fbm(dd*34+warp*3,y*2.6-t*.28);
          const fiber=noise(dd*115+fold*7,y*5.2+t*.22);
          const thread=Math.pow(noise(dd*170+fold*9,y*3.6+t*.2),3);
          const density=(body*(.32+.74*strand)+core*(.18+.31*fiber+.16*thread))*variation;
          const mint=Math.max(0,Math.min(1,(fold-.35)*2.7))*.78;
          const k=(j*w+i)*4;
          // Samkhya's mint and cream wash with translucent emerald light.
          const blend=Math.min(.56,density*.48+veil*.10);
          const warmth=Math.min(1,Math.max(0,x*.68+(1-y)*.32));
          const baseR=235+20*warmth, baseG=250+2*warmth, baseB=241-34*warmth;
          const lightR=62+70*mint, lightG=190+33*mint, lightB=111+46*mint;
          const gleam=core*core*strand*.22;
          data[k]=(baseR*(1-blend)+lightR*blend)*(1-gleam)+255*gleam;
          data[k+1]=(baseG*(1-blend)+lightG*blend)*(1-gleam)+255*gleam;
          data[k+2]=(baseB*(1-blend)+lightB*blend)*(1-gleam)+232*gleam;
          data[k+3]=255;
        }
      }
      ctx.putImageData(image,0,0);
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(render)}
    addEventListener('scroll',()=>{if(!reduced.matches)schedule()},{passive:true});
    addEventListener('resize',resize);
    reduced.addEventListener('change',schedule);
    window.addEventListener('pageshow',schedule);
    resize();
  }
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
  const replay=document.querySelector('#replay-intro');
  replay?.addEventListener('click',()=>dispatchEvent(new Event('samkhya:replay')));
  if(!gl){softwareFlow();return}
  const vertex=`
    attribute vec2 position;
    void main(){gl_Position=vec4(position,0.,1.);}
  `;
  const fragment=`
    precision highp float;
    uniform vec2 resolution;
    uniform vec2 pointer;
    uniform float clock;
    uniform float scroll;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
    }
    float fbm(vec2 p){
      float v=0.,a=.5;
      mat2 r=mat2(.80,-.60,.60,.80);
      for(int i=0;i<4;i++){v+=a*noise(p);p=r*p*2.03+vec2(7.1,3.7);a*=.5;}
      return v;
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/resolution;
      float aspect=resolution.x/resolution.y;
      float t=clock;
      float y=uv.y;
      // A continuous, slowly moving plume crosses the viewport.
      float center=.35+.40*y+.13*sin(y*5.1-1.4+t*.28);
      center+=.15*(sin(t*1.1+y*2.2)-sin(y*2.2));
      float d=(uv.x-center)*min(aspect,1.8);
      float warp=fbm(vec2(d*3.4+1.7,y*2.1-t*.20));
      float fold=fbm(vec2(d*5.0-warp*1.8,y*2.8+t*.16));
      float dd=d+(warp-.46)*.24+(fold-.48)*.07;
      float width=.115+.095*(.5+.5*sin(y*5.8+1.4+t*.26));
      float veil=exp(-pow(abs(dd)/(width*2.5),2.));
      float body=exp(-pow(abs(dd)/width,2.));
      float core=exp(-pow(abs(dd+.026*sin(y*9.+t))/ (width*.48),2.));
      // Long, soft strands within the illuminated volume.
      float strand=fbm(vec2(dd*34.+warp*3.,y*2.6-t*.28));
      float filament=noise(vec2(dd*115.+fold*7.,y*5.2+t*.22));
      float density=body*(.34+.77*strand)+core*(.20+.30*filament);
      float variation=.62+.38*sin(y*5.7+1.2+t*.35);
      float mint=smoothstep(.35,.72,fold)*.78;
      float warmth=clamp(uv.x*.68+(1.-uv.y)*.32,0.,1.);
      vec3 base=mix(vec3(235.,250.,241.),vec3(255.,252.,207.),warmth)/255.;
      vec3 light=mix(vec3(62.,190.,111.),vec3(132.,223.,157.),mint)/255.;
      float blend=min(.56,density*.48+veil*.10);
      float gleam=core*core*strand*.22;
      vec3 color=mix(mix(base,light,blend),vec3(1.,1.,.91),gleam);
      gl_FragColor=vec4(color,1.);
    }
  `;
  function compile(type,source){
    const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){canvas.dataset.flowError=gl.getShaderInfoLog(shader);gl.deleteShader(shader);return null}
    return shader;
  }
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs){softwareFlow();return}
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){softwareFlow();return}
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const loc={res:gl.getUniformLocation(program,'resolution'),ptr:gl.getUniformLocation(program,'pointer'),
    time:gl.getUniformLocation(program,'clock'),scroll:gl.getUniformLocation(program,'scroll')};
  let frame=0,lost=false;
  function draw(){
    frame=0;if(lost)return;
    const phase=reduced.matches?0:scrollY/Math.max(1,innerHeight)*1.65;
    gl.useProgram(program);
    gl.uniform2f(loc.res,canvas.width,canvas.height);
    gl.uniform2f(loc.ptr,0,0);
    gl.uniform1f(loc.time,phase);
    gl.uniform1f(loc.scroll,scrollY);
    gl.drawArrays(gl.TRIANGLES,0,6);
  }
  function schedule(){if(!frame&&!lost)frame=requestAnimationFrame(draw)}
  function resize(){
    const scale=Math.min(devicePixelRatio||1,1.25)*.78;
    canvas.width=Math.max(1,Math.round(innerWidth*scale));
    canvas.height=Math.max(1,Math.round(innerHeight*scale));
    gl.viewport(0,0,canvas.width,canvas.height);schedule();
  }
  addEventListener('scroll',()=>{if(!reduced.matches)schedule()},{passive:true});
  addEventListener('resize',resize);
  addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;cancelAnimationFrame(frame);softwareFlow();
  });
  resize();
})();
