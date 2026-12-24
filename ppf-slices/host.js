(()=>{if(customElements.get('ptmd-ppf-slice'))return;const origin='https://freequincy.github.io';
class PPF extends HTMLElement{static get observedAttributes(){return ['section']}
constructor(){super();const shadow=this.attachShadow({mode:'open'});const frame=document.createElement('iframe');this.frame=frame;frame.style.cssText='display:block;width:100%;height:100px;border:0;margin:0;padding:0';shadow.append(frame);this.ask=()=>frame.contentWindow?.postMessage({type:'ptmd-measure-section'},origin);frame.addEventListener('load',this.ask);this.receive=e=>{let d=e.data;if(e.origin!==origin||e.source!==frame.contentWindow||d?.type!=='ptmd-resize'||d?.source!=='ptmd-ppf-slice'||d.section!==this.kind||!Number.isInteger(d.height)||d.height<1||d.height>10000)return;frame.style.height=d.height+'px';this.style.height=d.height+'px';};}
connectedCallback(){this.style.cssText='display:block;width:100%;margin:0;padding:0;border:0;box-sizing:border-box';window.addEventListener('message',this.receive);this.updateSource();}
disconnectedCallback(){window.removeEventListener('message',this.receive)}
attributeChangedCallback(){if(this.isConnected)this.updateSource()}
updateSource(){this.kind=['video','coverage'].includes(this.getAttribute('section'))?this.getAttribute('section'):'combined';this.frame.title='Prime Time PPF '+this.kind;let file=this.kind==='combined'?'index':this.kind;let src=origin+'/ppf-slices/'+file+'.html';if(this.frame.src!==src)this.frame.src=src;}
}customElements.define('ptmd-ppf-slice',PPF);})();
