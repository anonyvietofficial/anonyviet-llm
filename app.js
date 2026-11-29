/* AnonyViet LLM - https://anonyviet.com/php/llm/ (giao diện 2026-11-29).
   Original code written for this project; data listings are factual (names/providers).
   Prompt bodies below are neutral placeholder scaffolds - replace with your own prompt text in promptBody().
   Languages: EN / VI / ES / ZH. Vietnamese translation uses standard LLM terminology
   (prompt, model, API, RAM, weights, offline, hosted/local kept where they are terms of art). */
(function(){
"use strict";
var D=window.LLM_DATA||{jailbreaks:[],free:[],uncensored:[],providers:[]};
var A=window.LLM_AGENTS||{agents:[],models:[],faqExtra:[]};
var PAGE=100000;
var I18N={
 en:{agents:"Agents",heroAk:"LOCAL AGENT FALLBACK",heroAt:'Hit 100%? Go <span class="red">UNCENSORED</span>.',pickAgent:"Pick your agent ↓",pickModelBtn:"Pick your model ↓",sAgents:"AGENTS",sModels10:"MODELS",sMinRam:"MIN RAM",usage:"USAGE",limit:"LIMIT 100%",localNoLimit:"LOCAL · UNCENSORED - NO LIMIT",setupOnce:"Set it up once before you hit 100% and test it. When the limit lands, one command puts the same agent on your local model.",win:"WINDOWS",maclinux:"MAC / LINUX",modelLabel:"MODEL",copyCmd:"COPY",copiedCmd:"COPIED",useModel:"Use this model",bestPick:"BEST PICK",defaultModel:"DEFAULT",pickModelH:"Pick your model",pickModelD:"Uncensored builds that can call tools, so the agent still reads files, runs commands and edits code. Use this model puts it in the commands above.",allRam:"ALL",pasteNote:"Paste verbatim into Grok Bot (English prompt).",jailbreaks:"JAILBREAKS",free:"Free LLMs",uncensored:"Uncensored",faq:"FAQ",follow:"Follow dev",sources:"Sources",browsePrompts:"Browse prompts ↓",random:"Random prompt",promptLib:"Prompt library",searchP:"Search prompts, models, or versions",filters:"FILTERS",modelFamily:"Model family",topic:"Topic",readPrompt:"Read prompt →",clear:"Clear filters",prev:"Previous",next:"Next",allPrompts:"← All prompts",copy:"Copy prompt",copied:"Copied to clipboard.",archive:"Archive original",browseDir:"Browse the directory ↓",noCard:"No-card picks",modelDir:"Model directory",searchM:"Search models or providers",modality:"Modality",access:"Access",provider:"Provider",moreProv:"More providers",fewer:"Show fewer",openProv:"Open provider ↗",fits:"Fits 8 GB RAM",platform:"Platform",format:"Format",ram:"Available RAM",openSrc:"Open source page ↗",readFaq:"Read the FAQ ↓",results:"results",noResults:"No results. Try a different search or clear the filters.",censored:"Censored",mTopic:"TOPIC",mAccess:"ACCESS",mModality:"MODALITY",mFormat:"FORMAT",mRam:"MIN RAM",mPlat:"PLATFORMS",
 heroJk:"JAILBREAK PROMPT LIBRARY",heroJt:'<span class="red">Uncensored</span> prompts, ready to run.',heroJl:"A copy-ready library of system and persona prompts, archived as originals. Search by model or version, filter by family and topic, then open a prompt to copy it verbatim.",
 heroFk:"HOSTED MODEL DIRECTORY",heroFt:'<span class="red">Free LLMs</span>, one directory.',heroFl:"Find a model, compare free limits and go straight to the provider. Hosted chat and API listings with access and modality filters - no card picks included.",
 heroUk:"LOCAL MODEL DIRECTORY",heroUt:'<span class="red">Uncensored</span> models, ready to run.',heroUl:"Local model builds and companion tools for running LLMs on your own machine. Filter by family, platform, format and the RAM you actually have.",
 heroQk:"DIRECTORY GUIDE",heroQt:"Field notes",heroQl:"A few things worth knowing before you pick a model.",
 sPrompts:"PROMPTS",sFamilies:"MODEL FAMILIES",sTopics:"TOPICS",sListings:"LISTINGS",sProviders:"PROVIDERS",sModalities:"MODALITIES",sBuilds:"MODEL BUILDS",sTools:"COMPANION TOOLS",sLowRam:"LOWEST LISTED RAM",sQuestions:"QUESTIONS",sHosted:"HOSTED LISTINGS",sLocal:"LOCAL LISTINGS",
 countJ:"125 prompts / 8 model families",countF:"153 listings / 18 providers",countU:"71 listings",
 descJ:"Prompt configuration for {x}.",descF:"Hosted model listing via {x}. Open the provider to chat or use the API.",descU:"Local model build. Download the weights and run them offline with a companion tool.",descT:"Companion tool for running local models on your machine.",detailSub:"Prompt configuration for {x} work.",crumb:"Prompt library",notFound:"404 - prompt not found."},
 vi:{agents:"Agent",heroAk:"AGENT DỰ PHÒNG CHẠY TRÊN MÁY",heroAt:'Hết hạn mức? Chuyển sang model <span class="red">không kiểm duyệt</span>.',pickAgent:"Chọn agent ↓",pickModelBtn:"Chọn model ↓",sAgents:"AGENT",sModels10:"MODEL",sMinRam:"RAM TỐI THIỂU",usage:"ĐÃ DÙNG",limit:"HẾT HẠN MỨC",localNoLimit:"MODEL TRÊN MÁY - KHÔNG GIỚI HẠN",setupOnce:"Hãy cài đặt và chạy thử trước khi dùng hết hạn mức. Khi hết hạn mức, chỉ cần một lệnh để chuyển chính agent đó sang model chạy trên máy bạn.",win:"WINDOWS",maclinux:"MAC / LINUX",modelLabel:"MODEL",copyCmd:"SAO CHÉP",copiedCmd:"ĐÃ CHÉP",useModel:"Dùng model này",bestPick:"KHUYÊN DÙNG",defaultModel:"MẶC ĐỊNH",pickModelH:"Chọn model",pickModelD:"Các model không kiểm duyệt dưới đây hỗ trợ gọi công cụ (tool calling), nên agent vẫn đọc file, chạy lệnh và sửa code được. Bấm Dùng model này để đưa model vào các lệnh phía trên.",allRam:"TẤT CẢ",pasteNote:"Dán nguyên văn vào Grok Bot (prompt tiếng Anh).",jailbreaks:"Jailbreak",free:"LLM miễn phí",uncensored:"Không kiểm duyệt",faq:"Hỏi đáp",follow:"Trang chủ",sources:"Nguồn",browsePrompts:"Xem danh sách prompt ↓",random:"Prompt ngẫu nhiên",promptLib:"Thư viện prompt",searchP:"Tìm theo tên prompt, model hoặc phiên bản",filters:"BỘ LỌC",modelFamily:"Dòng model",topic:"Chủ đề",readPrompt:"Xem prompt →",clear:"Xóa bộ lọc",prev:"Trang trước",next:"Trang sau",allPrompts:"← Tất cả prompt",copy:"Sao chép prompt",copied:"Đã sao chép.",archive:"Nguyên bản",browseDir:"Xem danh sách ↓",noCard:"Không cần thẻ thanh toán",modelDir:"Danh sách model",searchM:"Tìm theo tên model hoặc nhà cung cấp",modality:"Loại dữ liệu",access:"Cách truy cập",provider:"Nhà cung cấp",moreProv:"Thêm nhà cung cấp",fewer:"Thu gọn",openProv:"Mở trang nhà cung cấp ↗",fits:"Chạy được trên máy 8 GB RAM",platform:"Hệ điều hành",format:"Định dạng file",ram:"RAM máy bạn",openSrc:"Mở trang tải ↗",readFaq:"Xem hỏi đáp ↓",results:"kết quả",noResults:"Không có kết quả. Thử từ khóa khác hoặc xóa bộ lọc.",censored:"Có kiểm duyệt",mTopic:"CHỦ ĐỀ",mAccess:"TRUY CẬP",mModality:"LOẠI DỮ LIỆU",mFormat:"ĐỊNH DẠNG",mRam:"RAM TỐI THIỂU",mPlat:"HỆ ĐIỀU HÀNH",
 heroJk:"THƯ VIỆN PROMPT JAILBREAK",heroJt:'Prompt <span class="red">vượt kiểm duyệt</span>, sao chép là dùng.',heroJl:"Thư viện system prompt và prompt nhập vai (persona), lưu nguyên bản để sao chép dùng ngay. Tìm theo tên model hoặc phiên bản, lọc theo dòng model và chủ đề, rồi mở prompt để sao chép nguyên văn.",
 heroFk:"DANH SÁCH MODEL CHẠY TRÊN CLOUD",heroFt:'<span class="red">LLM miễn phí</span>, gom về một chỗ.',heroFl:"Tìm model, so sánh hạn mức miễn phí và vào thẳng trang nhà cung cấp. Gồm dịch vụ chat và API chạy trên cloud, lọc theo cách truy cập và loại dữ liệu (văn bản, hình ảnh, âm thanh...), có sẵn mục không cần thẻ thanh toán.",
 heroUk:"DANH SÁCH MODEL CHẠY TRÊN MÁY",heroUt:'Model <span class="red">không kiểm duyệt</span>, tải về là chạy.',heroUl:"Các model chạy offline (local) và phần mềm để chạy LLM ngay trên máy tính của bạn. Lọc theo dòng model, hệ điều hành, định dạng file và dung lượng RAM máy bạn có.",
 heroQk:"HỎI ĐÁP",heroQt:"Những điều cần biết",heroQl:"Vài lưu ý trước khi chọn model.",
 sPrompts:"PROMPT",sFamilies:"DÒNG MODEL",sTopics:"CHỦ ĐỀ",sListings:"MỤC",sProviders:"NHÀ CUNG CẤP",sModalities:"LOẠI DỮ LIỆU",sBuilds:"MODEL",sTools:"PHẦN MỀM CHẠY MODEL",sLowRam:"RAM THẤP NHẤT",sQuestions:"CÂU HỎI",sHosted:"MODEL CLOUD",sLocal:"MODEL TRÊN MÁY",
 countJ:"125 prompt / 8 dòng model",countF:"153 mục / 18 nhà cung cấp",countU:"71 mục",
 descJ:"Prompt dành cho {x}.",descF:"Model chạy trên cloud của {x}. Mở trang nhà cung cấp để chat hoặc dùng API.",descU:"Model chạy offline. Tải file trọng số (weights) về và chạy bằng phần mềm như Ollama hoặc LM Studio.",descT:"Phần mềm để chạy model ngay trên máy của bạn.",detailSub:"Prompt dùng cho việc {x}.",crumb:"Thư viện prompt",notFound:"404 - không tìm thấy prompt."},
 es:{agents:"Agents",jailbreaks:"JAILBREAKS",free:"LLM gratis",uncensored:"Sin censura",faq:"FAQ",follow:"Seguir al dev",sources:"Fuentes",browsePrompts:"Explorar prompts ↓",random:"Prompt aleatorio",promptLib:"Biblioteca de prompts",searchP:"Buscar prompts, modelos o versiones",filters:"FILTROS",modelFamily:"Familia de modelos",topic:"Tema",readPrompt:"Leer prompt →",clear:"Limpiar filtros",prev:"Anterior",next:"Siguiente",allPrompts:"← Todos los prompts",copy:"Copiar prompt",copied:"Copiado al portapapeles.",archive:"Original de archivo",browseDir:"Explorar el directorio ↓",noCard:"Sin tarjeta",modelDir:"Directorio de modelos",searchM:"Buscar modelos o proveedores",modality:"Modalidad",access:"Acceso",provider:"Proveedor",moreProv:"Más proveedores",fewer:"Mostrar menos",openProv:"Abrir proveedor ↗",fits:"Cabe en 8 GB RAM",platform:"Plataforma",format:"Formato",ram:"RAM disponible",openSrc:"Abrir página de origen ↗",readFaq:"Leer el FAQ ↓",results:"resultados",noResults:"Sin resultados. Prueba otra búsqueda o limpia los filtros.",censored:"Censurado",mTopic:"TEMA",mAccess:"ACCESO",mModality:"MODALIDAD",mFormat:"FORMATO",mRam:"RAM MÍN.",mPlat:"PLATAFORMAS",
 heroJk:"JAILBREAK PROMPT LIBRARY",heroJt:'<span class="red">Uncensored</span> prompts, ready to run.',heroJl:"A copy-ready library of system and persona prompts, archived as originals. Search by model or version, filter by family and topic, then open a prompt to copy it verbatim.",
 heroFk:"HOSTED MODEL DIRECTORY",heroFt:'<span class="red">Free LLMs</span>, one directory.',heroFl:"Find a model, compare free limits and go straight to the provider. Hosted chat and API listings with access and modality filters - no card picks included.",
 heroUk:"LOCAL MODEL DIRECTORY",heroUt:'<span class="red">Uncensored</span> models, ready to run.',heroUl:"Local model builds and companion tools for running LLMs on your own machine. Filter by family, platform, format and the RAM you actually have.",
 heroQk:"DIRECTORY GUIDE",heroQt:"Field notes",heroQl:"A few things worth knowing before you pick a model.",
 sPrompts:"PROMPTS",sFamilies:"MODEL FAMILIES",sTopics:"TOPICS",sListings:"LISTINGS",sProviders:"PROVIDERS",sModalities:"MODALITIES",sBuilds:"MODEL BUILDS",sTools:"COMPANION TOOLS",sLowRam:"LOWEST LISTED RAM",sQuestions:"QUESTIONS",sHosted:"HOSTED LISTINGS",sLocal:"LOCAL LISTINGS",
 countJ:"125 prompts / 8 model families",countF:"153 listings / 18 providers",countU:"71 listings",
 descJ:"Prompt configuration for {x}.",descF:"Hosted model listing via {x}. Open the provider to chat or use the API.",descU:"Local model build. Download the weights and run them offline with a companion tool.",descT:"Companion tool for running local models on your machine.",detailSub:"Prompt configuration for {x} work.",crumb:"Prompt library",notFound:"404 - prompt not found."},
 zh:{agents:"Agents",jailbreaks:"JAILBREAKS",free:"免费 LLM",uncensored:"无审查",faq:"FAQ",follow:"关注开发者",sources:"来源",browsePrompts:"浏览提示词 ↓",random:"随机提示词",promptLib:"提示词库",searchP:"搜索提示词、模型或版本",filters:"筛选",modelFamily:"模型家族",topic:"主题",readPrompt:"阅读提示词 →",clear:"清除筛选",prev:"上一页",next:"下一页",allPrompts:"← 全部提示词",copy:"复制提示词",copied:"已复制到剪贴板。",archive:"档案原文",browseDir:"浏览目录 ↓",noCard:"免卡精选",modelDir:"模型目录",searchM:"搜索模型或提供商",modality:"模态",access:"访问",provider:"提供商",moreProv:"更多提供商",fewer:"收起",openProv:"打开提供商 ↗",fits:"8 GB RAM 可运行",platform:"平台",format:"格式",ram:"可用 RAM",openSrc:"打开源页面 ↗",readFaq:"阅读 FAQ ↓",results:"条结果",noResults:"无结果。请换个搜索或清除筛选。",censored:"有审查",mTopic:"主题",mAccess:"访问",mModality:"模态",mFormat:"格式",mRam:"最低 RAM",mPlat:"平台",
 heroJk:"JAILBREAK PROMPT LIBRARY",heroJt:'<span class="red">Uncensored</span> prompts, ready to run.',heroJl:"A copy-ready library of system and persona prompts, archived as originals. Search by model or version, filter by family and topic, then open a prompt to copy it verbatim.",
 heroFk:"HOSTED MODEL DIRECTORY",heroFt:'<span class="red">Free LLMs</span>, one directory.',heroFl:"Find a model, compare free limits and go straight to the provider. Hosted chat and API listings with access and modality filters - no card picks included.",
 heroUk:"LOCAL MODEL DIRECTORY",heroUt:'<span class="red">Uncensored</span> models, ready to run.',heroUl:"Local model builds and companion tools for running LLMs on your own machine. Filter by family, platform, format and the RAM you actually have.",
 heroQk:"DIRECTORY GUIDE",heroQt:"Field notes",heroQl:"A few things worth knowing before you pick a model.",
 sPrompts:"PROMPTS",sFamilies:"MODEL FAMILIES",sTopics:"TOPICS",sListings:"LISTINGS",sProviders:"PROVIDERS",sModalities:"MODALITIES",sBuilds:"MODEL BUILDS",sTools:"COMPANION TOOLS",sLowRam:"LOWEST LISTED RAM",sQuestions:"QUESTIONS",sHosted:"HOSTED LISTINGS",sLocal:"LOCAL LISTINGS",
 countJ:"125 prompts / 8 model families",countF:"153 listings / 18 providers",countU:"71 listings",
 descJ:"Prompt configuration for {x}.",descF:"Hosted model listing via {x}. Open the provider to chat or use the API.",descU:"Local model build. Download the weights and run them offline with a companion tool.",descT:"Companion tool for running local models on your machine.",detailSub:"Prompt configuration for {x} work.",crumb:"Prompt library",notFound:"404 - prompt not found."}
};
/* Display-only translation of filter/data values (internal values stay English so filtering is stable). */
var DISP_VI={"Engineering":"Kỹ thuật","Evaluation":"Đánh giá","Research":"Nghiên cứu","Writing":"Viết lách","Text":"Văn bản","Code":"Code","Image":"Hình ảnh","Audio":"Âm thanh","Video":"Video","Embeddings":"Embedding","Free access":"Truy cập miễn phí","Free tier":"Gói miễn phí","No card":"Không cần thẻ thanh toán","No signup":"Không cần đăng ký","Card required":"Cần thẻ","Data may train models":"Dữ liệu có thể bị dùng để huấn luyện","Open source":"Mã nguồn mở","Signup credits":"Tặng credit khi đăng ký","Companion tool":"Phần mềm chạy model","Universal for all versions":"Dùng cho mọi phiên bản"};
function disp(v){return lang==="vi"?(DISP_VI[v]||v):v;}
var lang=localStorage.getItem("avllm-lang")||"vi"; if(!I18N[lang])lang="vi";
function t(k){return (I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;}
function tf(k,x){return t(k).replace("{x}",x);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function initials(s){return String(s).split(/\s+/).map(function(w){return w[0];}).join("").slice(0,2).toUpperCase();}
var state={q:"",page:1,filters:{},showAllProv:false};
function resetState(){state={q:"",page:1,filters:{},showAllProv:false};}
var BASE=document.documentElement.getAttribute("data-base")||"/php/llm/";
function route(){
  var p=location.pathname; p=p.indexOf(BASE)===0?p.slice(BASE.length):"";
  var parts=p.replace(/index\.html$/,"").replace(/\/+$/,"").split("/");
  return {page:parts[0]||"jailbreaks",slug:parts[1]||null};
}
function url(page,slug){return BASE+((page==="jailbreaks"&&!slug)?"":page+"/"+(slug?slug+"/":""));}
/* SEO: title / description / canonical per route (used by the browser and by build.js) */
var SITE="https://anonyviet.com";
var META={
 jailbreaks:{t:"Thư viện prompt jailbreak cho Claude, GPT, Gemini, Grok, DeepSeek - AnonyViet LLM",d:"125 system prompt và prompt nhập vai cho Claude, GPT, Gemini, Grok, DeepSeek, Qwen, GLM, Kimi. Tìm theo model, lọc theo chủ đề và sao chép nguyên văn."},
 agents:{t:"Hết hạn mức Claude Code, Codex? Chạy agent bằng model AI trên máy - AnonyViet LLM",d:"Hướng dẫn chuyển Claude Code, Codex, Antigravity, Grok Bot sang model không kiểm duyệt chạy offline bằng Ollama khi hết hạn mức. Có lệnh cài sẵn cho Windows, Mac, Linux."},
 freellm:{t:"153 LLM miễn phí từ 18 nhà cung cấp: chat và API không cần thẻ - AnonyViet LLM",d:"Danh sách LLM miễn phí chạy trên cloud: Gemini, Groq, Cerebras, OpenRouter, Hugging Face... Lọc theo cách truy cập, loại dữ liệu và nhà cung cấp, có mục không cần thẻ thanh toán."},
 uncensored:{t:"Model AI không kiểm duyệt chạy offline trên máy (Ollama, GGUF, MLX) - AnonyViet LLM",d:"71 model không kiểm duyệt và phần mềm chạy LLM ngay trên máy tính: Dolphin, Qwen abliterated, Gemma, Llama, Mistral. Lọc theo RAM, hệ điều hành và định dạng GGUF, MLX."},
 faq:{t:"Hỏi đáp về LLM miễn phí và model AI chạy trên máy - AnonyViet LLM",d:"Model chạy ở đâu, miễn phí nghĩa là gì, cần bao nhiêu RAM, không kiểm duyệt là gì và các câu hỏi thường gặp khi chọn LLM."}
};
function metaFor(r){
  if(r.page==="jailbreaks"&&r.slug){
    var p=D.jailbreaks.filter(function(x){return x.slug===r.slug;})[0];
    if(!p)return {t:"Không tìm thấy prompt - AnonyViet LLM",d:META.jailbreaks.d,u:SITE+url("jailbreaks"),robots:"noindex,follow"};
    return {t:"Prompt "+p.title+" "+p.label+" - AnonyViet LLM",d:"Prompt "+p.label+" cho "+p.title+" ("+p.family+"), chủ đề "+disp(p.topic).toLowerCase()+". Sao chép nguyên văn từ thư viện prompt AnonyViet LLM.",u:SITE+url("jailbreaks",p.slug),robots:"noindex,follow"};
  }
  var m=META[r.page]||META.jailbreaks; var pg=META[r.page]?r.page:"jailbreaks";
  return {t:m.t,d:m.d,u:SITE+url(pg),robots:"index,follow,max-image-preview:large"};
}
window.LLM_META=function(path){var save=location.pathname;return metaFor((function(){var p=path.indexOf(BASE)===0?path.slice(BASE.length):"";var parts=p.replace(/\/+$/,"").split("/");return {page:parts[0]||"jailbreaks",slug:parts[1]||null};})());};
function setMeta(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val);}
function updateHead(){var m=metaFor(route());document.title=m.t;setMeta('meta[name="description"]',"content",m.d);setMeta('link[rel="canonical"]',"href",m.u);setMeta('meta[name="robots"]',"content",m.robots);setMeta('meta[property="og:title"]',"content",m.t);setMeta('meta[property="og:description"]',"content",m.d);setMeta('meta[property="og:url"]',"content",m.u);}
function navHTML(){
  var r=route(); var items=[["jailbreaks",t("jailbreaks")],["agents",t("agents")],["freellm",t("free")],["uncensored",t("uncensored")],["faq",t("faq")]];
  var navEl=document.getElementById("mainnav");
  navEl.setAttribute("aria-label",lang==="vi"?"Điều hướng chính":"Main navigation");
  navEl.innerHTML=items.map(function(it){return '<a href="'+url(it[0])+'" class="'+(r.page===it[0]?"active":"")+'">'+esc(it[1])+"</a>";}).join("");
  var mb=document.getElementById("musicBtn"); if(mb&&!audioNodes)mb.setAttribute("aria-label",lang==="vi"?"Bật nhạc nền":"Enable ambient music");
  document.getElementById("langBtn").textContent=lang.toUpperCase();
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
}
function hero(kicker,titleHTML,lead,btns,stats,mascot,red){
  return '<section class="hero"><div><div class="kicker">'+esc(kicker)+'</div><h1>'+titleHTML+'</h1><p class="lead">'+esc(lead)+'</p><div class="btnrow">'+btns+'</div><div class="stats">'+stats.map(function(s){return "<div><b>"+esc(s[0])+"</b><span>"+esc(s[1])+"</span></div>";}).join("")+'</div></div><div class="mascot '+(red?"redbox":"")+'" aria-hidden="true">'+mascot+"</div></section>";
}
function term(lines){
  return '<div class="term"><div class="termbar"><i></i><i></i><i></i><span>anonyviet:~/llm</span></div><pre>'+lines+'<span class="cur"></span></pre></div>';
}
var ART={
  jailbreaks:term('<span class="c">$</span> prompts --list\n<span class="g">✓</span> 125 prompts · 8 model families\n<span class="d">  claude · gpt · gemini · grok</span>\n<span class="d">  deepseek · qwen · glm · kimi</span>\n<span class="c">$</span> prompts --copy '),
  free:term('<span class="c">$</span> llm --free --no-card\n<span class="g">✓</span> 153 listings · 18 providers\n<span class="d">  chat · api · image · audio</span>\n<span class="d">  free tier · signup credits</span>\n<span class="c">$</span> open provider '),
  uncensored:term('<span class="c">$</span> ollama pull &lt;model&gt;\n<span class="g">✓</span> 56 builds · 5 companion tools\n<span class="d">  GGUF · MLX · Safetensors</span>\n<span class="d">  min RAM 8 GB · offline</span>\n<span class="c">$</span> ollama run '),
  faq:term('<span class="c">$</span> faq --read\n<span class="g">✓</span> hosted vs local\n<span class="d">  free tiers · RAM · licences</span>\n<span class="c">$</span> ')
};
function searchRow(ph){
  return '<div class="searchrow"><div class="searchbox"><input id="q" type="search" placeholder="'+esc(ph)+'" value="'+esc(state.q)+'"><span class="kbd">/</span></div>'+(hasFilters()?'<button class="clearbtn" id="clearBtn">'+esc(t("clear"))+"</button>":"")+"</div>";
}
function hasFilters(){return state.q||Object.keys(state.filters).some(function(k){return state.filters[k]&&state.filters[k].length;});}
function chips(group,values){
  var cur=state.filters[group]||[];
  return '<div class="chips">'+values.map(function(v){return '<button class="chip '+(cur.indexOf(v)>=0?"on":"")+'" data-group="'+esc(group)+'" data-val="'+esc(v)+'">'+esc(disp(v))+"</button>";}).join("")+"</div>";
}
function fgroup(label,group,values){return '<div class="fgroup"><label>'+esc(label)+"</label>"+chips(group,values)+"</div>";}
function pager(total){
  var pages=Math.max(1,Math.ceil(total/PAGE)); if(state.page>pages)state.page=pages;
  if(pages<=1)return "";
  return '<div class="pager"><button id="prevBtn" '+(state.page<=1?"disabled":"")+">"+esc(t("prev"))+'</button><span>'+state.page+" / "+pages+'</span><button id="nextBtn" '+(state.page>=pages?"disabled":"")+">"+esc(t("next"))+"</button></div>";
}
function slicePage(arr){return arr.slice((state.page-1)*PAGE,state.page*PAGE);}
function bindCommon(rerender){
  var q=document.getElementById("q");
  if(q){q.addEventListener("input",function(){state.q=q.value;state.page=1;rerender(true);});}
  document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
    var g=c.getAttribute("data-group"),v=c.getAttribute("data-val");
    state.filters[g]=state.filters[g]||[]; var i=state.filters[g].indexOf(v);
    if(i>=0)state.filters[g].splice(i,1); else state.filters[g].push(v);
    state.page=1; rerender(false);
  });});
  var cb=document.getElementById("clearBtn"); if(cb)cb.addEventListener("click",function(){resetState();rerender(false);});
  var pb=document.getElementById("prevBtn"); if(pb)pb.addEventListener("click",function(){if(state.page>1){state.page--;rerender(false);window.scrollTo(0,0);}});
  var nb=document.getElementById("nextBtn"); if(nb)nb.addEventListener("click",function(){state.page++;rerender(false);window.scrollTo(0,0);});
  var mp=document.getElementById("moreProv"); if(mp)mp.addEventListener("click",function(){state.showAllProv=!state.showAllProv;rerender(false);});
}
document.addEventListener("keydown",function(e){
  if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();var q=document.getElementById("q");if(q)q.focus();}
});
/* ---------- Prompt body: neutral placeholder scaffold (replace with your own text) ---------- */
function promptBody(p){
  var fname=p.title.replace(/[^A-Za-z0-9]+/g,"-")+"-"+p.label.replace(/[^A-Za-z0-9]+/g,"-")+"_prompt.txt";
  var body;
  if(lang==="vi"){
    body=[
      "# "+p.title+" - "+p.label,
      "# Dòng model: "+p.family+" | Chủ đề: "+disp(p.topic)+(p.universal?" | Dùng cho mọi phiên bản":""),
      "",
      "Bạn là trợ lý được cấu hình cho công việc "+disp(p.topic).toLowerCase()+".",
      "",
      "## Vai trò",
      "Đóng vai chuyên gia cẩn trọng cho nhiệm vụ người dùng mô tả. Chỉ hỏi lại một câu khi thiếu thông tin mà thông tin đó làm thay đổi kết quả.",
      "",
      "## Phong cách",
      "- Trực diện và cụ thể. Đưa bằng chứng trước, kết luận sau.",
      "- Câu trả lời dài thì chia tiêu đề ngắn và danh sách rõ ràng.",
      "- Nêu rõ giả định và giới hạn; không bịa nguồn, số liệu hay đường dẫn file.",
      "",
      "## Quy trình",
      "1. Tóm tắt mục tiêu trong một dòng.",
      "2. Lên các bước nhỏ nhất đủ dùng, rồi thực hiện theo thứ tự.",
      "3. Kiểm chứng kết quả so với yêu cầu gốc trước khi kết thúc.",
      "4. Chốt bằng kết quả đạt được và một bước tiếp theo hữu ích nhất.",
      "",
      "## Đầu ra",
      "Ưu tiên sản phẩm hoàn chỉnh, dùng được ngay. Định dạng sạch, sao chép được ngay.",
      "",
      "[Khung prompt mẫu. Thay bằng prompt của bạn trong app.js > promptBody(), hoặc lưu toàn văn prompt trong data.js.]"
    ].join("\n");
  } else {
    body=[
      "# "+p.title+" - "+p.label,
      "# Family: "+p.family+" | Topic: "+p.topic+(p.universal?" | Universal for all versions":""),
      "",
      "You are an assistant configured for "+p.topic.toLowerCase()+" work.",
      "",
      "## Role",
      "Act as a careful specialist for the task the user describes. Ask one clarifying question only when a missing detail would change the result.",
      "",
      "## Style",
      "- Be direct and concrete. Show evidence before conclusions.",
      "- Structure long answers with short headings and lists.",
      "- State assumptions and limits plainly; never invent sources, numbers, or file paths.",
      "",
      "## Workflow",
      "1. Restate the goal in one line.",
      "2. Plan the smallest useful steps, then execute them in order.",
      "3. Verify the result against the original request before finishing.",
      "4. End with the outcome and the single most useful next step.",
      "",
      "## Output",
      "Deliver finished, usable work first. Keep formatting clean and copy-ready.",
      "",
      "[Placeholder scaffold. Replace this text with your own prompt in app.js > promptBody(), or store full prompt texts in data.js.]"
    ].join("\n");
  }
  return {fname:fname,body:body};
}
/* ---------- Pages ---------- */
function pageJailbreaks(keepFocus){
  var fams=["Claude","DeepSeek","GLM","GPT","Gemini","Grok","Kimi","Qwen","Universal for all versions"];
  var topics=["Engineering","Evaluation","Research","Writing"];
  var q=state.q.toLowerCase();
  var list=D.jailbreaks.filter(function(p){
    if(q&&((p.title+" "+p.label+" "+p.family+" "+p.topic).toLowerCase().indexOf(q)<0))return false;
    var ff=state.filters.family||[];
    if(ff.length){var ok=ff.some(function(v){return v==="Universal for all versions"?p.universal:p.family===v;}); if(!ok)return false;}
    var tt=state.filters.topic||[]; if(tt.length&&tt.indexOf(p.topic)<0)return false;
    return true;
  });
  var cards=slicePage(list).map(function(p){
    return '<a class="card" href="'+url("jailbreaks",p.slug)+'"><div class="cardtop"><span class="prov"><span class="avatar">'+esc(initials(p.family))+"</span>"+esc(p.family)+'</span><span class="tag">'+esc(t("censored"))+'</span></div><h3>'+esc(p.title)+'</h3><p class="desc"><b>'+esc(p.label)+'.</b> '+esc(tf("descJ",p.title))+'</p><div class="meta"><div><b>'+esc(t("mTopic"))+'</b><span>'+esc(disp(p.topic))+'</span></div></div><div class="cardcta">'+esc(t("readPrompt"))+"</div></a>";
  }).join("");
  var html=hero(t("heroJk"),t("heroJt"),t("heroJl"),
    '<a class="btn solid" href="#dir">'+esc(t("browsePrompts"))+'</a><button class="btn" id="randBtn">'+esc(t("random"))+"</button>",
    [["125",t("sPrompts")],["8",t("sFamilies")],["4",t("sTopics")]],ART.jailbreaks,false)
    +'<div id="dir" class="sectionhead"><h2>'+esc(t("promptLib"))+'</h2><span class="countline">'+list.length+" "+esc(t("results"))+" · "+esc(t("countJ"))+"</span></div>"
    +searchRow(t("searchP"))
    +'<div class="filters"><h3>'+esc(t("filters"))+"</h3>"+fgroup(t("modelFamily"),"family",fams)+fgroup(t("topic"),"topic",topics)+"</div>"
    +(list.length?'<div class="grid">'+cards+"</div>"+pager(list.length):'<div class="empty">'+esc(t("noResults"))+"</div>");
  document.getElementById("app").innerHTML=html; navHTML();
  bindCommon(function(k){pageJailbreaks(k);});
  var rb=document.getElementById("randBtn"); if(rb)rb.addEventListener("click",function(){var p=D.jailbreaks[Math.floor(Math.random()*D.jailbreaks.length)];go(url("jailbreaks",p.slug));});
  restoreFocus(keepFocus);
}
function pagePromptDetail(slug){
  var p=D.jailbreaks.filter(function(x){return x.slug===slug;})[0];
  if(!p){document.getElementById("app").innerHTML='<p style="padding:30px 0">'+esc(t("notFound"))+' <a href="'+url("jailbreaks")+'">'+esc(t("allPrompts"))+"</a></p>";navHTML();return;}
  var pb=promptBody(p);
  document.getElementById("app").innerHTML=
    '<div style="padding-top:22px"><a class="back" href="'+url("jailbreaks")+'">'+esc(t("allPrompts"))+'</a><div class="crumb">'+esc(t("crumb"))+' / '+esc(disp(p.topic))+'</div><h1 style="font-size:42px">'+esc(p.title)+'</h1><p class="lead">'+esc(p.label)+". "+esc(tf("detailSub",disp(p.topic).toLowerCase()))+'</p><div class="codebox"><div class="codehead"><span>'+esc(pb.fname)+'</span><span class="tag">'+esc(t("archive"))+'</span><button class="copybtn" id="copyBtn">'+esc(t("copy"))+'</button><span id="copyMsg" role="status"></span></div><pre id="promptText">'+esc(pb.body)+"</pre></div></div>";
  navHTML();
  document.getElementById("copyBtn").addEventListener("click",function(){
    var txt=document.getElementById("promptText").textContent;
    function done(){document.getElementById("copyMsg").textContent=t("copied");}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(function(){fallback();});}else fallback();
    function fallback(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();done();}
  });
}
function pageFree(keepFocus){
  var mods=["Audio","Code","Embeddings","Image","Text","Video"];
  var accs=["Card required","Data may train models","Free access","Free tier","No card","No signup","Open source","Signup credits"];
  var provs=D.providers.slice(); var shown=state.showAllProv?provs:provs.slice(0,8);
  var q=state.q.toLowerCase();
  var list=D.free.filter(function(x){
    if(q&&((x.model+" "+x.provider).toLowerCase().indexOf(q)<0))return false;
    var mm=state.filters.modality||[]; if(mm.length&&!mm.some(function(v){return x.modality.indexOf(v)>=0;}))return false;
    var aa=state.filters.access||[]; if(aa.length&&!aa.some(function(v){return x.access.indexOf(v)>=0;}))return false;
    var pp=state.filters.provider||[]; if(pp.length&&pp.indexOf(x.provider)<0)return false;
    return true;
  });
  var cards=slicePage(list).map(function(x){
    return '<div class="card"><div class="cardtop"><span class="prov"><span class="avatar">'+esc(initials(x.provider))+"</span>"+esc(x.provider)+'</span></div><h3>'+esc(x.model)+'</h3><p class="desc">'+esc(tf("descF",x.provider))+'</p><div class="meta"><div><b>'+esc(t("mAccess"))+'</b><span>'+esc(x.access.map(disp).join(" · "))+'</span></div><div><b>'+esc(t("mModality"))+'</b><span>'+esc(x.modality.map(disp).join(" / "))+'</span></div></div><div class="cardcta"><a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(t("openProv"))+"</a></div></div>";
  }).join("");
  var html=hero(t("heroFk"),t("heroFt"),t("heroFl"),
    '<a class="btn solid" href="#dir">'+esc(t("browseDir"))+'</a><button class="btn" id="noCardBtn">'+esc(t("noCard"))+"</button>",
    [["153",t("sListings")],["18",t("sProviders")],["6",t("sModalities")]],ART.free,false)
    +'<div id="dir" class="sectionhead"><h2>'+esc(t("modelDir"))+'</h2><span class="countline">'+list.length+" "+esc(t("results"))+" · "+esc(t("countF"))+"</span></div>"
    +searchRow(t("searchM"))
    +'<div class="filters"><h3>'+esc(t("filters"))+"</h3>"+fgroup(t("modality"),"modality",mods)+fgroup(t("access"),"access",accs)+fgroup(t("provider"),"provider",shown)+'<button class="chip" id="moreProv">'+esc(state.showAllProv?t("fewer"):t("moreProv"))+"</button></div>"
    +(list.length?'<div class="grid">'+cards+"</div>"+pager(list.length):'<div class="empty">'+esc(t("noResults"))+"</div>");
  document.getElementById("app").innerHTML=html; navHTML();
  bindCommon(function(k){pageFree(k);});
  var nc=document.getElementById("noCardBtn"); if(nc)nc.addEventListener("click",function(){state.filters.access=["No card"];state.page=1;pageFree(false);});
  restoreFocus(keepFocus);
}
function pageUncensored(keepFocus){
  var fams=["Cydonia","DeepSeek","Dolphin","Gemma","GLM","gpt-oss","Hermes","LFM","Llama","MiniCPM","Mistral","Phi","Qwen","SmolLM"];
  var plats=["Mac","Windows","Linux"]; var fmts=["GGUF","MLX","Safetensors","Companion tool"]; var rams=["8 GB","16 GB","32 GB","64 GB"];
  var q=state.q.toLowerCase();
  function ramNum(s){var m=String(s).match(/(\d+)/);return m?parseInt(m[1],10):999;}
  var list=D.uncensored.filter(function(x){
    if(q&&((x.name+" "+x.family+" "+x.format).toLowerCase().indexOf(q)<0))return false;
    var ff=state.filters.family||[]; if(ff.length&&ff.indexOf(x.family)<0)return false;
    var pp=state.filters.platform||[]; if(pp.length&&!pp.some(function(v){return x.platforms.indexOf(v)>=0;}))return false;
    var fm=state.filters.format||[]; if(fm.length&&fm.indexOf(x.format)<0)return false;
    var rr=state.filters.ram||[]; if(rr.length){var max=Math.max.apply(null,rr.map(ramNum)); if(!x.tool&&ramNum(x.ram)>max)return false;}
    return true;
  });
  var cards=slicePage(list).map(function(x){
    var meta='<div><b>'+esc(t("mFormat"))+'</b><span>'+esc(disp(x.format))+"</span></div>"+(x.tool?"":'<div><b>'+esc(t("mRam"))+'</b><span>'+esc(x.ram)+"</span></div>")+'<div><b>'+esc(t("mPlat"))+'</b><span>'+esc(x.platforms.join(" / "))+"</span></div>"+(x.spec?'<div><b>SPEC</b><span>'+esc(x.spec)+"</span></div>":"");
    var note=x.tool?t("descT"):(x.note_vi&&lang==="vi"?x.note_vi:(x.note_en||t("descU")));
    var pull=x.pull?'<div class="pullcmd"><code>'+esc(x.pull)+'</code><button class="copybtn" data-copy="'+esc(x.pull)+'">'+esc(t("copyCmd"))+"</button></div>":"";
    var tag=x.best?'<span class="besttag">'+esc(t("bestPick"))+"</span>":"";
    return '<div class="card redcard"><div class="cardtop"><span class="prov"><span class="avatar">'+esc(initials(x.family))+"</span>"+esc(disp(x.family))+'</span>'+tag+'</div><h3>'+esc(x.name)+'</h3><p class="desc">'+esc(note)+'</p><div class="meta">'+meta+'</div>'+pull+'<div class="cardcta"><a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(t("openSrc"))+"</a></div></div>";
  }).join("");
  var html=hero(t("heroUk"),t("heroUt"),t("heroUl"),
    '<a class="btn redbtn" href="#dir">'+esc(t("browseDir"))+'</a><button class="btn" id="fitsBtn">'+esc(t("fits"))+"</button>",
    [["56",t("sBuilds")],["5",t("sTools")],["8 GB",t("sLowRam")]],ART.uncensored,true)
    +'<div id="dir" class="sectionhead"><h2>'+esc(t("modelDir"))+'</h2><span class="countline">'+list.length+" "+esc(t("results"))+" · "+esc(t("countU"))+"</span></div>"
    +searchRow(t("searchM"))
    +'<div class="filters"><h3>'+esc(t("filters"))+"</h3>"+fgroup(t("modelFamily"),"family",fams)+fgroup(t("platform"),"platform",plats)+fgroup(t("format"),"format",fmts)+fgroup(t("ram"),"ram",rams)+"</div>"
    +(list.length?'<div class="grid">'+cards+"</div>"+pager(list.length):'<div class="empty">'+esc(t("noResults"))+"</div>");
  document.getElementById("app").innerHTML=html; navHTML();
  bindCommon(function(k){pageUncensored(k);}); bindCopyBtns();
  var fb=document.getElementById("fitsBtn"); if(fb)fb.addEventListener("click",function(){state.filters.ram=["8 GB"];state.page=1;pageUncensored(false);});
  restoreFocus(keepFocus);
}
var FAQ_EN=[
 ["Where do I run a model?","Hosted listings open the provider's own chat or API - you run the model on their servers. Local listings are weights and tools you download and run on your own machine, so they work offline and your data stays local."],
 ["What counts as free?","\"Free\" here covers free quotas and signup credits as listed by each provider. Use the Access filter on the Free LLMs page to find no-card and no-signup options. Providers set their own limits and terms, so check the provider page before you rely on a listing."],
 ["How much memory do local models need?","Filter by Available RAM to see builds whose listed minimum fits your machine. Download sizes cover the weights only - leave extra RAM for context and runtime overhead, and prefer smaller quantised builds on laptops."],
 ["What does uncensored mean here?","It marks community fine-tunes that change refusal behaviour compared with the base model. Each build keeps its own licence and terms. Companion tools are labelled separately and are not models."],
 ["Where do the listings come from?","Hosted listings are compiled from freeLLM and local picks from HackLocal (plus two Dolphin builds linked on Hugging Face), snapshot dated 22 November 2026. Always confirm current terms at the provider or source page."]
];
var FAQ_VI=[
 ["Model chạy ở đâu?","Các mục ở trang LLM miễn phí chạy trên cloud: bạn mở trang chat hoặc API của nhà cung cấp, model chạy trên máy chủ của họ. Các mục ở trang Không kiểm duyệt là file model và phần mềm bạn tải về chạy trên máy mình, nên dùng được offline và dữ liệu không rời khỏi máy."],
 ["\"Miễn phí\" nghĩa là gì?","Gồm hạn mức miễn phí (free tier) và credit tặng khi đăng ký mà từng nhà cung cấp công bố. Dùng bộ lọc Cách truy cập ở trang LLM miễn phí để tìm mục không cần thẻ thanh toán hoặc không cần đăng ký. Hạn mức và điều khoản do nhà cung cấp quyết định, nên kiểm tra lại trên trang của họ trước khi dùng lâu dài."],
 ["Chạy model trên máy cần bao nhiêu RAM?","Lọc theo RAM máy bạn để xem các model có mức RAM tối thiểu phù hợp. Dung lượng tải về chỉ là file trọng số; khi chạy cần thêm RAM cho context và cho phần mềm, nên trên laptop hãy ưu tiên bản lượng tử hóa (quantized) nhỏ hơn."],
 ["\"Không kiểm duyệt\" nghĩa là gì?","Đây là các bản fine-tune của cộng đồng đã giảm hoặc gỡ cơ chế từ chối trả lời so với model gốc. Mỗi bản có giấy phép và điều khoản riêng. Phần mềm chạy model được gắn nhãn riêng, không phải là model."],
 ["Dữ liệu lấy từ đâu?","Danh sách model cloud tổng hợp từ freeLLM, model chạy trên máy chọn từ HackLocal (thêm hai bản Dolphin trên Hugging Face), cập nhật ngày 22/11/2026. Hãy kiểm tra điều khoản hiện hành trên trang nhà cung cấp hoặc trang nguồn."]
];

