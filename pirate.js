(() => {
  'use strict';

  const items = ['star', 'gem', 'shell', 'key'];
  const names = ['별', '보석', '조개', '열쇠'];
  const places = ['위', '오른쪽', '아래', '왼쪽'];

  function steer({board, win, miss, say, toy, icon}) {
    const route = [2, 1, 0];
    let step = 0, turns = 0;
    board.innerHTML = `
      <div class="sea-route" role="group" aria-label="찾을 보물 순서">
        ${route.map(i => `<span class="sea-goal">${toy(items[i])}</span>`).join(icon('right'))}
      </div>
      <div class="sea-wheel" role="img" aria-label="위에 별, 오른쪽에 보석, 아래에 조개, 왼쪽에 열쇠">
        ${items.map(id => `<span class="sea-point">${toy(id)}</span>`).join('')}
        <div class="sea-dial">${icon('up')}</div>
      </div>
      <div class="sea-controls">
        <button type="button" class="tile sea-left">${icon('left')}왼쪽</button>
        <button type="button" class="tile sea-go">출발!</button>
        <button type="button" class="tile sea-right">오른쪽${icon('right')}</button>
      </div>`;

    const goals = board.querySelectorAll('.sea-goal');
    const dial = board.querySelector('.sea-dial');
    const direction = () => (turns % 4 + 4) % 4;
    function turn(delta) {
      turns += delta;
      dial.style.transform = `rotate(${turns * 90}deg)`;
      say(`${places[direction()]}! 지금은 ${names[direction()]} 쪽이야.`);
    }

    goals[0].setAttribute('aria-current', 'step');
    board.querySelector('.sea-left').onclick = () => turn(-1);
    board.querySelector('.sea-right').onclick = () => turn(1);
    board.querySelector('.sea-go').onclick = () => {
      if (direction() !== route[step]) return miss(`${names[route[step]]} 쪽으로 화살표를 돌려 봐!`);
      goals[step].removeAttribute('aria-current');
      goals[step].innerHTML = icon('check');
      goals[step].classList.add('sea-found');
      if (++step === route.length) return win();
      goals[step].setAttribute('aria-current', 'step');
      say(`도착! 이번엔 ${names[route[step]]} 쪽으로 가자!`);
    };
  }

  function navigate({board, win, miss, say, toy}) {
    const reefs = [2, 4, 10, 12, 14];
    let here = 0;
    board.innerHTML = `<div class="sea-map">${Array.from({length: 16}, (_, n) =>
      `<button type="button" class="tile" data-sea-cell="${n}"></button>`
    ).join('')}</div>`;
    const cells = board.querySelectorAll('[data-sea-cell]');
    function paint(n) {
      const blocked = reefs.includes(n);
      const item = n === here ? 'key' : blocked ? 'shell' : n === 15 ? 'lock' : null;
      const label = {key: '열쇠', shell: '조개', lock: '자물쇠'}[item] || '바닷길';
      cells[n].setAttribute('aria-label', `${1 + Math.floor(n / 4)}행 ${n % 4 + 1}열 ${label}`);
      cells[n].classList.toggle('sea-here', n === here);
      cells[n].innerHTML = item ? toy(item) : '<span class="sea-dot"></span>';
    }
    function move(n) {
      if (n === here) return say('열쇠 옆의 빈칸을 눌러 봐!');
      const dx = Math.abs(here % 4 - n % 4);
      const dy = Math.abs(Math.floor(here / 4) - Math.floor(n / 4));
      if (!cells[n] || dx + dy !== 1) return miss('옆이나 위아래로 한 칸씩 가자!');
      if (reefs.includes(n)) return miss('조개가 길을 막고 있어!');
      if (n === 15) return win();
      const previous = here;
      here = n;
      cells[previous].classList.add('sea-visited');
      paint(previous);
      paint(here);
      cells[here].focus({preventScroll: true});
      say('좋아! 다음 칸으로 가자.');
    }
    cells.forEach((cell, n) => {
      paint(n);
      cell.onclick = () => move(n);
      cell.onkeydown = event => {
        const delta = {ArrowUp: -4, ArrowDown: 4, ArrowLeft: -1, ArrowRight: 1}[event.key];
        if (!delta) return;
        event.preventDefault();
        move(here + delta);
      };
    });
  }

  function unlock({board, win, miss, say, toy, icon}) {
    const pile = ['gem', 'shell', 'star', 'shell', 'gem', 'gem', 'star', 'gem', 'shell'];
    const code = ['shell', 'gem', 'star'];
    const answer = code.map(id => pile.filter(t => t === id).length);
    const digits = [];
    board.innerHTML = `
      <div class="sea-pile">${pile.map(id => toy(id)).join('')}</div>
      <div class="sea-code">${code.map(id => `<span>${toy(id)}<b></b></span>`).join('')}</div>
      <div class="sea-numbers">
        ${[1,2,3,4].map(n => `<button type="button" class="tile" data-sea-digit="${n}">${n}</button>`).join('')}
        <button type="button" class="tile sea-undo" aria-label="한 글자 지우기">${icon('undo')}</button>
      </div>`;
    const slots = board.querySelectorAll('.sea-code b');
    const undo = board.querySelector('.sea-undo');
    function refresh() {
      slots.forEach((slot, i) => {
        slot.textContent = digits[i] || '?';
        slot.parentElement.classList.toggle('sea-next', i === digits.length);
      });
      undo.disabled = !digits.length;
    }
    undo.onclick = () => {
      digits.pop();
      refresh();
      say('다시 세어 봐!');
    };
    board.querySelectorAll('[data-sea-digit]').forEach(button => {
      button.onclick = () => {
        digits.push(Number(button.dataset.seaDigit));
        if (digits.length === code.length) {
          if (answer.every((n, i) => digits[i] === n)) return win();
          digits.length = 0;
          miss('잠깐! 조개부터 다시 세어 보자.');
        } else {
          say(digits.length === 1 ? '보석은 몇 개일까?' : '마지막으로 별은 몇 개일까?');
        }
        refresh();
      };
    });
    refresh();
  }

  window.piratePuzzles = [
    {
      title: '꼬마 선장님',
      prompt: '순서대로 보물에 화살표를 맞추고 출발!',
      hint: '노란 칸의 보물이 목표야. 화살표를 한 칸씩 돌려서 같은 보물을 가리키면 출발을 눌러.',
      start: steer
    },
    {
      title: '비밀 바닷길',
      prompt: '조개를 피해 열쇠를 자물쇠까지 옮겨 봐!',
      hint: '처음에 오른쪽 한 칸, 아래 한 칸 가 봐. 두 번째 줄 맨 오른쪽까지 간 다음 아래로 내려가!',
      start: navigate
    },
    {
      title: '보물 상자의 암호',
      prompt: '위쪽 그림에서 조개, 보석, 별을 세고 차례로 눌러 봐!',
      hint: '위쪽 그림만 세어 봐. 조개는 3개, 보석은 4개야. 별은 몇 개일까?',
      start: unlock
    }
  ];
})();
