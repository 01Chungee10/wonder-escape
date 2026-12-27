(() => {
  'use strict';

  const names = {
    mushroom: '버섯', acorn: '도토리', carrot: '당근', flower: '꽃',
    berry: '딸기', candy: '사탕', cookie: '쿠키', cake: '컵케이크'
  };

  function findPairs({board, toy, icon, win, miss, say}) {
    const target = ['mushroom', 'acorn'];
    const pairs = [
      ['mushroom', 'flower'], target, ['acorn', 'mushroom'],
      ['acorn', 'carrot'], ['mushroom', 'mushroom'], target,
      target, ['carrot', 'acorn'], ['flower', 'mushroom'],
      ['acorn', 'mushroom'], target, ['mushroom', 'carrot']
    ];
    // Vary the locations on replay so the player checks the actual pictures.
    for(let i=pairs.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [pairs[i],pairs[j]]=[pairs[j],pairs[i]];
    }
    const total = pairs.filter(pair => pair === target).length;
    const start=performance.now();
    let found = 0;
    board.innerHTML = `
      <div class="cog-sample">찾을 짝 <span>${target.map(k => toy(k)).join('')}</span>
        <span class="cog-count">0 / ${total}</span>
      </div>
      <div class="cog-grove">${pairs.map(pair => `
        <button type="button" class="tile cog-pair" aria-label="${pair.map(k => names[k]).join(', ')}">
          ${pair.map(k => toy(k)).join('')}
        </button>`).join('')}
      </div>`;
    const count = board.querySelector('.cog-count');
    board.querySelectorAll('.cog-pair').forEach((button, index) => {
      button.onclick = () => {
        if (button.disabled) return;
        const pair = pairs[index];
        if (pair !== target) {
          return miss(pair[0] === target[1] && pair[1] === target[0]
            ? '둘이 자리를 바꿨네! 버섯이 왼쪽이야.'
            : '버섯과 도토리가 나란히 있는지 살펴봐.');
        }
        button.disabled = true;
        button.setAttribute('aria-label', '찾은 짝');
        button.innerHTML = icon('check');
        found++;
        if (found === total) return win(Math.max(1,Math.round((performance.now()-start)/1000)));
        count.textContent = `${found} / ${total}`;
        say(`맞았어! 이제 ${total - found}쌍 남았어.`);
      };
    });
  }

  function remember({board, toy, icon, win, miss, say}) {
    const sequence = ['berry', 'cookie', 'candy', 'cake'];
    const choices = ['candy', 'berry', 'cake', 'cookie'];
    const entered = [];
    function showSequence() {
      entered.length = 0;
      board.innerHTML = `
        <div class="cog-memory">
          <div class="cog-caption">왼쪽부터 차례로 기억해 봐.</div>
          <div class="cog-preview">${sequence.map(k => `<span>${toy(k)}</span>`).join(icon('right'))}</div>
          <button class="tile cog-action cog-ready" type="button">다 외웠어! ${icon('right')}</button>
        </div>`;
      board.querySelector('.cog-ready').onclick = hideSequence;
    }
    function hideSequence() {
      board.innerHTML = `
        <div class="cog-memory">
          <div class="cog-caption">맨 끝에 있던 간식부터 눌러 봐.</div>
          <div class="cog-slots">${sequence.map((_, i) => `<span>${i+1}</span>`).join('')}</div>
          <div class="cog-sweets">${choices.map(k => `
            <button type="button" class="tile" data-sweet="${k}" aria-label="${names[k]}">${toy(k)}</button>`).join('')}
          </div>
          <button class="tile cog-review" type="button">${icon('undo')} 다시 볼래</button>
        </div>`;
      const buttons = board.querySelectorAll('[data-sweet]');
      const slots = board.querySelectorAll('.cog-slots span');
      board.querySelector('.cog-review').onclick = () => {
        showSequence();
        board.querySelector('.cog-ready').focus({preventScroll: true});
        say('천천히 살펴봐도 돼.');
      };
      buttons.forEach(button => {
        button.onclick = () => {
          if (button.disabled) return;
          const chosen = button.dataset.sweet;
          if (chosen !== sequence[sequence.length - 1 - entered.length]) {
            return miss(entered.length ? '그 간식 바로 앞에 뭐가 있었지?' : '제일 오른쪽에 있던 간식을 떠올려 봐.');
          }
          const slot = slots[entered.length];
          slot.innerHTML = toy(chosen);
          slot.classList.add('cog-filled');
          button.disabled = true;
          entered.push(chosen);
          if (entered.length === sequence.length) return win();
          say(`${names[chosen]} 맞아! 그 앞은 뭘까?`);
        };
      });
      buttons[0].focus({preventScroll: true});
      say('거꾸로 하나씩 골라 보자!');
    }
    showSequence();
  }

  function turnStars({board, toy, icon, win, miss, say}) {
    const source = [0, 1, 3, 7];
    const goal = source.map(n => (n % 3) * 3 + (2 - Math.floor(n / 3)));
    const label = n => `위에서 ${Math.floor(n / 3) + 1}번째 줄, 왼쪽에서 ${n % 3 + 1}번째 칸`;
    const cells = Array.from({length: 9}, (_, n) => n);
    const lights = new Set();
    board.innerHTML = `
      <div class="cog-space">
        <div class="cog-stars">
          <div>처음 모양</div>
          <div class="cog-sky" role="img" aria-label="처음 별의 위치. ${source.map(label).join('. ')}">
            ${cells.map(n => `<span class="cog-dot">${source.includes(n) ? toy('star') : ''}</span>`).join('')}
          </div>
        </div>
        <div class="cog-stars cog-target">
          <div>돌린 모양</div>
          <div class="cog-sky">${cells.map(n => `
            <button type="button" data-light="${n}" aria-label="${label(n)}" aria-pressed="false"></button>`).join('')}
          </div>
        </div>
      </div>
      <button type="button" class="tile cog-action cog-check">${icon('check')} 확인하기</button>`;
    board.querySelectorAll('[data-light]').forEach((button, i) => {
      button.onclick = () => {
        if (lights.has(i)) lights.delete(i);
        else lights.add(i);
        button.setAttribute('aria-pressed', String(lights.has(i)));
        button.innerHTML = lights.has(i) ? toy('star') : '';
        say(`별을 ${lights.size}개 켰어. 다시 누르면 꺼져!`);
      };
    });
    board.querySelector('.cog-check').onclick = () => {
      if (lights.size !== goal.length) return miss('처음처럼 별을 4개만 켜 봐.');
      if (!goal.every(n => lights.has(n))) return miss('맨 위의 두 별은 오른쪽 세로줄로 옮겨 가.');
      win();
    };
  }

  function completeGrid({board, toy, win, miss}) {
    const examples = [
      ['carrot', 1], ['flower', 2], ['acorn', 3],
      ['flower', 3], ['acorn', 1], ['carrot', 2],
      ['acorn', 2], ['carrot', 3]
    ];
    const answers = [['acorn', 1], ['flower', 2], ['flower', 1], ['carrot', 2]];
    const drawing = ([item, count]) => toy(item).repeat(count);
    const text = ([item, count]) => `${names[item]} ${count}개`;
    board.innerHTML = `
      <div class="cog-box" role="group" aria-label="숲속 보물 상자">
        ${examples.map((example, i) => `<span role="img" aria-label="${Math.floor(i / 3)+1}행 ${i%3+1}열 ${text(example)}">${drawing(example)}</span>`).join('')}
        <span class="cog-question" role="img" aria-label="3행 3열 빈칸">?</span>
      </div>
      <div class="cog-answers">${answers.map((answer, i) => `
        <button type="button" class="tile" data-choice="${i}" aria-label="${text(answer)}">${drawing(answer)}</button>`).join('')}
      </div>`;
    board.querySelectorAll('[data-choice]').forEach((button, i) => {
      button.onclick = () => {
        const [item, count] = answers[i];
        if (item !== 'flower') return miss('맨 아래 줄에 없는 그림을 찾아봐.');
        if (count !== 1) return miss('꽃이 맞아! 맨 아래 줄에 2개와 3개는 이미 있어.');
        win();
      };
    });
  }

  window.brain = {
    scan: {
      title: '창밖의 숨은 짝',
      prompt: '보기와 순서까지 똑같은 네 쌍을 얼른 찾아봐!',
      hint: '버섯이 왼쪽에 있는 칸만 먼저 찾아봐. 오른쪽이 도토리면 그 짝을 눌러!',
      why: '한 줄씩 훑으며 왼쪽 버섯부터 찾으면 뒤바뀐 짝도 금방 구별할 수 있어.',
      start: findPairs
    },
    memory: {
      title: '거꾸로 간식 가게',
      prompt: '간식 순서를 외운 다음, 거꾸로 눌러 봐!',
      hint: '간식 이름을 두 개씩 묶어서 외워 봐. 마지막 두 개부터 거꾸로 말해 보는 거야.',
      why: '딸기, 쿠키, 사탕, 컵케이크를 끝에서부터 읽으면 컵케이크, 사탕, 쿠키, 딸기야.',
      start: remember
    },
    rotate: {
      title: '빙글빙글 별자리',
      prompt: '별자리를 시계 방향으로 90도 돌려서 별을 켜 봐!',
      hint: '시계의 긴바늘이 12에서 3으로 가듯이 돌려 봐. 맨 위 줄은 오른쪽 세로줄이 돼.',
      why: '시계 방향으로 90도 돌리면 왼쪽 위의 별은 오른쪽 위로 옮겨 가.',
      start: turnStars
    },
    matrix: {
      title: '다람쥐의 보물 상자',
      prompt: '그림과 개수의 규칙을 찾아 빈칸을 채워 봐!',
      hint: '가로와 세로에 당근, 꽃, 도토리가 한 칸씩 있어. 개수도 1개, 2개, 3개가 한 번씩 나와.',
      why: '맨 아래 줄에 없는 그림은 꽃이고, 빠진 개수는 1개라서 정답은 꽃 한 송이야.',
      start: completeGrid
    }
  };
})();
