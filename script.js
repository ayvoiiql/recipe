const recipes = [
  {
    id:1, emoji:"🥗", bg:"#E4EFDD",
    title:"닭가슴살 그릭샐러드", tags:["저칼로리","고단백"],
    time:"15분", kcal:320, carb:18, protein:38, fat:9,
    ingredients:["닭가슴살 120g","그릭요거트 100g","방울토마토 6개","오이 1/2개","올리브오일 1작은술"],
    steps:["닭가슴살을 삶아 한입 크기로 찢는다.","채소를 손질해 한입 크기로 썬다.","그릭요거트와 올리브오일을 섞어 드레싱을 만든다.","모든 재료를 그릇에 담고 드레싱을 두른다."]
  },
  {
    id:2, emoji:"🍲", bg:"#FBE7DC",
    title:"두부 순두부찌개", tags:["저칼로리","저탄수"],
    time:"20분", kcal:280, carb:14, protein:22, fat:12,
    ingredients:["순두부 1팩","두부 1/2모","애호박 1/4개","대파 1/2대","고춧가루 1큰술"],
    steps:["냄비에 물과 고춧가루를 넣고 끓인다.","애호박과 두부를 썰어 넣는다.","순두부를 부드럽게 풀어 넣는다.","대파를 올리고 한소끔 더 끓인다."]
  },
  {
    id:3, emoji:"🍳", bg:"#FFF3D6",
    title:"고단백 오트밀 에그머핀", tags:["고단백","다이어트간식"],
    time:"25분", kcal:210, carb:16, protein:19, fat:7,
    ingredients:["계란 4개","오트밀 30g","시금치 한줌","파프리카 1/4개","저지방 치즈 20g"],
    steps:["오븐을 180도로 예열한다.","계란을 풀고 오트밀, 채소를 섞는다.","머핀틀에 부어 치즈를 올린다.","18분간 굽는다."]
  },
  {
    id:4, emoji:"🥑", bg:"#E6F0E0",
    title:"아보카도 닭가슴살 랩", tags:["고단백","저탄수"],
    time:"10분", kcal:350, carb:22, protein:30, fat:15,
    ingredients:["통밀 또띠아 1장","닭가슴살 100g","아보카도 1/2개","양상추 한줌","살사소스 1큰술"],
    steps:["또띠아를 살짝 데운다.","닭가슴살을 슬라이스한다.","모든 재료를 또띠아 위에 올린다.","돌돌 말아 반으로 자른다."]
  },
  {
    id:5, emoji:"🍓", bg:"#FBE3E6",
    title:"그릭요거트 베리볼", tags:["다이어트간식","저칼로리"],
    time:"5분", kcal:180, carb:24, protein:14, fat:4,
    ingredients:["그릭요거트 150g","블루베리 한줌","딸기 4개","아몬드 슬라이스 5g","꿀 1작은술"],
    steps:["그릇에 그릭요거트를 담는다.","베리류를 씻어 올린다.","아몬드와 꿀을 뿌린다."]
  },
  {
    id:6, emoji:"🍤", bg:"#FDE9E1",
    title:"새우 가지볶음", tags:["저칼로리","고단백"],
    time:"18분", kcal:260, carb:12, protein:26, fat:9,
    ingredients:["새우 150g","가지 1개","마늘 2쪽","간장 1큰술","참기름 약간"],
    steps:["가지를 도톰하게 썰어 소금에 절인다.","팬에 마늘을 볶다 새우를 넣는다.","가지를 넣고 간장으로 간한다.","참기름을 둘러 마무리한다."]
  },
  {
    id:7, emoji:"🥬", bg:"#E7F1DE",
    title:"두부면 비빔국수", tags:["저칼로리","저탄수"],
    time:"12분", kcal:230, carb:15, protein:20, fat:8,
    ingredients:["두부면 1팩","오이채 1/2개","상추 한줌","고추장 1큰술","식초 1작은술"],
    steps:["두부면을 끓는 물에 살짝 데친다.","채소를 채썬다.","양념장을 만들어 버무린다.","그릇에 담아 채소를 올린다."]
  },
  {
    id:8, emoji:"🍗", bg:"#FFEFD8",
    title:"닭가슴살 스테이크", tags:["고단백","저탄수"],
    time:"20분", kcal:310, carb:6, protein:42, fat:11,
    ingredients:["닭가슴살 150g","브로콜리 80g","마늘 1쪽","올리브오일 1큰술","후추 약간"],
    steps:["닭가슴살에 소금후추로 밑간한다.","팬에 올리브오일을 두르고 굽는다.","브로콜리를 데친다.","접시에 함께 담는다."]
  },
  {
    id:9, emoji:"🥣", bg:"#F2E9DA",
    title:"단백질 오버나이트 오트밀", tags:["고단백","다이어트간식"],
    time:"5분 (+밤새 불리기)", kcal:290, carb:34, protein:24, fat:7,
    ingredients:["오트밀 50g","무가당 두유 150ml","프로틴파우더 1스쿱","치아씨드 1작은술","바나나 1/2개"],
    steps:["모든 재료를 병에 넣고 섞는다.","냉장고에 밤새 둔다.","아침에 바나나를 슬라이스해 올린다."]
  },
  {
    id:10, emoji:"🐟", bg:"#E3EEF0",
    title:"연어 스테이크 샐러드", tags:["고단백","저탄수"],
    time:"15분", kcal:340, carb:10, protein:32, fat:18,
    ingredients:["연어 120g","루꼴라 한줌","방울토마토 5개","레몬 1/4개","올리브오일 1큰술"],
    steps:["연어에 소금후추로 간한다.","팬에 노릇하게 굽는다.","채소와 함께 담는다.","레몬즙과 올리브오일을 뿌린다."]
  },
  {
    id:11, emoji:"🌯", bg:"#EAF1DF",
    title:"현미밥 채소 비빔밥", tags:["저칼로리","저탄수"],
    time:"15분", kcal:300, carb:38, protein:14, fat:7,
    ingredients:["현미밥 120g","시금치나물 30g","당근채 30g","계란 1개","고추장 1작은술"],
    steps:["채소를 각각 무친다.","계란후라이를 만든다.","현미밥 위에 채소를 올린다.","계란과 고추장을 더한다."]
  },
  {
    id:12, emoji:"🍫", bg:"#EFE2D6",
    title:"단백질 초코볼", tags:["다이어트간식","고단백"],
    time:"15분", kcal:160, carb:12, protein:11, fat:7,
    ingredients:["프로틴파우더 2스쿱","땅콩버터 2큰술","오트밀 가루 30g","무가당 코코아 1큰술","아몬드밀크 약간"],
    steps:["모든 재료를 섞어 반죽한다.","한입 크기로 동그랗게 빚는다.","냉장고에 30분 굳힌다."]
  },
  {
    id:13, emoji:"🥒", bg:"#E5F0E5",
    title:"그릭요거트 오이딥", tags:["다이어트간식","저칼로리"],
    time:"8분", kcal:120, carb:9, protein:10, fat:4,
    ingredients:["그릭요거트 100g","오이 1/2개","마늘 1/2쪽(다진것)","딜 약간","소금 약간"],
    steps:["오이를 강판에 갈아 물기를 짠다.","그릭요거트와 재료를 섞는다.","채소 스틱과 함께 낸다."]
  },
  {
    id:14, emoji:"🍱", bg:"#FBEAD9",
    title:"두부 스테이크 도시락", tags:["고단백","저칼로리"],
    time:"20분", kcal:270, carb:14, protein:24, fat:11,
    ingredients:["두부 1모","간장 1큰술","청경채 4잎","현미밥 100g","참깨 약간"],
    steps:["두부를 도톰하게 썰어 팬에 굽는다.","간장 양념을 끼얹는다.","청경채를 살짝 볶는다.","도시락에 함께 담는다."]
  },
  {
    id:15, emoji:"🥕", bg:"#F4ECD8",
    title:"당근라페 통밀샌드위치", tags:["저칼로리","저탄수"],
    time:"15분", kcal:280, carb:30, protein:13, fat:9,
    ingredients:["통밀빵 2장","당근 1개","식초 1큰술","크림치즈 1큰술","후추 약간"],
    steps:["당근을 채썰어 식초에 절인다.","빵에 크림치즈를 바른다.","당근라페를 올려 샌드한다."]
  },
  {
    id:16, emoji:"🍵", bg:"#E6EEDD",
    title:"단백질 말차 스무디", tags:["다이어트간식","고단백"],
    time:"5분", kcal:190, carb:18, protein:20, fat:4,
    ingredients:["말차가루 1작은술","바나나 1/2개","그릭요거트 80g","아몬드밀크 150ml","프로틴파우더 1/2스쿱"],
    steps:["모든 재료를 블렌더에 넣는다.","부드러워질 때까지 갈아준다.","컵에 담아 바로 마신다."]
  },
  {
    id:17, emoji:"🍳", bg:"#FFF0DC",
    title:"채소 듬뿍 계란찜", tags:["저칼로리","고단백"],
    time:"15분", kcal:200, carb:8, protein:16, fat:11,
    ingredients:["계란 3개","당근 약간","애호박 약간","대파 약간","멸치육수 100ml"],
    steps:["계란을 풀고 육수와 섞는다.","채소를 잘게 다져 넣는다.","찜기에 12분간 찐다."]
  },
  {
    id:18, emoji:"🥩", bg:"#FBE4DD",
    title:"저지방 소고기 채소볶음", tags:["고단백","저탄수"],
    time:"18분", kcal:330, carb:13, protein:35, fat:14,
    ingredients:["저지방 소고기 130g","파프리카 1/2개","양파 1/4개","간장 1큰술","마늘 1쪽"],
    steps:["소고기를 얇게 썬다.","팬에 마늘을 볶다 소고기를 넣는다.","채소를 넣고 간장으로 간한다."]
  },
  {
    id:19, emoji:"🍠", bg:"#F6E9D5",
    title:"고구마 닭가슴살 볼", tags:["저칼로리","고단백"],
    time:"25분", kcal:310, carb:32, protein:28, fat:6,
    ingredients:["고구마 150g","닭가슴살 100g","그릭요거트 1큰술","파슬리 약간","소금 약간"],
    steps:["고구마를 쪄서 으깬다.","닭가슴살을 삶아 찢는다.","모든 재료를 볼에 담아 섞는다."]
  },
  {
    id:20, emoji:"🍇", bg:"#F2E6EE",
    title:"코티지치즈 과일볼", tags:["다이어트간식","저칼로리"],
    time:"5분", kcal:150, carb:17, protein:13, fat:3,
    ingredients:["코티지치즈 100g","포도 한줌","블루베리 한줌","꿀 1작은술","민트잎 약간"],
    steps:["그릇에 코티지치즈를 담는다.","과일을 씻어 올린다.","꿀을 뿌리고 민트로 장식한다."]
  }
];

