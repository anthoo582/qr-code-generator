function toggleMode(){
document.body.classList.toggle('light-mode')
}

function generateQR(){
const url=document.getElementById("url").value.trim();
const qrcodeContainer=document.getElementById("qrcode");
const feedbackMessage=document.getElementById("feedback-message");
qrcodeContainer.innerHTML="";
if(!url){
feedbackMessage.textContent="Por favor, introduce un texto válido.";
feedbackMessage.className="negative-message";
return
}
new QRCode(qrcodeContainer,{text:url,width:200,height:200});
feedbackMessage.textContent="¡QR generado exitosamente!";
feedbackMessage.className="positive-message"
}

function downloadQR(){
var qrcodeContainer=document.getElementById("qrcode");
var img=qrcodeContainer.querySelector("img");
var feedbackMessage=document.getElementById("feedback-message");
if(img){
var link=document.createElement("a");
link.href=img.src;
link.download="qrcode.png";
link.click();
feedbackMessage.textContent="¡QR descargado exitosamente!";
feedbackMessage.className="positive-message"
}else{
feedbackMessage.textContent="Primero genera un código QR.";
feedbackMessage.className="negative-message"
}
}

function toggleCalculator(){
var calculator=document.getElementById("calculator");
if(calculator.style.display==="none"||calculator.style.display===""){
calculator.style.display="block"
}else{
calculator.style.display="none"
}
}
function appendToDisplay(value){
document.getElementById("calc-display").value+=value
}
function clearDisplay(){
document.getElementById("calc-display").value=""
}
function deleteLastChar(){
var display=document.getElementById("calc-display");
display.value=display.value.slice(0,-1)
}
function calculateResult(){
var display=document.getElementById("calc-display");
try{
display.value=math.evaluate(display.value)
}catch(e){
display.value="Error"
}
}

dragElement(document.getElementById("calculator"));
function dragElement(elmnt){
var pos1=0,pos2=0,pos3=0,pos4=0;
if(document.getElementById(elmnt.id+"header")){
document.getElementById(elmnt.id+"header").onmousedown=dragMouseDown
}else{
elmnt.onmousedown=dragMouseDown
}
function dragMouseDown(e){
e=e||window.event;
e.preventDefault();
pos3=e.clientX;
pos4=e.clientY;
document.onmouseup=closeDragElement;
document.onmousemove=elementDrag
}
function elementDrag(e){
e=e||window.event;
e.preventDefault();
pos1=pos3-e.clientX;
pos2=pos4-e.clientY;
pos3=e.clientX;
pos4=e.clientY;
elmnt.style.top=(elmnt.offsetTop-pos2)+"px";
elmnt.style.left=(elmnt.offsetLeft-pos1)+"px"
}
function closeDragElement(){
document.onmouseup=null;
document.onmousemove=null
}
}

