/**
 * shared-nav-footer.js
 * Injects the consistent LegacySphere navbar and footer into every sub-page.
 * Include this script BEFORE closing </body> on all sub-pages.
 */

(function () {

  /* ── NAVBAR HTML ── */
  const navHTML = `
  <header class="nav" id="nav">
    <div class="nav-inner">
      <a class="brand" href="index.html" aria-label="LegacySphere Home">
        <div class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="54" stroke="var(--gold)" stroke-width="1.5" opacity="0.7"/>
            <circle cx="60" cy="60" r="46" stroke="var(--gold-light)" stroke-width="1" opacity="0.4"/>
            <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
              font-family="Cinzel, serif" font-size="38" font-weight="700"
              fill="var(--gold)" letter-spacing="2">LS</text>
          </svg>
        </div>
        <div class="brand-text">
          <div class="name">LegacySphere</div>
          <div class="tag">Digital History Museum</div>
        </div>
      </a>
      <nav class="nav-center" aria-label="Primary navigation">
        <div class="menu">
          <a href="index.html"    class="nav-link">Home</a>
          <a href="rooms.html"   class="nav-link">Galleries</a>
          <a href="timeline.html" class="nav-link">Timeline</a>
          <a href="index.html#about"   class="nav-link">About</a>
          <a href="index.html#contact" class="nav-link">Contact</a>
        </div>
      </nav>
      <div class="nav-right">
        <a href="rooms.html" class="nav-cta">
          <i class="fa-solid fa-archway"></i> Visit Museum
        </a>
        <button class="icon-btn" id="openDrawer" aria-label="Open menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="drawer" aria-hidden="true">
    <div class="drawer-head">
      <div class="drawer-brand">
        <svg viewBox="0 0 120 120" fill="none" width="32" height="32">
          <circle cx="60" cy="60" r="54" stroke="var(--gold)" stroke-width="1.5" opacity="0.7"/>
          <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
            font-family="Cinzel, serif" font-size="38" font-weight="700"
            fill="var(--gold)" letter-spacing="2">LS</text>
        </svg>
        <span>LegacySphere</span>
      </div>
      <button id="closeDrawer" aria-label="Close menu">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
    <div class="drawer-links">
      <a href="index.html"><i class="fa-solid fa-house"></i> Home</a>
      <a href="rooms.html"><i class="fa-solid fa-archway"></i> Galleries</a>
      <a href="timeline.html"><i class="fa-solid fa-timeline"></i> Timeline</a>
      <a href="index.html#about"><i class="fa-solid fa-circle-info"></i> About</a>
      <a href="index.html#contact"><i class="fa-solid fa-envelope"></i> Contact</a>
    </div>
    <div class="drawer-footer">
      <a href="rooms.html" class="drawer-cta">Enter Museum</a>
    </div>
  </div>
  <div class="backdrop" id="backdrop"></div>`;

  /* ── FOOTER HTML ── */
  const footerHTML = `
  <footer class="museum-footer">
    <div class="footer-top-ornament" aria-hidden="true">
      <svg viewBox="0 0 600 30" fill="none">
        <line x1="0" y1="15" x2="260" y2="15" stroke="var(--gold)" stroke-width="0.6" opacity="0.3"/>
        <circle cx="300" cy="15" r="5" stroke="var(--gold)" stroke-width="1" fill="none" opacity="0.6"/>
        <line x1="340" y1="15" x2="600" y2="15" stroke="var(--gold)" stroke-width="0.6" opacity="0.3"/>
      </svg>
    </div>

    <div class="footer-brand-row">
      <svg viewBox="0 0 120 120" fill="none" width="50" height="50">
        <circle cx="60" cy="60" r="54" stroke="var(--gold)" stroke-width="1.5" opacity="0.5"/>
        <circle cx="60" cy="60" r="46" stroke="var(--gold-light)" stroke-width="1" opacity="0.3"/>
        <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
          font-family="Cinzel, serif" font-size="38" font-weight="700"
          fill="var(--gold)" letter-spacing="2">LS</text>
      </svg>
      <div>
        <span class="footer-brand-name">LegacySphere</span>
        <span class="footer-brand-tag">Digital History Museum · Est. 2024</span>
      </div>
    </div>

    <div class="footer-container">
      <div class="footer-col">
        <h3>Explore</h3>
        <ul class="footer-links">
          <li><a href="index.html"><i class="fa-solid fa-house fa-xs"></i> Home</a></li>
          <li><a href="rooms.html"><i class="fa-solid fa-archway fa-xs"></i> All Galleries</a></li>
          <li><a href="ancient.html"><i class="fa-solid fa-scroll fa-xs"></i> Ancient Room</a></li>
          <li><a href="art.html"><i class="fa-solid fa-palette fa-xs"></i> Modern Art</a></li>
          <li><a href="cultural.html"><i class="fa-solid fa-globe fa-xs"></i> Cultural Heritage</a></li>
          <li><a href="science.html"><i class="fa-solid fa-flask fa-xs"></i> Science &amp; Innovation</a></li>
          <li><a href="timeline.html"><i class="fa-solid fa-timeline fa-xs"></i> Timeline</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Contact</h3>
        <ul class="footer-contact-list">
          <li>
            <i class="fa-solid fa-location-dot"></i>
            <span>Cromwell Road, New Town SW7<br>London, England</span>
          </li>
          <li>
            <i class="fa-solid fa-phone"></i>
            <a href="tel:+442079422000">+44 (0)20 7942 2000</a>
          </li>
          <li>
            <i class="fa-solid fa-envelope"></i>
            <a href="mailto:info@legacysphere.com">info@legacysphere.com</a>
          </li>
          <li>
            <i class="fa-solid fa-clock"></i>
            <span>Mon–Fri 9AM–6PM<br>Sat–Sun 10AM–5PM</span>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Creator</h3>
        <div class="footer-creator">
          <div class="creator-avatar"><i class="fa-solid fa-user-pen"></i></div>
          <div>
            <p class="creator-name">Saram Jawad</p>
            <a href="mailto:saramjawad@gmail.com" class="creator-email">
              <i class="fa-solid fa-envelope fa-xs"></i> saramjawad@gmail.com
            </a>
          </div>
        </div>
        <h3 style="margin-top:24px">Follow Us</h3>
        <div class="footer-social">
          <a href="#" class="social-btn" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="social-btn" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" class="social-btn" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" class="social-btn" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>

      <div class="footer-col">
        <h3>Newsletter</h3>
        <p class="footer-newsletter-text">Subscribe for updates on new exhibitions, events, and historical discoveries.</p>
        <form class="footer-newsletter" id="newsletterForm">
          <input type="email" placeholder="Your email address" required aria-label="Email for newsletter">
          <button type="submit"><i class="fa-solid fa-arrow-right"></i></button>
        </form>
        <p class="newsletter-success" id="newsletterSuccess">✓ Subscribed!</p>
        <p class="footer-newsletter-note">No spam. Unsubscribe anytime.</p>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 LegacySphere · Digital History Museum. All rights reserved.</p>
      <div class="footer-bottom-links">
        <a href="#">Privacy Policy</a><span>·</span>
        <a href="#">Terms of Use</a><span>·</span>
        <a href="#">Accessibility</a>
      </div>
    </div>
  </footer>`;

  /* ── INJECT ── */
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* ── NEWSLETTER ── */
  document.getElementById('newsletterForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const s = document.getElementById('newsletterSuccess');
    s.classList.add('show');
    this.reset();
    setTimeout(() => s.classList.remove('show'), 4000);
  });

})();