let activeFilter = "all";
let exploreFilter = "all";
let searchQuery = "";
let todayKcal = 0;
let goalKcal = 1500;
const ringCircumference = 238.76;
let mealLog = []; // {recipeId, title, emoji, bg, kcal}
let favorites = new Set();

const recommendedIds = [1,3,5,9,16]; // 오늘의 추천 5개 (균형 잡힌 구성)

function renderList(){
  const list = document.getElementById('recipeList');
  const recommended = recipes.filter(r => recommendedIds.includes(r.id));
  const filtered = activeFilter === "all" ? recommended : recommended.filter(r => r.tags.includes(activeFilter));
  document.getElementById('resultCount').textContent = `${filtered.length}개 레시피`;
  list.innerHTML = filtered.length ? renderCards(filtered) : `<div class="log-empty"><span class="emoji">🍽️</span>해당 태그의 추천 레시피가 없어요<br>탐색 탭에서 더 찾아보세요</div>`;
  bindCardClicks(list);
}

function renderExploreList(){
  const list = document.getElementById('exploreList');
  let filtered = exploreFilter === "all" ? recipes : recipes.filter(r => r.tags.includes(exploreFilter));
  if(searchQuery.trim()){
    filtered = filtered.filter(r => r.title.includes(searchQuery.trim()));
  }
  document.getElementById('exploreCount').textContent = `${filtered.length}개 레시피`;
  list.innerHTML = filtered.length ? renderCards(filtered) : `<div class="log-empty"><span class="emoji">🔍</span>검색 결과가 없어요</div>`;
  bindCardClicks(list);
}