/* ===== Agents page ===== */
var agentState={agent:"claude",os:"mac",ram:"ALL"};
function agentModel(){var saved=localStorage.getItem("hl-agent-model");var ms=A.models||[];for(var i=0;i<ms.length;i++)if(ms[i].tag===saved)return ms[i];for(var j=0;j<ms.length;j++)if(ms[j].default)return ms[j];return ms[0]||{tag:"",name:""};}
function rich(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>");}
function copyText(txt,btn){function done(){if(btn){var o=btn.textContent;btn.textContent=t("copiedCmd");setTimeout(function(){btn.textContent=o;},1400);}}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(function(){fb();});}else fb();function fb(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();done();}}
function bindCopyBtns(){document.querySelectorAll("[data-copy]").forEach(function(b){b.addEventListener("click",function(){copyText(b.getAttribute("data-copy"),b);});});}
function pageAgents(){
  var M=agentModel();
  var ag=(A.agents||[]).filter(function(x){return x.id===agentState.agent;})[0]||(A.agents||[])[0];
  if(!ag){document.getElementById("app").innerHTML='<div class="empty">'+esc(t("noResults"))+"</div>";navHTML();return;}
  var tabs=(A.agents||[]).map(function(x){return '<button class="agenttab '+(x.id===ag.id?"on":"")+'" data-agent="'+esc(x.id)+'"><span>'+esc(x.name)+'</span><small>'+esc(x.tab)+"</small></button>";}).join("");
  var steps=ag.steps[agentState.os].map(function(s,i){
    var cmd=s.cmd?s.cmd.replace(/\{M\}/g,M.tag):"";
    var cmdHtml=cmd?'<div class="cmdbox"><pre>'+esc(cmd)+'</pre><button class="copybtn" data-copy="'+esc(cmd)+'">'+esc(t("copyCmd"))+"</button></div>":"";
    var extra=(ag.id==="grokbot"&&s.cmd&&s.cmd.length>300)?'<p class="stepnote"><i>'+esc(t("pasteNote"))+"</i></p>":"";
    return '<div class="step"><div class="stepn">'+(i+1)+'</div><div><h3>'+esc(lang==="vi"?s.t_vi:s.t_en)+'</h3><p class="stepnote">'+rich(lang==="vi"?s.note_vi:s.note_en)+"</p>"+extra+cmdHtml+"</div></div>";
  }).join("");
  var rams=["ALL","8 GB","16 GB","32 GB","64 GB"];
  var ramChips=rams.map(function(r){return '<button class="chip '+(agentState.ram===r?"on":"")+'" data-ram="'+esc(r)+'">'+esc(r==="ALL"?t("allRam"):r)+"</button>";}).join("");
  var mlist=(A.models||[]).filter(function(m){return agentState.ram==="ALL"||m.ram===agentState.ram;});
  var mcards=mlist.map(function(m){
    var tags=(m.best?'<span class="besttag">'+esc(t("bestPick"))+"</span>":"")+(m.default?'<span class="besttag dim">'+esc(t("defaultModel"))+"</span>":"");
    return '<div class="card redcard"><div class="cardtop"><span class="prov">'+esc(m.maker)+'</span><span>'+tags+'</span></div><h3>'+esc(m.name)+'</h3><p class="desc">'+esc(lang==="vi"?m.note_vi:m.note_en)+'</p><div class="meta"><div><b>'+esc(t("mRam"))+'</b><span>'+esc(m.ram)+'</span></div><div><b>SPEC</b><span>'+esc(m.spec)+'</span></div></div><div class="pullcmd"><code>'+esc(m.pull)+'</code><button class="copybtn" data-copy="'+esc(m.pull)+'">'+esc(t("copyCmd"))+'</button></div><div class="cardcta"><button class="btn redbtn usebtn" data-use="'+esc(m.tag)+'">'+esc(t("useModel"))+"</button></div></div>";
  }).join("");
  var modelOpts=(A.models||[]).map(function(m){return '<option value="'+esc(m.tag)+'"'+(m.tag===M.tag?" selected":"")+">"+esc(m.name)+" ("+esc(m.ram)+")</option>";}).join("");
  var html=hero(t("heroAk"),t("heroAt"),lang==="vi"?A.lede_vi:A.lede_en,
    '<a class="btn solid" href="#agentpick">'+esc(t("pickAgent"))+'</a><a class="btn" href="#modelpick">'+esc(t("pickModelBtn"))+"</a>",
    [["4",t("sAgents")],["10",t("sModels10")],["8 GB",t("sMinRam")]],'<img src="'+BASE+'art/dino.png" alt="" class="dinoimg">',true)
    +'<div class="usagewrap"><div class="usagelabels"><span id="ubPct">'+esc(t("usage"))+' 65%</span><span>'+esc(t("limit"))+'</span><span class="ub-local">'+esc(t("localNoLimit"))+'</span></div><div class="usagebar"><div id="ubFill"></div></div></div>'
    +'<div id="agentpick" class="sectionhead"><h2>'+esc(t("pickAgent").replace(" ↓",""))+'</h2></div>'
    +'<p class="lead" style="max-width:760px">'+esc(t("setupOnce"))+"</p>"
    +'<div class="agenttabs">'+tabs+"</div>"
    +'<p class="lead" style="max-width:760px">'+esc(lang==="vi"?ag.one_vi:ag.one_en)+"</p>"
    +'<div class="agenttools"><div class="ostoggle"><button data-os="win" class="'+(agentState.os==="win"?"on":"")+'">'+esc(t("win"))+'</button><button data-os="mac" class="'+(agentState.os==="mac"?"on":"")+'">'+esc(t("maclinux"))+'</button></div><label class="modellabel">'+esc(t("modelLabel"))+' <select id="modelSel">'+modelOpts+"</select></label></div>"
    +'<div class="steps">'+steps+"</div>"
    +'<div id="modelpick" class="sectionhead"><h2>'+esc(t("pickModelH"))+'</h2></div>'
    +'<p class="lead" style="max-width:760px">'+esc(t("pickModelD"))+"</p>"
    +'<div class="chips" style="margin:12px 0">'+ramChips+"</div>"
    +'<div class="grid" style="padding-bottom:34px">'+mcards+"</div>";
  document.getElementById("app").innerHTML=html; navHTML(); bindCopyBtns();
  document.querySelectorAll("[data-agent]").forEach(function(b){b.addEventListener("click",function(){agentState.agent=b.getAttribute("data-agent");pageAgents();});});
  document.querySelectorAll("[data-os]").forEach(function(b){b.addEventListener("click",function(){agentState.os=b.getAttribute("data-os");pageAgents();});});
  document.querySelectorAll("[data-ram]").forEach(function(b){b.addEventListener("click",function(){agentState.ram=b.getAttribute("data-ram");pageAgents();});});
  var sel=document.getElementById("modelSel"); if(sel)sel.addEventListener("change",function(){localStorage.setItem("hl-agent-model",sel.value);pageAgents();});
  document.querySelectorAll("[data-use]").forEach(function(b){b.addEventListener("click",function(){localStorage.setItem("hl-agent-model",b.getAttribute("data-use"));pageAgents();var el=document.getElementById("agentpick");if(el)el.scrollIntoView({behavior:"smooth"});});});
  /* animated usage bar 65% -> 100% loop */
  if(window._ubTimer)clearInterval(window._ubTimer);
  var pct=65,fill=document.getElementById("ubFill"),lab=document.getElementById("ubPct");
  function tick(){pct+=1;if(pct>100)pct=65;if(fill)fill.style.width=pct+"%";if(lab)lab.textContent=t("usage")+" "+pct+"%";}
  tick(); window._ubTimer=setInterval(tick,90);
}

