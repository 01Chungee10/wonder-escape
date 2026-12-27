(() => {
  'use strict';
  // Diagram coordinates stay fixed when a player enlarges a clue or marks it.
  const labels=[
    'key','star','lock','trophy','carrot','flower','mushroom','acorn',
    'candy','berry','cake','cookie','shell','gem','planet','rocket',
    'umbrella','boots','bunny','lighthouse','oven','bowl','cream','feather',
    'ship','pear','robot','scale','watch','octopus','bell','scope'
  ];
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const rect=(x,y,w,h,fill='#fff',stroke='#a3b1d2',r=6)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const line=(x1,y1,x2,y2,color='#526087',width=2)=>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
  const dot=(cx,cy,r,fill='#fff',stroke='#526087')=>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const txt=(x,y,t,size=15,color='#242044')=>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" stroke="none" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;
  const path=(d,fill='none',stroke='#526087',width=2)=>
    `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
  const pic=(x,y,name,size=30)=>{
    const i=labels.indexOf(name);
    if(i<0)throw new Error('등록되지 않은 단서 그림 '+name);
    const box=[i%4*100,Math.floor((i%16)/4)*100,100,100];
    return `<svg x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" style="overflow:hidden" viewBox="${box.join(' ')}"><image width="400" height="400" href="art/${i<16?'toys':'clue-kit'}.webp"/></svg>`;
  };
  const pen={rect,line,dot,txt,path,pic};
  window.clueFigure=q=>{
    const alt=esc(q.alt);
    return `<button type="button" class="clue-figure" aria-haspopup="dialog" aria-label="그림 확대 및 표시하기. ${alt}">
      <svg class="clue-plate" viewBox="0 0 360 148" role="img" aria-label="${alt}">${q.diagram(pen)}</svg>
      <span class="clue-label"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>크게 보기</span>
    </button>`;
  };
  // Keep annotations on the current question only. The puzzle dialog stays open beneath this one.
  const ink=new WeakMap();
  document.addEventListener('click',e=>{
    const origin=e.target.closest('.clue-figure');
    if(!origin)return;
    const source=origin.querySelector('.clue-plate');
    const strokes=ink.get(origin)||[];
    ink.set(origin,strokes);
    const viewer=document.createElement('dialog');
    viewer.className='clue-view';
    viewer.setAttribute('aria-labelledby','diagram-heading');
    viewer.innerHTML=`<header><h2 id="diagram-heading"></h2><button class="clue-done" autofocus>닫기</button></header>
      <div class="clue-tools">
        <button class="clue-scale" aria-pressed="false">두 배 확대</button>
        <button class="clue-draw" aria-pressed="false">펜</button>
        <button class="clue-undo">한 획 지우기</button>
        <button class="clue-clear">모두 지우기</button>
      </div>
      <div class="clue-scroll" tabindex="0" aria-label="단서 그림"></div>
      <p class="clue-info" role="status"></p>`;
    const get=s=>viewer.querySelector(s);
    get('h2').textContent=document.getElementById('panel-title').textContent;
    const pad=source.cloneNode(true),box=get('.clue-scroll');
    box.append(pad);
    const layer=document.createElementNS('http://www.w3.org/2000/svg','g');
    layer.setAttribute('aria-hidden',true);
    const cursor=document.createElementNS('http://www.w3.org/2000/svg','circle');
    cursor.setAttribute('r','4');
    cursor.setAttribute('stroke','#101036');
    cursor.setAttribute('fill','#fff');
    cursor.setAttribute('visibility','hidden');
    cursor.setAttribute('aria-hidden','true');
    pad.append(layer,cursor);
    const toggle=get('.clue-draw'),undo=get('.clue-undo'),clear=get('.clue-clear'),zoom=get('.clue-scale');
    let draw=false,magnified=false,pointer=null,px=180,py=74,tracing=false;
    function paint(){
      layer.innerHTML=strokes.map(points=>path('M'+points.join(' L')+' l0.05 0','none','#b10d48',2.4)).join('');
      undo.disabled=clear.disabled=!strokes.length;
    }
    function setMode(){
      tracing=false;
      cursor.setAttribute('visibility','hidden');
      toggle.setAttribute('aria-pressed',draw);
      zoom.setAttribute('aria-pressed',magnified);
      pad.classList.toggle('drawing',draw);
      pad.classList.toggle('double',magnified);
      get('.clue-info').textContent=draw?'손가락이나 마우스로 그려 봐. 키보드는 방향키로 이동하고 스페이스로 획을 시작하거나 끝내.':
        magnified?'옆으로 밀어서 살펴봐. 방향키로도 움직일 수 있어.':'펜으로 표시한 내용은 문제를 닫을 때까지 남아.';
    }
    zoom.onclick=()=>{magnified=!magnified;draw=false;setMode();box.focus()};
    toggle.onclick=()=>{draw=!draw;setMode();if(draw)box.focus()};
    undo.onclick=()=>{tracing=false;strokes.pop();paint()};
    clear.onclick=()=>{tracing=false;strokes.length=0;paint()};
    box.onkeydown=e=>{
      if(!draw||pointer!==null)return;
      const step=e.shiftKey?1:5;
      const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
      if(e.key!==' '&&!delta)return;
      e.preventDefault();
      if(delta){
        px=Math.max(3,Math.min(357,px+delta[0]));
        py=Math.max(3,Math.min(145,py+delta[1]));
        if(tracing)strokes.at(-1).push(px+' '+py);
      }else if(!e.repeat){
        tracing=!tracing;
        if(tracing)strokes.push([px+' '+py]);
        get('.clue-info').textContent=tracing?'그리고 있어. 스페이스를 누르면 멈춰.':'펜을 뗐어. 방향키로 옮겨 봐.';
      }
      cursor.setAttribute('cx',px);cursor.setAttribute('cy',py);
      cursor.setAttribute('fill',tracing?'#fc6582':'#fff');
      cursor.setAttribute('visibility','visible');
      cursor.scrollIntoView({block:'nearest',inline:'nearest'});
      paint();
    };
    const point=e=>{
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(pad.getScreenCTM().inverse());
      return x.toFixed(1)+' '+y.toFixed(1);
    };
    pad.onpointerdown=e=>{
      if(!draw||pointer!==null||e.button!==0)return;
      e.preventDefault();
      tracing=false;cursor.setAttribute('visibility','hidden');
      pad.setPointerCapture(e.pointerId);pointer=e.pointerId;
      strokes.push([point(e)]);paint();
    };
    pad.onpointermove=e=>{
      if(pointer!==e.pointerId||!strokes.length)return;
      const stroke=strokes.at(-1),p=point(e);
      if(stroke.at(-1)!==p)stroke.push(p);
      layer.lastElementChild.setAttribute('d','M'+stroke.join(' L')+' l0.05 0');
    };
    pad.onlostpointercapture=()=>{pointer=null};
    get('.clue-done').onclick=()=>viewer.close();
    viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
    viewer.onclose=()=>{viewer.remove();origin.focus({preventScroll:true})};
    document.body.append(viewer);
    setMode();paint();viewer.showModal();
  });
})();