function renderCards(arr){
  return arr.map(r => `
    <div class="recipe-card" tabindex="0" role="button" data-id="${r.id}">
      <div class="thumb" style="background:${r.bg}">${r.emoji}</div>
      <div class="r-info">
        <div class="r-title">${r.title}</div>
        <div class="r-meta"><span>⏱ ${r.time}</span><span>${r.tags.join(' · ')}</span></div>
      </div>
      <div class="r-kcal">
        <span class="num">${r.kcal}</span>
        <span class="unit">kcal</span>
      </div>
    </div>
  `).join('');
}

function bindCardClicks(container){
  container.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => openModal(parseInt(card.dataset.id)));
    card.addEventListener('keydown', e => { if(e.key === 'Enter') openModal(parseInt(card.dataset.id)); });
  });
}

function updateRing(){
  const pct = Math.min(todayKcal / goalKcal, 1);
  const fillLength = ringCircumference * pct;

  const totalCarb = mealLog.reduce((s,m)=>s+m.carb,0);
  const totalProtein = mealLog.reduce((s,m)=>s+m.protein,0);
  const totalFat = mealLog.reduce((s,m)=>s+m.fat,0);
  const carbKcal = totalCarb*4, proteinKcal = totalProtein*4, fatKcal = totalFat*9;
  const macroSum = carbKcal + proteinKcal + fatKcal;

  let carbLen = 0, proteinLen = 0, fatLen = 0;
  if(macroSum > 0){
    carbLen = fillLength * (carbKcal/macroSum);
    proteinLen = fillLength * (proteinKcal/macroSum);
    fatLen = fillLength - carbLen - proteinLen;
  }

  const ringCarb = document.getElementById('ringCarb');
  const ringProtein = document.getElementById('ringProtein');
  const ringFat = document.getElementById('ringFat');

  ringCarb.setAttribute('stroke-dasharray', `${carbLen} ${ringCircumference - carbLen}`);
  ringCarb.setAttribute('stroke-dashoffset', '0');

  ringProtein.setAttribute('stroke-dasharray', `${proteinLen} ${ringCircumference - proteinLen}`);
  ringProtein.setAttribute('stroke-dashoffset', `${-carbLen}`);

  ringFat.setAttribute('stroke-dasharray', `${fatLen} ${ringCircumference - fatLen}`);
  ringFat.setAttribute('stroke-dashoffset', `${-(carbLen + proteinLen)}`);

  document.getElementById('kcalText').textContent = `${todayKcal} / ${goalKcal} kcal`;
}

