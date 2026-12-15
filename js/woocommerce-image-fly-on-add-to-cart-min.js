!function(t,e){"object"==typeof module&&module.exports?module.exports=e():"function"==typeof define&&define.amd?define(e):t.ms_woo_pd_image_fly=e()}("undefined"!=typeof window?window:this,function(){return class t{constructor(t={}){if(!t.miniCartSelector||!t.productContainer){console.warn("ms_woo_pd_image_fly: miniCartSelector and productContainer are required.");return}this.s=Object.assign({addToCartButton:".add_to_cart_button",productImage:"img",animationDuration:1e3,animationEasing:"ease-in-out",enableShakeEffect:!0,imageStartFromAddToCartOnMobile:!1,mobileBreakpoint:767,ajaxClickClass:"brx_ajax_add_to_cart",onComplete:null,onCartShake:null},t),this.pending=null,this._bindClick(),this._bindAjax()}_arr(t){return Array.isArray(t)?t:[t]}_cart(){return document.querySelector(this.s.miniCartSelector)}_isMobile(){return window.innerWidth<=this.s.mobileBreakpoint}_bindClick(){let t=this._arr(this.s.addToCartButton).join(","),e=this._arr(this.s.productContainer).join(","),i=this._arr(this.s.productImage);document.addEventListener("click",r=>{let n=r.target.closest(t);if(!n)return;let a=n.closest(e);if(!a)return;let o=null;for(let s of i)if(o=a.querySelector(s))break;if(!o)return;let l={img:o,item:a,btn:n};n.classList.contains(this.s.ajaxClickClass)?this._fly(l):this.pending=l},!0)}_bindAjax(){"undefined"!=typeof jQuery&&jQuery(document.body).on("added_to_cart",()=>{if(!this.pending)return;let t=this.pending;this.pending=null,this._fly(t)})}_fly({img:t,item:e,btn:i}){let r=this._cart();if(!r)return;let n=t.getBoundingClientRect();if(!n.width||!n.height)return;let a=r.getBoundingClientRect(),o=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(o)return this._done(e,r);let s=n.left,l=n.top,d=n.width,c=n.height;if(this.s.imageStartFromAddToCartOnMobile&&this._isMobile()&&i){let h=i.getBoundingClientRect();d=c=200,s=h.left,l=h.top-c}let u=t.cloneNode();u.removeAttribute("id"),u.removeAttribute("srcset"),u.removeAttribute("sizes"),u.loading="eager",u.src=t.currentSrc||t.src;let f=getComputedStyle(t);Object.assign(u.style,{position:"fixed",top:"0",left:"0",margin:"0",width:d+"px",height:c+"px",border:f.border,boxShadow:f.boxShadow,borderRadius:f.borderRadius,objectFit:"cover",pointerEvents:"none",zIndex:"999999",willChange:"transform, opacity"}),document.body.appendChild(u);let p=a.left+a.width/2-d/2,m=a.top+a.height/2-c/2;u.animate([{transform:`translate(${s}px, ${l}px) scale(1, 1)`,opacity:1},{transform:`translate(${p}px, ${m}px) scale(${30/d}, ${30/c})`,opacity:.4},],{duration:this.s.animationDuration,easing:this.s.animationEasing,fill:"forwards"}).onfinish=()=>{u.remove(),this._done(e,r)}}_done(t,e){this.s.onComplete?.(t),this.s.enableShakeEffect&&(e.animate([{transform:"translateX(0)"},{transform:"translateX(-10px)"},{transform:"translateX(10px)"},{transform:"translateX(0)"},],{duration:300}),this.s.onCartShake?.(e))}}});


// ========================================
// INSTANCES — initialize after DOM ready
// ========================================
(function () {
    function init() {
       
        if (typeof ms_woo_pd_image_fly === 'undefined') {
            console.error(' ms_woo_pd_image_fly library not found.');
            return;
        }

        // ----------------------------------------
        // Instance 1: Product Archive / Loop
        // Modified selector to match the related products section on your website
        // ----------------------------------------
        new ms_woo_pd_image_fly({
            miniCartSelector:  '.woocommerce-mini-cart',
            addToCartButton:   'li.product .add_to_cart_button',
            productContainer:  'li.product',
            productImage:      '.attachment-woocommerce_thumbnail',
            animationDuration: 1000,
            animationEasing:   'ease-in-out',
            enableShakeEffect: true,
            
        });

        // ----------------------------------------
        // Instance 2: Single Product Page
        // Modified selector to match the related products section on your website
		// 1. the active slide of the main gallery (slider started)
        // 2. the first gallery image (one image / slider not started)
        // ----------------------------------------
        

        new ms_woo_pd_image_fly({
            miniCartSelector:  '.woocommerce-mini-cart',
            addToCartButton:   '.single-product .single_add_to_cart_button',
            productContainer:  '.single-product .product',
            productImage:      [
                '.woocommerce-product-gallery .flex-viewport .flex-active-slide a img',
                '.woocommerce-product-gallery__image a img'
            ],
            animationDuration: 1000,
            animationEasing:   'ease-in-out',
            enableShakeEffect: true,
			imageStartFromAddToCartOnMobile: true,
            mobileBreakpoint: 767,
        });

        
    }

    // Small delay so WooCommerce finishes loading
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(init, 100));
    } else {
        setTimeout(init, 100);
    }
})();
