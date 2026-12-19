document.addEventListener("DOMContentLoaded",()=>{const loader=document.querySelector(".page-loader");const entryScreen=document.querySelector(".entry-screen");const entryButton=document.querySelector(".entry-go-btn");const menuButton=document.querySelector(".menu-toggle");const navLinks=document.querySelector(".nav-links");const themeToggle=document.querySelector(".theme-toggle-input");const savedTheme=localStorage.getItem("project-theme");if(savedTheme==="dark"){document.body.dataset.theme="dark";if(themeToggle)themeToggle.checked=true}else{document.body.dataset.theme="light"}if(themeToggle){themeToggle.addEventListener("change",()=>{const theme=themeToggle.checked?"dark":"light";document.body.dataset.theme=theme;localStorage.setItem("project-theme",theme)})}const entrySeen=sessionStorage.getItem("project-entry-seen")==="true";if(entryScreen&&entrySeen){entryScreen.remove()}else if(entryScreen){document.body.classList.add("entry-active")}if(entryButton&&entryScreen){entryButton.addEventListener("click",()=>{entryButton.classList.add("is-entering");entryButton.disabled=true;entryScreen.classList.add("is-loading");sessionStorage.setItem("project-entry-seen","true");window.setTimeout(()=>{entryScreen.classList.add("is-leaving");window.setTimeout(()=>{entryScreen.remove();document.body.classList.remove("entry-active")},650)},1800)})}if(menuButton&&navLinks){menuButton.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open))})}document.querySelectorAll("a[href]").forEach(link=>{const href=link.getAttribute("href");if(!href||href.startsWith("#")||href.startsWith("http"))return;const targetPath=new URL(href,window.location.href).pathname;const isCurrentHomeLink=link.matches(".brand")&&(targetPath===window.location.pathname||(window.location.pathname.endsWith("/")&&targetPath===`${window.location.pathname}index.html`));if(isCurrentHomeLink)return;link.addEventListener("click",event=>{if(event.ctrlKey||event.metaKey||event.shiftKey)return;event.preventDefault();if(loader)loader.classList.add("is-active");window.setTimeout(()=>{window.location.href=href},280)})})});
document.addEventListener("DOMContentLoaded",()=>{
  const calculator=document.querySelector(".power-calculator");
  if(!calculator)return;
  const profile=document.querySelector("#processor-profile");
  const profiles=document.querySelector("#processor-profiles");
  const profileHint=document.querySelector("#processor-profile-hint");
  const processorCount=document.querySelector("#processor-count");
  const utilization=document.querySelector("#processor-utilization");
  const dailyHours=document.querySelector("#daily-hours");
  const utilizationValue=document.querySelector("#utilization-value");
  const outputs={
    watts:document.querySelector("#estimated-watts"),
    daily:document.querySelector("#daily-energy"),
    monthly:document.querySelector("#monthly-energy"),
    yearly:document.querySelector("#yearly-energy")
  };
  const numberFormat=new Intl.NumberFormat("ar-EG",{maximumFractionDigits:1});
  const updateEstimate=()=>{
    const selectedProfile=Array.from(profiles.options).find(option=>option.value===profile.value.trim());
    const validProfile=Boolean(selectedProfile);
    profile.setCustomValidity(validProfile||!profile.value.trim()?"":"اختر معالجاً من الاقتراحات.");
    profile.setAttribute("aria-invalid",String(!validProfile));
    profileHint.textContent=validProfile
      ?"اكتب سنة أو اسم المعالج، ثم اختر أحد الاقتراحات."
      :profile.value.trim()?"لم يتم العثور على هذا الاختيار؛ اختر اقتراحاً من القائمة.":"اكتب سنة أو اسم المعالج، ثم اختر أحد الاقتراحات.";
    if(!validProfile||!processorCount.validity.valid||!dailyHours.validity.valid){
      Object.values(outputs).forEach(output=>{output.textContent="—"});
      return;
    }
    const wattsPerProcessor=Number(selectedProfile.dataset.watts);
    const count=Number(processorCount.value);
    const load=Number(utilization.value)/100;
    const hours=Number(dailyHours.value);
    const watts=wattsPerProcessor*count*load;
    const dailyKwh=watts*hours/1000;
    utilizationValue.textContent=`${utilization.value}%`;
    outputs.watts.textContent=numberFormat.format(watts);
    outputs.daily.textContent=numberFormat.format(dailyKwh);
    outputs.monthly.textContent=numberFormat.format(dailyKwh*30);
    outputs.yearly.textContent=numberFormat.format(dailyKwh*365);
  };
  [profile,processorCount,utilization,dailyHours].forEach(input=>{
    input.addEventListener("input",updateEstimate);
    input.addEventListener("change",updateEstimate);
  });
  updateEstimate();
});
document.addEventListener("DOMContentLoaded",()=>{
  const timeline=document.querySelector(".timeline-section");
  if(!timeline)return;
  const points=Array.from(timeline.querySelectorAll(".timeline-point"));
  const selectedYear=timeline.querySelector("#timeline-selected-year");
  const title=timeline.querySelector("#timeline-title");
  const summary=timeline.querySelector("#timeline-summary");
  const detail=timeline.querySelector("#timeline-detail");
  let animationVersion=0;
  const scrambleText=(element,target,version,onComplete)=>{
    const characters=Array.from(target);
    const startTime=performance.now();
    const animate=now=>{
      if(version!==animationVersion)return;
      const progress=Math.min((now-startTime)/480,1);
      const revealedCount=Math.floor(progress*characters.length);
      element.textContent=characters.map((character,index)=>{
        if(character===" "||index<revealedCount)return character;
        return Math.random()<.5?"0":"1";
      }).join("");
      if(progress<1){
        window.requestAnimationFrame(animate);
        return;
      }
      element.textContent=target;
      onComplete();
    };
    window.requestAnimationFrame(animate);
  };
  points.forEach(point=>{
    point.addEventListener("click",()=>{
      if(point.getAttribute("aria-pressed")==="true")return;
      points.forEach(item=>item.setAttribute("aria-pressed",String(item===point)));
      const year=point.dataset.year;
      const heading=point.dataset.title;
      summary.textContent=point.dataset.summary;
      const version=++animationVersion;
      const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if(reduceMotion){
        selectedYear.textContent=year;
        title.textContent=heading;
        detail.removeAttribute("aria-busy");
        return;
      }
      detail.setAttribute("aria-busy","true");
      let pendingAnimations=2;
      const finishAnimation=()=>{
        if(version!==animationVersion)return;
        pendingAnimations-=1;
        if(pendingAnimations===0)detail.removeAttribute("aria-busy");
      };
      scrambleText(selectedYear,year,version,finishAnimation);
      scrambleText(title,heading,version,finishAnimation);
    });
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  const backToTop=document.createElement("button");
  backToTop.className="back-to-top-button";
  backToTop.type="button";
  backToTop.setAttribute("aria-label","العودة إلى أعلى الصفحة");
  backToTop.title="العودة إلى أعلى الصفحة";
  const buttonTop=document.createElement("span");
  buttonTop.className="back-to-top-button-top";
  buttonTop.setAttribute("aria-hidden","true");
  buttonTop.textContent="↑";
  backToTop.append(buttonTop);
  document.body.append(backToTop);

  const updateVisibility=()=>{
    backToTop.classList.toggle("is-visible",window.scrollY>320);
  };
  backToTop.addEventListener("click",()=>{
    const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"});
  });
  window.addEventListener("scroll",updateVisibility,{passive:true});
  updateVisibility();
});
document.addEventListener("DOMContentLoaded",()=>{
  const progressBar=document.querySelector(".reading-progress");
  if(!progressBar)return;
  const progressFill=progressBar.querySelector("span");
  const updateProgress=()=>{
    const scrollableHeight=document.documentElement.scrollHeight-window.innerHeight;
    const progress=scrollableHeight>0
      ?Math.min(100,Math.max(0,window.scrollY/scrollableHeight*100))
      :0;
    progressFill.style.transform=`scaleX(${progress/100})`;
    progressBar.setAttribute("aria-valuenow",String(Math.round(progress)));
  };
  window.addEventListener("scroll",updateProgress,{passive:true});
  window.addEventListener("resize",updateProgress);
  updateProgress();
});
document.addEventListener("DOMContentLoaded",()=>{
  const savedLayout=localStorage.getItem("project-layout");
  let hasLayoutPreference=savedLayout==="mobile"||savedLayout==="desktop";
  const defaultLayout=window.matchMedia("(max-width: 900px)").matches?"mobile":"desktop";
  let selectedLayout=hasLayoutPreference?savedLayout:defaultLayout;
  document.body.dataset.layout=selectedLayout;

  const layoutSwitch=document.createElement("div");
  layoutSwitch.className="site-layout-switch";
  layoutSwitch.setAttribute("role","radiogroup");
  layoutSwitch.setAttribute("aria-label","اختيار تخطيط الموقع");
  layoutSwitch.innerHTML=`
    <input type="radio" name="site-layout" id="site-layout-mobile" value="mobile">
    <label for="site-layout-mobile">هاتف</label>
    <input type="radio" name="site-layout" id="site-layout-desktop" value="desktop">
    <label for="site-layout-desktop">كمبيوتر</label>
    <span class="site-layout-glider" aria-hidden="true"></span>
  `;
  document.body.append(layoutSwitch);

  const options=layoutSwitch.querySelectorAll('input[name="site-layout"]');
  options.forEach(option=>{
    option.checked=option.value===selectedLayout;
    option.addEventListener("change",()=>{
      if(!option.checked)return;
      hasLayoutPreference=true;
      document.body.dataset.layout=option.value;
      localStorage.setItem("project-layout",option.value);
    });
  });
  window.addEventListener("resize",()=>{
    if(hasLayoutPreference)return;
    selectedLayout=window.matchMedia("(max-width: 900px)").matches?"mobile":"desktop";
    document.body.dataset.layout=selectedLayout;
    options.forEach(option=>{option.checked=option.value===selectedLayout});
  },{passive:true});
});
document.addEventListener("DOMContentLoaded",()=>{
  if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;
  document.querySelectorAll(".toc-section .article-card, .profile-uiverse-card").forEach(card=>{
    card.addEventListener("pointermove",event=>{
      const bounds=card.getBoundingClientRect();
      card.style.setProperty("--spotlight-x",`${event.clientX-bounds.left}px`);
      card.style.setProperty("--spotlight-y",`${event.clientY-bounds.top}px`);
    });
    card.addEventListener("pointerleave",()=>{
      card.style.removeProperty("--spotlight-x");
      card.style.removeProperty("--spotlight-y");
    });
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll(".server-image-comparison").forEach(comparison=>{
    const range=comparison.querySelector(".server-comparison-range");
    const numberFormat=new Intl.NumberFormat("ar-EG",{maximumFractionDigits:0});
    const updateComparison=()=>{
      const position=Number(range.value);
      comparison.style.setProperty("--comparison-position",`${position}%`);
      range.setAttribute("aria-valuetext",`${numberFormat.format(position)}٪`);
    };
    const setPositionFromPointer=clientX=>{
      const bounds=comparison.getBoundingClientRect();
      if(!bounds.width)return;
      const position=Math.round(Math.max(0,Math.min(100,(clientX-bounds.left)/bounds.width*100)));
      range.value=String(position);
      updateComparison();
    };

    range.addEventListener("input",updateComparison);
    range.addEventListener("change",updateComparison);
    comparison.addEventListener("pointerdown",event=>{
      if(event.button!==0)return;
      event.preventDefault();
      comparison.setPointerCapture(event.pointerId);
      setPositionFromPointer(event.clientX);
    });
    comparison.addEventListener("pointermove",event=>{
      if(comparison.hasPointerCapture(event.pointerId))setPositionFromPointer(event.clientX);
    });
    comparison.addEventListener("pointerup",event=>{
      if(comparison.hasPointerCapture(event.pointerId))comparison.releasePointerCapture(event.pointerId);
    });
    comparison.addEventListener("pointercancel",event=>{
      if(comparison.hasPointerCapture(event.pointerId))comparison.releasePointerCapture(event.pointerId);
    });
    updateComparison();
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  const launchButton=document.querySelector(".button-presentation");
  if(!launchButton)return;

  const slides=[
    {
      section:"مشروع بحثي • البكالوريا المصرية 2026 / 2027",
      title:"قانون مور والطاقة",
      lead:"هل يؤدي تصغير المعالجات إلى خفض استهلاك الكهرباء في الخوادم؟",
      points:[]
    },
    {
      section:"01 • نمو الطلب الرقمي",
      title:"كل شيء يتصل بمراكز البيانات",
      lead:"الخدمات السحابية والهواتف والذكاء الاصطناعي تعتمد على معالجة مستمرة للبيانات.",
      points:[
        "نحو 415 تيراواط ساعة استهلاكًا عالميًا لمراكز البيانات في 2024.",
        "قرابة 1.5% من الكهرباء العالمية وفق الأرقام المعروضة في البحث.",
        "تقدير يصل إلى 945 تيراواط ساعة بحلول 2030."
      ]
    },
    {
      section:"02 • قانون مور والحدود الفيزيائية",
      title:"التصغير ليس قانونًا للطاقة",
      lead:"قانون مور يصف اتجاهًا في نمو عدد الترانزستورات، لكنه لا يضمن انخفاض استهلاك النظام.",
      points:[
        "تباطأت مكاسب خفض الجهد التي رافقت تصغير الترانزستورات.",
        "التسرب والحرارة يحدّان من رفع الكثافة والأداء.",
        "التبريد والمراوح يضيفان استهلاكًا يتجاوز المعالج وحده."
      ]
    },
    {
      section:"03 • مقارنة الخوادم",
      title:"من 2010 إلى الخوادم الحديثة",
      lead:"المعالج الواحد قد يستهلك طاقة أكبر، لكنه يقدم قدرة حوسبية أعلى بكثير.",
      points:[
        "2010: نحو 4–12 نواة وذاكرة DDR3، واستهلاك معالج تقريبي 40–130 واط.",
        "حديثًا: نحو 64–192 نواة وذاكرة DDR5/HBM، واستهلاك تقريبي 300–500 واط.",
        "هذه نطاقات توضيحية تختلف باختلاف الطراز والحمل."
      ]
    },
    {
      section:"04 • المعالجات المتخصصة",
      title:"اختيار العتاد المناسب للعمل",
      lead:"المعالج العام ليس الخيار الأكفأ لكل مهمة.",
      points:[
        "CPU مرن لإدارة النظام والمهام المتنوعة.",
        "GPU يوازي آلاف العمليات المناسبة للرسوميات والنماذج.",
        "TPU وNPU يسرّعان مهامًا متخصصة؛ وتقاس الكفاءة بحسب العمل المنجز لكل واط."
      ]
    },
    {
      section:"05 • النتائج",
      title:"الكفاءة تحسنت، لكن الطلب الكلي ينمو",
      lead:"تحسن الأداء لكل واط لا يضمن انخفاض مجموع الكهرباء عندما يزيد عدد العمليات والخدمات.",
      points:[
        "قيود التسرب والحرارة والتبريد تحدّ من مكاسب التصغير.",
        "الذكاء الاصطناعي يرفع الطلب على قدرة الحوسبة.",
        "الكفاءة تعتمد على المعالج والذاكرة والبرمجيات والتبريد وإدارة الأحمال معًا."
      ]
    },
    {
      section:"06 • توصيات عملية",
      title:"الكفاءة مسؤولية النظام كله",
      lead:"يمكن تقليل الهدر باختيارات هندسية وتشغيلية متكاملة.",
      points:[
        "استخدام المسرّعات المتخصصة حيث تلائم طبيعة المهمة.",
        "تحسين الخوارزميات والبرمجيات وتقليل العمل الحسابي غير الضروري.",
        "اعتماد تبريد فعّال وإدارة ذكية للأحمال والطاقة.",
        "نشر قياسات شفافة تذكر الطراز والحمل وحدود التقدير."
      ]
    },
    {
      section:"07 • المستقبل",
      title:"ما بعد المعالجات التقليدية",
      lead:"الحوسبة الضوئية والنورونية أفكار واعدة، لكنها ما زالت تواجه تحديات التصنيع والتكامل.",
      points:[
        "الضوء قد يساعد على نقل البيانات بكفاءة.",
        "التصميمات المستوحاة من الشبكات العصبية تستهدف مهامًا متخصصة.",
        "أي مكسب يجب قياسه على مستوى النظام كاملًا، لا الشريحة وحدها."
      ]
    },
    {
      section:"الخلاصة",
      title:"الإجابة عن سؤال البحث",
      lead:"تصغير المعالجات يرفع كفاءة العملية الحسابية، لكنه لا يخفض دائمًا إجمالي استهلاك الخوادم؛ نمو الطلب قد يتجاوز مكاسب الكفاءة.",
      points:[
        "نوازن بين الأداء والطاقة والحرارة.",
        "نختار المعمارية المناسبة للعمل.",
        "نقيس استهلاك مركز البيانات كاملًا."
      ]
    },
    {
      section:"المصادر",
      title:"مرتكزات البحث",
      lead:"استند المشروع إلى أبحاث تاريخية وتقارير علمية ومؤسساتية.",
      points:[
        "Gordon Moore (1965) وRobert Dennard وآخرون (1974).",
        "Koomey وآخرون (2011)، وMasanet وآخرون (2020).",
        "Lawrence Berkeley National Laboratory (2024).",
        "International Energy Agency، تقرير Energy and AI (2025)."
      ]
    }
  ];

  const deck=document.createElement("section");
  deck.className="presentation-mode";
  deck.hidden=true;
  deck.tabIndex=-1;
  deck.setAttribute("role","dialog");
  deck.setAttribute("aria-modal","true");
  deck.setAttribute("aria-labelledby","presentation-slide-title");
  deck.innerHTML=`
    <header class="presentation-toolbar">
      <span class="presentation-brand">مشروع قانون مور والطاقة</span>
      <div class="presentation-toolbar-actions">
        <span class="presentation-status" role="status" aria-live="polite"></span>
        <span class="presentation-counter" aria-live="polite"></span>
        <button class="presentation-exit" type="button">إنهاء العرض <span aria-hidden="true">×</span></button>
      </div>
    </header>
    <main class="presentation-slide">
      <span class="presentation-section"></span>
      <h1 id="presentation-slide-title"></h1>
      <p class="presentation-lead"></p>
      <ul class="presentation-points"></ul>
    </main>
    <footer class="presentation-controls">
      <button class="presentation-previous" type="button">→ السابق</button>
      <div class="presentation-progress" role="progressbar" aria-label="تقدم العرض">
        <span></span>
      </div>
      <span class="presentation-help">الأسهم للتنقل • Esc للخروج</span>
      <button class="presentation-next" type="button">التالي ←</button>
    </footer>
  `;
  document.body.append(deck);

  const sectionLabel=deck.querySelector(".presentation-section");
  const slideTitle=deck.querySelector("#presentation-slide-title");
  const lead=deck.querySelector(".presentation-lead");
  const points=deck.querySelector(".presentation-points");
  const counter=deck.querySelector(".presentation-counter");
  const status=deck.querySelector(".presentation-status");
  const progress=deck.querySelector(".presentation-progress");
  const progressBar=progress.querySelector("span");
  const previousButton=deck.querySelector(".presentation-previous");
  const nextButton=deck.querySelector(".presentation-next");
  const exitButton=deck.querySelector(".presentation-exit");
  const numberFormat=new Intl.NumberFormat("ar-EG");
  let currentSlide=0;

  const renderSlide=index=>{
    currentSlide=Math.max(0,Math.min(slides.length-1,index));
    const slide=slides[currentSlide];
    sectionLabel.textContent=slide.section;
    slideTitle.textContent=slide.title;
    lead.textContent=slide.lead;
    points.replaceChildren(...slide.points.map(text=>{
      const item=document.createElement("li");
      item.textContent=text;
      return item;
    }));
    counter.textContent=`${numberFormat.format(currentSlide+1)} / ${numberFormat.format(slides.length)}`;
    previousButton.disabled=currentSlide===0;
    nextButton.disabled=currentSlide===slides.length-1;
    progressBar.style.width=`${((currentSlide+1)/slides.length)*100}%`;
    progress.setAttribute("aria-valuemin","1");
    progress.setAttribute("aria-valuemax",String(slides.length));
    progress.setAttribute("aria-valuenow",String(currentSlide+1));
  };
  const closePresentation=()=>{
    const exitFullscreen=document.fullscreenElement===deck;
    deck.hidden=true;
    document.body.classList.remove("presentation-active");
    launchButton.focus({preventScroll:true});
    if(exitFullscreen&&document.exitFullscreen){
      document.exitFullscreen().catch(()=>{
        deck.hidden=false;
        document.body.classList.add("presentation-active");
        status.textContent="تعذر إغلاق ملء الشاشة؛ اضغط Esc للمحاولة مجددًا.";
        deck.focus();
      });
    }
  };
  const openPresentation=()=>{
    deck.hidden=false;
    document.body.classList.add("presentation-active");
    status.textContent="";
    renderSlide(0);
    deck.focus();
    if(document.fullscreenEnabled&&deck.requestFullscreen){
      deck.requestFullscreen().catch(()=>{
        status.textContent="تعذر تفعيل ملء الشاشة؛ يستمر العرض بكامل مساحة الصفحة.";
      });
    }else{
      status.textContent="يعمل العرض بكامل مساحة الصفحة؛ ملء الشاشة غير مدعوم في هذا المتصفح.";
    }
  };

  launchButton.addEventListener("click",openPresentation);
  exitButton.addEventListener("click",closePresentation);
  previousButton.addEventListener("click",()=>renderSlide(currentSlide-1));
  nextButton.addEventListener("click",()=>renderSlide(currentSlide+1));
  deck.addEventListener("fullscreenchange",()=>{
    if(!deck.hidden&&document.fullscreenElement!==deck)closePresentation();
  });
  document.addEventListener("keydown",event=>{
    if(deck.hidden)return;
    if(event.key==="Escape"){
      event.preventDefault();
      closePresentation();
    }else if(event.key==="ArrowRight"||event.key==="PageDown"){
      event.preventDefault();
      renderSlide(currentSlide+1);
    }else if(event.key==="ArrowLeft"||event.key==="PageUp"){
      event.preventDefault();
      renderSlide(currentSlide-1);
    }else if(event.key==="Home"){
      event.preventDefault();
      renderSlide(0);
    }else if(event.key==="End"){
      event.preventDefault();
      renderSlide(slides.length-1);
    }else if(event.key==="Tab"){
      const focusable=Array.from(deck.querySelectorAll("button:not(:disabled)"));
      const first=focusable[0];
      const last=focusable[focusable.length-1];
      if(event.shiftKey&&(document.activeElement===first||document.activeElement===deck)){
        event.preventDefault();
        last.focus();
      }else if(!event.shiftKey&&(document.activeElement===last||document.activeElement===deck)){
        event.preventDefault();
        first.focus();
      }
    }
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  const overclockEnabled=sessionStorage.getItem("overclock-mode")==="on";
  if(overclockEnabled)document.body.classList.add("overclock-mode");
  const logo=document.querySelector(".brand");
  if(!logo)return;
  const homePath=new URL(logo.getAttribute("href"),window.location.href).pathname;
  const isHomePage=homePath===window.location.pathname
    ||(window.location.pathname.endsWith("/")&&homePath===`${window.location.pathname}index.html`);
  if(!isHomePage)return;

  let clickCount=0;
  let lastClickAt=0;
  let toastTimer;
  let toast;
  logo.addEventListener("click",event=>{
    event.preventDefault();
    const now=Date.now();
    if(now-lastClickAt>1400)clickCount=0;
    lastClickAt=now;
    clickCount+=1;
    if(clickCount<5)return;

    clickCount=0;
    lastClickAt=0;
    const enabled=document.body.classList.toggle("overclock-mode");
    if(enabled)sessionStorage.setItem("overclock-mode","on");
    else sessionStorage.removeItem("overclock-mode");
    if(!toast){
      toast=document.createElement("div");
      toast.className="overclock-toast";
      toast.setAttribute("role","status");
      toast.setAttribute("aria-live","polite");
      document.body.append(toast);
    }
    toast.textContent=enabled
      ?"تم تفعيل وضع الأداء الأقصى - استهلاك الطاقة مرتفع!"
      :"تم إيقاف وضع كسر السرعة.";
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer=window.setTimeout(()=>toast.classList.remove("is-visible"),3500);
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  const explorer=document.querySelector(".cpu-explorer");
  if(!explorer)return;
  const hotspots=Array.from(explorer.querySelectorAll(".cpu-hotspot"));

  const setCardFace=(wrapper,showBack)=>{
    const card=wrapper.querySelector(".cpu-card-inner");
    const front=wrapper.querySelector(".cpu-card-front");
    const back=wrapper.querySelector(".cpu-card-back");
    card.classList.toggle("is-flipped",showBack);
    front.setAttribute("aria-hidden",String(showBack));
    back.setAttribute("aria-hidden",String(!showBack));
    front.querySelector(".cpu-card-flip").tabIndex=showBack?-1:0;
    back.querySelector(".cpu-card-flip").tabIndex=showBack?0:-1;
  };

  explorer.querySelectorAll(".cpu-card-flip").forEach(button=>{
    button.addEventListener("click",()=>{
      const wrapper=button.closest(".cpu-hotspot-wrap");
      const showBack=button.closest(".cpu-card-face").classList.contains("cpu-card-front");
      setCardFace(wrapper,showBack);
      wrapper.querySelector(showBack?".cpu-card-back .cpu-card-flip":".cpu-card-front .cpu-card-flip").focus();
    });
  });

  hotspots.forEach(hotspot=>{
    hotspot.addEventListener("click",()=>{
      const wrapper=hotspot.closest(".cpu-hotspot-wrap");
      const opening=hotspot.getAttribute("aria-expanded")!=="true";
      hotspots.forEach(item=>{
        item.setAttribute("aria-expanded","false");
        item.nextElementSibling.setAttribute("aria-hidden","true");
        item.parentElement.classList.remove("is-active");
        setCardFace(item.parentElement,false);
      });
      if(opening){
        hotspot.setAttribute("aria-expanded","true");
        hotspot.nextElementSibling.setAttribute("aria-hidden","false");
        wrapper.classList.add("is-active");
      }
    });
  });
  explorer.addEventListener("keydown",event=>{
    if(event.key!=="Escape")return;
    const active=hotspots.find(hotspot=>hotspot.getAttribute("aria-expanded")==="true");
    if(!active)return;
    active.click();
    active.focus();
  });
});
document.addEventListener("DOMContentLoaded",()=>{
  const search=document.querySelector("#project-title-search");
  const results=document.querySelector("#project-section-cards");
  const status=document.querySelector("#project-title-search-status");
  if(!search||!results||!status)return;

  const cards=Array.from(results.querySelectorAll(".article-card"));
  const numberFormat=new Intl.NumberFormat("ar-EG");
  const normalize=value=>value.trim().normalize("NFKC").toLocaleLowerCase("ar")
    .replace(/[\u064B-\u065F\u0670]/g,"")
    .replace(/[أإآ]/g,"ا")
    .replace(/ى/g,"ي");
  const updateResults=()=>{
    const query=normalize(search.value);
    let visibleCount=0;
    cards.forEach(card=>{
      const heading=card.querySelector("h3");
      const matches=Boolean(heading&&normalize(heading.textContent).includes(query));
      card.hidden=!matches;
      if(matches)visibleCount+=1;
    });
    status.textContent=query
      ?visibleCount
        ?`عناوين مطابقة: ${numberFormat.format(visibleCount)} من ${numberFormat.format(cards.length)}.`
        :"لا توجد عناوين مطابقة. جرّب كلمة أخرى."
      :"اكتب كلمة للبحث بين عناوين الأبواب الستة.";
  };
  search.addEventListener("input",updateResults);
});
document.addEventListener("DOMContentLoaded",()=>{
  const navigation=document.querySelector(".chapter-dots");
  const cards=Array.from(document.querySelectorAll(".toc-section .article-card"));
  if(!navigation||cards.length===0)return;
  const links=Array.from(navigation.querySelectorAll("a"));

  const updateCurrentChapter=()=>{
    const availableCards=cards.filter(card=>!card.hidden);
    links.forEach((link,index)=>{
      const item=link.closest("li");
      if(item)item.hidden=cards[index].hidden;
    });
    navigation.hidden=availableCards.length===0;
    if(availableCards.length===0)return;

    const activeLine=window.innerHeight*0.2;
    let currentCard=availableCards.find(card=>{
      const rect=card.getBoundingClientRect();
      return rect.top<=activeLine&&rect.bottom>=activeLine;
    });
    const hashTarget=availableCards.find(card=>`#${card.id}`===window.location.hash);
    if(hashTarget){
      const rect=hashTarget.getBoundingClientRect();
      if(rect.top<=activeLine&&rect.bottom>=activeLine)currentCard=hashTarget;
    }
    if(!currentCard){
      currentCard=availableCards.find(card=>card.getBoundingClientRect().top>activeLine)
        ||availableCards[availableCards.length-1];
    }
    links.forEach((link,index)=>{
      if(cards[index]===currentCard)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll",updateCurrentChapter,{passive:true});
  window.addEventListener("resize",updateCurrentChapter);
  window.addEventListener("hashchange",updateCurrentChapter);
  const search=document.querySelector("#project-title-search");
  if(search)search.addEventListener("input",updateCurrentChapter);
  updateCurrentChapter();
});
document.addEventListener("DOMContentLoaded",()=>{
  const section=document.querySelector(".thermal-section");
  if(!section)return;
  let animationFrame=0;
  const updateThermalGlow=()=>{
    if(animationFrame)return;
    animationFrame=window.requestAnimationFrame(()=>{
      animationFrame=0;
      const rect=section.getBoundingClientRect();
      const heat=Math.min(1,Math.max(0,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
      const darkTheme=document.body.dataset.theme==="dark";
      const coolColor=darkTheme?[11,29,52]:[234,244,255];
      const hotColor=darkTheme?[92,26,32]:[255,226,221];
      const color=coolColor.map((value,index)=>Math.round(value+(hotColor[index]-value)*heat));
      section.style.backgroundColor=`rgb(${color.join(", ")})`;
      section.style.borderColor=`rgba(239, 68, 68, ${0.1+heat*0.32})`;
      section.style.boxShadow=`0 12px 30px rgba(11, 99, 206, ${0.1*(1-heat)}), 0 0 ${8+heat*30}px rgba(239, 68, 68, ${heat*0.38})`;
    });
  };
  window.addEventListener("scroll",updateThermalGlow,{passive:true});
  window.addEventListener("resize",updateThermalGlow,{passive:true});
  const themeToggle=document.querySelector("#theme-toggle");
  if(themeToggle)themeToggle.addEventListener("change",updateThermalGlow);
  updateThermalGlow();
});
