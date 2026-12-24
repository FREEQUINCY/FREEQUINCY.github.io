(()=>{if(customElements.get('ptmd-ppf-coverage'))return;const origin='https://freequincy.github.io';
class Coverage extends HTMLElement{constructor(){super();const shadow=this.attachShadow({mode:'open'});const frame=document.createElement('iframe');this.frame=frame;frame.title='PPF coverage diagram and specifications';frame.style.cssText='display:block;width:100%;height:100px;border:0;margin:0;padding:0';shadow.append(frame);frame.addEventListener('load',()=>frame.contentWindow?.postMessage({type:'ptmd-measure-section'},origin));this.receive=e=>{const d=e.data;if(e.origin!==origin||e.source!==frame.contentWindow||d?.type!=='ptmd-resize'||d?.source!=='ptmd-ppf-slice'||d.section!=='coverage'||!Number.isInteger(d.height)||d.height<1||d.height>10000)return;frame.style.height=d.height+'px';this.style.height=d.height+'px';};}
connectedCallback(){
// Remove browser-default space only from an isolated embed document.
// Never reset the parent Wix page or a document containing other content.
const removeWrapperSpace = () => {
  const standalone = this.isConnected && window.parent !== window &&
    this.parentElement === document.body &&
    [...document.body.children].every(node => node === this ||
      ['SCRIPT','STYLE','LINK','TEMPLATE'].includes(node.tagName));
  if (standalone) {
    for (const node of [document.documentElement, document.body]) {
      node.style.margin = '0';
      node.style.padding = '0';
    }
  }
};
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded',removeWrapperSpace,{once:true});
else removeWrapperSpace();
this.style.cssText='display:block;width:100%;margin:0;padding:0;border:0;box-sizing:border-box';window.addEventListener('message',this.receive);this.frame.src=origin+'/ppf-coverage/';}
disconnectedCallback(){window.removeEventListener('message',this.receive)}
}customElements.define('ptmd-ppf-coverage',Coverage);})();