function openModal(id){
  const r = recipes.find(x => x.id === id);
  const modal = document.getElementById('modal');
  const totalMacroKcal = r.carb*4 + r.protein*4 + r.fat*9;
  const carbPct = Math.round(r.carb*4/totalMacroKcal*100);
  const proteinPct = Math.round(r.protein*4/totalMacroKcal*100);
  const fatPct = 100 - carbPct - proteinPct;
  const isFav = favorites.has(r.id);

  modal.innerHTML = `
    <div class="modal-hero" style="background:${r.bg}">
      ${r.emoji}
      <button class="modal-close" id="closeBtn">✕</button>
    </div>
    <div class="modal-body">
      <div style="display:flex; justify-content:space-between; align-items:flex-start;">
        <h3>${r.title}</h3>
        <button id="favBtn" style="background:none;border:none;font-size:22px;cursor:pointer;">${isFav ? '❤️' : '🤍'}</button>
      </div>
      <div class="modal-meta">⏱ ${r.time} · ${r.tags.join(' · ')} · ${r.kcal} kcal</div>

      <div class="macro-bars">
        <div class="macro-row">
          <span class="m-label">탄수화물</span>
          <div class="bar-track"><div class="bar-fill" style="width:${carbPct}%; background:var(--carb)"></div></div>
          <span class="m-val">${r.carb}g</span>
        </div>
        <div class="macro-row">
          <span class="m-label">단백질</span>
          <div class="bar-track"><div class="bar-fill" style="width:${proteinPct}%; background:var(--protein)"></div></div>
          <span class="m-val">${r.protein}g</span>
        </div>
        <div class="macro-row">
          <span class="m-label">지방</span>
          <div class="bar-track"><div class="bar-fill" style="width:${fatPct}%; background:var(--fat)"></div></div>
          <span class="m-val">${r.fat}g</span>
        </div>
      </div>

      <div class="ingredients">
        <h4>재료</h4>
        <ul>${r.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>

      <div class="steps">
        <h4>조리 순서</h4>
        <ol>${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      </div>

      <button class="save-btn" id="saveBtn">오늘 식단에 추가하기</button>
    </div>
  `;

  document.getElementById('overlay').classList.add('open');
  document.getElementById('closeBtn').addEventListener('click', closeModal);
  document.getElementById('favBtn').addEventListener('click', (e) => {
    if(favorites.has(r.id)){ favorites.delete(r.id); e.target.textContent = '🤍'; }
    else { favorites.add(r.id); e.target.textContent = '❤️'; }
    updateMyStats();
  });
  document.getElementById('saveBtn').addEventListener('click', (e) => {
    todayKcal += r.kcal;
    mealLog.push({recipeId:r.id, title:r.title, emoji:r.emoji, bg:r.bg, kcal:r.kcal, carb:r.carb, protein:r.protein, fat:r.fat, date:getDateStr(new Date())});
    updateRing();
    renderLogScreen();
    updateMyStats();
    e.target.textContent = "식단에 추가됨 ✓";
    e.target.classList.add('saved');
    e.target.disabled = true;
    showToast(`${r.title} 추가됨`);
  });
}

