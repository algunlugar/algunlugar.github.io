const lector=document.querySelector('#lector'), tema=document.querySelector('#tema');
let oscuro=false;try{oscuro=localStorage.getItem('algunlugar-tema')==='oscuro'}catch(e){}
function aplicar(){document.documentElement.classList.toggle('oscuro',oscuro);tema.textContent=oscuro?'modo claro':'modo oscuro'}aplicar();tema.addEventListener('click',()=>{oscuro=!oscuro;aplicar();try{localStorage.setItem('algunlugar-tema',oscuro?'oscuro':'claro')}catch(e){}});
function enlace(texto,href){const a=document.createElement('a');a.textContent=texto;a.href=href;return a}
fetch('contenido.json', {cache: 'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(libro=>{
 function mostrar(){const id=location.hash.slice(1);const i=libro.secciones.findIndex(s=>s.id===id);lector.replaceChildren();if(i<0){const h=document.createElement('h1');h.textContent=libro.titulo;lector.append(h);const ul=document.createElement('ul');ul.className='indice';for(const s of libro.secciones){const li=document.createElement('li');li.append(enlace(s.titulo,'#'+s.id));ul.append(li)}lector.append(ul)}else{const s=libro.secciones[i];const regreso=enlace('← índice','#indice');regreso.className='indice-regreso';lector.append(regreso);const art=document.createElement('article');if(!s.ocultarTitulo){const h=document.createElement('h1');h.textContent=s.titulo;art.append(h)}const texto=document.createElement('div');texto.innerHTML=s.html;art.append(texto);lector.append(art);const nav=document.createElement('nav');nav.className='navegacion';nav.append(i>0?enlace('← ant.','#'+libro.secciones[i-1].id):enlace('← índice','#indice'));const numero=document.createElement('span');
numero.className='numero-pagina';
numero.textContent=(i+1)+' de '+libro.secciones.length;
nav.append(numero);nav.append(i+1<libro.secciones.length?enlace('sig. →','#'+libro.secciones[i+1].id):enlace('índice →','#indice'));lector.append(nav)}window.scrollTo(0,0)}
 window.addEventListener('hashchange',mostrar);mostrar();
}).catch(()=>{lector.textContent='No se pudo cargar el libro. Inténtalo de nuevo.'});
