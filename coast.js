(() => {
  'use strict';
  const clues=['7','2','4'];
  const check=label=>`<button class="tile accept coast-ok">${label}</button>`;
  const undo=icon=>`<button class="undo">${icon('undo')} 하나 지우기</button>`;
  // An eye and an asymmetric tail carry the direction independently of colour.
  const fish=(right,orange)=>`<svg class="reef-fish" viewBox="0 0 72 52" aria-hidden="true">
    <g transform="${right?'':'translate(72,0) scale(-1,1)'}" fill="${orange?'#ff9e27':'#1faddb'}" stroke="${orange?'#9d4722':'#135e96'}" stroke-width="2">
      <path d="M27 18Q25 3 39 5L49 15M25 34Q25 49 39 47L49 37M24 26Q3 3 5 15L8 26L5 37Q3 49 24 26Z"/>
      <path d="M16 26C27 2 59 5 67 26C59 47 27 50 16 26Z"/>
      <path d="M41 13Q28 24 40 39" fill="none" stroke="#fff4cd" stroke-width="6"/>
      <circle cx="52" cy="23" r="8" fill="#fff"/><circle cx="54" cy="23" r="4" fill="#122b43" stroke="none"/>
      <path d="M57 32Q60 35 63 31" fill="none"/>
    </g></svg>`;

  function selectMany(ctx,labels,correct,style,action,wrong){
    const {board,miss,say,win}=ctx;
    board.innerHTML=`<div class="reef-list ${style}">${labels.map(([name,content],i)=>
      `<button class="tile" aria-pressed="false" data-mark="${i}" aria-label="${name}">${content}</button>`).join('')}</div>${check(action)}`;
    const buttons=[...board.querySelectorAll('[data-mark]')];
    buttons.forEach(b=>b.onclick=()=>{
      b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
      say('');
    });
    board.querySelector('.coast-ok').onclick=()=>{
      const picks=buttons.filter(b=>b.getAttribute('aria-pressed')==='true');
      if(picks.some(b=>!correct.includes(Number(b.dataset.mark)))) return miss(wrong);
      if(picks.length<correct.length) return miss('아직 더 있어. 빠진 게 있는지 살펴봐!');
      win();
    };
  }
  const scan={
    title:'눈을 맞춘 물고기',
    prompt:'서로 얼굴을 마주 본 짝을 모두 골라 줘.',
    hint:'눈이 있는 쪽이 얼굴이야. 두 꼬리가 바깥쪽에 있는 짝을 찾아봐.',
    why:'두 물고기의 눈은 안쪽에, 꼬리는 바깥쪽에 있는 세 쌍이야. 수달이 그물 아래에 달린 돌을 가리키네!',
    start(ctx){
      const pairs=['RL','LL','LR','RR','LR','RL','LL','RL','RR'];
      const labels=pairs.map((pair,i)=>[
        (i+1)+'번, '+[...pair].map(p=>p==='R'?'오른쪽 보는 물고기':'왼쪽 보는 물고기').join(', '),
        [...pair].map((p,k)=>fish(p==='R',(i+k)%2)).join('')
      ]);
      selectMany(ctx,labels,pairs.flatMap((p,i)=>p==='RL'?[i]:[]),'reef-pairs','짝 확인하기','둘 다 안쪽을 보고 있는지 눈과 꼬리를 살펴봐.');
    }
  };
  const weights={
    title:'떨어진 그물추',
    prompt:'그물이 물에 가라앉게 매다는 돌을 그물추라고 해. 지금 그물에 남은 추는 모두 몇 개일까?',
    hint:'처음에는 4개씩 세 묶음이었어. 처음 개수에서 떨어진 5개를 빼 봐.',
    why:'처음에는 4 + 4 + 4 = 12개였어. 5개가 떨어졌으니 12 − 5 = 7개가 남아. 돌문의 첫 숫자는 7이야!',
    start({board,win,miss}){
      board.innerHTML=`<div class="reef-note">처음엔 그물 3장에 추를 4개씩 달았어.
        <div class="reef-nets" aria-hidden="true">${Array.from({length:3},()=>`<span><i></i><i></i><i></i><i></i></span>`).join('')}</div>
        파도에 그물추 5개가 떨어졌어.</div>
        <div class="answers">${[12,9,7,17].map(n=>`<button class="tile" data-stone="${n}">${n}개</button>`).join('')}</div>`;
      board.querySelectorAll('[data-stone]').forEach(b=>b.onclick=()=>{
        if(b.dataset.stone===clues[0])return win();
        miss(b.dataset.stone==='12'?'처음에 달았던 수야. 떨어진 만큼 빼 봐.':'그물 한 장마다 추를 몇 개씩 달았을까?');
      });
    }
  };
  const beads={
    title:'매듭이 풀린 목걸이',
    prompt:'왼쪽부터 모양을 기억해. 그림을 가리고 맨 오른쪽부터 거꾸로 꿰어 줘.',
    hint:'가장 오른쪽 그림부터 하나씩 왼쪽으로 읽어 봐. 같은 모양을 여러 번 눌러도 돼.',
    why:'왼쪽부터 조개, 별, 보석, 조개였어. 반대쪽 끝에서 꿰면 조개, 보석, 별, 조개 순서야.',
    start({board,toy,icon,miss,say,win}){
      const types=['shell','star','gem'], line=[0,1,2,0];
      const strand=row=>`<div class="reef-strand">${line.map((_,i)=>`<span>${row[i]==null?'·':toy(types[row[i]])}</span>`).join('')}</div>`;
      function study(){
        say('');
        board.innerHTML=`${strand(line)}<button class="tile accept" id="hide-beads">가리고 꿰기 ${icon('right')}</button>`;
        board.querySelector('#hide-beads').onclick=thread;
      }
      function thread(){
        const row=[];
        say('오른쪽 끝에 있던 것부터 눌러 봐.');
        board.innerHTML=`<div class="threaded" aria-live="polite"></div><div class="reef-beads">
          ${types.map((s,i)=>`<button class="tile" data-bead="${i}">${toy(s)}</button>`).join('')}</div>
          <div class="reef-tools">${undo(icon)}<button class="undo" id="restudy">다시 보기</button></div>${check('목걸이 묶기')}`;
        const beads=[...board.querySelectorAll('[data-bead]')];
        const show=()=>{
          board.querySelector('.threaded').innerHTML=strand(row);
          board.querySelector('.undo').disabled=!row.length;
          beads.forEach(b=>b.disabled=row.length===line.length);
          board.querySelector('.coast-ok').disabled=row.length!==line.length;
        };
        beads.forEach((b,i)=>b.onclick=()=>{row.push(i);show();say('')});
        board.querySelector('.undo').onclick=()=>{row.pop();show();say('')};
        board.querySelector('#restudy').onclick=study;
        board.querySelector('.coast-ok').onclick=()=>{
          if(row.every((v,i)=>v===line[line.length-1-i]))return win();
          miss('순서가 달라. 다시 보기를 눌러 오른쪽부터 읽어 봐!');
        };
        show();
        beads[0].focus({preventScroll:true});
      }
      study();
    }
  };
  const words={
    title:'조개가 들려준 말',
    prompt:'“배를 타고 섬에 갔어.” 여기서 ‘배’와 뜻이 같은 문장을 모두 찾아 줘.',
    hint:'사람을 태우고 물 위로 다니는 것을 말해. ‘배’를 ‘나룻배’로 바꿔 읽어 봐.',
    why:'노를 젓고 물가에 묶어 두는 배는 사람이 타는 배야. 과일, 몸의 한 부분, 두 배를 뜻할 때도 소리는 같지. 같은 뜻인 문장은 2개야!',
    start(ctx){
      const lines=['잘 익은 배를 한 입 베어 물었어.','배에 올라 노를 저었어.','아침을 굶어서 배가 고파.','배를 물가의 바위에 묶었어.','조개 수가 어제의 두 배야.'];
      selectMany(ctx,lines.map(line=>[line,line]),[1,3],'reef-lines','뜻 확인하기','선택한 문장에 과일이나 몸, 양을 뜻하는 ‘배’가 섞여 있어.');
    }
  };

  const directions=['위','오른','아래','왼'];
  const shard=turn=>`<svg class="reef-stamp" viewBox="0 0 60 60" aria-hidden="true">
    <g transform="rotate(${turn*90},30,30)">
      <circle cx="30" cy="10" r="4" fill="currentColor" stroke="none"/>
      <path d="M10 35L30 20L50 35M10 48L30 33L50 48" stroke-width="5"/>
    </g></svg>`;
  const pottery={
    title:'빙글빙글 빗살무늬',
    prompt:'아래 조각을 누르면 돌아가. 토기의 윗줄과 똑같이 맞춰 줘.',
    hint:'점은 빗살 끝에 있어. 위아래 짝의 점이 같은 쪽에 오게 돌려 봐.',
    why:'왼쪽부터 점이 위, 오른쪽, 아래, 왼쪽을 향해. 네 조각이 맞물리자 안쪽에서 줄무늬 조각들이 나왔어!',
    start({board,win,miss,say}){
      const target=[0,1,2,3], face=[3,3,1,0];
      board.innerHTML=`<div class="reef-stamps">
        ${target.map(t=>`<span role="img" aria-label="보기, 점이 ${directions[t]}쪽">${shard(t)}</span>`).join('')}
        ${face.map((_,i)=>`<button class="tile" data-shard="${i}"></button>`).join('')}
        </div>${check('무늬 맞추기')}`;
      board.querySelectorAll('[data-shard]').forEach((b,i)=>{
        function show(){
          b.setAttribute('aria-label',(i+1)+'번 조각, 점이 '+directions[face[i]]+'쪽. 오른쪽으로 돌리기');
          b.innerHTML=shard(face[i]);
        }
        show();
        b.onclick=()=>{face[i]=(face[i]+1)%4;show();say('')};
      });
      board.querySelector('.coast-ok').onclick=()=>{
        const index=face.findIndex((n,i)=>n!==target[i]);
        if(index<0)return win();
        miss('왼쪽에서 '+(index+1)+'번째 조각의 점을 살펴봐.');
      };
    }
  };
  const fragments={
    title:'토기 조각의 자리',
    prompt:'줄 수가 다른 조각 네 개를 맨 왼쪽부터 차례로 눌러 줘.',
    hint:'2줄과 1줄은 붙여서 한 덩어리로 생각해 봐. 3줄이 그보다 왼쪽이라면 4줄은 어디에 들어갈까?',
    why:'2줄과 1줄을 붙이고 3줄을 그 왼쪽에 두면 3, 2, 1이야. 양 끝을 피하고 둘을 떼지 않으려면 3과 2 사이에 4가 와. 두 번째 조각의 줄 수 4가 마지막 단서야!',
    start({board,icon,miss,say,win}){
      const line=[];
      board.innerHTML=`<div class="reef-note reef-rules">2줄은 1줄 바로 왼쪽에 있어.<br>3줄은 2줄보다 왼쪽에 있어.<br>4줄은 양 끝에 놓을 수 없어.</div>
        <output class="reef-order"></output>
        <div class="reef-strip">${[1,2,3,4].map(n=>`<button class="tile" data-piece="${n}"><span aria-hidden="true">${'<i></i>'.repeat(n)}</span>${n}줄</button>`).join('')}</div>
        <div>${undo(icon)}</div>${check('토기 완성하기')}`;
      const buttons=[...board.querySelectorAll('[data-piece]')];
      function show(){
        board.querySelector('.reef-order').textContent=buttons.map((_,i)=>line[i]||'＿').join(' → ');
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',line.includes(i+1)));
        board.querySelector('.undo').disabled=!line.length;
        board.querySelector('.coast-ok').disabled=line.length!==4;
        say('');
      }
      buttons.forEach((b,i)=>b.onclick=()=>{
        const pos=line.indexOf(i+1);
        if(pos<0)line.push(i+1);else line.splice(pos,1);
        show();
      });
      board.querySelector('.undo').onclick=()=>{line.pop();show()};
      board.querySelector('.coast-ok').onclick=()=>{
        if(line.indexOf(1)!==line.indexOf(2)+1)return miss('2줄 바로 다음에 1줄이 오게 붙여 봐.');
        if(line.indexOf(3)>line.indexOf(2))return miss('3줄은 2줄보다 먼저 놓아야 해.');
        if(line[0]===4 || line[3]===4)return miss('4줄은 양 끝에 놓을 수 없어.');
        win();
      };
      show();
    }
  };
  const door={
    title:'해님 돌문의 여덟 돌',
    prompt:'빛나는 돌의 다음 돌부터 세어 봐. 화살표 쪽으로 단서만큼 가서 도착한 돌을 눌러 줘.',
    hint:'시계 방향은 8 다음이 1, 1 다음이 2야. 반대 방향은 2 다음이 1, 1 다음이 8이야. 출발한 돌은 세지 마.',
    why:'8에서 시계 방향으로 7칸 가면 7, 반대로 2칸 가면 5야. 거기서 시계 방향으로 6, 7, 8, 1을 밟으면 돌문이 열려!',
    start({board,say,miss,win}){
      const devices=['그물','조개','토기'],signs=[1,-1,1];
      let step=0,position=0;
      board.innerHTML=`<div class="reef-clues">${devices.map((d,i)=>`<span>${d} ${clues[i]}</span>`).join('')}</div>
        <div class="reef-wheel" role="group" aria-label="시계 방향으로 1부터 8까지 이어진 돌">
          <div class="reef-target" role="status"></div>
          ${Array.from({length:8},(_,i)=>{
            const angle=i*Math.PI/4;
            return `<button class="tile" data-sun="${i||8}" style="left:${50+39*Math.sin(angle)}%;top:${50-39*Math.cos(angle)}%">${i||8}</button>`;
          }).join('')}
        </div>`;
      const stones=board.querySelectorAll('[data-sun]');
      function show(){
        stones.forEach((b,i)=>b.setAttribute('aria-current',i===position?'step':'false'));
        board.querySelectorAll('.reef-clues span').forEach((s,i)=>{
          s.className=i===step?'active':i<step?'passed':'';
        });
        const dir=signs[step]===1?'시계 방향':'시계 반대 방향';
        board.querySelector('.reef-target').innerHTML=`<svg viewBox="0 0 44 38" aria-hidden="true" style="scale:${signs[step]} 1">
          <path d="M10 31A16 16 0 1 1 37 21M29 16L37 23L42 13" stroke-width="4"/></svg>${step===1?'반대 방향':dir}<b>${clues[step]}칸</b>`;
        say((position||8)+'에서 '+dir+'으로 '+clues[step]+'칸!');
      }
      stones.forEach((b,i)=>b.onclick=()=>{
        const next=(position+signs[step]*Number(clues[step])+8)%8;
        if(i!==next){
          const first=(position+signs[step]+8)%8||8;
          return miss((first)+'부터 '+clues[step]+'칸을 다시 세어 봐.');
        }
        position=i;
        if(++step===3)return win();
        show();
      });
      show();
    }
  };
  window.quests.push({
    art:'shell', clues, spots:[[scan,weights],[beads,words],[pottery,fragments]],door,
    outro:'돌문이 열렸어! 수달과 함께 높은 길로 마을에 돌아왔어. 수달이 황금 열쇠를 건네줬어!'
  });
})();