function closeModal(){
  document.getElementById('overlay').classList.remove('open');
}

document.getElementById('overlay').addEventListener('click', e => {
  if(e.target.id === 'overlay') closeModal();
});

document.getElementById('filters').addEventListener('click', e => {
  if(!e.target.classList.contains('chip')) return;
  document.querySelectorAll('#filters .chip').forEach(c => c.classList.remove('active'));
  e.target.classList.add('active');
  activeFilter = e.target.dataset.filter;
  renderList();
});

document.getElementById('exploreTags').addEventListener('click', e => {
  if(!e.target.classList.contains('chip')) return;
  document.querySelectorAll('#exploreTags .chip').forEach(c => c.classList.remove('active'));
  e.target.classList.add('active');
  exploreFilter = e.target.dataset.filter;
  renderExploreList();
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderExploreList();
});

/* ---- LOG SCREEN ---- */
const weekDays = ['일','월','화','수','목','금','토'];

function pad(n){ return n.toString().padStart(2,'0'); }
function getDateStr(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function isSameDate(a,b){ return getDateStr(a) === getDateStr(b); }

let selectedLogDate = getDateStr(new Date());
let calViewDate = new Date(); // month currently shown in calendar
let calendarOpen = false;

function dateHasLog(dateStr){
  return mealLog.some(m => m.date === dateStr);
}

function renderWeekStrip(){
  const strip = document.getElementById('weekStrip');
  const today = new Date();
  let html = '';
  for(let i=-3; i<=3; i++){
    const d = new Date(today);
    d.setDate(today.getDate()+i);
    const dStr = getDateStr(d);
    const isToday = isSameDate(d, today);
    const isSelected = dStr === selectedLogDate;
    html += `<div class="day-pill ${isToday?'today':''} ${isSelected?'selected':''}" data-date="${dStr}">
      <span>${weekDays[d.getDay()]}</span>
      <span class="d-num">${d.getDate()}</span>
    </div>`;
  }
  strip.innerHTML = html;
  strip.querySelectorAll('.day-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedLogDate = pill.dataset.date;
      renderWeekStrip();
      renderLogScreen();
    });
  });
}

function renderCalendar(){
  const grid = document.getElementById('calendarGrid');
  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const today = new Date();

  let cells = '';
  for(let i=0; i<startOffset; i++){
    cells += `<div class="cal-day empty"></div>`;
  }
  for(let day=1; day<=daysInMonth; day++){
    const d = new Date(year, month, day);
    const dStr = getDateStr(d);
    const isToday = isSameDate(d, today);
    const isSelected = dStr === selectedLogDate;
    const hasLog = dateHasLog(dStr);
    cells += `<div class="cal-day ${isToday?'today':''} ${isSelected?'selected':''}" data-date="${dStr}">
      ${day}${hasLog ? '<span class="cal-dot"></span>' : ''}
    </div>`;
  }

  grid.innerHTML = `
    <div class="cal-header">
      <button id="calPrev">‹</button>
      <span class="cal-title">${year}년 ${month+1}월</span>
      <button id="calNext">›</button>
    </div>
    <div class="cal-weekdays">${weekDays.map(w => `<span>${w}</span>`).join('')}</div>
    <div class="cal-days">${cells}</div>
  `;

  document.getElementById('calPrev').addEventListener('click', () => {
    calViewDate = new Date(year, month-1, 1);
    renderCalendar();
  });
  document.getElementById('calNext').addEventListener('click', () => {
    calViewDate = new Date(year, month+1, 1);
    renderCalendar();
  });
  grid.querySelectorAll('.cal-day:not(.empty)').forEach(cell => {
    cell.addEventListener('click', () => {
      selectedLogDate = cell.dataset.date;
      toggleCalendar(false);
      renderWeekStrip();
      renderLogScreen();
    });
  });
}