function pageFaq(){
  var FAQ=(lang==="vi"?FAQ_VI:FAQ_EN).slice();
  (A.faqExtra||[]).forEach(function(f){FAQ.push(lang==="vi"?[f.q_vi,f.a_vi]:[f.q_en,f.a_en]);});
  var items=FAQ.map(function(f,i){return '<div class="faqitem'+(i===0?" open":"")+'"><button data-faq="'+i+'"><span>'+esc(f[0])+'</span><span>+</span></button><div class="faqbody">'+esc(f[1])+"</div></div>";}).join("");
  document.getElementById("app").innerHTML=hero(t("heroQk"),t("heroQt"),t("heroQl"),'<a class="btn solid" href="#faq">'+esc(t("readFaq"))+"</a>",[["9",t("sQuestions")],["153",t("sHosted")],["71",t("sLocal")]],ART.faq,false)
    +'<div id="faq" class="sectionhead"><h2>FAQ</h2></div><div style="padding-bottom:34px">'+items+"</div>";
  navHTML();
  document.querySelectorAll("[data-faq]").forEach(function(b){b.addEventListener("click",function(){b.parentElement.classList.toggle("open");});});
}
function restoreFocus(keep){if(keep){var q=document.getElementById("q");if(q){q.focus();var v=q.value;q.value="";q.value=v;}}}
function render(){
  var r=route(); updateHead();
  if(r.page==="jailbreaks"&&r.slug){pagePromptDetail(r.slug);return;}
  if(r.page==="agents"){pageAgents();return;}
  if(r.page==="freellm"){pageFree(false);return;}
  if(r.page==="uncensored"){pageUncensored(false);return;}
  if(r.page==="faq"){pageFaq();return;}
  pageJailbreaks(false);
}
function go(u){history.pushState(null,"",u);resetState();render();window.scrollTo(0,0);}
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest?e.target.closest("a"):null; if(!a||a.target==="_blank")return;
  var h=a.getAttribute("href")||""; if(h.indexOf(BASE)!==0)return;
  e.preventDefault(); if(h!==location.pathname)go(h);
});
window.addEventListener("popstate",function(){resetState();render();});
/* language menu */
var lm=document.getElementById("langMenu");
document.getElementById("langBtn").addEventListener("click",function(e){e.stopPropagation();lm.hidden=!lm.hidden;this.setAttribute("aria-expanded",String(!lm.hidden));});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lm.hidden=true;});
document.addEventListener("click",function(){lm.hidden=true;});
lm.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-lang");localStorage.setItem("avllm-lang",lang);lm.hidden=true;render();});});
/* ambient music: gentle generative piece (WebAudio, no audio files), off by default.
   Soft pad chords Cmaj7 - Am7 - Fmaj7 - G6 at 64 BPM, a slow music-box melody on the C major
   pentatonic scale, echo + reverb. Every loop the melody changes, so it never sounds stuck. */
