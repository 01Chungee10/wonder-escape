(() => {
  'use strict';
  // Keep each attempt on screen until the detective deliberately checks it.
  window.moonBoard=({panel,modal,toy,icon,pop},q,{chapter,clues='',done,back})=>{
    const get=s=>panel.querySelector(s);
    const memory=q.kind==='memory', grid=q.kind==='grid', set=q.kind==='set';
    const number=q.kind==='number', safe=q.kind==='safe';
    const picked=[];
    const chip=(name,label)=>`<button class="m-chip" id="m-${name}">${label}</button>`;
    modal(q.title,`<section class="m-board">
      <div class="m-evidence">
        <p class="m-prompt">${q.prompt}</p>${window.kidFigure(q)}${clues}
        <p class="m-story">${q.story}</p>
        <div class="m-support">${chip('hint',icon('bulb')+' 힌트 1')}${chip('hint2',icon('bulb')+' 힌트 2')}${chip('memo','메모')}</div>
        <p hidden class="m-advice" id="m-advice"></p>
        <textarea id="m-notes" hidden rows="2" maxlength="600" aria-label="풀이 메모" placeholder="문제를 닫으면 지워지는 메모"></textarea>
      </div>
      <div class="m-solve">
        <div class="m-input"></div>
        <p class="m-tip" role="status"></p>
        <div class="m-actions">${chip('erase',icon('undo')+(grid?' 지우기':' 하나 지우기'))}
          <button id="m-check" class="m-primary">${icon('check')} 확인</button>
        </div>
      </div>
    </section>`,back,`<div class="m-kicker">${chapter}</div>`);
    const advice=get('#m-advice'),notes=get('#m-notes'),tip=get('.m-tip');
    const hints=[get('#m-hint'),get('#m-hint2')];
    hints.forEach((button,i)=>{
      button.setAttribute('aria-expanded',false);
      button.setAttribute('aria-controls','m-advice');
      button.onclick=()=>{
        const hide=button.getAttribute('aria-expanded')==='true';
        hints.forEach(b=>b.setAttribute('aria-expanded',b===button&&!hide));
        advice.hidden=hide;
        advice.textContent=i?q.hint2:q.hint;
        if(!hide)advice.scrollIntoView({block:'nearest'});
      };
    });
    get('#m-memo').setAttribute('aria-expanded',false);
    get('#m-memo').onclick=e=>{
      notes.hidden=!notes.hidden;
      e.currentTarget.setAttribute('aria-expanded',!notes.hidden);
      if(!notes.hidden)notes.focus();
    };
    const input=get('.m-input'),erase=get('#m-erase'),check=get('#m-check');
    function say(message='',miss=false){
      tip.textContent=message;tip.classList.toggle('m-wrong',miss);
      if(miss)pop('wrong');
    }
    function submit(){
      let answer;
      if(number){
        answer=get('#m-digits').value.trim();
        if(!/^\d+$/.test(answer))return say('숫자를 입력해 봐.',true);
        if(q.answer.length===3 && answer.length!==3)return say('암호는 세 자리야.',true);
      }else if(safe){
        answer=slots.join('');
        if(answer.length<9)return say('빈칸을 모두 채워 봐.',true);
        if(answer!==q.answer){
          const bad=unbalanced();
          return say('불이 켜진 '+bad+'의 합을 확인해 봐.',true);
        }
      }else if(grid){
        answer=Array.from(q.pattern,(_,i)=>picked.includes(i)?'1':'0').join('');
      }else{
        if(!set&&picked.length!==q.answer.length)return say('빈자리가 남았어. 순서대로 다 채워 봐.',true);
        answer=(set?[...picked].sort((a,b)=>a-b):picked).join('');
      }
      if(answer!==q.answer){
        const msg=grid?'한 줄씩 다시 살펴봐.':set?'조건에 맞는 것만 빠짐없이 골랐을까?':number?'계산 순서와 빠진 조건을 확인해 봐.':'순서가 조금 달라. 힌트도 열어 봐!';
        say(msg,true);
        if(number)get('#m-digits').select();
        return;
      }
      done();
    }
    check.onclick=submit;
    const numberRow=values=>values.map(n=>`<button data-digit="${n}">${n}</button>`).join('');
    const slots=safe?[q.pieces[0],'',q.pieces[2],'','',q.pieces[1],'','','']:[];
    function unbalanced(){
      const rows=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]];
      const i=rows.findIndex(ids=>ids.reduce((s,n)=>s+Number(slots[n]),0)!==15);
      rows[i].forEach(n=>get(`[data-slot="${n}"]`).classList.add('m-error'));
      return i<3?'가로줄':'세로줄';
    }
    function safeGrid(){
      let active=slots.indexOf('');
      const fixed=[0,2,5];
      input.innerHTML=`<div class="m-magic">${slots.map((s,i)=>`<button data-slot="${i}" ${s?'disabled':''}></button>`).join('')}</div>
        <div class="m-numbers">${numberRow([1,3,5,6,8,9])}</div>`;
      const cells=[...input.querySelectorAll('[data-slot]')];
      const numbers=[...input.querySelectorAll('[data-digit]')];
      const render=()=>{
        cells.forEach((cell,i)=>{
          cell.textContent=slots[i]||'·';
          cell.setAttribute('aria-pressed',i===active);
          cell.setAttribute('aria-label',`${1+Math.floor(i/3)}행 ${i%3+1}열, ${slots[i]||'빈칸'}${cell.disabled?', 달빛 조각':''}`);
          cell.classList.remove('m-error');
        });
        numbers.forEach(b=>b.disabled=slots.includes(b.dataset.digit)||active<0);
        erase.disabled=!picked.length;
        say(active<0?'모든 줄의 합이 15인지 확인해 봐!':'빈칸을 고르고 숫자를 놓아 줘.');
      };
      cells.forEach((cell,i)=>cell.onclick=()=>{
        active=i;
        if(slots[i]&&!fixed.includes(i)){
          slots[i]='';picked.splice(picked.indexOf(i),1);
        }
        render();
      });
      numbers.forEach(b=>b.onclick=()=>{
        if(active<0)return;
        slots[active]=b.dataset.digit;picked.push(active);
        active=slots.indexOf('');render();
      });
      erase.onclick=()=>{if(picked.length){active=picked.pop();slots[active]='';render()}};
      render();
    }
    if(safe)return safeGrid();
    if(number){
      input.innerHTML=`<input id="m-digits" type="text" maxlength="${q.answer.length===3?3:4}" aria-label="숫자 정답" inputmode="numeric" autocomplete="off" placeholder="${q.answer.length===3?'세 자리 암호':'숫자 정답'}">
        <div class="m-numbers">${numberRow([1,2,3,4,5,6,7,8,9,0])}</div>`;
      const field=get('#m-digits');
      const change=()=>{erase.disabled=!field.value;say()};
      field.oninput=()=>{field.value=field.value.replace(/\D/g,'');change()};
      field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submit()};
      input.querySelectorAll('[data-digit]').forEach(b=>b.onclick=()=>{
        const sel=field.selectionStart!==field.selectionEnd;
        if(sel)field.setRangeText(b.dataset.digit,field.selectionStart,field.selectionEnd,'end');
        else if(field.value.length<field.maxLength)field.value+=b.dataset.digit;
        change();
      });
      erase.onclick=()=>{field.value=field.value.slice(0,-1);change()};
      change();
      return;
    }
    if(grid){
      const cellName=i=>`${Math.floor(i/q.size)+1}행 ${i%q.size+1}열`;
      input.innerHTML=`<div class="m-grids" style="--cells:${q.size}"><div>보기<div class="m-reference">
        ${Array.from(q.pattern,(x,i)=>`<span role="img" aria-label="${cellName(i)} ${x==='1'?'켜짐':'꺼짐'}" class="${x==='1'?'lit':''}">${x==='1'?toy('star'):''}</span>`).join('')}</div></div>
        <div>내 답<div class="m-matrix">${Array.from(q.pattern,(_,i)=>`<button aria-label="${cellName(i)}" aria-pressed="false" data-cell="${i}"></button>`).join('')}</div></div></div>`;
      const cells=[...input.querySelectorAll('[data-cell]')];
      function show(){
        cells.forEach((b,i)=>{
          b.setAttribute('aria-pressed',picked.includes(i));
          b.innerHTML=picked.includes(i)?toy('star'):'';
        });
        say('내 답에서 켠 칸은 '+picked.length+'개야.');
        erase.disabled=!picked.length;
      }
      cells.forEach((b,i)=>b.onclick=()=>{
        if(picked.includes(i))picked.splice(picked.indexOf(i),1);else picked.push(i);
        show();
      });
      erase.onclick=()=>{picked.length=0;show()};
      return show();
    }
    const line=items=>`<div class="m-chain" aria-live="polite">${items.map(v=>`<span>${v}</span>`).join('')}</div>`;
    function study(){
      picked.length=0;
      get('.m-actions').hidden=true;
      input.innerHTML=`<p>처음 그림을 기억해 봐.</p>${line(q.memory.map(toy))}
        <button class="m-primary" id="m-hide">가리고 풀기 ${icon('right')}</button>`;
      say('준비됐을 때 눌러 줘. 다시 봐도 돼.');
      get('#m-hide').onclick=draw;
    }
    function draw(){
      get('.m-actions').hidden=false;
      input.innerHTML=`<div class="m-recap"></div><div class="m-options ${memory?'m-symbols':''}">
        ${q.labels.map((v,i)=>`<button data-pick="${i}" ${memory?'':'aria-pressed="false"'}>${memory?toy(v):v}<b></b></button>`).join('')}</div>
        ${memory?chip('restudy','그림 다시 보기'):''}`;
      const options=[...input.querySelectorAll('[data-pick]')];
      function show(){
        if(set)get('.m-recap').textContent='맞는 것을 모두 골라 줘.';
        else if(memory)get('.m-recap').innerHTML=line(Array.from(q.answer,(_,i)=>i<picked.length?toy(q.labels[picked[i]]):'·'));
        else get('.m-recap').textContent=picked.length?picked.map(i=>q.labels[i]).join(' → '):'먼저 올 것부터 차례로 눌러 줘.';
        options.forEach((b,i)=>{
          if(memory){b.disabled=picked.length===q.answer.length;return}
          const at=picked.indexOf(i);
          b.setAttribute('aria-pressed',at!==-1);
          b.querySelector('b').textContent=at===-1?'':set?'✓':at+1;
        });
        erase.disabled=!picked.length;
        say();
      }
      options.forEach((b,i)=>b.onclick=()=>{
        const at=picked.indexOf(i);
        if(!memory&&at!==-1)picked.splice(at,1);
        else picked.push(i);
        show();
      });
      erase.onclick=()=>{picked.pop();show()};
      if(memory){
        get('#m-restudy').onclick=study;
        options[0].focus({preventScroll:true});
      }
      show();
    }
    if(memory)study();else draw();
  };
})();