function toggleCalendar(forceState){
  calendarOpen = forceState !== undefined ? forceState : !calendarOpen;
  document.getElementById('calendarGrid').style.display = calendarOpen ? 'block' : 'none';
  document.getElementById('weekStrip').style.display = calendarOpen ? 'none' : 'flex';
  if(calendarOpen){
    calViewDate = new Date(selectedLogDate);
    renderCalendar();
  }
}

document.getElementById('calendarToggleBtn').addEventListener('click', () => toggleCalendar());

function formatDateLabel(dateStr){
  const d = new Date(dateStr);
  const isToday = dateStr === getDateStr(new Date());
  return `${isToday ? '오늘 · ' : ''}${d.getMonth()+1}월 ${d.getDate()}일`;
}

function renderLogScreen(){
  const dayMeals = mealLog.filter(m => m.date === selectedLogDate);
  const dayKcal = dayMeals.reduce((s,m)=>s+m.kcal,0);
  const totalCarb = dayMeals.reduce((s,m)=>s+m.carb,0);
  const totalProtein = dayMeals.reduce((s,m)=>s+m.protein,0);
  const totalFat = dayMeals.reduce((s,m)=>s+m.fat,0);
  const maxG = Math.max(totalCarb, totalProtein, totalFat, 1);

  document.getElementById('logDateLabel').textContent = formatDateLabel(selectedLogDate);
  document.getElementById('logListTitle').textContent = `${formatDateLabel(selectedLogDate).replace('오늘 · ','')} 먹은 음식`;
  document.getElementById('logKcalNum').textContent = `${dayKcal} kcal`;
  document.getElementById('logCarbBar').style.width = `${(totalCarb/maxG)*100}%`;
  document.getElementById('logProteinBar').style.width = `${(totalProtein/maxG)*100}%`;
  document.getElementById('logFatBar').style.width = `${(totalFat/maxG)*100}%`;
  document.getElementById('logCarbVal').textContent = `${totalCarb}g`;
  document.getElementById('logProteinVal').textContent = `${totalProtein}g`;
  document.getElementById('logFatVal').textContent = `${totalFat}g`;

  const list = document.getElementById('logList');
  if(dayMeals.length === 0){
    list.innerHTML = `<div class="log-empty"><span class="emoji">🍽️</span>이 날은 기록된 식단이 없어요<br>홈에서 레시피를 추가해보세요</div>`;
    return;
  }
  list.innerHTML = dayMeals.map(m => `
    <div class="log-item">
      <div class="thumb" style="background:${m.bg}">${m.emoji}</div>
      <div class="l-title">${m.title}</div>
      <div class="l-kcal">${m.kcal} kcal</div>
    </div>
  `).join('');
}

/* ---- MY SCREEN ---- */
let profile = {
  name: "건강한 끼니 만들기",
  goalType: "체중 감량",
  targetWeight: 68
};

function updateMyStats(){
  document.getElementById('myStreak').textContent = mealLog.length;
  document.getElementById('myFavCount').textContent = favorites.size;
}

function renderProfileCard(){
  document.getElementById('profileName').textContent = profile.name;
  document.getElementById('profileGoal').textContent = `목표: ${profile.goalType} · 일일 ${goalKcal.toLocaleString()} kcal`;
  document.getElementById('myTargetWeight').textContent = `${profile.targetWeight}kg`;
}

