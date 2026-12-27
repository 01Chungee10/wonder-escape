(() => {
  'use strict';
  // Pictorial versions of the givens. Do not encode a solution or a hidden memory sequence here.
  const book=new Map();
  window.hasClueGuide=q=>book.get(q.title)?.guide===true;
  const add=(title,alt,draw)=>book.set(title,{alt,draw});
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const ink='#302859', blue='#2762a4', red='#ae3559', green='#0f7067';
  const butter='#fff0bf', rose='#ffdfdf', mint='#ccf3eb', sky='#dceeff', lilac='#eae2fc';
  function brushes({txt,rect,dot,pic,path,line}){
    const tag=(x,y,label,w=72,fill=sky,size=18)=>rect(x-w/2,y-17,w,34,fill,'none',11)+txt(x,y,label,size);
    const arrow=(x,y,x2,y2,color=blue)=>{
      const angle=Math.atan2(y2-y,x2-x);
      return line(x,y,x2,y2,color,2.8)+path(`M${x2-8*Math.cos(angle-.55)} ${y2-8*Math.sin(angle-.55)}L${x2} ${y2}L${x2-8*Math.cos(angle+.55)} ${y2-8*Math.sin(angle+.55)}`,'none',color,2.8);
    };
    const tray=(x,y,w,h,fill=butter)=>rect(x,y,w,h,fill,'none',14);
    const spots=(n,y=85,highlight=[])=>repeat(n,i=>{
      const step=318/n,x=21+step*(i+.5);
      return dot(x,y,Math.min(21,step*.39),highlight.includes(i)?butter:'#fff','#8074af')+txt(x,y,i+1,19);
    });
    const moon=(x,y,r,bg=sky)=>dot(x,y,r,'#ffbe35','none')+dot(x+r*.52,y-r*.28,r*.89,bg,'none');
    const sea=(y,h)=>path(`M0 ${y} q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V${y+h} H0Z`,'#8bdfe6','none');
    const triple=(names,captions)=>names.map((name,i)=>{
      const x=65+115*i;
      return tray(x-52,10,104,128,[sky,butter,mint][i])+pic(x,57,name,73)+txt(x,115,captions[i],17);
    }).join('');
    const slots=(n,y=101)=>repeat(n,i=>rect(180+(i-n/2)*54+4,y-20,46,40,'white','#8e7eb7',10)+txt(180+(i-n/2+.5)*54,y,'?',23,'#6d568b'));
    const ruler=(n,from,x,y,w)=>repeat(n,i=>rect(x+i*w,y,w-2,29,'white','#ada5d4',5)+txt(x+i*w+w/2-1,y+15,from+i,15));
    return {txt,rect,dot,pic,path,line,arrow,tray,tag,spots,moon,sea,triple,slots,ruler};
  }
  window.kidFigure=q=>{
    const page=book.get(q.title);
    if(!page)throw new Error('그림 단서 누락 '+q.title);
    return window.clueFigure({alt:page.alt,diagram:p=>page.draw(brushes(p),q)});
  };
  add('토끼의 꽃밭','한 줄에 꽃 여섯 송이씩 네 줄. 토끼가 따 간 꽃은 일곱 송이.',({tray,pic,txt,arrow})=>
    tray(8,8,206,132,mint)+repeat(24,i=>pic(31+i%6*32,26+Math.floor(i/6)*32,'flower',32))+
    arrow(217,68,241,68)+pic(293,55,'bunny',87)+txt(291,118,'7송이 땄어',18,red));
  add('숲속 겨울 창고','처음 양에서 열다섯 개를 넣고 여덟 개를 꺼낸 뒤 서른두 개가 남았다.',({tag,pic,txt,arrow})=>
    pic(41,48,'acorn',61)+tag(41,108,'?',61,lilac,26)+arrow(80,108,279,108)+
    tag(132,55,'+15',72,mint,23)+tag(225,55,'−8',72,rose,23)+
    txt(132,84,'넣기',15,green)+txt(225,84,'꺼내기',15,red)+pic(317,48,'acorn',61)+tag(317,108,'32',63,butter,23));
  add('숲속 도서관','우산과 장화가 한 상자에 나란히 놓여 있다.',({pic,rect,txt,line})=>
    rect(40,14,280,119,'#f9dcaa','#a36b46',17)+rect(50,24,260,99,'#fff0cf','none',10)+
    pic(113,73,'umbrella',96)+pic(245,73,'boots',98)+line(180,34,180,110,'#d7a96e',2)+
    rect(146,102,68,36,'white','#ab7243',9)+txt(180,120,'?',23));
  add('토끼의 일기','수풀 쪽에서 바스락 소리가 나자 토끼가 멈춰 섰다.',({tray,dot,txt,path,pic})=>
    tray(8,8,344,132,mint)+repeat(5,i=>dot(38+27*i,99-(i%2)*17,26,i%2?'#4aab75':'#78c852','none'))+
    txt(95,36,'바스락…',26,green)+path('M175 53 Q197 71 175 89 M189 39 Q225 71 189 104','none',green,4)+pic(284,74,'bunny',119));
  add('누가 문을 열어 줄까?','도토리 옆에 람, 쥐, 다 세 글자가 흩어져 있다.',({pic,tag,slots})=>
    pic(46,78,'acorn',65)+tag(119,39,'람',47,rose,24)+tag(181,39,'쥐',47,mint,24)+tag(243,39,'다',47,butter,24)+slots(3,102)+pic(311,78,'key',59));
  add('쿠키가 익는 시간','오후 두 시 사십오 분 시계와 이십오 분짜리 오븐 타이머.',({dot,line,tag,pic,arrow,txt})=>
    dot(66,63,51,'#fdfbf5',blue)+repeat(12,i=>dot(66+43*Math.sin(i*Math.PI/6),63-43*Math.cos(i*Math.PI/6),2,blue,'none'))+
    line(66,63,29,63,ink,4)+line(66,63,91,60,red,5)+dot(66,63,4,blue,'none')+
    txt(66,129,'오후 2시 45분',16)+tag(181,46,'25분',79,butter,21)+arrow(136,86,226,86)+pic(292,65,'oven',98)+txt(292,129,'몇 시?',18,red));
  add('뒤섞인 요리책','아직 순서를 정하지 않은 오븐, 반죽 그릇, 별 모양 틀.',({triple})=>
    triple(['oven','bowl','star'],['굽기','섞기','찍기']));
  add('사탕 꾸러미','사탕 서른 개. 여섯 개를 덜고 남은 것을 네 명에게 나눈다.',({pic,tag,tray,arrow,txt})=>
    tray(10,10,140,127,rose)+repeat(30,i=>pic(25+(i%6)*22,25+Math.floor(i/6)*24,'candy',23))+
    tag(196,45,'−6',68,rose,24)+arrow(165,94,227,94)+
    repeat(4,i=>tag(263+54*(i%2),46+55*Math.floor(i/2),'?',44,mint,21))+txt(290,130,'4명',14));
  add('두 배로 달콤하게','케이크 한 개 분량은 딸기 네 개와 쿠키 세 개다. 두 개를 만들 예정이다.',({tray,pic,txt,arrow})=>
    tray(8,10,169,128,rose)+txt(92,33,'한 개 분량',18)+repeat(4,i=>pic(32+i*40,68,'berry',39))+
    repeat(3,i=>pic(50+i*42,109,'cookie',40))+arrow(189,76,216,76)+pic(250,74,'cake',64)+pic(315,74,'cake',64));
  add('마법의 맛 표현','크림을 맛보고 깃털의 감촉에 빗대는 장면.',({tray,pic,txt})=>
    tray(10,8,340,132,lilac)+pic(80,76,'cream',114)+txt(180,71,'마치',21)+pic(278,76,'feather',111));
  add('숫자 쿠키 자물쇠','4, 1, 6이 새겨진 쿠키와 비어 있는 세 자리.',({pic,txt,slots,dot})=>
    ['4','1','6'].map((n,i)=>pic(105+75*i,39,'cookie',69)+dot(105+75*i,39,15,butter,'none')+txt(105+75*i,39,n,23)).join('')+
    slots(3,111)+pic(308,110,'lock',48));
  add('등대까지 얼마나?','출발지에서 등대까지 1킬로미터. 350미터와 200미터를 차례로 이동했다.',({pic,txt,line,dot,arrow,sea})=>
    sea(117,33)+line(25,24,335,24,blue)+line(25,17,25,31,blue)+line(335,17,335,31,blue)+txt(180,11,'1 km',16)+
    line(25,92,335,92,blue,3)+[25,133.5,195.5,335].map(x=>dot(x,92,5,sky,blue)).join('')+
    pic(30,61,'ship',46)+pic(331,61,'lighthouse',50)+txt(88,72,'350 m',16)+txt(164,72,'200 m',16)+txt(260,72,'? m',21,red));
  add('선장의 비밀 편지','달섬, 별섬, 꽃섬이 왼쪽부터 늘어서 있다.',({tray,sea,dot,moon,pic,txt})=>
    tray(0,0,360,148,sky)+sea(82,68)+repeat(3,i=>dot(65+i*115,82,26,'#f9d08d','none')+txt(65+i*115,123,['달섬','별섬','꽃섬'][i],20))+
    moon(65,36,21)+pic(180,36,'star',52)+pic(295,36,'flower',56));
  const homonym=({tray,pic,txt})=>tray(10,10,340,128,sky)+pic(75,74,'pear',96)+txt(180,74,'‘배’',34)+pic(282,74,'ship',98);
  add('어느 배일까?','소리가 같은 낱말. 과일과 바다를 다니는 배.',homonym);
  add('조개가 들려준 말','배를 타고 섬으로 가는 모습.',({tray,pic,sea,dot,arrow})=>
    tray(5,5,350,138,sky)+sea(100,50)+pic(74,61,'ship',106)+arrow(150,69,223,69)+dot(294,100,38,butter,'none')+pic(294,51,'lighthouse',81));
  add('보물의 행진','보석, 열쇠, 조개를 아직 순서가 정해지지 않은 세 자리에 놓아야 한다.',({pic,slots})=>
    ['gem','key','shell'].map((name,i)=>pic(93+86*i,39,name,64)).join('')+slots(3,110));
  add('별똥별의 비밀','밤마다 2, 4, 7, 11, 16개로 늘어나는 별의 수.',({tray,pic,txt,line})=>
    tray(5,6,350,136,'#242653')+[2,4,7,11,16,'?'].map((n,i)=>{
      const x=39+56*i;
      return txt(x,120,n,20,'#fff')+(i===5?txt(x,57,'?',35,'#ffe18a'):
        repeat(n,k=>pic(x-14+(k%3)*14,91-14*Math.floor(k/3),'star',16)));
    }).join(''));
  add('로봇의 낱말 회로','체온계와 체온의 관계를 보고 저울과 짝이 되는 낱말을 찾는다.',({rect,line,dot,tag,pic,arrow})=>
    rect(43,10,15,37,'#fff',blue,8)+dot(50.5,49,11,'#ee6260',blue)+line(50.5,47,50.5,25,'#ee6260',6)+
    arrow(108,38,209,38)+tag(278,38,'체온',94,sky,22)+pic(52,108,'scale',69)+arrow(108,109,209,109)+tag(278,109,'?',94,butter,24));
  add('누가 신호를 보냈지?','세 로봇의 순서는 미정이다. 두 번째 신호를 보낸 로봇을 찾는다.',({pic,txt,tray})=>
    ['초록이','노랑이','파랑이'].map((n,i)=>tray(13+115*i,9,104,99,[mint,butter,sky][i])+pic(65+115*i,46,'robot',64)+txt(65+115*i,91,n,17)).join('')+txt(180,129,'두 번째 신호는 누구?',17));
  add('돌아올 연료','연료 75칸으로 출발한다. 달로 가는 길과 돌아오는 길에 각각 28칸을 쓴다.',({tray,pic,txt,arrow,moon})=>
    tray(4,4,352,140,sky)+pic(60,62,'rocket',79)+txt(60,118,'75칸',18)+moon(302,66,33)+txt(302,118,'달',18)+
    arrow(113,54,244,54)+arrow(244,94,113,94)+txt(180,32,'갈 때 28칸',17)+txt(180,116,'올 때 28칸',17));
  add('지구에 보내는 소식','순서를 정하기 전의 세 장면. 낙하산과 바다와 출발 로켓.',({tray,pic,path,line,txt})=>
    tray(10,12,104,124,rose)+path('M22 60 A40 40 0 0 1 102 60Z','#e74a59','#922847')+
    line(22,60,62,102)+line(102,60,62,102)+line(62,60,62,102)+pic(62,108,'rocket',33)+
    tray(127,12,104,124,sky)+pic(180,57,'rocket',48)+repeat(3,i=>path(`M135 ${80+i*15}q11 -9 22 0 t22 0 t22 0 t22 0`,'none',blue,4))+
    tray(243,12,104,124,lilac)+pic(291,90,'planet',66)+pic(315,44,'rocket',52));
  add('빛의 암호','별빛, 햇살, 달빛. 각 낱말의 첫 글자를 비교한다.',({tray,pic,dot,txt,moon,line})=>
    tray(8,10,344,128,sky)+pic(67,57,'star',64)+dot(180,57,22,'#fa963a','none')+
    repeat(8,i=>{const a=i*Math.PI/4;return line(180+27*Math.cos(a),57+27*Math.sin(a),180+34*Math.cos(a),57+34*Math.sin(a),'#de7a21',4)})+
    moon(292,57,26)+['별빛','햇살','달빛'].map((n,i)=>txt(67+113*i,111,n,19)).join(''));

  // Interactive puzzles already fill the board. Keep their enlarged guides beside the hint.
  const guide=(title,alt,draw)=>book.set(title,{alt,draw,guide:true});
  guide('창밖의 숨은 짝','왼쪽 버섯과 오른쪽 도토리 한 쌍이 기준이다. 네 쌍을 찾아야 한다.',({tray,pic,txt,dot})=>
    tray(18,18,183,112,mint)+pic(67,74,'mushroom',86)+pic(151,74,'acorn',81)+txt(274,43,'같은 짝 찾기',19)+
    repeat(4,i=>dot(225+i*34,90,13,'white',green)+txt(225+i*34,90,i+1,17)));
  guide('다람쥐의 보물 상자','세 줄의 그림에서 모양과 개수를 비교해 비어 있는 칸을 찾는다.',({rect,pic,txt})=>
    ['carrot','flower','acorn','flower','acorn','carrot','acorn','carrot',''].map((s,i)=>{
      const x=13+i%3*113,y=6+Math.floor(i/3)*46,n=[1,2,3,3,1,2,2,3,0][i];
      return rect(x,y,106,43,s?'white':butter,'#af9c70',9)+(s?repeat(n,j=>pic(x+53+(j-(n-1)/2)*32,y+21,s,35)):txt(x+53,y+21,'?',23));
    }).join(''));
  const reverse=name=>({pic,txt,arrow,spots})=>pic(41,33,name,47)+txt(196,32,'맨 끝부터 거꾸로',20)+spots(4,83,[3])+arrow(303,127,57,127,red);
  guide('거꾸로 간식 가게','간식 네 가지가 있던 자리를 오른쪽에서 왼쪽으로 되짚는다.',reverse('cake'));
  guide('매듭이 풀린 목걸이','구슬 네 개의 자리를 오른쪽 끝부터 되짚는다.',reverse('shell'));
  guide('꼬마 선장님','조개, 보석, 별 순서대로 화살표를 맞춘다.',({pic,arrow,txt})=>
    ['shell','gem','star'].map((name,i)=>pic(58+i*122,61,name,76)+txt(58+i*122,120,['조개','보석','별'][i],19)).join('')+arrow(111,61,131,61)+arrow(232,61,252,61));
  guide('비밀 바닷길','출발 위치는 왼쪽 위, 자물쇠는 오른쪽 아래다. 조개 칸에는 가지 못한다.',({rect,pic,txt,arrow})=>
    repeat(16,i=>{
      const x=16+i%4*34,y=7+Math.floor(i/4)*34;
      const name=i===0?'key':i===15?'lock':[2,4,10,12,14].includes(i)?'shell':'';
      return rect(x,y,32,32,sky,blue)+(name?pic(x+16,y+16,name,32):'');
    })+arrow(244,49,244,22)+arrow(244,62,244,88)+arrow(237,55,209,55)+arrow(252,55,280,55)+txt(244,116,'한 칸씩 이동',19));
  guide('보물 상자의 암호','아홉 보물을 보고 조개, 보석, 별의 개수를 센다.',({pic,tray,txt})=>
    tray(7,5,146,138,lilac)+['gem','shell','star','shell','gem','gem','star','gem','shell'].map((n,i)=>pic(35+i%3*45,30+Math.floor(i/3)*44,n,43)).join('')+
    ['shell','gem','star'].map((n,i)=>pic(196+61*i,60,n,49)+txt(196+61*i,104,'?',22)).join(''));
  guide('빙글빙글 별자리','보기 별자리만 시계 방향으로 90도 돌린다.',({rect,pic,path,txt})=>
    repeat(9,i=>{
      const x=17+i%3*43,y=10+Math.floor(i/3)*43;
      return rect(x,y,41,41,ink,blue)+([0,1,3,7].includes(i)?pic(x+20,y+20,'star',35):'');
    })+path('M204 31Q286 31 286 98M274 86L286 98L298 86','none',blue,5)+txt(220,78,'90°',24)+txt(241,125,'시계 방향',17));
  guide('눈을 맞춘 물고기','물고기의 머리가 서로를 향할 때 두 눈이 안쪽에 모인다.',({dot,path,txt,tray})=>
    tray(8,9,344,130,sky)+[0,1].map(i=>`<g transform="translate(${i?360:0} 0) scale(${i?-1:1} 1)">`+
    path('M83 58L40 35V80Z',i?'#1688a2':'#e27337','none')+dot(116,58,38,i?'#169db0':'#f79a41','none')+dot(136,50,8,'white',ink)+dot(139,51,4,ink,'none')+'</g>').join('')+txt(180,117,'서로 마주 보기',19));
  guide('떨어진 그물추','그물마다 추 네 개씩 세 묶음. 떨어진 추는 다섯 개다.',({line,dot,txt,tag})=>
    repeat(3,i=>{
      const x=14+i*115;
      return repeat(5,k=>line(x+24*k,14,x+24*k,61,blue)+line(x,14+11*k,x+96,14+11*k,blue))+
        repeat(4,k=>line(x+12+24*k,59,x+12+24*k,71,blue)+dot(x+12+24*k,78,9,'#8588a1',ink));
    })+tag(180,118,'파도에 5개 떨어짐',174,rose));
  guide('빙글빙글 빗살무늬','토기 위쪽 네 조각의 점과 무늬가 향하는 방향을 본다.',({rect,dot,path,txt})=>
    repeat(4,i=>`<g transform="translate(${51+86*i} 61) rotate(${i*90})">`+rect(-33,-33,66,66,butter,'#b85c28',10)+
      dot(0,-22,4,'#85401e','none')+path('M-22 4L0 -12L22 4M-22 20L0 4L22 20','none','#85401e',5)+'</g>')+txt(180,121,'점이 향한 쪽을 비교해 봐',18));
  guide('토기 조각의 자리','두 줄과 한 줄은 붙어야 하고 네 줄은 끝에 놓지 못한다.',({tag,slots,txt})=>
    tag(57,39,'2줄',57,butter)+tag(117,39,'1줄',57,butter)+txt(245,39,'4줄은 양 끝에 못 와',17)+slots(4,105));
  guide('해님 돌문의 여덟 돌','맨 위 8번 돌에서 시계 방향 일곱 칸, 반대로 두 칸, 다시 시계 방향 네 칸을 간다.',({dot,txt,tag})=>
    repeat(8,i=>{const a=i*Math.PI/4,x=79+52*Math.sin(a),y=74-52*Math.cos(a);return dot(x,y,15,i?'white':butter,blue)+txt(x,y,i||8,17)})+
    ['시계 방향 7칸','반대 방향 2칸','시계 방향 4칸'].map((s,i)=>tag(249,31+i*43,s,162,i===1?rose:sky,17)).join(''));


  // The Moonlight cases use the same reference plate, including for memory transformations.
  add('덜컹! 가방이 흔들려','다섯 자리 가운데 두 번째와 네 번째만 서로 바꾼다.',({spots,path,txt})=>
    spots(5,88,[1,3])+path('M116 57 C115 13 245 13 244 57 M109 48 L116 57 L123 48 M237 48 L244 57 L251 48','none',red,3)+txt(180,130,'두 자리만 바꾸기',17));
  add('가방 속 간식 상자','쿠키 여섯 개씩 세 봉지와 낱개 두 개를 네 칸에 나누는 그림.',({tray,pic,rect,txt})=>
    repeat(3,i=>tray(13+i*87,9,80,65,butter)+repeat(6,k=>pic(28+i*87+k%3*25,28+Math.floor(k/3)*28,'cookie',27)))+
    pic(290,38,'cookie',31)+pic(325,38,'cookie',31)+
    repeat(4,i=>rect(13+i*85,89,78,48,'white','#b99875',9)+txt(52+i*85,113,'?',23)));
  add('낱말로 뽑는 승차권','기차표마다 끝 글자와 다음 표의 첫 글자가 이어진다.',({rect,txt,dot,line})=>
    repeat(3,i=>{
      const x=9+119*i;
      return rect(x,28,104,91,[mint,butter,rose][i],'#a67a66',10)+line(x+16,35,x+16,112,'#b89981')+
        dot(x+42,75,15,['white','#73b9fc','#fa9d93'][i],'#604987')+dot(x+80,75,15,['#73b9fc','#fa9d93','white'][i],'#604987')+
        txt(x+42,75,['?','가','나'][i],19)+txt(x+80,75,['가','나','?'][i],19);
    })+txt(180,133,'예시',15,ink));
  add('찢어진 리본 표','후보 수는 6부터 9까지. 두 개씩 묶으면 하나가 남고 세 개씩은 딱 맞는다.',({tag,dot,txt})=>
    repeat(4,i=>tag(71+i*73,27,i+6,58,lilac,21))+
    repeat(2,i=>repeat(i+2,j=>dot(50+22*j,77+43*i,9,i?butter:rose,red))+txt(215,77+43*i,i?'셋씩 딱 맞게':'둘씩 묶고 1개 남음',18)));
  add('불빛을 따라 종점까지','일곱 역을 잇는 열차 노선과 이동 거리 세 정거장.',({line,dot,txt,arrow})=>
    line(33,76,327,76,'#8a76ae',7)+repeat(7,i=>dot(33+49*i,76,13,i===0?mint:i===6?butter:'#fff',ink)+txt(33+49*i,76,i+1,16))+
    txt(33,112,'출발',17)+txt(327,112,'종점',17)+txt(106,28,'세 정거장 이동',18)+arrow(33,49,180,49));
  const mirror=(label,cut)=>({tray,pic,line,rect,txt},q)=>
    tray(11,10,128,128,lilac)+repeat(16,i=>{
      const x=21+i%4*28,y=20+Math.floor(i/4)*28;
      return rect(x,y,25,25,i===15&&cut?rose:'#fff','#b4a5d2',4)+(q.pattern[i]==='1'?pic(x+12.5,y+12.5,'star',25):'');
    })+line(75,12,75,136,red,2.4)+txt(248,50,label,19)+txt(248,87,cut?'오른쪽 아래는 비워 두기':'위아래는 그대로',16,blue);
  add('창에 비친 노선도','보기의 네 줄을 왼쪽과 오른쪽이 뒤바뀌게 옮긴다.',mirror('왼쪽과 오른쪽 바꾸기',false));
  add('거울 우표 앨범','왼쪽 두 세로줄을 거울 기준으로 복사하고 오른쪽 아래는 비운다.',mirror('오른쪽에 비추기',true));
  const lock=(tags)=>({slots,tag,line,pic})=>
    repeat(3,i=>tag(64+116*i,35,tags[i],108,[butter,mint,rose][i],16)+line(64+i*116,55,126+54*i,81,'#98779d',2))+
    slots(3,106)+pic(45,103,'lock',50)+pic(309,104,'key',50);
  add('달빛 열차의 잠긴 문','앞에서부터 작은 두 수의 합, 가장 큰 수와 두 번째로 큰 수의 차, 가장 큰 수와 가장 작은 수의 차.',lock(['작은 둘의 합','큰 둘의 차','최대 − 최소']));
  add('번진 안내문','첫소리 ㅂ과 마지막 글자 받침, 두 조건을 모두 만족하는 편지만 넣는다.',({path,rect,tag,txt})=>
    rect(13,28,122,92,butter,'#a96624',10)+path('M14 36L74 80L134 36','none','#ab641a',3)+
    tag(74,82,'?',38,rose,23)+tag(247,42,'첫소리 ㅂ',158,mint,19)+txt(247,74,'+',22)+tag(247,106,'끝 글자에 받침',158,lilac,18));
  add('문어의 도장','방울, 바닷물, 별빛을 글자마다 따로 찍는다. 받침이 있으면 한 번, 없으면 두 번.',({pic,tag,txt,dot})=>
    pic(50,71,'octopus',82)+['방','울','바','닷','물','별','빛'].map((s,i)=>tag(109+i*33+(i>1?5:0)+(i>4?6:0),37,s,30,i<2?mint:i<5?butter:rose,19)).join('')+
    txt(167,84,'받침 있음',17)+dot(253,84,9,'#d4406e',red)+txt(167,119,'받침 없음',17)+dot(253,119,9,'#d4406e',red)+dot(278,119,9,'#d4406e',red));
  add('물결에 밀린 우표','맨 오른쪽 우표를 맨 앞에 옮긴다. 남은 네 우표의 순서는 그대로다.',({spots,path,txt})=>
    spots(5,88,[4])+path('M307 58V33H19V71M13 63L19 71L25 63','none',red,3)+txt(180,128,'맨 끝에서 맨 앞으로',17));
  add('배달 가방에 쏙','무게가 다른 다섯 꾸러미. 조개와 산호는 붙어 있고 더 무거운 것이 오른쪽이다.',({pic,tag,arrow,txt})=>
    pic(53,48,'scale',76)+tag(177,46,'조개',77,sky)+tag(258,46,'산호',77,rose)+
    txt(60,112,'가벼움',18)+arrow(108,112,254,112)+txt(304,112,'무거움',18));
  add('진주 한 알의 무게','소라 하나는 조개 셋. 소라 둘과 진주 둘은 조개 열넷.',({tag,pic,txt,dot})=>
    tag(100,38,'소라 1',105,sky)+txt(184,38,'=',25)+pic(232,38,'shell',41)+txt(284,38,'× 3',22)+
    tag(54,106,'소라 2',76,sky)+txt(107,106,'+',20)+dot(133,106,12,'#fff','#876295')+dot(161,106,12,'#fff','#876295')+
    txt(197,106,'=',25)+pic(237,106,'shell',41)+txt(291,106,'× 14',22));
  add('출구로 온 편지','첫 두 자리의 합이 11이고 뒤 두 자리의 차이가 1인 암호.',({rect,slots,txt,pic})=>
    rect(97,33,110,66,butter,'#b27636',15)+rect(151,53,110,65,'#bfe7f7','#4260a7',15)+slots(3,75)+txt(150,16,'합 11',19)+txt(205,133,'차이 1',19)+pic(49,75,'shell',53)+pic(311,75,'key',56));
  add('황금 종을 칠 새들','다섯 자리 양 끝은 까로 시작하는 새다. 참새 바로 뒤에 제비가 선다.',({tag,txt,pic})=>
    repeat(5,i=>tag(44+i*68,36,i===0||i===4?'까…':'?',57,i===0||i===4?butter:lilac,19))+
    pic(66,103,'bell',60)+tag(157,104,'참새',75,mint)+tag(236,104,'제비',75,sky));
  add('아홉 시의 비밀','8시 46분부터 9시 20분까지 7분 간격. 9시 정각에는 소리가 없다.',({pic,line,dot,txt})=>
    line(42,84,318,84,blue,4)+[[42,'8시 46분'],[156,'9시'],[318,'9시 20분']].map(([x,s])=>dot(x,84,7,butter,blue)+txt(x,112,s,16)).join('')+
    pic(42,42,'bell',48)+pic(156,42,'star',46)+txt(156,132,'빛만',14,red)+txt(275,45,'7분마다',19));
  add('돌아가는 불빛판','시계 방향으로 90도 회전한 뒤 맨 윗줄이 꺼진다.',({rect,pic,path,txt},q)=>
    repeat(16,i=>{const x=20+i%4*26,y=21+Math.floor(i/4)*26;return rect(x,y,24,24,'#fff','#b3a5d2',3)+(q.pattern[i]==='1'?pic(x+12,y+12,'star',24):'')})+
    path('M145 71A35 35 0 0 1 215 71M205 60L215 71L222 58','none',blue,4)+txt(179,97,'90°',22,blue)+
    repeat(16,i=>rect(237+i%4*26,21+Math.floor(i/4)*26,24,24,i<4?rose:'#fff','#b3a5d2',3))+
    txt(289,133,'윗줄 끄기',14,red));
  add('사라진 톱니 수','톱니가 열두 개인 큰 바퀴가 두 바퀴, 작은 바퀴가 세 바퀴 돈다.',({dot,line,txt,tag})=>
    repeat(12,i=>{const a=i*Math.PI/6;return line(70+42*Math.cos(a),73+42*Math.sin(a),70+52*Math.cos(a),73+52*Math.sin(a),'#ae6b13',10)})+
    dot(70,73,43,butter,'#ae6b13')+txt(70,73,'12개',20)+dot(158,73,34,mint,green)+txt(158,73,'?',28)+
    tag(277,47,'큰 쪽 2바퀴',123,butter,18)+tag(277,101,'작은 쪽 3바퀴',123,mint,17));
  add('뒤집힌 별자리','다섯 그림 가운데 하나는 따로 두고, 나머지를 오른쪽부터 되짚는다.',({spots,arrow,pic,txt})=>
    spots(5,43,[2])+arrow(300,92,214,92)+arrow(149,92,64,92)+arrow(180,70,180,109,red)+txt(180,130,'맨 마지막',16,red)+pic(324,113,'scope',42));
  add('두 빛이 만나는 별','1부터 20까지 표시판 위로 별빛은 2부터 세 칸씩, 달빛은 4부터 두 칸씩 이동한다.',({ruler,pic,moon,txt})=>
    pic(31,31,'star',40)+txt(105,32,'2부터 +3',17)+moon(200,31,16,'#fffaf0')+txt(281,32,'4부터 +2',17)+ruler(10,1,16,62,33)+ruler(10,11,16,100,33));
  add('시계탑의 세 바늘','왼쪽은 톱니바퀴에서 가운데를 뺀 수, 가운데는 종과 망원경의 차, 오른쪽은 가운데의 두 배.',lock(['톱니 − 가운데','종과 별의 차','가운데 × 2']));
  add('마을의 밤을 밝혀 줘','가로와 세로 각 줄의 합을 15로 맞춘다. 달빛 조각 세 개의 자리는 고정이다.',({rect,txt,pic,arrow},q)=>
    repeat(9,i=>{
      const x=38+35*(i%3),y=10+35*Math.floor(i/3);
      const n=[0,5,2].indexOf(i);
      return rect(x,y,32,32,n<0?'#fff':butter,'#896aac',7)+(n<0?'':txt(x+16,y+16,q.pieces[n],21));
    })+
    repeat(3,i=>txt(160,26+35*i,'15',17,blue)+txt(54+35*i,130,'15',17,blue))+
    pic(261,46,'star',57)+txt(261,90,'가로도 15',19)+txt(261,117,'세로도 15',19));
})();
