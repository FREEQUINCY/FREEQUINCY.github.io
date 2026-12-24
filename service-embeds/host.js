// Use in a host which permits its content height to change. A fixed outer Wix iframe cannot self-resize.
(()=>{if(customElements.get('ptmd-service-section'))return;
const SOURCE_ORIGIN='https://freequincy.github.io';const PARTS={mold:'packages',ceramic:'packages',film:'packages',tint:'packages',oil:'packages',boat:'packages',rv:'packages',truck:'packages',fleet:'packages','new-car-prep':'options',tesla:'options',collection:'quote',aircraft:'quote'};
class PtmdServiceSection extends HTMLElement{
 static get observedAttributes(){return ['service','section']}
 constructor(){super();const shadow=this.attachShadow({mode:'open'});const frame=document.createElement('iframe');this.frame=frame;frame.style.cssText='display:block;width:100%;height:100px;border:0;margin:0;padding:0';shadow.append(frame);this.ask=()=>frame.contentWindow?.postMessage({type:'ptmd-measure-section'},SOURCE_ORIGIN);frame.addEventListener('load',this.ask);this.receive=e=>{const d=e.data;if(e.origin!==SOURCE_ORIGIN||e.source!==frame.contentWindow||d?.type!=='ptmd-resize'||d?.source!=='ptmd-service-section'||d.service!==this.getAttribute('service')||d.section!==this.getAttribute('section')||!Number.isInteger(d.height)||d.height<1||d.height>20000)return;if(frame.style.height!==d.height+'px')frame.style.height=d.height+'px';if(this.style.height!==d.height+'px')this.style.height=d.height+'px';};}
 connectedCallback(){this.style.cssText='display:block;width:100%;margin:0;padding:0;border:0;box-sizing:border-box';window.addEventListener('message',this.receive);this.updateSource()}
 disconnectedCallback(){window.removeEventListener('message',this.receive)}
 attributeChangedCallback(){if(this.isConnected)this.updateSource()}
 updateSource(){const service=this.getAttribute('service'),section=this.getAttribute('section');if(!Object.hasOwn(PARTS,service)||!['before-you-book',PARTS[service]].includes(section))return;this.frame.title=service+' — '+section;const src=SOURCE_ORIGIN+'/service-embeds/section.html?service='+service+'&section='+section;if(this.frame.getAttribute('src')!==src)this.frame.src=src;}
}if(!customElements.get('ptmd-service-section'))customElements.define('ptmd-service-section',PtmdServiceSection);
})();
