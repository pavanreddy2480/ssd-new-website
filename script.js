/* script.js */
(function(){
  const toc=document.getElementById('toc');
  const content=document.getElementById('content');
  const headings=content.querySelectorAll('article h2.section');
  headings.forEach(h=>{
    const li=document.createElement('li');
    const a=document.createElement('a');
    a.href='#'+h.parentElement.id;
    a.textContent=h.textContent;
    // This onclick is what triggers the hash change
    a.onclick=e=>{
        e.preventDefault();
        window.location.hash = a.getAttribute('href');
        document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    };
    li.appendChild(a);
    toc.appendChild(li);
  });

  document.getElementById('searchBox').addEventListener('input',e=>{
    const q=e.target.value.toLowerCase();
    toc.querySelectorAll('li').forEach(it=>{it.style.display=it.textContent.toLowerCase().includes(q)?'block':'none';});
  });
  document.getElementById('clearSearch').addEventListener('click',()=>{
    document.getElementById('searchBox').value='';
    document.getElementById('searchBox').dispatchEvent(new Event('input'));
  });

  document.getElementById('toggleTheme').addEventListener('click',()=>{
    document.body.classList.toggle('compact');
  });
})();

// --- User Activity Tracker ---

/**
 * Captures and logs page views, section views (hash changes), and all click events.
 * Output is printed to the browser's developer console.
 */
function trackUserActivity() {
  
  // 1. Log the initial page view when the script first runs.
  console.log("PAGE VIEW: 📄", {
    url: window.location.href,
    title: document.title,
    timestamp: new Date().toISOString()
  });

  // 2. Log a new "section view" every time the URL hash changes.
  window.addEventListener("hashchange", () => {
    console.log("SECTION VIEW: 🧭", {
      url: window.location.href,
      timestamp: new Date().toISOString()
    });
  });

  // 3. Global click listener for the entire document.
  document.addEventListener("click", function (event) {
    const target = event.target;

    const details = {
      tag: target.tagName,
      id: target.id || 'N/A',
      classes: target.className || 'N/A',
      innerText: target.innerText?.trim().substring(0, 50) || 'N/A',
      timestamp: new Date().toISOString()
    };

    console.log("CLICK EVENT: 🖱️", details);
  });
}

// Activate the tracker
trackUserActivity();