function openNewWindow(){
var newWindow=window.open('','_blank','fullscreen=yes');
newWindow.document.body.style.backgroundColor='#121212';
var buttonContainer=newWindow.document.createElement('div');
buttonContainer.style.display='flex';
buttonContainer.style.justifyContent='flex-start';
buttonContainer.style.gap='10px';
buttonContainer.style.padding='20px';
buttonContainer.style.position='absolute';
buttonContainer.style.top='0';
buttonContainer.style.left='0';

var gbaButton=newWindow.document.createElement('button');
gbaButton.textContent='Emu GBA';
gbaButton.style.padding='12px 24px';
gbaButton.style.fontSize='16px';
gbaButton.style.cursor='pointer';
gbaButton.style.backgroundColor='#007bff';
gbaButton.style.color='#ffffff';
gbaButton.style.border='none';
gbaButton.style.borderRadius='30px';
gbaButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
gbaButton.onmouseover=function(){
gbaButton.style.backgroundColor='#0056b3';
gbaButton.style.transform='translateY(-2px)';
gbaButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
gbaButton.onmouseout=function(){
gbaButton.style.backgroundColor='#007bff';
gbaButton.style.transform='translateY(0)';
gbaButton.style.boxShadow='none'
};
gbaButton.onclick=function(){
newWindow.location.href='./EmuAntho/index.html'
};
buttonContainer.appendChild(gbaButton);

var gbcButton=newWindow.document.createElement('button');
gbcButton.textContent='Emu GBC';
gbcButton.style.padding='12px 24px';
gbcButton.style.fontSize='16px';
gbcButton.style.cursor='pointer';
gbcButton.style.backgroundColor='#007bff';
gbcButton.style.color='#ffffff';
gbcButton.style.border='none';
gbcButton.style.borderRadius='30px';
gbcButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
gbcButton.onmouseover=function(){
gbcButton.style.backgroundColor='#0056b3';
gbcButton.style.transform='translateY(-2px)';
gbcButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
gbcButton.onmouseout=function(){
gbcButton.style.backgroundColor='#007bff';
gbcButton.style.transform='translateY(0)';
gbcButton.style.boxShadow='none'
};
gbcButton.onclick=function(){
newWindow.location.href='./EmuGBC/index.html'
};
buttonContainer.appendChild(gbcButton);

var videoButton=newWindow.document.createElement('button');
videoButton.textContent='Video Download';
videoButton.style.padding='12px 24px';
videoButton.style.fontSize='16px';
videoButton.style.cursor='pointer';
videoButton.style.backgroundColor='#007bff';
videoButton.style.color='#ffffff';
videoButton.style.border='none';
videoButton.style.borderRadius='30px';
videoButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
videoButton.onmouseover=function(){
videoButton.style.backgroundColor='#0056b3';
videoButton.style.transform='translateY(-2px)';
videoButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
videoButton.onmouseout=function(){
videoButton.style.backgroundColor='#007bff';
videoButton.style.transform='translateY(0)';
videoButton.style.boxShadow='none'
};
videoButton.onclick=function(){
newWindow.location.href='./Video Downloader By Antho/index.html'
};
buttonContainer.appendChild(videoButton);

var pixelArtButton=newWindow.document.createElement('button');
pixelArtButton.textContent='Pixel Art';
pixelArtButton.style.padding='12px 24px';
pixelArtButton.style.fontSize='16px';
pixelArtButton.style.cursor='pointer';
pixelArtButton.style.backgroundColor='#007bff';
pixelArtButton.style.color='#ffffff';
pixelArtButton.style.border='none';
pixelArtButton.style.borderRadius='30px';
pixelArtButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
pixelArtButton.onmouseover=function(){
pixelArtButton.style.backgroundColor='#0056b3';
pixelArtButton.style.transform='translateY(-2px)';
pixelArtButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
pixelArtButton.onmouseout=function(){
pixelArtButton.style.backgroundColor='#007bff';
pixelArtButton.style.transform='translateY(0)';
pixelArtButton.style.boxShadow='none'
};
pixelArtButton.onclick=function(){
newWindow.location.href='./PixelArt/index.html'
};
buttonContainer.appendChild(pixelArtButton);

var scanButton=newWindow.document.createElement('button');
scanButton.textContent='Escanear QR';
scanButton.style.padding='12px 24px';
scanButton.style.fontSize='16px';
scanButton.style.cursor='pointer';
scanButton.style.backgroundColor='#007bff';
scanButton.style.color='#ffffff';
scanButton.style.border='none';
scanButton.style.borderRadius='30px';
scanButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
scanButton.onmouseover=function(){
scanButton.style.backgroundColor='#0056b3';
scanButton.style.transform='translateY(-2px)';
scanButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
scanButton.onmouseout=function(){
scanButton.style.backgroundColor='#007bff';
scanButton.style.transform='translateY(0)';
scanButton.style.boxShadow='none'
};
scanButton.onclick=function(){
newWindow.location.href='Escaner QR Antho/index.html'
};
buttonContainer.appendChild(scanButton);

var qrEditorButton=newWindow.document.createElement('button');
qrEditorButton.textContent='Editor QR';
qrEditorButton.style.padding='12px 24px';
qrEditorButton.style.fontSize='16px';
qrEditorButton.style.cursor='pointer';
qrEditorButton.style.backgroundColor='#007bff';
qrEditorButton.style.color='#ffffff';
qrEditorButton.style.border='none';
qrEditorButton.style.borderRadius='30px';
qrEditorButton.style.transition='background-color 0.3s, transform 0.3s, box-shadow 0.3s';
qrEditorButton.onmouseover=function(){
qrEditorButton.style.backgroundColor='#0056b3';
qrEditorButton.style.transform='translateY(-2px)';
qrEditorButton.style.boxShadow='0 4px 10px rgba(0, 0, 0, 0.2)'
};
qrEditorButton.onmouseout=function(){
qrEditorButton.style.backgroundColor='#007bff';
qrEditorButton.style.transform='translateY(0)';
qrEditorButton.style.boxShadow='none'
};
qrEditorButton.onclick=function(){
newWindow.location.href='./EditorQR/index.html'
};
buttonContainer.appendChild(qrEditorButton);
newWindow.document.body.appendChild(buttonContainer)
}

function toggleTranslateWindow(){
var translateContainer=document.getElementById("translate");
if(translateContainer.style.display==="none"||translateContainer.style.display===""){
translateContainer.style.display="block"
}else{
translateContainer.style.display="none"
}
}

const translations={
en:{
title:"QR Code Generator",
header:"QR Code Generator",
selectLanguage:"Select a language to translate:",
generateQR:"Generate QR",
downloadQR:"Download QR",
footer:"Created by Anthony Lopez",
more:"More",
calculator:"Calculator",
translatePage:"Translate Page",
toggleMode:"Dark/Light Mode:",
instagram:"Instagram",
placeholder:"Enter Text"
},
es:{
title:"Generador de Código QR",
header:"Generador de Código QR",
selectLanguage:"Selecciona un idioma para traducir:",
generateQR:"Generar QR",
downloadQR:"Descargar QR",
footer:"Echo por Anthony Lopez",
more:"Más",
calculator:"Calculadora",
translatePage:"Traducir Página",
toggleMode:"Modo Oscuro/Claro:",
instagram:"Instagram",
placeholder:"Introduce un Texto"
},
ar:{
title:"مولد رمز الاستجابة السريعة",
header:"مولد مز الاستجابة السريعة",
selectLanguage:"اختر لغة للترجمة:",
generateQR:"إنشاء رمز الاستجابة السريعة",
downloadQR:"تنزيل رمز الاستجابة السريعة",
footer:"أنشأه أنتوني لوبيز",
more:"المزيد",
calculator:"آلة حاسبة",
translatePage:"ترجمة الصفحة",
toggleMode:"الوضع المظلم/الفاتح:",
instagram:"إنستغرام",
placeholder:"أدل النص"
},
fr:{
title:"Générateur de QR Code",
header:"Générateur de QR Code",
selectLanguage:"Sélectionnez une langue à traduire:",
generateQR:"Générer un QR",
downloadQR:"Télécharger le QR",
footer:"Créé par Anthony Lopez",
more:"Plus",
calculator:"Calculatrice",
translatePage:"Traduire la page",
toggleMode:"Mode sombre/clair:",
instagram:"Instagram",
placeholder:"Entrez le texte"
},
ru:{
title:"Генератор QR-кода",
header:"Генератор QR-кода",
selectLanguage:"Выберите язык для перевода:",
generateQR:"Сгенерировать QR",
downloadQR:"Скачать QR",
footer:"Создано Энтони Лопесом",
more:"Больше",
calculator:"Калькулятор",
translatePage:"Перевести страницу",
toggleMode:"Темный/Светлый режим:",
instagram:"Инстаграм",
placeholder:"Введите текст"
},
pt:{
title:"Gerador de QR Code",
header:"Gerador de QR Code",
selectLanguage:"Selecione um idioma para traduzir:",
generateQR:"Gerar QR",
downloadQR:"Baixar QR",
footer:"Criado por Anthony Lopez",
more:"Mais",
calculator:"Calculadora",
translatePage:"Traduzir Página",
toggleMode:"Modo Escuro/Claro:",
instagram:"Instagram",
placeholder:"Digite o texto"
},
ur:{
title:"کیو آر کوڈ جنریٹر",
header:"کیو آر کوڈ جنریٹر",
selectLanguage:"ترجمے کے لیے ایک زبان منتخب کریں:",
generateQR:"کیو آر بنائیں",
downloadQR:"کیو آر ڈاؤن لوڈ کریں",
footer:"انتھونی لوپیز کے ذریعہ بنایا گیا",
more:"مزید",
calculator:"کیلکولیٹر",
translatePage:"صفحہ ترجمہ کریں",
toggleMode:"تاریک/ہلکا موڈ:",
instagram:"انسٹاگرام",
placeholder:"متن درج کریں"
},
id:{
title:"Generator Kode QR",
header:"Generator Kode QR",
selectLanguage:"Pilih bahasa untuk diterjemahkan:",
generateQR:"Hasilkan QR",
downloadQR:"Unduh QR",
footer:"Dibuat oleh Anthony Lopez",
more:"Lebih",
calculator:"Kalkulator",
translatePage:"Terjemahkan Halaman",
toggleMode:"Mode Gelap/Cerah:",
instagram:"Instagram",
placeholder:"Masukkan Teks"
}
};

function translateTo(language,button){
var buttons=document.querySelectorAll('.language-button');
buttons.forEach(function(btn){
btn.classList.remove('selected')
});
button.classList.add('selected');
document.title=translations[language].title;
document.getElementById("header").textContent=translations[language].header;
document.getElementById("generate-button").textContent=translations[language].generateQR;
document.getElementById("download-button").textContent=translations[language].downloadQR;
document.getElementById("footer-text").textContent=translations[language].footer;
document.getElementById("translate-header").textContent=translations[language].selectLanguage;
document.querySelector('.more-button').textContent=translations[language].more;
document.querySelector('.calculator-button').textContent=translations[language].calculator;
document.querySelector('.instagram-button span').textContent=translations[language].instagram;
document.querySelector('.mode-toggle label').textContent=translations[language].toggleMode;
document.getElementById("url").placeholder=translations[language].placeholder
}

function toggleScanner(){
var scannerContainer=document.getElementById("scanner-container");
if(scannerContainer.style.display==="none"||scannerContainer.style.display===""){
scannerContainer.style.display="block";
startScanner()
}else{
scannerContainer.style.display="none";
stopScanner()
}
}
function startScanner(){
const html5QrCode=new Html5Qrcode("reader");
html5QrCode.start(
{facingMode:"environment"},
{fps:10,qrbox:250},
qrCodeMessage=>{
alert(`QR Code detected: ${qrCodeMessage}`);
stopScanner()
},
errorMessage=>{}
).catch(err=>{
console.error(`Unable to start scanning, error: ${err}`)
})
}
function stopScanner(){
const html5QrCode=new Html5Qrcode("reader");
html5QrCode.stop().then(()=>{}).catch(err=>{
console.error(`Unable to stop scanning, error: ${err}`)
})
}
function openScanner(){
window.location.href='Escaner QR Antho/index.html'
}
