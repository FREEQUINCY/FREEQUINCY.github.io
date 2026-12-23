// A Wix Custom Element host for the existing Packages section. No design rules.
// This element owns iframe sizing; the section owns the natural content height.
const PTMD_ORIGIN = 'https://freequincy.github.io';
const PTMD_SECTIONS = new Set(['header','promo','hero','pay-later','featured','packages','services','process','faq','footer']);
class PtmdSectionFlow extends HTMLElement {
  static get observedAttributes() { return ['section']; }
  constructor() {
    super();
    const root = this.attachShadow({mode:'open'});
    const frame = document.createElement('iframe');
    frame.title = 'Prime Time Mobile Detailing';
    frame.style.cssText = 'display:block;width:100%;height:80px;border:0;margin:0;padding:0';
    this.frame = frame;
    root.append(frame);
    this.receive = ({source,origin,data}) => {
      if (source !== frame.contentWindow || origin !== PTMD_ORIGIN ||
          data?.type !== 'ptmd-resize' || data?.source !== 'ptmd-section' ||
          !Number.isInteger(data.height) || data.height < 1 || data.height > 20000) return;
      const height = `${data.height}px`;
      frame.style.height = height;
      this.style.height = height;
    };
  }
  connectedCallback() {
    this.style.display = 'block';
    this.style.width = '100%';
    this.style.margin = '0';
    this.style.padding = '0';
    this.style.border = '0';
    this.style.boxSizing = 'border-box';
    window.addEventListener('message',this.receive);
    this.updateSource();
  }
  disconnectedCallback() { window.removeEventListener('message',this.receive); }
  attributeChangedCallback() { if (this.isConnected) this.updateSource(); }
  updateSource() {
    const section=this.getAttribute('section');
    if (!PTMD_SECTIONS.has(section)) return;
    const src = `${PTMD_ORIGIN}/section-flow-preview.html?section=${section}`;
    // The iframe rewrites its own history to /; compare the source attribute.
    if (this.frame.getAttribute('src') !== src) this.frame.src = src;
  }
}
if (!customElements.get('ptmd-section-flow')) customElements.define('ptmd-section-flow',PtmdSectionFlow);
