// Wix custom element: ptmd-home-section. Set the section attribute to the section key.
const PTMD_HOME_ORIGIN='https://freequincy.github.io';
const PTMD_HOME_PATH='/home-embeds-20261224/section.html';
const PTMD_HOME_KEYS=new Set(['header','promo','hero','pay-later','featured','packages','services','process','faq','footer']);
class PtmdHomeSection extends HTMLElement{
 static get observedAttributes(){return ['section']}
 constructor(){super();const shadow=this.attachShadow({mode:'open'});const frame=document.createElement('iframe');this.frame=frame;frame.style.cssText='display:block;width:100%;height:100px;border:0;margin:0;padding:0';shadow.append(frame);this.ask=()=>frame.contentWindow?.postMessage({type:'ptmd-measure-section'},PTMD_HOME_ORIGIN);frame.addEventListener('load',this.ask);this.receive=e=>{if(e.origin!==PTMD_HOME_ORIGIN||e.source!==frame.contentWindow||e.data?.source!=='ptmd-section'||e.data.section!==this.getAttribute('section'))return;const d=e.data;if(d.type==='ptmd-resize'&&Number.isInteger(d.height)&&d.height>0&&d.height<=20000){frame.style.height=d.height+'px';this.style.height=d.height+'px'}else if(d.type==='ptmd-navigate'&&PTMD_HOME_KEYS.has(d.target)){const target=[...document.querySelectorAll('ptmd-home-section')].find(x=>x.getAttribute('section')===d.target);if(target)target.scrollIntoView({behavior:'smooth',block:'start'});else this.dispatchEvent(new CustomEvent('ptmd-navigate',{detail:{target:d.target,href:d.href},bubbles:true,composed:true}));}}}
 connectedCallback(){this.style.cssText='display:block;width:100%;margin:0;padding:0;border:0;box-sizing:border-box';window.addEventListener('message',this.receive);this.updateSource()}
 disconnectedCallback(){window.removeEventListener('message',this.receive)}
 attributeChangedCallback(){if(this.isConnected)this.updateSource()}
 updateSource(){const key=this.getAttribute('section');if(!PTMD_HOME_KEYS.has(key))return;this.frame.title='Prime Time Mobile Detailing — '+key;const url=PTMD_HOME_ORIGIN+PTMD_HOME_PATH+'?section='+encodeURIComponent(key);if(this.frame.getAttribute('src')!==url)this.frame.src=url}
}
if(!customElements.get('ptmd-home-section'))customElements.define('ptmd-home-section',PtmdHomeSection);
