const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

menuToggle.addEventListener('click', () => {
  navigation.classList.toggle('open');
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
  });
});

console.log('THE RECEIPT PARADOX — research interface loaded.');

// BPS scenario calculator: separate literature models, no pooled estimate.
(() => {
 const scenario=document.getElementById('scenario');
 const count=document.getElementById('receiptCount');
 const transfer=document.getElementById('transferPerReceipt');
 const weight=document.getElementById('bodyWeight');
 if(!scenario||!count||!transfer||!weight)return;

 const el=id=>document.getElementById(id);
 const fmt=n=>Number.isFinite(n)?n.toFixed(5):'—';

 function calculate(){
  const n=Math.max(0,Number(count.value)||0);
  const per=Math.max(0,Number(transfer.value)||0);
  const bw=Math.max(1,Number(weight.value)||70);

  const skin=n*per;
  const reale=skin*0.004;
  const latest=skin*0.01;
  const hu=skin*0.9617;

  el('skinDose').textContent=fmt(skin)+' µg/day';
  el('realeResult').textContent=fmt(reale)+' µg/day';
  el('latestResult').textContent='Less than '+fmt(latest)+' µg/day';
  el('huResult').textContent=fmt(hu)+' µg/day';

  el('normalized').textContent=
    (reale*1000/bw).toFixed(3)+' – '+(hu*1000/bw).toFixed(3)+' ng/kg/day';

  const max=Math.max(reale,latest,hu,0.000001);
  for(const [id,value] of [['realeBar',reale],['latestBar',latest],['huBar',hu]]){
   el(id).style.width=Math.min(100,value/max*100)+'%';
  }
 }

 scenario.addEventListener('change',()=>{
  if(scenario.value!=='custom')count.value=scenario.value;
  calculate();
 });

 [count,transfer,weight].forEach(input=>{
  input.addEventListener('input',()=>{
   if(input===count)scenario.value='custom';
   calculate();
  });
 });

 el('resetCalculator').addEventListener('click',()=>{
  scenario.value='200';
  count.value='200';
  transfer.value='0.05';
  weight.value='70';
  calculate();
 });

 calculate();
})();

// Mobile bottom navigation active state
(() => {
  const tabs = document.querySelectorAll('.mobile-tabs a');
  if (!tabs.length) return;

  function setActive() {
    const hash = location.hash || '#top';
    tabs.forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('href') === hash);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(item => item.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  window.addEventListener('hashchange', setActive);
  setActive();
})();

// Bottom navigation scroll-spy
(() => {
  const navItems = document.querySelectorAll('.bottom-nav-item[data-section]');
  if (!navItems.length) return;

  const sectionIds = Array.from(navItems).map(item => item.dataset.section);
  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.section === id);
    });
  };

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      setActive(item.dataset.section);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach(section => observer.observe(section));
  }
})();
