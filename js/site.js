(function () {
  var SITE_EMAIL = 'contact@geoprocessconsulting.in';
  var WHATSAPP_DISPLAY = '+91 72056 66324';
  var WHATSAPP_URL = 'https://wa.me/917205666324';
  var LINKEDIN_URL = 'https://www.linkedin.com/company/geoprocess-consulting';
  var CONTACT_URL =
    'https://script.google.com/macros/s/AKfycbzsMxwMMyOey_Nqe783GViWusNQU1U-hLY2CEDYPsbEEEFqXhFd9mJikizDLIp1z5nk/exec';
  var BOOKING_URL =
    'https://script.google.com/macros/s/AKfycbzVSoIyLwVIO8qA0nYH_981tmQXNLDY-aRKAe08x7_4u077ZmUHQ_QDHPYvUKkwxMtT/exec';
  var AI_WORKER_URL = 'https://geoprocess.rohitrohit-12jan.workers.dev/';

  var serviceLinks = [
    { label: 'LiDAR Processing', href: './lidar.html', tag: 'ASPRS / Point Cloud', desc: 'Airborne, UAV & Mobile LiDAR classification and corridor extraction' },
    { label: 'Photogrammetry', href: './photogrammetry.html', tag: 'Aerial / Ortho', desc: 'Aerotriangulation, true orthomosaics, and dense surface models' },
    { label: 'GIS Mapping', href: './gis.html', tag: 'Spatial DB / QA', desc: 'Geodatabase architecture, digitization, and topology validation' },
    { label: 'WebGIS', href: './webgis.html', tag: 'Spatial Portals', desc: 'Interactive web-ready spatial layers, search, and operational views' },
    { label: 'CAD Conversion', href: './cad.html', tag: 'DWG / DXF', desc: 'Clean engineering drawings, GIS-to-CAD, and scan-to-CAD deliverables' },
    { label: 'BIM / Scan-to-BIM', href: './bim.html', tag: 'LOD 400 & 500', desc: 'Parametric Revit as-built models and clash-free MEP/structural twins' },
    { label: 'Mobile Mapping', href: './mobile-mapping.html', tag: 'Corridors / MLS', desc: 'Street-level asset extraction and trajectory-aware classification' },
    { label: '3D Mapping', href: './3d-mapping.html', tag: 'Digital Models', desc: 'Measurable 3D terrain, mesh, and infrastructure representations' },
  ];

  var workflowStages = [
    {
      index: 'STAGE 01 // INGESTION',
      step: '01/04',
      output: 'INPUT: LAS / LAZ / E57 / TIFF',
      video: './assets/videos/geoprocess-site-background.mp4',
      poster: './assets/images/advanced-classification.jpg',
    },
    {
      index: 'STAGE 02 // CLASSIFICATION',
      step: '02/04',
      output: 'CHECKS: CLASSIFICATION + MANUAL REVIEW',
      video: './assets/videos/advanced-classification.mp4',
      poster: './assets/brand/Slider_Advance_Classificaton.jpg',
    },
    {
      index: 'STAGE 03 // EXTRACTION',
      step: '03/04',
      output: 'OUTPUT: DTM / DSM / GIS / DWG',
      video: './assets/videos/feature-extraction.mp4',
      poster: './assets/images/dtm-new.jpg',
    },
    {
      index: 'STAGE 04 // DELIVERY',
      step: '04/04',
      output: 'DELIVERY: VALIDATED PROJECT PACKAGE',
      video: './assets/videos/lidar-powerline-vegetation-risk.mp4',
      poster: './assets/images/pwline2-new.jpg',
    },
  ];

  var deliverablesItems = [
    {
      tag: 'CORRIDOR ENGINEERING',
      title: 'Mobile LiDAR Highway & Rail Asset Extraction',
      description:
        '3D curb-to-curb vectorization, clearance analysis, and signage inventory across 450+ linear kilometers.',
      image: './assets/images/Mobile%20Mapping.jpg',
      imageAlt: 'Mobile LiDAR Corridor Mapping',
      href: './mobile-mapping.html',
    },
    {
      tag: 'AS-BUILT DIGITAL TWIN',
      title: 'Industrial Plant Scan-to-BIM (LOD 400/500)',
      description:
        'Full structural steel, piping, and HVAC parametric modeling from terrestrial FARO/Leica laser scans.',
      image: './assets/images/BIM.jpg',
      imageAlt: 'Industrial BIM Modeling',
      href: './bim.html',
    },
    {
      tag: 'PHOTOGRAMMETRY',
      title: 'Urban True-Orthophoto & 3D City Mesh',
      description:
        'Zero-building-lean orthomosaics, radiometric balancing, and LOD 2/3 3D building footprints.',
      image: './assets/images/Ortho.jpg',
      imageAlt: 'True Orthophoto Generation',
      href: './photogrammetry.html',
    },
    {
      tag: 'HYDROLOGY & TERRAIN',
      title: 'Bare-Earth DTM / DSM & Breakline Modeling',
      description:
        'Dense ground filtering, hydro-enforced breaklines, contours, and volumetric cut-and-fill surfaces.',
      image: './assets/images/dtm-new.jpg',
      imageAlt: 'Bare-Earth DTM Terrain Modeling',
      href: './lidar.html',
    },
    {
      tag: 'POWERLINE LIDAR',
      title: 'Powerline Clearance & Vegetation Risk Analysis',
      description:
        'Sag modeling, encroachment buffers, pole/tower inventories, and outage-risk reporting for utilities.',
      image: './assets/images/pwline-new.jpg',
      imageAlt: 'Powerline Vegetation Risk Analysis',
      href: './lidar.html',
    },
  ];

  function toggleAiPopup() {
    var existing = document.getElementById('gpc-ai-popup');
    if (existing) {
      existing.classList.toggle('hidden');
      return;
    }
    var box = document.createElement('div');
    box.id = 'gpc-ai-popup';
    box.style.cssText =
      'position:fixed;bottom:84px;right:20px;z-index:999;width:350px;max-width:calc(100vw - 40px);background:#0a1d26;border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:16px;color:#fff;box-shadow:0 24px 60px rgba(0,0,0,0.65);font-family:inherit;';
    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
      '<strong style="font-size:14px;">AI Scope Advisor</strong>' +
      '<button id="gpc-ai-close" type="button" style="background:none;border:none;color:#fff;cursor:pointer;font-size:20px;line-height:1;">×</button>' +
      '</div>' +
      '<p style="font-size:12px;color:rgba(255,255,255,0.75);line-height:1.5;margin:0 0 12px;">Ask about LiDAR, Photogrammetry, GIS, Scan-to-BIM, CAD, or project pricing.</p>' +
      '<form id="gpc-ai-form" style="display:flex;gap:8px;">' +
      '<input id="gpc-ai-input" type="text" placeholder="Type your question..." style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.06);color:#fff;font-size:12px;" />' +
      '<button type="submit" style="padding:8px 12px;border-radius:10px;border:none;background:#19b77a;color:#fff;font-size:12px;cursor:pointer;">Ask</button>' +
      '</form>' +
      '<div id="gpc-ai-reply" style="margin-top:10px;font-size:12px;color:#55d5ff;line-height:1.5;"></div>';
    document.body.appendChild(box);
    document.getElementById('gpc-ai-close').addEventListener('click', function () {
      box.classList.add('hidden');
    });
    document.getElementById('gpc-ai-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var q = document.getElementById('gpc-ai-input').value.trim();
      if (!q) return;
      var replyEl = document.getElementById('gpc-ai-reply');
      replyEl.textContent = 'Thinking...';
      fetch(AI_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, message: q }),
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          replyEl.textContent = d.answer || d.reply || d.response || 'Contact us at ' + SITE_EMAIL;
        })
        .catch(function () {
          replyEl.textContent =
            'For a quick quote or technical scope review, email ' +
            SITE_EMAIL +
            ' or WhatsApp ' +
            WHATSAPP_DISPLAY +
            '.';
        });
    });
  }

  function animateCount(el, target, suffix, duration) {
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    el.textContent = '0' + suffix;
    window.requestAnimationFrame(step);
  }

  function buildEmailMenu() {
    var menu = document.createElement('div');
    menu.setAttribute('role', 'menu');
    menu.style.cssText =
      'position:absolute;left:0;top:calc(100% + 8px);min-width:220px;background:rgba(5,8,36,0.98);border:1px solid rgba(255,255,255,0.18);border-radius:14px;padding:6px;box-shadow:0 20px 50px rgba(0,0,0,0.7);z-index:1000;display:none;backdrop-filter:blur(16px);';
    var items = [
      { label: 'Gmail (Web)', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(SITE_EMAIL), target: '_blank' },
      { label: 'Outlook (Web)', href: 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(SITE_EMAIL), target: '_blank' },
      { label: 'Yahoo Mail', href: 'https://compose.mail.yahoo.com/?to=' + encodeURIComponent(SITE_EMAIL), target: '_blank' },
      { label: 'Default Mail App', href: 'mailto:' + SITE_EMAIL, target: '' },
    ];
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it.href;
      if (it.target) {
        a.target = it.target;
        a.rel = 'noopener noreferrer';
      }
      a.textContent = it.label;
      a.setAttribute('role', 'menuitem');
      a.style.cssText =
        'display:block;padding:9px 12px;border-radius:10px;color:#fff;font-size:13px;text-decoration:none;transition:background .15s;';
      a.addEventListener('mouseenter', function () { a.style.background = 'rgba(25,183,122,0.28)'; });
      a.addEventListener('mouseleave', function () { a.style.background = 'transparent'; });
      menu.appendChild(a);
    });
    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.textContent = 'Copy Email Address';
    copyBtn.style.cssText =
      'display:block;width:100%;text-align:left;padding:9px 12px;border-radius:10px;color:#55d5ff;font-size:13px;background:transparent;border:none;border-top:1px solid rgba(255,255,255,0.1);margin-top:4px;cursor:pointer;';
    copyBtn.addEventListener('mouseenter', function () { copyBtn.style.background = 'rgba(85,213,255,0.12)'; });
    copyBtn.addEventListener('mouseleave', function () { copyBtn.style.background = 'transparent'; });
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE_EMAIL).then(function () {
          copyBtn.textContent = 'Copied!';
          setTimeout(function () { copyBtn.textContent = 'Copy Email Address'; }, 1500);
        }).catch(function () {
          prompt('Copy email address:', SITE_EMAIL);
        });
      } else {
        prompt('Copy email address:', SITE_EMAIL);
      }
    });
    menu.appendChild(copyBtn);
    return menu;
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Ensure autoplay videos play reliably
    document.querySelectorAll('video[autoplay], video.hero-bg-video').forEach(function (vid) {
      vid.muted = true;
      vid.playsInline = true;
      if (typeof vid.play === 'function') {
        vid.play().catch(function () {});
      }
    });

    // 2. Animated stat counters (0 -> 6+ Years of Experience, 0 -> 100+ Clients Served)
    var statEls = Array.prototype.slice.call(
      document.querySelectorAll('.text-gradient-signature, [class*="text-gradient-signature"]')
    );
    var counterTargets = [];
    statEls.forEach(function (el) {
      var raw = (el.textContent || '').trim();
      var match = raw.match(/^(\d+)(\+?)$/);
      if (match) {
        counterTargets.push({ el: el, target: parseInt(match[1], 10), suffix: match[2], done: false });
      }
    });
    if (counterTargets.length) {
      function runCounter(item) {
        if (item.done) return;
        item.done = true;
        animateCount(item.el, item.target, item.suffix, item.target >= 50 ? 1500 : 1000);
      }
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var found = counterTargets.find(function (c) { return c.el === entry.target; });
                if (found) runCounter(found);
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.25 }
        );
        counterTargets.forEach(function (item) { obs.observe(item.el); });
      } else {
        counterTargets.forEach(runCounter);
      }
    }

    // 3. Wire Services mega-dropdown in desktop header
    var servicesBtn = document.querySelector('button[aria-label="Toggle services submenu"]');
    if (servicesBtn) {
      var wrapper = servicesBtn.closest('.relative') || servicesBtn.parentElement;
      var dropdown = document.createElement('div');
      dropdown.id = 'gpc-services-dropdown';
      dropdown.style.cssText =
        'position:absolute;left:50%;transform:translateX(-50%);top:calc(100% + 12px);width:640px;max-width:90vw;background:rgba(5,8,36,0.98);border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:18px;box-shadow:0 24px 60px rgba(0,0,0,0.65);z-index:999;display:none;backdrop-filter:blur(18px);';
      var gridHtml = serviceLinks
        .map(function (s) {
          return (
            '<a href="' + s.href + '" style="display:block;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03);text-decoration:none;transition:background .2s,border-color .2s;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">' +
            '<span style="color:#fff;font-size:13px;font-weight:600;">' + s.label + '</span>' +
            '<span style="color:#55d5ff;font-size:10px;font-family:monospace;">' + s.tag + '</span>' +
            '</div>' +
            '<div style="color:rgba(255,255,255,0.58);font-size:11px;line-height:1.4;">' + s.desc + '</div>' +
            '</a>'
          );
        })
        .join('');
      dropdown.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.1);">' +
        '<span style="color:#43e49a;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.08em;">Geospatial Capabilities</span>' +
        '<a href="./services.html" style="color:#55d5ff;font-size:12px;font-family:monospace;text-decoration:none;">All Services →</a>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + gridHtml + '</div>';
      wrapper.style.position = 'relative';
      wrapper.appendChild(dropdown);

      servicesBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = dropdown.style.display === 'block';
        dropdown.style.display = isOpen ? 'none' : 'block';
        servicesBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      document.addEventListener('click', function (e) {
        if (!wrapper.contains(e.target)) {
          dropdown.style.display = 'none';
          servicesBtn.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          dropdown.style.display = 'none';
          servicesBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // 4. Wire mobile navigation toggle button
    var mobileBtn = document.querySelector('button[aria-label="Toggle navigation"]');
    if (mobileBtn) {
      var drawer = document.createElement('div');
      drawer.id = 'gpc-mobile-drawer';
      drawer.style.cssText =
        'position:fixed;top:76px;left:16px;right:16px;z-index:998;background:rgba(5,8,36,0.98);border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,0.7);display:none;max-height:78vh;overflow-y:auto;backdrop-filter:blur(18px);';
      var navItems = [
        { label: 'Home', href: './index.html' },
        { label: 'About', href: './about.html' },
        { label: 'All Services', href: './services.html' },
      ].concat(serviceLinks.map(function (s) { return { label: '— ' + s.label, href: s.href }; })).concat([
        { label: 'Projects', href: './projects.html' },
        { label: 'Videos', href: './videos.html' },
        { label: 'Study Hub', href: './study.html' },
        { label: 'FAQs', href: './index.html#faqs' },
        { label: 'Contact', href: './contact.html#project-enquiry' },
        { label: 'Book Consultation', href: './booking.html' },
      ]);
      drawer.innerHTML = navItems
        .map(function (item) {
          return (
            '<a href="' + item.href + '" style="display:block;padding:10px 12px;border-radius:10px;color:#fff;font-size:14px;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.05);">' +
            item.label +
            '</a>'
          );
        })
        .join('');
      document.body.appendChild(drawer);
      mobileBtn.addEventListener('click', function () {
        var isOpen = drawer.style.display === 'block';
        drawer.style.display = isOpen ? 'none' : 'block';
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    // 5. Wire Home Workflow 4-stage switcher
    var wfSection = document.getElementById('workflow');
    if (wfSection) {
      var stageButtons = Array.prototype.slice.call(
        wfSection.querySelectorAll('button[type="button"]')
      );
      var stageVideo = wfSection.querySelector('video');
      var stageSource = stageVideo ? stageVideo.querySelector('source') : null;
      var stageIndexLabel = wfSection.querySelector('.lg\\:col-span-6 .text-\\[\\#43e49a\\]');
      var stageStepLabel = wfSection.querySelector('.lg\\:col-span-6 .text-\\[\\#43e49a\\]');
      var stageOutputLabel = wfSection.querySelector('.lg\\:col-span-6 .text-\\[\\#55d5ff\\]');

      stageButtons.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var stage = workflowStages[idx];
          if (!stage) return;
          stageButtons.forEach(function (b, i) {
            b.className =
              i === idx
                ? 'w-full text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer bg-[#0d2630]/95 border-[#19b77a] shadow-[0_0_32px_rgba(25,183,122,0.22)]'
                : 'w-full text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer bg-[#0a1d26]/70 border-white/10 hover:border-white/25';
          });
          if (stageIndexLabel) stageIndexLabel.textContent = stage.index;
          if (stageStepLabel) stageStepLabel.textContent = 'STAGE ' + stage.step;
          if (stageOutputLabel) stageOutputLabel.textContent = stage.output;
          if (stageVideo && stageSource) {
            stageVideo.poster = stage.poster;
            stageSource.src = stage.video;
            stageVideo.load();
            stageVideo.muted = true;
            stageVideo.play().catch(function () {});
          }
        });
      });
    }

    // 6. Wire Home Deliverables carousel
    var delSection = document.getElementById('deliverables');
    if (delSection) {
      var prevBtn = delSection.querySelector('button[aria-label="Previous deliverable"]');
      var nextBtn = delSection.querySelector('button[aria-label="Next deliverable"]');
      var tabButtons = Array.prototype.slice
        .call(delSection.querySelectorAll('button[type="button"]'))
        .filter(function (b) {
          return b !== prevBtn && b !== nextBtn;
        });
      var cardImg = delSection.querySelector('img');
      var cardTag = delSection.querySelector('.text-\\[\\#43e49a\\]');
      var cardTitle = delSection.querySelector('h3');
      var cardDesc = delSection.querySelector('article p, .glass-panel p');
      var cardLink = delSection.querySelector('a[href]');
      var currentIdx = 0;

      function showDeliverable(idx) {
        var total = deliverablesItems.length;
        currentIdx = ((idx % total) + total) % total;
        var item = deliverablesItems[currentIdx];
        tabButtons.forEach(function (btn, i) {
          btn.className =
            i === currentIdx
              ? 'px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer bg-[#19b77a] text-white shadow-[0_0_20px_rgba(25,183,122,0.35)]'
              : 'px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer bg-white/[0.04] text-white/65 border border-white/10 hover:text-white';
        });
        if (cardImg) {
          cardImg.src = item.image;
          cardImg.alt = item.imageAlt;
        }
        if (cardTag) cardTag.textContent = item.tag;
        if (cardTitle) cardTitle.textContent = item.title;
        if (cardDesc) cardDesc.textContent = item.description;
        if (cardLink) cardLink.setAttribute('href', item.href);
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { showDeliverable(currentIdx - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { showDeliverable(currentIdx + 1); });
      tabButtons.forEach(function (btn, i) {
        btn.addEventListener('click', function () { showDeliverable(i); });
      });
    }

    // 7. Projects live category filtering
    var isProjects = window.location.pathname.toLowerCase().indexOf('projects') !== -1;
    if (isProjects) {
      var filterButtons = Array.prototype.slice.call(
        document.querySelectorAll('main section button')
      );
      var cards = Array.prototype.slice.call(document.querySelectorAll('main article'));
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var normalized = btn.textContent.trim().toLowerCase();
          filterButtons.forEach(function (b) {
            var active = b === btn;
            b.style.backgroundColor = active ? '#19b77a' : '';
            b.style.color = active ? '#ffffff' : '';
            b.style.borderColor = active ? '#19b77a' : '';
          });
          cards.forEach(function (card) {
            if (normalized === 'all projects' || normalized === 'all') {
              card.style.display = '';
              return;
            }
            var text = card.textContent.toLowerCase();
            var matches = normalized.split('/').some(function (t) {
              return text.indexOf(t.trim()) !== -1;
            });
            card.style.display = matches ? '' : 'none';
          });
        });
      });
    }

    // 8. Wire EVERY Email Client Picker dropdown button (main + footer)
    var openEmailMenus = [];
    document.querySelectorAll('button[aria-haspopup="menu"]').forEach(function (btn) {
      var host = btn.parentElement;
      if (!host) return;
      host.style.position = 'relative';
      var menu = buildEmailMenu();
      host.appendChild(menu);
      openEmailMenus.push({ btn: btn, menu: menu });

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = menu.style.display !== 'block';
        openEmailMenus.forEach(function (m) {
          m.menu.style.display = 'none';
          m.btn.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          menu.style.display = 'block';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
    document.addEventListener('click', function () {
      openEmailMenus.forEach(function (m) {
        m.menu.style.display = 'none';
        m.btn.setAttribute('aria-expanded', 'false');
      });
    });

    // 9. Ensure WhatsApp & LinkedIn cards on contact page are fully clickable
    document.querySelectorAll('a[href*="wa.me"], a[href*="linkedin.com"]').forEach(function (a) {
      a.style.position = 'relative';
      a.style.zIndex = '2';
      a.style.pointerEvents = 'auto';
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    });
    document.querySelectorAll('main a[href*="wa.me"]').forEach(function (a) {
      a.href = WHATSAPP_URL;
    });
    document.querySelectorAll('main a[href*="linkedin.com"]').forEach(function (a) {
      a.href = LINKEDIN_URL;
    });

    // 10. Forms (Home RFQ, Contact, Booking)
    var pathLower = window.location.pathname.toLowerCase();
    document.querySelectorAll('main form').forEach(function (form) {
      if (form.id === 'booking-form') return; // Handled by js/booking-widget.js
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Populate unique request_id if the form has one
        var reqInput = form.querySelector('input[name="request_id"]');
        if (reqInput && !reqInput.value) {
          reqInput.value = 'GPC-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
        }

        var fd = new FormData(form);
        var payload = {};
        var params = new URLSearchParams();
        fd.forEach(function (val, key) {
          payload[key] = val;
          params.append(key, String(val));
        });

        var endpoint =
          form.getAttribute('action') ||
          (pathLower.indexOf('booking') !== -1
            ? BOOKING_URL
            : pathLower.indexOf('contact') !== -1
            ? CONTACT_URL
            : null);

        if (!endpoint) {
          var subject = encodeURIComponent('Project Enquiry — GeoProcess Consulting');
          var body = encodeURIComponent(JSON.stringify(payload, null, 2));
          window.location.href = 'mailto:' + SITE_EMAIL + '?subject=' + subject + '&body=' + body;
          return;
        }

        var submitBtn = form.querySelector('button[type="submit"]');
        var origBtnText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }

        // Send as application/x-www-form-urlencoded so Apps Script receives all fields in e.parameter
        fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          body: params,
        })
          .then(function () {
            var box = form.querySelector('.gp-form-status');
            if (!box) {
              box = document.createElement('div');
              box.className = 'gp-form-status';
              box.style.cssText = 'margin-top:12px;padding:12px 14px;border-radius:12px;font-size:13px;line-height:1.5;background:rgba(25,183,122,0.16);border:1px solid rgba(67,228,154,0.45);color:#d6fff0;';
              form.appendChild(box);
            }
            box.textContent = 'Thank you! Your project enquiry has been sent. We will reply shortly.';
            form.reset();
            if (reqInput) reqInput.value = '';
          })
          .catch(function () {
            var subject = encodeURIComponent('Enquiry — GeoProcess Consulting');
            var body = encodeURIComponent(JSON.stringify(payload, null, 2));
            window.location.href = 'mailto:' + SITE_EMAIL + '?subject=' + subject + '&body=' + body;
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = origBtnText;
            }
          });
      });
    });

    // 11. Wire ALL AI Assistant triggers (floating button + header button)
    document
      .querySelectorAll('button[aria-label*="AI" i], button[aria-label*="Assistant" i]')
      .forEach(function (btn) {
        btn.addEventListener('click', function () { var t = document.querySelector('#gp-ai-root button, .gp-ai-launch, .gp-ai-fab'); if (t) t.click(); });
      });
    document.querySelectorAll('header button').forEach(function (btn) {
      if (btn.textContent.toLowerCase().indexOf('ai') !== -1) {
        btn.addEventListener('click', function () { var t = document.querySelector('#gp-ai-root button, .gp-ai-launch, .gp-ai-fab'); if (t) t.click(); });
      }
    });
  });
})();