function openProfileEditModal(){
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-body" style="padding-top:24px;">
      <h3 style="margin-bottom:18px;">목표 / 프로필 수정</h3>

      <div class="form-group">
        <label for="inputName">닉네임</label>
        <input type="text" id="inputName" value="${profile.name}">
      </div>

      <div class="form-group">
        <label for="inputGoalType">목표</label>
        <select id="inputGoalType">
          <option value="체중 감량" ${profile.goalType==='체중 감량'?'selected':''}>체중 감량</option>
          <option value="체중 유지" ${profile.goalType==='체중 유지'?'selected':''}>체중 유지</option>
          <option value="근육 증량" ${profile.goalType==='근육 증량'?'selected':''}>근육 증량</option>
        </select>
      </div>

      <div class="form-group">
        <label for="inputKcal">일일 목표 칼로리 (kcal)</label>
        <input type="number" id="inputKcal" value="${goalKcal}" min="800" max="4000" step="50">
      </div>

      <div class="form-group">
        <label for="inputWeight">목표 체중 (kg)</label>
        <input type="number" id="inputWeight" value="${profile.targetWeight}" min="30" max="200" step="0.5">
      </div>

      <button class="save-btn" id="profileSaveBtn">저장하기</button>
    </div>
  `;
  document.getElementById('overlay').classList.add('open');
  document.getElementById('profileSaveBtn').addEventListener('click', () => {
    const name = document.getElementById('inputName').value.trim();
    const goalType = document.getElementById('inputGoalType').value;
    const kcal = parseInt(document.getElementById('inputKcal').value);
    const weight = parseFloat(document.getElementById('inputWeight').value);

    if(!name){ showToast('닉네임을 입력해주세요'); return; }
    if(!kcal || kcal < 800 || kcal > 4000){ showToast('칼로리는 800~4000 사이로 입력해주세요'); return; }
    if(!weight || weight < 30 || weight > 200){ showToast('체중을 올바르게 입력해주세요'); return; }

    profile.name = name;
    profile.goalType = goalType;
    profile.targetWeight = weight;
    goalKcal = kcal;

    renderProfileCard();
    updateRing();
    closeModal();
    showToast('프로필이 저장되었어요');
  });
}

document.getElementById('editProfileBtn').addEventListener('click', openProfileEditModal);

function openMealHistoryModal(){
  const modal = document.getElementById('modal');
  const body = mealLog.length === 0
    ? `<div class="log-empty"><span class="emoji">🍽️</span>아직 기록된 끼니가 없어요<br>홈에서 레시피를 추가해보세요</div>`
    : `<div class="log-list" style="padding:0;">${mealLog.map(m => `
        <div class="log-item">
          <div class="thumb" style="background:${m.bg}">${m.emoji}</div>
          <div class="l-title">${m.title}</div>
          <div class="l-kcal">${m.kcal} kcal</div>
        </div>
      `).join('')}</div>`;

  modal.innerHTML = `
    <div class="modal-body" style="padding-top:24px;">
      <h3 style="margin-bottom:4px;">기록한 끼니</h3>
      <div class="modal-meta" style="margin-bottom:16px;">총 ${mealLog.length}개 · ${todayKcal} kcal</div>
      ${body}
    </div>
  `;
  document.getElementById('overlay').classList.add('open');
}

function openFavoritesModal(){
  const modal = document.getElementById('modal');
  const favRecipes = recipes.filter(r => favorites.has(r.id));
  const body = favRecipes.length === 0
    ? `<div class="log-empty"><span class="emoji">🤍</span>아직 저장한 레시피가 없어요<br>레시피 상세에서 하트를 눌러보세요</div>`
    : `<div class="recipe-list" style="padding:0;">${renderCards(favRecipes)}</div>`;

  modal.innerHTML = `
    <div class="modal-body" style="padding-top:24px;">
      <h3 style="margin-bottom:4px;">저장한 레시피</h3>
      <div class="modal-meta" style="margin-bottom:16px;">총 ${favRecipes.length}개</div>
      ${body}
    </div>
  `;
  document.getElementById('overlay').classList.add('open');
  bindCardClicks(modal);
}

document.getElementById('statMeals').addEventListener('click', openMealHistoryModal);
document.getElementById('statFavs').addEventListener('click', openFavoritesModal);

/* ---- TAB SWITCHING ---- */
const screens = ['home','explore','log','my'];
function showScreen(tab){
  screens.forEach(s => {
    document.getElementById('screen-'+s).classList.toggle('active', s === tab);
  });
  if(tab === 'log') { toggleCalendar(false); renderWeekStrip(); renderLogScreen(); }
  if(tab === 'explore') renderExploreList();
  if(tab === 'my') { updateMyStats(); renderProfileCard(); }
}

document.getElementById('bottomNav').addEventListener('click', e => {
  const btn = e.target.closest('.nav-item');
  if(!btn) return;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showScreen(btn.dataset.tab);
});

function showToast(msg){
  let toast = document.getElementById('toast');
  if(!toast){
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
      background:var(--ink); color:#fff; padding:10px 18px;
      border-radius:999px; font-size:13px; font-weight:600;
      z-index:60; opacity:0; transition:opacity .2s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 1500);
}

renderList();
updateRing();
renderProfileCard();
