(() => {
  'use strict';
  // Numbers follow the museum's exhibition plan. The game data below is fictional.
  const gallery=[
    {
      no:3, title:'신석기 어로생활', short:'고기잡이',
      alt:'그물에 걸린 물고기와 아래에 매달린 돌',
      fact:'어로는 물고기 같은 물속 생물을 잡는 일이야. 오이도는 원래 바다에 둘러싸인 섬이었어. 고기잡이 모형을 보며 물속에서 도구가 어떻게 움직일지 상상해 봐.',
      follow:'동굴 그물에 단 돌을 모두 떼어 내면 그물 아랫부분은 어떻게 될까?',
      child:{
        prompt:'그림 속 그물 아래에 돌 세 개가 매달려 있어. 이 돌이 하는 일과 어울리는 이름을 하나씩 골라 줘.',
        options:['그물을 물 위로 띄워요.','그물 아래쪽을 가라앉혀요.','갈돌','그물추'],correct:[1,3],
        hint:'돌을 물에 넣으면 가라앉지? 동굴 그물에 달린 돌도 떠올려 봐.',
        why:'돌의 무게로 그물 아래쪽이 가라앉아 물속에서 그물이 펴져. 그물에 달아 무게를 더하는 추라서 그물추라고 불러.'
      }
    },
    {
      no:4, title:'오이도 패총', short:'조개무지',
      alt:'흙 사이에 여러 겹으로 남은 조개껍데기와 토기 조각',
      fact:'조개나 굴을 먹고 버린 껍데기가 쌓인 옛사람들의 생활 흔적을 패총, 우리말로 조개무지라고 해. 오이도에서는 안말패총과 소래벌패총 같은 여러 조개무지가 발견됐어.',
      follow:'미래의 누군가가 오늘 우리 집 음식물 쓰레기를 본다면 무엇을 알아낼까?',
      child:{
        prompt:'오이도 패총에서 굴 껍데기를 많이 찾았어. 이 흔적을 보고 할 수 있는 가장 알맞은 말은 뭘까?',
        options:['그때 사람들은 굴만 먹었어.','마을에 꼭 열 명이 살았어.','굴도 먹거리로 삼았을 거야.','모두 같은 날 버린 거야.'],correct:[2],
        hint:'굴을 먹은 흔적이 있다고 해서 다른 음식은 먹지 않았다고 할 수 있을까?',
        why:'남은 껍데기는 사람들이 무엇을 먹었는지 짐작하게 해. 그것만으로 마을 사람 수나 버린 날짜까지 알 수는 없어.'
      }
    },
    {
      no:6, title:'주거 생활', short:'움집',
      alt:'땅을 파고 기둥을 세운 뒤 풀로 지붕을 덮은 움집',
      fact:'박물관에는 옛사람이 살던 움집의 모습을 다시 만든 모형이 있어. 움집은 땅을 조금 파서 바닥을 낮춘 집이야. 바닥과 지붕을 잇는 기둥을 찾아봐.',
      follow:'우리 집에서 지붕이나 위층의 무게를 받치는 부분을 가리켜 볼까?',
      child:{
        order:true,prompt:'바닷가에 움집을 지어 보자. 먼저 할 일부터 차례로 눌러 줘.',
        options:['기둥을 세워요.','풀로 지붕을 덮어요.','땅을 파서 바닥을 낮춰요.'],correct:[2,0,1],
        hint:'바닥을 먼저 만들고 지붕을 올리려면, 무엇이 지붕을 받쳐 줘야 할까?',
        why:'땅을 파서 바닥을 만들고 기둥을 세워. 그런 다음 그 위에 지붕을 덮으면 비를 피할 수 있어.'
      }
    },
    {
      no:8, title:'식생활', short:'갈돌과 갈판',
      alt:'넓은 갈판 위에 놓인 길쭉한 갈돌과 도토리, 빗살무늬 토기',
      fact:'식생활 전시에서는 갈돌과 갈판이 한 짝으로 쓰이는 모습을 떠올려 봐. 넓은 갈판 위에 열매를 놓고 손으로 갈돌을 앞뒤로 밀어 잘게 갈았어.',
      follow:'도토리 가루를 담으려면 그림 속 어떤 물건을 쓰고 싶어? 그 이유도 들려줘.',
      child:{
        prompt:'태희와 세희가 갈판을 하나씩 맡았어. 둘 다 한 번에 도토리를 3알씩 갈아. 각자 두 번씩 갈면 모두 몇 알일까?',
        options:['6알','9알','12알','18알'],correct:[2],
        hint:'한 사람이 두 번 갈면 3 + 3이야. 다른 사람도 똑같이 갈았어.',
        why:'한 사람은 3 + 3 = 6알을 갈았어. 둘이 합하면 6 + 6 = 12알이야. 갈판이 두 개라 나란히 일할 수 있지.'
      }
    }
  ];
  const sea='#096865',mint='#def6eb',sand='#ffeaaf',navy='#2d2a60';
  const row=(a,fn)=>a.map(fn).join('');
  const layers=[[8,2],[4,5],[3,9]];
  const adult=[
    {
      prompt:'그물을 A·B·C 세 번 걷고 고유 표지를 읽은 뒤 매번 모두 놓아줬습니다. 서로 다른 표지는 24개, 딱 두 번 잡힌 수는 한 번만 잡힌 수보다 5마리 적습니다.\nA와 B에 공통인 수의 두 배가 B와 C에 공통인 수입니다. A와 C의 공통 수는 두 수 사이입니다. 세 번 잡힌 물고기도 각 공통 수에 포함합니다.',
      options:['A에만 5마리가 잡혔습니다.','A와 C에 공통인 수는 6마리입니다.','C에만 4마리가 잡혔습니다.','B와 C에만 잡힌 수는 8마리입니다.'],
      correct:[0,2],
      alt:'A 11마리, B 13마리, C 14마리. 표지는 총 24개. A와 B의 공통 수보다 A와 C의 공통 수가 크고 B와 C의 공통 수는 그보다 큽니다.',
      diagram:({rect,txt,dot})=>
        dot(65,53,45,'#d9ecffbb',navy)+dot(132,53,45,'#ffe4a1aa','#975a15')+dot(99,96,45,'#9ee2cda6',sea)+
        txt(53,41,'A 11',16)+txt(143,41,'B 13',16)+txt(99,115,'C 14',16)+txt(99,68,'?',20)+
        rect(192,12,157,124,mint,'#98c9be',12)+txt(270,35,'표지 24개',18,sea)+txt(270,70,'AB < AC < BC',19)+txt(270,106,'BC = 2 × AB',18),
      hint:'첫 기록을 빼면 14건이 남습니다. 먼저 세 번 잡힌 수를 구하세요. 공통 수 세 개를 더할 때 세 번 잡힌 물고기는 세 번 포함됩니다.',
      why:'딱 두 번 잡힌 수를 x, 세 번 잡힌 수를 y라 하면 x+2y=14, 2x+y=19입니다. x=8, y=3이므로 세 공통 수의 합은 8+3×3=17입니다. AB를 a라 하면 a < 17−3a < 2a라서 a=4입니다. 공통 수는 AB 4, AC 5, BC 8입니다. A에만 11−4−5+3=5마리, C에만 14−5−8+3=4마리입니다. B와 C에만 잡힌 건 8−3=5마리입니다.'
    },
    {
      prompt:'조개 한 마리에는 왼쪽과 오른쪽 껍데기가 하나씩 있습니다. 같은 층 또는 이웃한 두 층에서만 짝을 찾을 수 있고, 서로 다른 층에 걸친 짝은 총 다섯 쌍 이하입니다.\n발굴된 껍데기가 가능한 한 적은 수의 조개에서 나왔다면 반드시 맞는 말을 모두 고르세요.',
      options:['18마리면 충분합니다.','짝이 없는 껍데기는 7장입니다.','위층과 가운데층에 걸친 짝은 2쌍입니다.','가운데층 안에서만 이룬 짝은 2쌍입니다.'],
      correct:[1,3],
      alt:'왼쪽과 오른쪽 껍데기 수는 위층 8장과 2장, 가운데층 4장과 5장, 아래층 3장과 9장. 다른 층의 짝은 최대 다섯 쌍.',
      diagram:({rect,txt,pic})=>txt(170,16,'왼쪽',16)+txt(272,16,'오른쪽',16)+
        row(layers,([l,r],i)=>{
          const y=46+36*i;
          return rect(11,y-16,338,32,[sand,'#ffe0c8','#f1d3be'][i],'#c99870')+
            txt(68,y,['위층','가운데층','아래층'][i],15)+pic(148,y,'shell',24)+txt(180,y,l+'장',17)+pic(250,y,'shell',24)+txt(282,y,r+'장',17);
        }),
      hint:'가운데층 안에서 만든 짝을 x쌍으로 두세요. 가운데층 껍데기는 총 9장입니다. 다른 층에 걸친 한 쌍은 꼭 가운데층 껍데기 한 장을 씁니다.',
      why:'위·아래층 내부는 합쳐 최대 5쌍입니다. 가운데층 안에서 x쌍을 만들면 다른 층에 걸친 짝은 최대 5쌍이면서 9−2x쌍 이하입니다. x가 2보다 작거나 크면 전체는 11쌍 이하입니다. x=2일 때 위층 왼쪽 3장과 아래층 오른쪽 2장을 가운데층과 짝지으면 12쌍입니다. 따라서 31장 중 7장이 홀로 남고 19마리가 필요합니다.'
    },
    {
      prompt:'둥근 움집의 기둥 14개 중 마주 보는 두 기둥마다 딱 하나를 바꿉니다. 바꿀 번호의 합은 56이고, 바꾸는 기둥끼리 이웃한 쌍은 정확히 두 쌍입니다. 14번과 1번도 이웃입니다.\n1번과 4번을 바꾼다면 반드시 함께 바꿀 기둥을 모두 고르세요.',
      options:['9번','6번','13번','12번'],correct:[0,3],
      alt:'1번부터 14번까지 시계 방향으로 놓인 기둥. 1번과 4번은 교체 확정. 맞은편 번호는 7 차이입니다.',
      diagram:({line,dot,txt,rect})=>{
        const at=(k,r)=>[89+Math.sin(k*Math.PI/7)*r,74-Math.cos(k*Math.PI/7)*r];
        return row([0,1,2,3,4,5,6],k=>line(...at(k,53),...at(k+7,53),'#8bb4be',1.5))+
          row(Array.from({length:14},(_,i)=>i),k=>{
            const [x,y]=at(k,56),chosen=k===0||k===3;
            return dot(x,y,11,chosen?navy:mint)+txt(x,y,k+1,14,chosen?'#fff':navy);
          })+rect(177,13,171,122,sand,'#dcb773',12)+txt(263,37,'1번 · 4번 확정',18)+txt(263,74,'합계 56',18)+txt(263,111,'이웃 두 쌍',17);
      },
      hint:'전부 작은 번호로 고르면 합은 28입니다. 맞은편으로 바꿀 때마다 7이 늘어납니다. 1~7번 중 몇 개를 골라야 할까요?',
      why:'큰 번호를 네 개 골라야 합이 56이므로 작은 번호는 1·4 외에 하나입니다. 나머지 하나가 2·3·5번이면 각각 이웃이 네 쌍입니다. 6번이면 1·4·6·9·10·12·14, 7번이면 1·4·7·9·10·12·13이 되어 두 쌍입니다. 보기 중 공통인 기둥은 9번과 12번입니다.'
    },
    {
      prompt:'도토리 12줌과 밤 4줌을 갑과 을에게 먼저 나눠 맡기면 바꿀 수 없습니다. 그 뒤에 도토리 6줌 또는 밤 4줌이 추가됩니다. 추가 도토리는 전부 갑, 추가 밤은 전부 을이 맡습니다.\n추가분이 정해지면 두 사람이 동시에 각자 갈판에서 한 줌씩 갈기 시작합니다. 두 종류를 맡은 사람은 씻는 데 5분을 한 번 더 씁니다. 어느 쪽이 추가돼도 끝낼 수 있는 최소 시간은?',
      options:['42분','44분','45분','47분'],correct:[2],
      alt:'한 줌당 갑은 도토리 3분, 밤 5분. 을은 도토리 5분, 밤 3분. 도토리 6줌은 갑에게, 밤 4줌은 을에게 추가될 수 있습니다.',
      diagram:({rect,txt,pic})=>pic(95,21,'acorn',28)+txt(126,21,'도토리',15)+txt(212,21,'밤',16)+txt(304,21,'추가분',15)+
        row(['갑','을'],(s,i)=>{
          const y=60+38*i;
          return rect(9,y-17,342,34,i?mint:sand)+txt(42,y,s,18)+txt(113,y,(i?5:3)+'분',18)+txt(212,y,(i?3:5)+'분',18)+txt(304,y,i?'밤 4줌':'도토리 6줌',15);
        })+txt(180,132,'두 종류를 갈면 세척 5분 추가',15,sea),
      hint:'44분 안에 보장하려면 추가 작업을 뺀 원래 작업 시간이 갑은 26분, 을은 32분 이하여야 합니다. 갑이 맡을 수 있는 도토리의 양을 먼저 따져 보세요.',
      why:'갑이 도토리 9줌, 을이 도토리 3줌과 밤 4줌을 맡으면 추가 도토리 때 45분, 추가 밤 때 44분이면 됩니다. 44분 보장에는 처음 작업과 세척에 갑 26분, 을 32분까지 쓸 수 있습니다. 갑이 도토리 8줌 이하라 을이 적어도 4줌을 갑니다. 둘 중 하나는 두 종류를 맡아야 합니다. 아니면 을 혼자 도토리 12줌을 갈아야 하니까요. 필요한 시간 합은 최소 16×3+4×2+5=61분이라 26+32=58분을 넘습니다.'
    }
  ];
  const tunnel={
    no:2,title:'오이도 시간터널',
    fact:'오이도에는 조선 시대 봉수대와 통일신라 집터, 신석기 조개무지가 남아 있어요. 이곳은 2002년에 사적으로 지정됐어요.',
    follow:'조개무지, 집터, 봉수대 중 한 곳에서 하루를 보낼 수 있다면 어디에서 뭘 해 보고 싶나요?',
    child:{
      order:true,prompt:'옛날에서 오늘로 돌아가자! 가장 오래된 일부터 차례로 눌러 줘.',
      options:['조선 시대에 봉수대를 썼어.','신석기 사람들이 조개를 먹었어.','2002년에 사적으로 지정됐어.','통일신라 사람들이 집을 지었어.'],
      correct:[1,3,0,2],
      hint:'신석기가 가장 먼저야. 통일신라가 조선보다 앞서고, 2002년은 맨 나중이야.',
      why:'신석기 조개무지 → 통일신라 집터 → 조선 시대 봉수대 → 2002년 사적 지정 순서야. 같은 오이도에 여러 시대의 흔적이 남아 있네!'
    },
    adult:{
      order:true,
      prompt:'신석기 조개무지, 통일신라 집터, 조선 봉수대, 2002년 사적 지정 뒤에 가상의 답사와 사진전이 차례로 열렸습니다.\n시간터널이 여섯 카드를 섞었습니다. 가장 오래된 카드와 가장 최근 카드는 붙어 있고, 원래 연대순 자리와 같은 카드는 하나도 없습니다. 왼쪽이 오른쪽보다 최근인 쌍은 11쌍입니다. 떨어진 쌍도 셉니다. 섞인 줄을 복원하세요.',
      options:['조선 봉수대','신석기 조개무지','2002년 사적 지정','통일신라 집터','답사','사진전'],
      correct:[4,2,5,1,0,3],
      alt:'오래된 순으로 1 조개무지, 2 집터, 3 봉수대, 4 사적 지정, 5 답사, 6 사진전. 1과 6은 이웃하며 거꾸로 놓인 쌍은 11개.',
      diagram:({rect,line,txt,pic})=>line(30,47,330,47,sea,3)+
        row(['조개무지','집터','봉수대','사적 지정','답사','사진전'],(name,i)=>{
          const x=12+i*57;
          return rect(x,13,51,63,i===0||i===5?sand:mint)+txt(x+25.5,32,i+1,18)+txt(x+25.5,58,name,12);
        })+pic(43,112,'watch',41)+txt(133,102,'1·6 이웃',16)+txt(133,126,'제자리 없음',15)+
        rect(208,89,139,48,sand)+txt(277,113,'거꾸로 11쌍',17),
      hint:'붙어 있는 1번과 6번을 한 묶음으로 보세요. 나머지 네 장은 묶음의 왼쪽에 있든 오른쪽에 있든 한 장마다 그 묶음과 거꾸로 된 쌍 하나를 만듭니다.',
      why:'중간 네 장이 1·6 묶음과 만드는 거꾸로 된 쌍은 네 쌍입니다. 11쌍에 이르려면 묶음 안의 한 쌍과 중간 네 장끼리의 여섯 쌍이 모두 거꾸로여야 해요. 5·4·3·2에 6·1을 끼울 때 앞 두 틈이면 4가, 뒤 두 틈이면 3이 제자리입니다. 가운데만 남아 5·4·6·1·3·2입니다.'
    }
  };
  // The same four gallery images remain on the children's exhibit cards.
  // Supply an enlargable working picture for each task, including the tunnel.
  Object.assign(gallery[0].child,{
    alt:'수면 아래 그물. 아랫줄에 돌 세 개가 달려 있습니다.',
    diagram:({rect,path,line,dot,txt})=>rect(9,32,342,106,'#caecf8','#92bccd',10)+
      path('M9 32 Q30 21 51 32 T93 32 T135 32 T177 32 T219 32 T261 32 T303 32 T351 32','none',sea,3)+
      row([0,1,2,3,4],j=>line(58,45+j*14,302,45+j*14,sea,2))+
      row(Array.from({length:12},(_,j)=>j),k=>line(58+22*k,45,58+22*k,101,sea,2))+
      row([74,180,286],x=>line(x,101,x,121,navy)+dot(x,121,12,'#72647f',navy))+
      txt(180,17,'물 위',15)
  });
  Object.assign(gallery[1].child,{
    alt:'흙 속에서 여러 겹으로 나온 굴 껍데기와 토기 조각.',
    diagram:({rect,pic,txt,path})=>rect(10,9,340,130,'#f6d6a3','#bc8557',12)+
      path('M11 54 L349 45 V90 L11 98 Z','#c89061','#b77742')+
      row([[45,33],[119,37],[156,31],[279,31],[72,72],[209,67],[245,70],[310,67],[125,116],[264,115]],([x,y])=>pic(x,y,'shell',33))+
      path('M176 94 L207 99 L194 131 L169 122 Z','#d57139','#89351e')+path('M177 103 l5 10 6 -8 4 10 6 -7','none','#793510',2)
  });
  Object.assign(gallery[2].child,{
    alt:'기둥, 지붕, 움집 터의 모양이 보기 순서대로 놓여 있습니다.',
    diagram:({rect,path,line,txt})=>row(['기둥','풀 지붕','움집 터'],(w,i)=>rect(8+115*i,12,109,124,mint)+txt(62+115*i,114,w,16))+
      row([31,61,91],x=>rect(x-5,31,10,57,'#b97e41','#764e30',4))+
      path('M130 88 L178 27 L226 88 Z','#fcd066','#84571b')+
      row([143,158,178,198,212],x=>line(178,32,x,87,'#a7692c'))+
      path('M245 54 L263 54 L265 82 L320 82 L322 54 L340 54 L340 93 L245 93 Z','#ba8250','#795633')
  });
  Object.assign(gallery[3].child,{
    alt:'태희와 세희가 한 번에 각자 도토리 세 알씩, 두 번을 갑니다.',
    diagram:({rect,pic,txt})=>row(['태희','세희'],(w,i)=>{
      const y=40+67*i;
      return rect(9,y-29,342,58,i?sand:mint)+txt(53,y,w,19)+
        row([121,166,211],x=>pic(x,y,'acorn',42))+txt(291,y,'× 2번',21);
    })
  });
  Object.assign(tunnel.child,{
    alt:'보기 순서대로 봉수대, 조개무지, 사적 지정, 집터가 그려진 네 카드.',
    diagram:({rect,pic,txt,path,line})=>row(['봉수대','조개무지','사적 지정','집터'],(s,i)=>
      rect(8+87*i,12,82,124,i%2?sand:mint)+txt(49+87*i,112,s,16))+
      path('M24 86 L32 52 L65 52 L74 86 Z','#ad7655','#754128')+
      path('M45 47 Q29 34 46 24 M56 47 Q40 36 58 28','none','#405164',4)+
      pic(135,58,'shell',54)+txt(223,58,'2002',22)+
      path('M277 86 L310 36 L343 86 Z','#e9ac43','#885325')+line(311,56,311,86,'#70492f',9)
  });
  const sources=[
    ['시흥오이도박물관 · 3층 전시 안내도','https://oidomuseum.siheung.go.kr/museum/facilities.hs'],
    ['시흥오이도박물관 · 오이도 유적','https://oidomuseum.siheung.go.kr/ruins/introduce.hs'],
    ['경기뉴스광장 · 시간터널과 상설전시','https://gnews.gg.go.kr/news/news_view.do?newsType=N&number=202508210926005603C049&s_code=C401'],
    ['경기뉴스광장 · 신석기 어로 모형','https://gnews.gg.go.kr/news/news_detail.do?number=201909091103567982C094&s_code=C094'],
    ['경기뉴스광장 · 오이도 패총과 움집','https://gnews.gg.go.kr/news/news_detail.do?number=202305311626127297C094'],
    ['경기뉴스광장 · 움집과 갈돌 체험','https://gnews.gg.go.kr/news/news_detail.do?number=202011241332433226C076'],
    ['국립중앙박물관 · 갈돌과 갈판','https://www.museum.go.kr/MUSEUM/contents/M0501000000.do?relicRecommendId=450611&schM=view']
  ];
  const image=i=>`<span class="oi-art art${i}" role="img" aria-label="${gallery[i].alt}"></span>`;
  const lookup=sel=>document.querySelector('#panel '+sel);
  const button=(action,label,style='')=>`<button type="button" class="oi-btn ${style}" id="oi-${action}">${label}</button>`;

  window.createOidoJournal=({parents,modal,toy,icon,pop,burst})=>{
    const mode=parents?'parents':'kids';
    const prefix='wonder-escape.oido.v1.'+mode+'.';
    const writers=parents?['함께','엄마','아빠']:['함께','태희','세희'];
    const memory=new Map();
    let leave,writer=0,available=true;
    // Individual stamps and postcards never change the island save, keys or sound.
    function read(key){
      if(available) try{return localStorage.getItem(prefix+key)}catch{available=false}
      return memory.get(key)??null;
    }
    function record(key,value){
      if(value===null)memory.delete(key);else memory.set(key,value);
      if(available)try{
        if(value===null)localStorage.removeItem(prefix+key);
        else localStorage.setItem(prefix+key,value);
      }catch{available=false}
    }
    // The new contest has independent stamps. Keep the existing postcards.
    const goalKey=k=>(parents?'contest.':'')+k;
    const stamped=i=>read(goalKey('stamp'+i))==='1';
    const count=()=>gallery.filter((_,i)=>stamped(i)).length;
    const gateDone=()=>read(goalKey('tunnel'))==='1';
    const badge=()=>`${toy('shell')}오이도박물관 복습 <b>${count()}/4</b>`;
    const foot=()=>available?'이 브라우저에만 저장돼요.':'지금은 새로고침하면 기록이 사라져요.';
    function screen(title,subtitle,body,back=true){
      modal(title,`<div class="oi-page">${body}</div>`,leave,`
        ${back?`<button id="oi-back" aria-label="전시 목록으로">${icon('left')}</button>`:''}
        <div class="oi-kicker">${subtitle}</div>`);
      if(back)lookup('#oi-back').onclick=hub;
    }
    function hub(){
      const n=count();
      screen('시흥오이도박물관',`3층 상설전시 · ${parents?'엄마·아빠 추리':'어린이 탐험'}`,`
        <p class="oi-intro">${n===4?(gateDone()?'오이도 시간 여행 성공! 가장 기억에 남은 전시를 감상 카드에 담아 보세요.':'도장 네 개를 모았어요! 이제 시간터널의 마지막 문제에 도전해 보세요.'):'시간터널을 지나 바닷가 마을로 떠나요. 전시 도장 네 개를 모으면 마지막 문제가 열려요.'}</p>
        <div class="oi-tiles">${gallery.map((g,i)=>`<button data-exhibit="${i}" aria-label="${g.no}번 ${g.title}${stamped(i)?', 도장 받음':''}">
          ${image(i)}<span class="oi-tile-title"><b>${g.no}</b>${g.title}</span>${stamped(i)?`<span class="oi-stamp">${icon('check')}</span>`:''}</button>`).join('')}</div>
        ${n===4?button('gate',toy('key')+(gateDone()?'시간터널 다시 풀기':'시간터널 열기'),'oi-gold'):''}
        <div class="oi-tools">
          <span class="oi-count">${toy(n===4?'trophy':'shell')}도장 ${n} / 4</span>
          ${button('write','감상 카드 '+icon('right'),'oi-main')}
        </div>
        <details class="oi-sources"><summary>전시 안내와 참고 자료</summary>
          <p>번호는 박물관 3층 안내도에 표시된 전시 구역이에요. 그림과 문제 상황은 게임용으로 만들었어요. 체험 내용은 달라질 수 있어요.</p>
          ${sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}
        </details>
        <p class="oi-note">${foot()} 방탈출 열쇠와 별은 그대로예요.</p>`,false);
      lookup('.oi-tiles').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>question(i));
      if(n===4)lookup('#oi-gate').onclick=()=>question(4);
      lookup('#oi-write').onclick=()=>journal();
    }
    function question(i){
      const final=i===4;
      const g=final?tunnel:gallery[i],q=parents?(final?g.adult:adult[i]):g.child;
      const picks=[];
      const method=q.order?'순서대로 모두 누르기':q.correct.length>1?'맞는 것 모두 고르기':'한 가지 고르기';
      screen(g.title,`시흥오이도박물관 · ${g.no}번 전시`,`
        <div class="oi-exhibit">${final?'':image(i)}<p>${g.fact}</p></div>
        <div class="oi-game-type">${final?'마지막 문제':parents?'가상 자료로 추리하기':'수달의 문제'} · ${method}</div>
        <p class="oi-prompt">${q.prompt}</p>
        ${window.clueFigure(q)}
        <div class="oi-choices ${q.order?'oi-order':''}">${q.options.map((option,n)=>`<button data-pick="${n}" aria-pressed="false"><b></b>${option}</button>`).join('')}</div>
        <p id="oi-feedback" role="status"></p>
        <div class="oi-controls">
          <button type="button" class="oi-btn" id="oi-hint" aria-controls="oi-advice" aria-expanded="false">${icon('bulb')} 힌트</button>
          ${button('submit','정답 확인','oi-main')}
        </div>
        <p id="oi-advice" hidden>${q.hint}</p>`);
      const buttons=lookup('.oi-choices').querySelectorAll('button');
      buttons.forEach((b,n)=>b.onclick=()=>{
        const pos=picks.indexOf(n);
        if(pos>=0)picks.splice(pos,1);
        else if(q.correct.length===1)picks.splice(0,picks.length,n);
        else picks.push(n);
        buttons.forEach((el,j)=>{
          const index=picks.indexOf(j);
          el.setAttribute('aria-pressed',index>=0);
          el.querySelector('b').textContent=index<0?'':q.order?index+1:'✓';
        });
        lookup('#oi-feedback').textContent='';
      });
      lookup('#oi-hint').onclick=e=>{
        const a=lookup('#oi-advice');
        a.hidden=!a.hidden;
        e.currentTarget.setAttribute('aria-expanded',!a.hidden);
        if(!a.hidden)a.scrollIntoView({block:'nearest'});
      };
      lookup('#oi-submit').onclick=()=>{
        const answer=q.order?picks:[...picks].sort((a,b)=>a-b);
        if(answer.join()!==q.correct.join()){
          pop('wrong');
          lookup('#oi-feedback').textContent=!answer.length?'먼저 답을 골라 보세요.':q.order?'순서를 살펴봐요. 누른 조각을 다시 누르면 빠져요.':'전시 설명과 힌트를 보고 다시 골라 보세요.';
          return;
        }
        const fresh=final?!gateDone():!stamped(i);
        record(goalKey(final?'tunnel':'stamp'+i),'1');
        const completed=fresh && (final||count()===4);
        pop(completed?'key':'good');
        if(completed)burst();
        explain(i,q,completed);
      };
    }
    function explain(i,q,completed){
      const final=i===4;
      const g=final?tunnel:gallery[i],next=gallery.findIndex((_,n)=>!stamped(n));
      const gate=!final && next===-1 && !gateDone();
      screen(final?'오이도 시간 여행 성공!':completed?'전시 도장 네 개 완성!':'정답이에요!',`${g.no}번 · ${g.title} · 도장 ${count()} / 4`,`
        <div class="oi-answer">${toy(completed?'trophy':'shell')}<p>${q.why}</p></div>
        <div class="oi-talk"><b>함께 이야기해 봐요</b><p>${g.follow}</p></div>
        <div class="oi-controls">${button('list','전시 목록')}${button('continue',gate?'시간터널 열기':next<0?'감상 카드 쓰기':'다음 전시 '+icon('right'),'oi-main')}</div>
        <p class="oi-note">${foot()}</p>`);
      lookup('#oi-list').onclick=hub;
      lookup('#oi-continue').onclick=()=>gate?question(4):next<0?journal():question(next);
    }

    function journal(){
      const drafts=[];
      function loadCard(n){
        try{
          const card=JSON.parse(read('card'+n));
          if(Number.isInteger(card?.pick)&&gallery[card.pick]&&typeof card.note==='string')
            return {pick:card.pick,note:card.note.slice(0,120)};
        }catch{}
        return null;
      }
      function show(edit=false){
        const saved=loadCard(writer);
        const summarize=saved&&!edit;
        const current=drafts[writer]??=(saved?{...saved}:{pick:-1,note:''});
        const owner=writers[writer];
        screen('우리 가족 감상 카드','시흥오이도박물관',`
          <div class="oi-writers" role="group" aria-label="기록할 사람">${writers.map((name,i)=>`<button aria-pressed="${i===writer}" data-writer="${i}">${name}</button>`).join('')}</div>
          ${summarize?`
            <article class="oi-postcard">
              ${image(saved.pick)}
              <div><b>${owner==='함께'?'우리 가족':owner}의 선택 · ${gallery[saved.pick].title}</b>
              <p class="oi-comment"></p></div>
            </article>
            <div class="oi-controls">${button('edit','수정하기')}${button('done','전시 목록','oi-main')}</div>
            <button id="oi-remove" class="oi-quiet">이 카드 지우기</button>`:`
            <p class="oi-prompt">가장 기억에 남는 전시를 골라 보세요.</p>
            <div class="oi-favorites">${gallery.map((g,i)=>`<button data-favorite="${i}" aria-pressed="${i===current.pick}">${image(i)}${g.short}</button>`).join('')}</div>
            <label class="oi-label" for="oi-note">한 줄 감상 <small>선택 · 120자까지</small></label>
            <textarea id="oi-note" rows="3" maxlength="120" placeholder="새롭게 알게 된 점이나 궁금한 점을 적어 보세요."></textarea>
            <p id="oi-feedback" role="status"></p>
            <div class="oi-controls">${button('cancel','돌아가기')}${button('save','카드 저장','oi-main')}</div>`}
          <p class="oi-note">${foot()} 다른 사람에게 전송되지 않아요.</p>`);
        lookup('.oi-writers').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
          if(writer!==i){writer=i;show(!!drafts[i])}
        });
        if(summarize){
          delete drafts[writer];
          lookup('.oi-comment').textContent=saved.note;
          lookup('#oi-edit').onclick=()=>show(true);
          lookup('#oi-done').onclick=hub;
          lookup('#oi-remove').onclick=e=>{
            const b=e.currentTarget;
            b.textContent='한 번 더 누르면 이 카드가 지워져요';
            b.onclick=()=>{record('card'+writer,null);show()};
          };
          return;
        }
        const text=lookup('#oi-note');
        text.value=current.note;
        text.oninput=()=>{current.note=text.value};
        const options=lookup('.oi-favorites').querySelectorAll('button');
        options.forEach((b,n)=>b.onclick=()=>{
          current.pick=n;
          options.forEach((v,k)=>v.setAttribute('aria-pressed',k===n));
          lookup('#oi-feedback').textContent='';
        });
        lookup('#oi-cancel').onclick=()=>{delete drafts[writer];if(saved)show();else hub()};
        lookup('#oi-save').onclick=()=>{
          if(current.pick<0){lookup('#oi-feedback').textContent='전시 그림을 하나 골라 주세요.';return}
          current.note=text.value.trim();
          record('card'+writer,JSON.stringify(current));
          pop('good');
          show();
        };
      }
      show();
    }
    return {label:badge,open(done){leave=done;hub()}};
  };
})();
