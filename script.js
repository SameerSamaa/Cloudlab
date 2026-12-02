(function(){
  // typing effect
  var words=["web apps","mobile apps","clean UIs","full stack projects","scalable systems"];
  var el=document.getElementById("typed"),wi=0,ci=words[0].length,del=true;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick(){
    var w=words[wi];
    if(del){ci--; if(ci<=0){del=false;wi=(wi+1)%words.length;}}
    else{ci++; if(ci>=words[wi].length){del=true;el.textContent=words[wi];return setTimeout(tick,1800);}}
    el.textContent=words[wi].slice(0,ci)||"​";
    setTimeout(tick,del?45:85);
  }
  if(!reduce) setTimeout(tick,2200);

  // theme
  var root=document.documentElement;
  try{var t=localStorage.getItem("ms-theme"); if(t) root.setAttribute("data-theme",t);}catch(e){}
  document.getElementById("themeBtn").addEventListener("click",function(){
    var cur=root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
    var next=cur==="dark"?"light":"dark"; root.setAttribute("data-theme",next);
    try{localStorage.setItem("ms-theme",next);}catch(e){}
  });

  // mobile menu
  var mb=document.getElementById("menuBtn"),links=document.getElementById("links");
  mb.addEventListener("click",function(){var o=links.classList.toggle("open");mb.setAttribute("aria-expanded",o);});
  links.addEventListener("click",function(e){if(e.target.tagName==="A"){links.classList.remove("open");mb.setAttribute("aria-expanded","false");}});

  // filters
  var btns=document.querySelectorAll(".filters button"),cards=document.querySelectorAll(".proj");
  btns.forEach(function(b){b.addEventListener("click",function(){
    btns.forEach(function(x){x.setAttribute("aria-pressed",x===b);});
    var f=b.dataset.f; cards.forEach(function(c){c.hidden=!(f==="all"||c.dataset.c===f);});
  });});

  // toast + copy
  var toast=document.getElementById("toast"),tt;
  function show(m){toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("show");},2200);}
  var email="muhammad.18947@zu.edu.pk";
  document.getElementById("copyBtn").addEventListener("click",function(){
    var done=function(){show("Email copied");};
    try{navigator.clipboard.writeText(email).then(done,function(){show("Select the email to copy it");});}catch(e){show("Select the email to copy it");}
  });

  // form
  document.getElementById("contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    var f=e.target,note=document.getElementById("formNote");
    var name=f.name.value.trim(),from=f.email.value.trim(),msg=f.message.value.trim();
    if(!name||!from||!msg){note.textContent="Please fill in your name, email and message.";return;}
    if(!/^\S+@\S+\.\S+$/.test(from)){note.textContent="That email address doesn't look right. Check it and try again.";return;}
    var subj=f.subject.value.trim()||("Message from "+name);
    var body=msg+"\n\n— "+name+" ("+from+")";
    location.href="mailto:"+email+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
    note.textContent="If your email app didn't open, copy the message and send it to "+email+".";
  });
  document.getElementById("yr").textContent=new Date().getFullYear();
})();