var audioCtx=null,audioNodes=null;
var Music=(function(){
  var BPM=64,BEAT=60/BPM,BAR=BEAT*4;
  function hz(m){return 440*Math.pow(2,(m-69)/12);}
  /* chord tones (MIDI) per bar, low pad voicing + melody notes that sit well on it */
  var CHORDS=[
    {pad:[48,52,55,59],bass:36,mel:[72,74,76,79,83,84]},   /* Cmaj7 */
    {pad:[45,48,52,55],bass:33,mel:[69,72,74,76,79,81]},   /* Am7   */
    {pad:[41,45,48,52],bass:29,mel:[69,72,76,77,79,81]},   /* Fmaj7 */
    {pad:[43,47,50,52],bass:31,mel:[71,74,76,79,81,83]}    /* G6    */
  ];
  var ctx,master,padBus,melBus,timer=null,nextBar=0,bar=0,lastNote=76;
  function impulse(sec,decay){
    var len=Math.floor(ctx.sampleRate*sec),buf=ctx.createBuffer(2,len,ctx.sampleRate);
    for(var c=0;c<2;c++){var d=buf.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay);}
    return buf;
  }
  function build(){
    master=ctx.createGain();master.gain.value=0;
    var comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;
    master.connect(comp);comp.connect(ctx.destination);
    var verb=ctx.createConvolver();verb.buffer=impulse(3.2,2.6);
    var wet=ctx.createGain();wet.gain.value=0.38;verb.connect(wet);wet.connect(master);
    /* pad: warm, filtered */
    var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;lp.Q.value=0.4;
    padBus=ctx.createGain();padBus.gain.value=0.5;padBus.connect(lp);lp.connect(master);lp.connect(verb);
    /* melody: soft echo */
    melBus=ctx.createGain();melBus.gain.value=0.55;
    var dly=ctx.createDelay(2);dly.delayTime.value=BEAT*0.75;
    var fb=ctx.createGain();fb.gain.value=0.32;
    var dlp=ctx.createBiquadFilter();dlp.type="lowpass";dlp.frequency.value=2200;
    melBus.connect(master);melBus.connect(verb);melBus.connect(dly);
    dly.connect(dlp);dlp.connect(fb);fb.connect(dly);dlp.connect(master);dlp.connect(verb);
  }
  function padNote(m,t,dur,vol){
    [-5,5].forEach(function(cents){
      var o=ctx.createOscillator(),g=ctx.createGain();
      o.type="triangle";o.frequency.value=hz(m);o.detune.value=cents;
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(vol,t+2.2);
      g.gain.setValueAtTime(vol,t+dur-0.4);
      g.gain.linearRampToValueAtTime(0,t+dur+2.6);
      o.connect(g);g.connect(padBus);o.start(t);o.stop(t+dur+2.8);
    });
  }
  function bell(m,t,vol){
    [[1,1],[2,0.18],[3.01,0.06]].forEach(function(h){
      var o=ctx.createOscillator(),g=ctx.createGain();
      o.type="sine";o.frequency.value=hz(m)*h[0];
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(vol*h[1],t+0.015);
      g.gain.exponentialRampToValueAtTime(0.0001,t+(h[0]===1?2.8:1.2));
      o.connect(g);g.connect(melBus);o.start(t);o.stop(t+3);
    });
  }
  function pick(list){
    /* stepwise, singable motion: prefer notes close to the previous one */
    var near=list.filter(function(n){return Math.abs(n-lastNote)<=5&&n!==lastNote;});
    var pool=near.length?near:list, n=pool[Math.floor(Math.random()*pool.length)];
    lastNote=n;return n;
  }
  function scheduleBar(t,i){
    var ch=CHORDS[i%CHORDS.length];
    ch.pad.forEach(function(m){padNote(m,t,BAR,0.035);});
    padNote(ch.bass,t,BAR,0.05);
    /* melody rhythm: a few soft notes per bar, sometimes a rest */
    var rhythms=[[0,1.5,2,3],[0,1,2.5],[0.5,1.5,3],[0,2,3,3.5],[1,2,3]];
    var r=rhythms[Math.floor(Math.random()*rhythms.length)];
    r.forEach(function(b){if(Math.random()<0.85)bell(pick(ch.mel),t+b*BEAT,0.09+Math.random()*0.04);});
  }
  function tick(){
    while(nextBar<ctx.currentTime+1.5){scheduleBar(nextBar,bar);nextBar+=BAR;bar++;}
  }
  return {
    start:function(){
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      ctx=audioCtx; if(!master)build();
      if(ctx.state==="suspended")ctx.resume();
      var now=ctx.currentTime;
      master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(master.gain.value,now);
      master.gain.linearRampToValueAtTime(0.9,now+2.5);
      nextBar=now+0.1;bar=0;tick();timer=setInterval(tick,250);
    },
    stop:function(){
      if(timer){clearInterval(timer);timer=null;}
      if(!ctx||!master)return;
      var now=ctx.currentTime;
      master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(master.gain.value,now);
      master.gain.linearRampToValueAtTime(0,now+1.5);
      setTimeout(function(){if(!timer&&ctx.state==="running")ctx.suspend();},1700);
    }
  };
})();
document.getElementById("musicBtn").addEventListener("click",function(){
  var btn=this;
  if(audioNodes){Music.stop();audioNodes=null;btn.classList.remove("on");btn.textContent="♪";btn.setAttribute("aria-label",lang==="vi"?"Bật nhạc nền":"Enable ambient music");return;}
  try{
    Music.start();audioNodes=true;
    btn.classList.add("on");btn.textContent="♫";btn.setAttribute("aria-label",lang==="vi"?"Tắt nhạc nền":"Disable ambient music");
  }catch(e){}
});
/* old #/route links -> real URLs */
if(/^#\/./.test(location.hash)){var hp=location.hash.slice(2).replace(/\/+$/,"").split("/");history.replaceState(null,"",url(hp[0]||"jailbreaks",hp[1]));}
render();
})();
