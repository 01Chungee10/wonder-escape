(() => {
  'use strict';
  window.parentQuests = [window.adultForest, window.adultCandy, window.adultPirate, window.adultSpace, window.adultCoast];
  // Scratch work belongs to this tab only. Never put typed text into HTML.
  const notes = new WeakMap();

  window.startChallenge = function(q, {board, toy, icon, say, miss, win, signal}, clues) {
    const find = sel => board.querySelector(sel);
    const isGrid = q.kind === 'grid';
    const isSequence = q.kind === 'order';
    const isNumber = q.kind === 'number';
    const modeLabel = {number:'숫자 입력', set:'여러 개 선택', order:'순서 맞추기', grid:'칸 선택'}[q.kind];
    const answer = [];
    board.innerHTML = `
      <section class="reason">
        <p class="challenge-prompt"></p>
        ${window.clueFigure(q)}
        <div class="evidence">
          ${clues.length?`<div class="clue-strip" aria-label="모은 단서">${clues.map((c,i)=>`<span>${toy('star')}${c}</span>`).join('')}</div>`:''}
          <p class="story"></p>
        </div>
        <div class="aids">
          <button id="hint" class="help-btn" aria-expanded="false" aria-controls="help-text">${icon('bulb')}힌트 1</button>
          <button id="hint2" class="help-btn" aria-expanded="false" aria-controls="help-text">${icon('bulb')}힌트 2</button>
          <button id="memo" class="help-btn" aria-expanded="false" aria-controls="scratch">메모</button>
        </div>
        <p id="help-text" class="hint" hidden></p>
        <textarea hidden rows="3" id="scratch" aria-label="이 문제의 메모" placeholder="이 탭에서만 남는 풀이 메모" spellcheck="false" maxlength="3000"></textarea>
      </section>
      <section class="solve">
        <div class="method">${modeLabel}</div>
        <div class="interface"></div>
        <p class="feedback" role="status"></p>
        <div class="solve-actions">
          <button class="clear-entry" id="again">${icon('undo')} 초기화</button>
          <button class="check-entry" id="submit">${icon('check')} 정답 확인</button>
        </div>
      </section>`;
    find('.challenge-prompt').textContent = q.prompt;
    find('.story').textContent = q.story;
    q.illustrate?.(find('.evidence'),clues);
    const hint = find('.hint');
    const hints = [find('#hint'), find('#hint2')];
    hints.forEach((b,i) => b.onclick = () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      hints.forEach(btn=>btn.setAttribute('aria-expanded',btn===b && open));
      hint.hidden = !open;
      hint.textContent = i ? q.hint2 : q.hint;
      if(open) hint.scrollIntoView({block:'nearest'});
    });
    const memo = find('#scratch');
    memo.value = notes.get(q) || '';
    memo.oninput = () => notes.set(q,memo.value);
    find('#memo').onclick = e => {
      memo.hidden = !memo.hidden;
      e.currentTarget.setAttribute('aria-expanded',!memo.hidden);
      if(!memo.hidden) memo.focus();
    };
    const ui = find('.interface');
    const show = () => {
      const pressed = [...board.querySelectorAll('[data-item]')];
      pressed.forEach((el,i) => {
        const index = answer.indexOf(i);
        el.setAttribute('aria-pressed', index >= 0);
        if(isGrid && q.drawCell) q.drawCell(el,i,answer);
        else if(isGrid) el.innerHTML = index<0?'':toy('star');
        else {
          const position = el.querySelector('.rank');
          position.textContent = index<0?'':isSequence?String(index+1):'✓';
        }
      });
      if(q.describeSelection) find('.method').textContent=q.describeSelection(answer.length);
      if(!isGrid && !isNumber) {
        const recap = find('.recap');
        recap.textContent = answer.length ? answer.map(i=>q.labels[i]).join(isSequence?' → ':' · ')
          : isSequence?'누른 순서대로 놓입니다':'해당하는 항목을 모두 선택하세요';
      }
      say('');
    };
    function choose(i) {
      const position = answer.indexOf(i);
      if(position >= 0) answer.splice(position,1);
      else answer.push(i);
      show();
    }
    function submit(){
      let attempt;
      if(isNumber) {
        attempt = find('#digits').value.trim();
        if(!/^[0-9]{1,8}$/.test(attempt)) return miss('숫자만 입력하세요.');
        attempt = attempt.replace(/^0+(?=\d)/,'');
      } else if(isGrid) {
        attempt = Array.from({length:q.size*q.size},(_,i)=>answer.includes(i)?1:0).join('');
      } else {
        if(isSequence && answer.length!==q.labels.length) return miss('모든 항목을 한 번씩 놓아 주세요.');
        attempt = (isSequence?answer:[...answer].sort((a,b)=>a-b)).join('');
      }
      if(attempt!==q.answer) return miss('조건을 다시 확인해 보세요.');
      notes.delete(q);
      win();
    }
    function clear(){
      answer.length=0;
      if(isNumber) find('#digits').value='';
      show();
    }
    function draw() {
      if(isNumber) {
        ui.innerHTML = `<input id="digits" type="text" maxlength="8" inputmode="numeric" autocomplete="off" placeholder="정답" aria-label="숫자 정답">
          <div class="keypad">${'123456789'.split('').map(n=>`<button data-digit="${n}" class="tile">${n}</button>`).join('')}
            <button data-digit="0" class="tile">0</button><button id="erase" class="tile" aria-label="한 자리 지우기">${icon('left')} 지우기</button>
          </div>`;
        const input=find('#digits');
        input.oninput=()=>say('');
        input.onkeydown=e=>{if(e.key==='Enter' && !e.isComposing) submit()};
        ui.querySelectorAll('[data-digit]').forEach(b=>b.onclick=()=>{
          if(input.value.length<input.maxLength) input.value+=b.dataset.digit;
          say('');
        });
        find('#erase').onclick=()=>{input.value=input.value.slice(0,-1);say('')};
      } else if(isGrid) {
        const n=q.size, labels=Array.from({length:n},(_,i)=>i+1);
        ui.innerHTML=`<div class="puzzle-grid" style="--size:${n}" role="group" aria-label="${n}행 ${n}열">
          <span></span>${labels.map(x=>`<span>${x}</span>`).join('')}
          ${labels.map(r=>`<span>${r}</span>${labels.map(c=>`<button data-item="${(r-1)*n+c-1}" aria-label="${r}행 ${c}열"></button>`).join('')}`).join('')}
        </div>`;
      } else {
        ui.innerHTML=`<output class="recap"></output><div class="choices">
          ${q.labels.map((label,i)=>`<button class="tile${label.length>5?' long-option':''}" data-item="${i}"><span class="rank"></span>${label}</button>`).join('')}
        </div>${q.memory?'<button class="review">원래 줄 다시 보기</button>':''}`;
        if(q.memory) find('.review').onclick=memorize;
      }
      ui.querySelectorAll('[data-item]').forEach((b,i)=>b.onclick=()=>choose(i));
      find('#submit').disabled=false;
      find('#again').disabled=false;
      clear();
    }
    function memorize(){
      find('#submit').disabled=true;
      find('#again').disabled=true;
      say('');
      ui.innerHTML=`<p class="study">왼쪽부터 순서를 기억하세요.</p><div class="memory-line">${q.memory.map(toy).join('')}</div>
        <button class="tile ready-to-solve">그림을 가리고 풀기 ${icon('right')}</button>`;
      find('.ready-to-solve').onclick=()=>{draw();find('[data-item]').focus({preventScroll:true})};
    }
    find('#submit').onclick=submit;
    find('#again').onclick=clear;
    if(q.memory) memorize(); else draw();
  };
})();
