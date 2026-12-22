/* GeoProcess Consulting — Live Consultation Booking Widget (works on file:// and https://) */
(function () {
  var BOOKING_API_URL =
    'https://script.google.com/macros/s/AKfycbzVSoIyLwVIO8qA0nYH_981tmQXNLDY-aRKAe08x7_4u077ZmUHQ_QDHPYvUKkwxMtT/exec';
  var BUSINESS_TZ = 'Asia/Kolkata';

  function getTodayDateKey(tz) {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(new Date());
      var v = {};
      parts.forEach(function (p) {
        if (p.type !== 'literal') v[p.type] = p.value;
      });
      return v.year + '-' + v.month + '-' + v.day;
    } catch (e) {
      var d = new Date();
      return (
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0')
      );
    }
  }

  function addDays(dateKey, days) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
    if (!m) return dateKey;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    d.setUTCDate(d.getUTCDate() + days);
    return (
      String(d.getUTCFullYear()).padStart(4, '0') +
      '-' +
      String(d.getUTCMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getUTCDate()).padStart(2, '0')
    );
  }

  function formatTimeForTz(dateObj, tz) {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(dateObj);
    } catch (e) {
      return dateObj.toTimeString().slice(0, 5);
    }
  }

  function parseIstSlotToDate(dateKey, timeStr) {
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
    if (!dm) return null;
    var t = String(timeStr || '').trim();
    var m24 = /^(\d{1,2}):(\d{2})/.exec(t);
    if (!m24) return null;
    var h = parseInt(m24[1], 10);
    var min = parseInt(m24[2], 10);
    if (/pm/i.test(t) && h < 12) h += 12;
    if (/am/i.test(t) && h === 12) h = 0;
    // IST is UTC+05:30 (330 minutes ahead of UTC)
    var utcMs = Date.UTC(+dm[1], +dm[2] - 1, +dm[3], h, min) - 330 * 60000;
    return new Date(utcMs);
  }

  function fetchAvailabilityJsonp(dateKey) {
    return new Promise(function (resolve, reject) {
      var cbName = 'gpBookingCb_' + Date.now() + '_' + Math.floor(Math.random() * 100000);
      var script = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () {
        cleanup();
        reject(new Error('Availability request timed out.'));
      }, 10000);

      function cleanup() {
        done = true;
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
        try {
          delete window[cbName];
        } catch (e) {
          window[cbName] = undefined;
        }
      }

      window[cbName] = function (data) {
        if (done) return;
        cleanup();
        resolve(data);
      };

      script.onerror = function () {
        if (done) return;
        cleanup();
        reject(new Error('Google Calendar connection failed.'));
      };

      script.src =
        BOOKING_API_URL +
        '?action=availability&date=' +
        encodeURIComponent(dateKey) +
        '&callback=' +
        cbName;
      document.body.appendChild(script);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var dateInput = document.getElementById('booking-date');
    var form = document.getElementById('booking-form');
    if (!dateInput || !form) return;

    var userTz = 'Asia/Kolkata';
    try {
      userTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
    } catch (e) {}

    // Update hardcoded UTC timezone labels with real detected browser timezone
    document.querySelectorAll('strong').forEach(function (el) {
      if (el.textContent.indexOf('Coordinated Universal Time') !== -1) {
        el.textContent = userTz;
      }
    });
    document.querySelectorAll('p').forEach(function (el) {
      if (el.textContent.indexOf('from your browser/device (UTC)') !== -1) {
        el.textContent = el.textContent.replace('(UTC)', '(' + userTz + ')');
      }
    });

    // Find slot container and selected slot label
    var slotsContainer =
      document.getElementById('time-slots') ||
      document.querySelector('[aria-live="polite"]');
    var selectedLabel = null;
    document.querySelectorAll('span').forEach(function (s) {
      if (s.textContent.trim().toUpperCase() === 'SELECTED SLOT') {
        selectedLabel = s.parentElement ? s.parentElement.querySelector('strong') : null;
      }
    });

    // Create message box inside form
    var msgBox = document.createElement('div');
    msgBox.id = 'gp-booking-status';
    msgBox.style.cssText = 'display:none;padding:12px 14px;border-radius:12px;font-size:13px;line-height:1.5;';
    form.appendChild(msgBox);

    function showStatus(text, isError) {
      msgBox.style.display = 'block';
      msgBox.textContent = text;
      msgBox.style.background = isError
        ? 'rgba(235,87,87,0.16)'
        : 'rgba(25,183,122,0.16)';
      msgBox.style.border = isError
        ? '1px solid rgba(255,123,123,0.45)'
        : '1px solid rgba(67,228,154,0.45)';
      msgBox.style.color = isError ? '#ffd2d2' : '#d6fff0';
    }

    var selectedSlot = null;
    var reqSeq = 0;

    function updateSelectedDisplay() {
      if (!selectedLabel) return;
      if (!selectedSlot) {
        selectedLabel.textContent = 'No time selected';
        selectedLabel.style.color = 'rgba(236,248,244,0.65)';
      } else {
        selectedLabel.textContent =
          selectedSlot.date + ' · ' + selectedSlot.localLabel + ' (' + selectedSlot.istLabel + ' IST)';
        selectedLabel.style.color = '#43e49a';
      }
    }

    function renderSlots(slotList, sourceNote) {
      if (!slotsContainer) return;
      slotsContainer.innerHTML = '';

      if (!slotList || !slotList.length) {
        var empty = document.createElement('p');
        empty.style.cssText = 'font-size:14px;color:rgba(236,248,244,0.7);margin:8px 0;';
        empty.textContent = 'No open times found for this date. Please pick another day.';
        slotsContainer.appendChild(empty);
        return;
      }

      var grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px;';

      slotList.forEach(function (slot) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText =
          'padding:11px 12px;border-radius:12px;border:1px solid rgba(129,210,190,0.22);background:rgba(10,29,38,0.65);color:#ecf8f4;text-align:left;cursor:pointer;transition:all .18s ease;';
        btn.innerHTML =
          '<div style="font-size:13px;font-weight:700;color:#ecf8f4;">' +
          slot.localLabel +
          '</div>' +
          '<div style="font-size:11px;font-family:monospace;color:#55d5ff;margin-top:2px;">' +
          slot.istLabel +
          ' IST</div>';

        btn.addEventListener('click', function () {
          selectedSlot = slot;
          grid.querySelectorAll('button').forEach(function (b) {
            b.style.borderColor = 'rgba(129,210,190,0.22)';
            b.style.background = 'rgba(10,29,38,0.65)';
            b.style.boxShadow = 'none';
          });
          btn.style.borderColor = '#43e49a';
          btn.style.background = 'rgba(25,183,122,0.24)';
          btn.style.boxShadow = '0 0 20px rgba(25,183,122,0.24)';
          updateSelectedDisplay();
        });

        grid.appendChild(btn);
      });

      slotsContainer.appendChild(grid);

      if (sourceNote) {
        var note = document.createElement('p');
        note.style.cssText = 'font-size:11px;color:rgba(155,180,180,0.8);margin:10px 0 0;';
        note.textContent = sourceNote;
        slotsContainer.appendChild(note);
      }
    }

    function buildSlotsFromApi(selectedDate, rawTimes) {
      var list = [];
      rawTimes.forEach(function (item) {
        var tStr = typeof item === 'string' ? item : item && (item.start || item.time || item.slot || item.label);
        if (!tStr) return;
        var dt = parseIstSlotToDate(selectedDate, tStr);
        var istLabel = dt ? formatTimeForTz(dt, BUSINESS_TZ) : tStr;
        var localLabel = dt ? formatTimeForTz(dt, userTz) : tStr;
        list.push({
          date: selectedDate,
          time: typeof item === 'string' ? item : (item.start || item.time || tStr),
          istLabel: istLabel,
          localLabel: localLabel,
        });
      });
      return list;
    }

    function loadSlots(selectedDate) {
      if (!selectedDate || !slotsContainer) return;
      var mySeq = ++reqSeq;
      selectedSlot = null;
      updateSelectedDisplay();
      slotsContainer.innerHTML =
        '<p style="font-size:14px;color:#43e49a;margin:8px 0;">Loading available times for ' +
        selectedDate +
        '...</p>';

      // Fetch live availability via JSONP (same endpoint as GeoProcess_Consulting-main)
      var prevKey = addDays(selectedDate, -1);
      var nextKey = addDays(selectedDate, 1);

      Promise.allSettled([
        fetchAvailabilityJsonp(prevKey),
        fetchAvailabilityJsonp(selectedDate),
        fetchAvailabilityJsonp(nextKey),
      ]).then(function (results) {
        if (mySeq !== reqSeq) return;
        var combined = [];
        var anyLive = false;

        results.forEach(function (res, idx) {
          if (res.status !== 'fulfilled' || !res.value) return;
          var key = idx === 0 ? prevKey : idx === 1 ? selectedDate : nextKey;
          var data = res.value;
          var times =
            data.availableSlots || data.slots || data.times || (Array.isArray(data) ? data : []);
          if (data.success === false || !Array.isArray(times)) return;
          anyLive = true;

          times.forEach(function (item) {
            if (item && typeof item === 'object' && typeof item.available === 'boolean' && item.available !== true) {
              return;
            }
            var tStr = typeof item === 'string' ? item : item && (item.start || item.time || item.slot);
            if (!tStr) return;
            var dt = parseIstSlotToDate(key, tStr);
            if (!dt) return;
            // Filter strictly to slots falling on the user's selected local date
            var localKey = getTodayDateKey(userTz);
            try {
              var parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: userTz,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
              }).formatToParts(dt);
              var v = {};
              parts.forEach(function (p) { if (p.type !== 'literal') v[p.type] = p.value; });
              localKey = v.year + '-' + v.month + '-' + v.day;
            } catch (e) {}
            if (localKey !== selectedDate) return;
            if (dt.getTime() < Date.now() + 10 * 60000) return;

            var endStr = item && typeof item === 'object' ? item.end : null;
            var endDt = endStr ? parseIstSlotToDate(key, endStr) : null;
            if (endDt && endDt.getTime() < dt.getTime()) endDt = new Date(endDt.getTime() + 86400000);
            combined.push({
              date: key,
              time: tStr,
              ts: dt.getTime(),
              localLabel: endDt
                ? formatTimeForTz(dt, userTz) + ' – ' + formatTimeForTz(endDt, userTz)
                : formatTimeForTz(dt, userTz),
              istLabel: endDt
                ? formatTimeForTz(dt, BUSINESS_TZ) + ' – ' + formatTimeForTz(endDt, BUSINESS_TZ)
                : formatTimeForTz(dt, BUSINESS_TZ),
            });
          });
        });

        combined.sort(function (a, b) { return a.ts - b.ts; });

        if (anyLive) {
          renderSlots(combined, 'Live availability loaded from Google Calendar.');
        } else {
          // Graceful fallback if opened offline or Apps Script is blocked
          var fallbackTimes = [
            '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
          ];
          renderSlots(
            buildSlotsFromApi(selectedDate, fallbackTimes),
            'Showing standard consultation times (IST). Live calendar could not be reached right now.'
          );
        }
      });
    }

    var todayKey = getTodayDateKey(userTz);
    dateInput.min = todayKey;
    if (!dateInput.value) {
      dateInput.value = todayKey;
    }

    dateInput.addEventListener('change', function () {
      loadSlots(dateInput.value);
    });

    // Load immediately for the default date
    loadSlots(dateInput.value);

    // Handle booking form submit directly against Apps Script
    form.addEventListener(
      'submit',
      function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        if (!selectedSlot) {
          showStatus('Please choose a consultation time slot first.', true);
          return;
        }

        var name = (document.getElementById('customer-name')?.value || '').trim();
        var email = (document.getElementById('customer-email')?.value || '').trim();
        var phone = (document.getElementById('customer-phone')?.value || '').trim();
        var company = (document.getElementById('customer-company')?.value || '').trim();
        var service = (document.getElementById('customer-service')?.value || '').trim();
        var details = (document.getElementById('customer-details')?.value || '').trim();

        var submitBtn = form.querySelector('button[type="submit"]');
        var origText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Booking...';
        }

        var payload = {
          name: name,
          email: email,
          phone: phone,
          company: company,
          service: service,
          date: selectedSlot.date,
          time: selectedSlot.time,
          details: details,
        };

        fetch(BOOKING_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res && res.success) {
              showStatus(
                'Consultation confirmed for ' +
                  selectedSlot.localLabel +
                  ' (' +
                  selectedSlot.istLabel +
                  ' IST). Check your email for calendar details.',
                false
              );
              form.reset();
              loadSlots(dateInput.value);
            } else {
              showStatus((res && res.message) || 'Could not complete booking. Please try another slot.', true);
              loadSlots(dateInput.value);
            }
          })
          .catch(function () {
            showStatus(
              'Could not reach the booking server. You can email contact@geoprocessconsulting.in or message us on WhatsApp.',
              true
            );
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = origText;
            }
          });
      },
      true
    );
  });
})();
