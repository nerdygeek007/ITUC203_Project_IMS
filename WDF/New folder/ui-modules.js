// ui-modules.js
// Small collection of UI helpers: notification banner, modal helper, enhanced FAQ animation, and slider accessibility helpers.

document.addEventListener('DOMContentLoaded', () => {
    /* -----------------------------
       Notification banner helper
       -----------------------------*/
    const notify = (function(){
        const containerId = 'siteNotificationContainer';
        function ensure(){
            let c = document.getElementById(containerId);
            if(!c){
                c = document.createElement('div');
                c.id = containerId;
                c.style.position = 'fixed';
                c.style.top = '1rem';
                c.style.left = '50%';
                c.style.transform = 'translateX(-50%)';
                c.style.zIndex = 1200;
                c.style.maxWidth = 'min(900px,95%)';
                document.body.appendChild(c);
            }
            return c;
        }
        function show(message, opts={duration:4000, type:'info'}){
            const c = ensure();
            const el = document.createElement('div');
            el.className = 'site-notice site-notice--'+opts.type;
            el.style.background = opts.type === 'error' ? '#fdecea' : '#e8f5f2';
            el.style.border = '1px solid rgba(0,0,0,0.06)';
            el.style.padding = '0.6rem 0.9rem';
            el.style.marginBottom = '0.5rem';
            el.style.borderRadius = '8px';
            el.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)';
            el.style.fontWeight = '600';
            el.textContent = message;
            c.appendChild(el);
            if(opts.duration>0){ setTimeout(()=>{ el.style.transition = 'opacity 300ms ease'; el.style.opacity = '0'; setTimeout(()=>el.remove(),300); }, opts.duration); }
            return el;
        }
        return { show };
    })();

    /* -----------------------------
       FAQ: add slide animation when toggling .active
       -----------------------------*/
    (function(){
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const answer = item.querySelector('.faq-answer');
            if(answer){
                answer.style.overflow = 'hidden';
                answer.style.maxHeight = item.classList.contains('active') ? (answer.scrollHeight+'px') : '0px';
                answer.style.transition = 'max-height 280ms ease';
            }
            const btn = item.querySelector('.faq-question');
            if(btn){
                btn.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');
                btn.addEventListener('click', ()=>{
                    // close others
                    faqItems.forEach(other => {
                        if(other !== item){
                            other.classList.remove('active');
                            const a = other.querySelector('.faq-answer'); if(a) a.style.maxHeight = '0px';
                            const b = other.querySelector('.faq-question'); if(b) b.setAttribute('aria-expanded','false');
                        }
                    });
                    // toggle this
                    const isActive = item.classList.toggle('active');
                    if(answer) answer.style.maxHeight = isActive ? (answer.scrollHeight+'px') : '0px';
                    btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
                });
            }
        });
    })();

    /* -----------------------------
       Slider accessibility helpers
       -----------------------------*/
    (function(){
        const slider = document.querySelector('.image-slider');
        if(!slider) return;
        // ensure slider links are keyboard focusable and have descriptive labels
        slider.querySelectorAll('a').forEach(a=>{
            if(!a.hasAttribute('tabindex')) a.setAttribute('tabindex','0');
            if(!a.getAttribute('aria-label')){
                const img = a.querySelector('img');
                if(img) a.setAttribute('aria-label', img.alt || 'Category');
            }
            // show caption on focus
            a.addEventListener('focus', ()=>{
                const cap = a.querySelector('.slider-caption'); if(cap) cap.style.display='block';
            });
            a.addEventListener('blur', ()=>{ const cap = a.querySelector('.slider-caption'); if(cap) cap.style.display='none'; });
        });
    })();

    /* -----------------------------
       Simple modal helper for quick popups
       -----------------------------*/
    (function(){
        window.showModalMessage = function(title, message){
            const id = 'quickModal';
            let modal = document.getElementById(id);
            if(!modal){
                modal = document.createElement('div');
                modal.id = id;
                modal.style.position = 'fixed'; modal.style.inset = '0'; modal.style.display='flex'; modal.style.alignItems='center'; modal.style.justifyContent='center'; modal.style.background='rgba(0,0,0,0.36)'; modal.style.zIndex=1400;
                modal.innerHTML = `
                    <div role="dialog" aria-modal="true" style="background:#fff;padding:1rem 1.25rem;border-radius:8px;max-width:560px;width:90%;box-shadow:0 20px 60px rgba(0,0,0,0.18)">
                        <h3 id="quickModalTitle">${title}</h3>
                        <div id="quickModalBody" style="margin-top:.5rem">${message}</div>
                        <div style="text-align:right;margin-top:.75rem"><button id="quickModalClose" class="btn btn--primary">Close</button></div>
                    </div>
                `;
                document.body.appendChild(modal);
                document.getElementById('quickModalClose').addEventListener('click', ()=>{ modal.remove(); });
                window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') modal.remove(); });
            }
        };
    })();

    // Example: show a welcome notification if a vendor just signed in
    try{
        const current = JSON.parse(localStorage.getItem('ims_current_user') || 'null');
        if(current && current.role === 'vendor'){
            notify.show('Welcome back, ' + (current.name || current.email) + '! You are signed in as a vendor.', { duration: 5000, type: 'info' });
        }
    } catch(e){}

});
