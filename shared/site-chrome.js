(function(){
  var script = document.currentScript;
  var src = script ? (script.getAttribute('src') || '') : '';
  var root = src.replace(/shared\/site-chrome\.js(?:\?.*)?$/,'');
  if(!root) root = './';

  var header = `
<header class="site-header">
  <div class="container header-inner">
    <div class="logo">
      <a href="${root}"><img src="${root}musicusingtech.webp" alt="Music Using Technology" loading="eager"></a>
    </div>
    <nav aria-label="Primary navigation" class="main-nav">
      <div class="menu-item has-submenu">
        <a class="submenu-toggle" href="${root}quickguide/">Guides</a>
        <ul class="submenu">
          <li><a href="${root}quickguide/">REAPER Quick Start Cheat Sheet</a></li>
          <li><a href="${root}home-studio-guide/">The Home Studio Setup Guide</a></li>
          <li><a href="${root}tools/wavelab/">Wave Lab — Free Audio Tool</a></li>
          <li><a href="${root}music-production-deals/">Music Production Deals</a></li>
        </ul>
      </div>

      <div class="menu-item has-submenu">
        <a class="submenu-toggle" href="${root}what-is-a-vst-plugin/">Start Here</a>
        <ul class="submenu">
          <li class="submenu-label">1. The basics</li>
          <li><a href="${root}what-is-a-vst-plugin/">What Is a VST Plugin?</a></li>
          <li><a href="${root}what-is-midi-in-music-production/">What Is MIDI?</a></li>
          <li><a href="${root}what-is-an-audio-interface/">What Is an Audio Interface?</a></li>
          <li class="submenu-label">2. Choosing an audio interface</li>
          <li><a href="${root}how-many-audio-interface-inputs/">How Many Inputs Do You Need?</a></li>
          <li><a href="${root}usb-vs-thunderbolt-audio-interface/">USB vs Thunderbolt</a></li>
          <li><a href="${root}best-audio-interfaces-for-beginners/">Best for Beginners</a></li>
          <li class="submenu-label">3. Choosing a MIDI keyboard</li>
          <li><a href="${root}25-vs-49-vs-61-key-midi-keyboard/">25 vs 49 vs 61 Keys</a></li>
          <li><a href="${root}do-you-need-weighted-keys-midi/">Do You Need Weighted Keys?</a></li>
          <li><a href="${root}best-midi-keyboards-for-beginners/">Best for Beginners</a></li>
          <li class="submenu-label">4. REAPER how-tos</li>
          <li><a href="${root}how-to-install-vst-plugins-in-reaper/">Install VST Plugins</a></li>
          <li><a href="${root}how-to-use-midi-keyboard-with-reaper/">Use a MIDI Keyboard</a></li>
          <li><a href="${root}how-to-record-vocals-in-reaper/">Record Vocals</a></li>
          <li><a href="${root}how-to-record-guitar-in-reaper/">Record Guitar</a></li>
        </ul>
      </div>

      <div class="menu-item has-submenu">
        <a class="submenu-toggle" href="${root}blog/">Blogging</a>
        <ul class="submenu">
          <li><a href="${root}audio-interface-blog/">Audio Interface Blog</a></li>
          <li><a href="${root}software-instruments-blog/">Software Instruments Blog</a></li>
          <li><a href="${root}sound-effects-blog/">Sound Effects Blog</a></li>
          <li><a href="${root}midi-controllers-blog/">MIDI Controllers Blog</a></li>
          <li><a href="${root}wireless-midi/">Wireless MIDI</a></li>
          <li><a href="${root}learning-musical-instruments/">Learning Musical Instruments</a></li>
          <li><a href="${root}how-to-install-vst-plugins-in-reaper/">How to Install VST Plugins in REAPER</a></li>
          <li><a href="${root}best-free-synth-vst-plugins-for-reaper/">Best Free Synth VST Plugins (2026)</a></li>
        </ul>
      </div>

      <a href="${root}wireless-midi/">Wireless MIDI</a>

      <div class="menu-item has-submenu">
        <a class="submenu-toggle" href="${root}best-free-vst-plugins/">Best</a>
        <ul class="submenu">
          <li><a href="${root}best-free-vst-plugins/">Best Free VST Plugins</a></li>
          <li><a href="${root}best-software-instruments/">Best Software Instruments</a></li>
          <li><a href="${root}best-audio-interfaces/">Best Audio Interfaces</a></li>
          <li><a href="${root}best-midi-keyboards/">Best MIDI Keyboards</a></li>
          <li><a href="${root}best-free-daws/">Best Free DAWs</a></li>
          <li><a href="${root}best-free-piano-vst-plugins/">Best Free Piano VST Plugins</a></li>
          <li><a href="${root}best-free-drum-vst-plugins/">Best Free Drum VST Plugins</a></li>
          <li><a href="${root}best-free-synth-vst-plugins/">Best Free Synth VST Plugins</a></li>
          <li><a href="${root}best-audio-interfaces-for-beginners/">Best Audio Interfaces for Beginners</a></li>
          <li><a href="${root}best-audio-interfaces-under-200/">Best Audio Interfaces Under $200</a></li>
          <li><a href="${root}best-midi-keyboards-for-beginners/">Best MIDI Keyboards for Beginners</a></li>
          <li><a href="${root}best-budget-midi-keyboards/">Best Budget MIDI Keyboards</a></li>
          <li><a href="${root}best-midi-keyboards-under-200/">Best MIDI Keyboards Under $200</a></li>
          <li><a href="${root}best-midi-keyboards-for-reaper/">Best MIDI Keyboards for REAPER</a></li>
          <li><a href="${root}best-free-reverb-vst-plugins/">Best Free Reverb VST Plugins</a></li>
          <li><a href="${root}best-free-delay-vst-plugins/">Best Free Delay VST Plugins</a></li>
          <li><a href="${root}best-free-compressor-vst-plugins/">Best Free Compressor VST Plugins</a></li>
          <li><a href="${root}best-free-eq-vst-plugins/">Best Free EQ VST Plugins</a></li>
          <li><a href="${root}best-free-guitar-vst-plugins/">Best Free Guitar VST Plugins</a></li>
          <li><a href="${root}best-free-bass-vst-plugins/">Best Free Bass VST Plugins</a></li>
        </ul>
      </div>

      <a href="${root}legal/">Legal</a>
      <a href="${root}privacy-policy-2/">Privacy Policy</a>
      <a href="${root}contact-us/">Contact Us</a>
      <a href="${root}about-us/">About Us</a>
    </nav>
  </div>
</header>`;

  var footer = `
<footer class="site-footer">
  <div>Disclaimer: Some links may be affiliate links. I may earn from qualifying purchases at no extra cost to you.</div>
  <div style="margin-top:6px;"><a href="${root}music-production-deals/">Music production deals: plugins, samples &amp; software</a></div>
  <div style="margin-top:6px;">© 2026 MusicUsingTech.com – Helping musicians use technology</div>
</footer>`;

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if(h) h.innerHTML = header;
  if(f) f.innerHTML = footer;

  /* Inline Kit signup: turn "Get the Free Cheat Sheet" buttons in page content
     into an email form, so readers can sign up without leaving the page.
     Uses the same Kit form as /quickguide/ (form 9650344). If JavaScript is
     off, the original link to /quickguide/ stays in place. */
  var KIT_FORM_ID = '9650344';
  var KIT_ACTION = 'https://app.kit.com/forms/' + KIT_FORM_ID + '/subscriptions';

  var css = document.createElement('style');
  css.textContent =
    '.mut-kit-form{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:460px;margin:0 auto}' +
    '.mut-kit-form input[type=email]{flex:1 1 220px;min-width:0;padding:12px 14px;font-size:15px;border:1px solid #ccc;border-radius:4px;color:#111;background:#fff}' +
    '.mut-kit-form button{flex:0 0 auto;padding:12px 22px;font-size:15px;font-weight:700;border:0;border-radius:4px;background:#0066cc;color:#fff;cursor:pointer}' +
    '.mut-kit-form button[disabled]{opacity:.6;cursor:default}' +
    '.mut-kit-msg{width:100%;font-size:14px;margin:6px 0 0;text-align:center}' +
    '.mut-kit-more{display:block;font-size:13px;margin-top:8px;text-align:center}';
  document.head.appendChild(css);

  function buildForm(link){
    var form = document.createElement('form');
    form.className = 'mut-kit-form';
    form.action = KIT_ACTION;
    form.method = 'post';
    form.innerHTML =
      '<input type="email" name="email_address" placeholder="Your email address" aria-label="Email address" required>' +
      '<button type="submit">Send Me the Cheat Sheet</button>' +
      '<p class="mut-kit-msg" role="status" aria-live="polite"></p>';
    var more = document.createElement('a');
    more.className = 'mut-kit-more';
    more.href = link.getAttribute('href');
    more.textContent = "See what's inside the cheat sheet";
    if (link.style && link.style.color) more.style.color = '#8ab4f8';

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = form.querySelector('button');
      var msg = form.querySelector('.mut-kit-msg');
      btn.disabled = true;
      msg.textContent = 'Sending...';
      if (window.gtag) { try { gtag('event', 'generate_lead', { form: 'kit_cheat_sheet', page: location.pathname }); } catch(_){} }
      fetch(KIT_ACTION, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json().catch(function(){ return {}; }); })
        .then(function(){
          form.innerHTML = '<p class="mut-kit-msg"><strong>Nearly there!</strong> Check your inbox and click the confirm link to get your cheat sheet.</p>';
        })
        .catch(function(){ form.submit(); }); /* fall back to Kit's own page */
    });
    return [form, more];
  }

  var links = document.querySelectorAll('a[href$="quickguide/"]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.closest('nav, header, footer, .mut-kit-form')) continue;
    if (!/get (my|the) free cheat sheet/i.test(a.textContent)) continue;
    var parts = buildForm(a);
    a.parentNode.insertBefore(parts[0], a);
    a.parentNode.insertBefore(parts[1], a);
    a.parentNode.removeChild(a);
  }

})();