# -*- coding: utf-8 -*-
"""Generates the shared chrome (header/footer) and the inner pages for 12:12."""
import re, io, os

ROOT = os.path.dirname(os.path.abspath(__file__))

FOOTER = '''
<!-- ===================== Footer ===================== -->
<footer class="footer">
  <div class="footer__stripes" aria-hidden="true"></div>

  <div class="footer__top">
    <div class="footer__col footer__col--info">
      <span class="footer__col-label">Our Cafe</span>
      <div class="footer__shop-info">
        Unit 12/12 Roasters Lane,<br>
        Fitzroy North VIC 3068<br>
        Ph. (03) 7013 1212
        <br><br>
        Monday to Friday: 6 am &ndash; 3 pm<br>
        Saturday: 7:30 am &ndash; 1 pm<br>
        Sunday: Closed
      </div>
    </div>

    <div class="footer__col footer__col--menu">
      <span class="footer__col-label">Menu</span>
      <ul class="footer__menu-list" role="list">
        <li><a href="contact.html" class="footer__menu-link">Track Your Order</a></li>
        <li><a href="contact.html" class="footer__menu-link">Manage Your Subscription</a></li>
        <li><a href="contact.html" class="footer__menu-link">Help &amp; FAQs</a></li>
        <li><a href="contact.html" class="footer__menu-link">Privacy Policy</a></li>
        <li><a href="contact.html" class="footer__menu-link">Returns</a></li>
        <li><a href="contact.html" class="footer__menu-link">Terms of Service</a></li>
      </ul>
    </div>

    <div class="footer__col footer__col--newsletter">
      <h2 class="footer__newsletter-heading">Stay in the loop for fresh brews, tasty treats, and exclusive perks.</h2>
      <form class="footer__newsletter-form">
        <span class="footer__form-label">Your Email</span>
        <div class="footer__form-field">
          <input type="email" class="footer__form-input" placeholder="name@gmail.com" required aria-label="Email">
          <button type="submit" class="footer__subscribe-btn">Subscribe</button>
        </div>
      </form>
    </div>

    <div class="footer__col footer__col--social">
      <span class="footer__col-label">Social</span>
      <div class="footer__social-list">
        <a href="#" class="footer__social-icon" aria-label="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>
        </a>
        <a href="#" class="footer__social-icon" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>
        </a>
        <a href="#" class="footer__social-icon" aria-label="YouTube">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.5A2.5 2.5 0 0 0 2.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.5a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12zM10 15V9l5 3-5 3z"/></svg>
        </a>
      </div>
    </div>
  </div>

  <div class="footer__logo-area">
    <div class="footer__logo-lottie">
      <svg class="footer-mark" viewBox="0 0 1200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="#ffffff">
          <g class="footer-mark__glyph"><rect x="60" y="60" width="52" height="190" rx="26"/></g>
          <g class="footer-mark__glyph"><rect x="132" y="60" width="52" height="190" rx="26"/></g>
          <g class="footer-mark__glyph footer__dots">
            <circle cx="248" cy="120" r="26"/><circle cx="248" cy="200" r="26"/>
          </g>
          <g class="footer-mark__glyph"><rect x="320" y="60" width="52" height="190" rx="26"/></g>
          <g class="footer-mark__glyph"><rect x="392" y="60" width="52" height="190" rx="26"/></g>
        </g>
        <g fill="#ffffff" opacity=".18">
          <text x="500" y="215" font-family="Inter Tight, Helvetica, Arial, sans-serif" font-size="150" font-weight="800" letter-spacing="6">COFFEE ROASTERS</text>
        </g>
      </svg>
    </div>
  </div>

  <div class="footer__bottom">
    <small class="footer__copyright">&copy; 2026, 12:12</small>
    <small class="footer__credit">Roasted &amp; built in-house</small>
  </div>
</footer>

<!-- ===================== Cart drawer ===================== -->
<div class="cart-overlay" data-cart-overlay></div>
<aside class="cart-drawer" data-cart-drawer aria-label="Cart">
  <div class="cart-drawer__head">
    <span class="cart-drawer__title">Your cart</span>
    <button class="header__icon" data-cart-close aria-label="Close cart">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <div class="cart-drawer__items" data-cart-items></div>
  <div class="cart-drawer__foot">
    <div class="cart-drawer__total"><span>Subtotal</span><span data-cart-total>$0.00 AUD</span></div>
    <button class="cart-drawer__checkout">Checkout</button>
  </div>
</aside>

<!-- ===================== Newsletter popup ===================== -->
<button class="discount-chip" data-discount-chip>Get 15% off</button>

<div class="popup" data-popup>
  <div class="popup__box">
    <button class="popup__close" data-popup-close aria-label="Close">&times;</button>
    <div class="popup__art">
      <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="380" fill="#b9e3f4"/>
        <path d="M0 250h300v130H0z" fill="#f9ce03"/>
        <path d="M60 60l60-40 60 40-30 90H90L60 60z" fill="#e37428" opacity=".9"/>
        <rect x="96" y="150" width="108" height="110" rx="12" fill="#f38ea1"/>
        <rect x="200" y="180" width="52" height="80" rx="10" fill="#00a86b"/>
        <circle cx="70" cy="200" r="34" fill="#4352b7"/>
        <g fill="#151515">
          <rect x="88" y="286" width="14" height="54" rx="7"/>
          <rect x="108" y="286" width="14" height="54" rx="7"/>
          <circle cx="140" cy="300" r="7"/><circle cx="140" cy="326" r="7"/>
          <rect x="158" y="286" width="14" height="54" rx="7"/>
          <rect x="178" y="286" width="14" height="54" rx="7"/>
        </g>
      </svg>
    </div>
    <div class="popup__body">
      <svg width="70" height="30" viewBox="0 0 70 30" fill="none">
        <circle cx="14" cy="15" r="13" fill="#e37428"/>
        <path d="M32 28a13 13 0 0 1 26 0z" fill="#f9ce03"/>
        <circle cx="60" cy="15" r="9" fill="#00a86b"/>
      </svg>
      <h2 class="popup__title">15% OFF</h2>
      <p class="popup__text">Sign up to get 15% off your first coffee order and exclusive access to subscriber-only deals!</p>
      <button class="popup__cta" data-popup-close>Order now</button>
      <p class="popup__note">Discount applied at checkout without a code</p>
    </div>
  </div>
</div>

<script src="assets/js/main.js"></script>
</body>
</html>
'''

def head(title, desc):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
'''

def header_html():
    """Pull the announcement bar + header + drawer straight out of index.html
    so every page shares exactly the same chrome."""
    src = io.open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    start = src.index('<!-- ===================== Announcement bar')
    end = src.index('<main>')
    return src[start:end]

if __name__ == '__main__':
    print(len(header_html()))
