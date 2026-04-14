// Sticky Nav
const nav = document.querySelector('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

// Mobile Menu functionality
const hamburger = document.querySelector('.hamburger');
let mobileMenu = document.querySelector('.mobile-menu');

// Create mobile menu dynamically if it doesn't exist
if (hamburger && !mobileMenu) {
  mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  mobileMenu.innerHTML = `
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="about.html">About</a>
    <a href="faqs.html">FAQs</a>
    <a href="contact.html">Contact</a>
    <a href="contact.html" class="btn btn-primary" style="margin-top:20px;">Book Appointment</a>
  `;
  document.body.appendChild(mobileMenu);

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      mobileMenu.classList.remove('open');
      hamburger.innerHTML = '☰';
    } else {
      mobileMenu.classList.add('open');
      hamburger.innerHTML = '✕';
    }
  });
}

// Intersection Observer for Animations
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Trust Stats Counter Animation
const formatLocal = (num) => {
  if (num % 1 !== 0) return num.toFixed(1);
  return num;
};

const counters = document.querySelectorAll('.stat-number');
const countObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const countTo = parseFloat(target.getAttribute('data-count'));
    const isFloat = countTo % 1 !== 0;
    let current = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / countTo)) || 50;

    const timer = setInterval(() => {
      const increment = isFloat ? 0.1 : Math.ceil(countTo / 20);
      current += increment;
      if (current >= countTo) {
        current = countTo;
        target.innerText = formatLocal(current) + (target.getAttribute('data-suffix') || '');
        clearInterval(timer);
      } else {
        target.innerText = formatLocal(current) + (target.getAttribute('data-suffix') || '');
      }
    }, stepTime);

    observer.unobserve(target);
  });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));


// Before/After Slider Logic (Mouse + Touch)
const sliders = document.querySelectorAll('.ba-slider');
sliders.forEach(slider => {
  const handle = slider.querySelector('.ba-handle');
  const imgAfter = slider.querySelector('.ba-img.after');
  let isSliding = false;

  const startSlide = (e) => { isSliding = true; };
  const stopSlide = () => { isSliding = false; };

  const moveSlide = (e) => {
    if (!isSliding) return;
    let pos = getCursorPos(e);
    if (pos < 0) pos = 0;
    if (pos > slider.offsetWidth) pos = slider.offsetWidth;
    const percentage = (pos / slider.offsetWidth) * 100;
    handle.style.left = percentage + '%';
    imgAfter.style.clipPath = `polygon(${percentage}% 0, 100% 0, 100% 100%, ${percentage}% 100%)`;
  };

  const getCursorPos = (e) => {
    const a = slider.getBoundingClientRect();
    let x = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    x = x - a.left - window.pageXOffset;
    return x;
  };

  if (handle) {
    handle.addEventListener('mousedown', startSlide);
    handle.addEventListener('touchstart', startSlide, { passive: true });
    window.addEventListener('mouseup', stopSlide);
    window.addEventListener('touchstop', stopSlide);
    slider.addEventListener('mousemove', moveSlide);
    slider.addEventListener('touchmove', moveSlide, { passive: true });
  }
});


// Family Interactive Section
const hoverZones = document.querySelectorAll('.hover-zone');
const familyInteractive = document.querySelector('.family-hero');
const familyPanel = document.querySelector('.age-panel');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');

if (sidebarBackdrop) {
  sidebarBackdrop.addEventListener('click', () => { window.closeAgePanel(); });
}

const familyData = {
  kids: {
    title: 'Kids (0–12)',
    issues: 'Cavities, thumb sucking, early decay',
    services: ['General Dentistry', 'Cleaning', 'Fillings'],
    tips: ['Brush twice a day with fluoride', 'Limit sugary snacks before bed'],
    btnLabel: 'Book Appointment for Kids',
    value: 'kids'
  },
  teens: {
    title: 'Teens (13–19)',
    issues: 'Braces, alignment, wisdom teeth',
    services: ['Braces & Aligners', 'Wisdom Eval', 'Whitening'],
    tips: ['Wear mouthguards for sports', 'Floss daily, especially with braces'],
    btnLabel: 'Book Appointment for Teen',
    value: 'teens'
  },
  adults: {
    title: 'Adults (20–50)',
    issues: 'Gum disease, sensitivity, stains',
    services: ['Root Canal', 'Whitening', 'Scaling'],
    tips: ['Don\'t ignore bleeding gums', 'Switch to a soft bristle brush'],
    btnLabel: 'Book Appointment for Adult',
    value: 'adults'
  },
  seniors: {
    title: 'Seniors (50+)',
    issues: 'Tooth loss, dentures, dry mouth',
    services: ['Dental Implants', 'Cleaning', 'Checks'],
    tips: ['Stay hydrated to prevent dry mouth', 'Keep up with cancer screenings'],
    btnLabel: 'Book Appointment for Senior',
    value: 'seniors'
  }
};

// Modal Logic
const navBookBtn = document.getElementById('nav-book-btn');
const heroBookBtn = document.getElementById('hero-book-btn');
const bookingModal = document.getElementById('booking-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');
const bookingContent = document.getElementById('booking-content');
const successCloseBtn = document.getElementById('success-close-btn');
const modalAgeGroup = document.getElementById('modal-age-group');

window.openBookingModal = function (ageGroup = '') {
  if (bookingModal) {
    if (ageGroup && modalAgeGroup) modalAgeGroup.value = ageGroup;
    if (bookingContent) bookingContent.style.display = 'block';
    if (bookingSuccess) bookingSuccess.style.display = 'none';
    if (bookingForm) bookingForm.reset();
    bookingModal.classList.add('active');
  }
};

window.closeBookingModal = function () {
  if (bookingModal) bookingModal.classList.remove('active');
};

if (navBookBtn) navBookBtn.addEventListener('click', (e) => { e.preventDefault(); openBookingModal(); });
if (heroBookBtn) heroBookBtn.addEventListener('click', (e) => { e.preventDefault(); openBookingModal(); });
if (closeModalBtn) closeModalBtn.addEventListener('click', closeBookingModal);
if (successCloseBtn) successCloseBtn.addEventListener('click', closeBookingModal);
if (bookingModal) bookingModal.addEventListener('click', (e) => { if (e.target === bookingModal) closeBookingModal(); });

const appForm = document.getElementById('appointment-form');
const contactForm = document.getElementById('contact-form');



function handleAppointmentSubmit(e) {
  e.preventDefault();
  const form = e.target;

  const nameInput = form.querySelector('input[placeholder="Your Name"], input[placeholder="Rohan Sharma"], input[type="text"]');
  const phoneInput = form.querySelector('input[placeholder="Phone Number"], input[placeholder="+91"], input[type="tel"]');
  const concernInput = form.querySelector('select');
  const timeInput = form.querySelector('input[type="datetime-local"], input[type="date"]');

  const payload = {
    name: nameInput?.value.trim() || '',
    phone: phoneInput?.value.trim() || '',
    concern: concernInput?.value || '',
    preferred_time: timeInput?.value || ''
  };

  // 🔴 BASIC VALIDATION (prevents 400 error)
  if (!payload.name || !payload.phone) {
    alert('Please fill Name and Phone properly');
    return;
  }

  console.log("Sending payload:", payload); // DEBUG

  fetch('https://ircxtfkktokhklnatykl.supabase.co/functions/v1/submit-appointment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyY3h0ZmtrdG9raGtsbmF0eWtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NzcyODMsImV4cCI6MjA5MTA1MzI4M30.BAoe3rcrGAkYw9COA8oIfpkLQZqyQDk8OUNp5Lz26mM',
      'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyY3h0ZmtrdG9raGtsbmF0eWtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NzcyODMsImV4cCI6MjA5MTA1MzI4M30.BAoe3rcrGAkYw9COA8oIfpkLQZqyQDk8OUNp5Lz26mM'
    },
    body: JSON.stringify(payload)
  })
    .then(async res => {
      const text = await res.text(); // 👈 shows actual backend error
      console.log("Response:", text);

      if (!res.ok) {
        throw new Error(text || 'Submission failed');
      }

      alert('Booking successful!');
      form.reset();
    })
    .catch(err => {
      console.error("Full error:", err);
      alert('Error submitting form: ' + err.message);
    });
}

if (appForm) appForm.addEventListener('submit', handleAppointmentSubmit);
if (contactForm) contactForm.addEventListener('submit', handleAppointmentSubmit);

const ageCards = document.querySelectorAll('.age-card');

if (ageCards) {
  ageCards.forEach(card => {
    const type = card.getAttribute('data-type');
    card.addEventListener('click', (e) => {
      openAgePanel(type);
    });
  });
}

function openAgePanel(group) {
  if (!group || !familyData[group] || !familyPanel) return;
  const data = familyData[group];

  if (sidebarBackdrop) sidebarBackdrop.classList.add('active');

  // Hide nav completely
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.opacity = '0';
    nav.style.pointerEvents = 'none';
    nav.style.zIndex = '-1';
  }

  // Blur the hero image
  const heroImg = document.querySelector('.family-image');
  if (heroImg) {
    heroImg.style.filter = 'blur(6px) brightness(0.4)';
  }

  // Hide hover zones
  hoverZones.forEach(z => {
    z.style.opacity = '0';
    z.style.pointerEvents = 'none';
  });

  // Open panel
  familyPanel.dataset.group = group;
  familyPanel.innerHTML = `
    <button class="panel-close" onclick="closeAgePanel()" aria-label="Close">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
    <div class="section-label" style="color: rgba(255,255,255,0.7);">AGE PROFILE</div>
    <h3 style="margin-bottom:20px;font-size:2.5rem;color:white;">${data.title}</h3>
    
    <div style="background: rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; margin-bottom: 25px; border: 1px solid rgba(255,255,255,0.2);">
      <h4 style="margin-bottom:10px;color:rgba(255,255,255,0.9);font-size:1.1rem;font-family:'Jost', sans-serif;">Common Dental Issues</h4>
      <p style="color:var(--bg-secondary);margin-bottom:0;font-size:0.95rem;">${data.issues}</p>
    </div>
    
    <div style="background: rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; margin-bottom: 25px; border: 1px solid rgba(255,255,255,0.2);">
      <h4 style="margin-bottom:15px;color:rgba(255,255,255,0.9);font-size:1.1rem;font-family:'Jost', sans-serif;">Recommended Treatments</h4>
      <div>
        ${data.services.map(s => `<span class="panel-pill">${s}</span>`).join('')}
      </div>
    </div>
    
    <div style="background: rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; margin-bottom: 30px; border: 1px solid rgba(255,255,255,0.2);">
      <h4 style="margin-bottom:10px;color:rgba(255,255,255,0.9);font-size:1.1rem;font-family:'Jost', sans-serif;">Quick Tips</h4>
      <ul style="color: var(--bg-secondary); font-size: 0.95rem; margin-left: 20px;">
        ${data.tips.map(t => `<li style="margin-bottom: 5px;">${t}</li>`).join('')}
      </ul>
    </div>
    
    <button onclick="openBookingModal('${data.value}'); closeAgePanel();" class="btn btn-primary" style="width:100%; font-size:1.1rem; background: white; color: var(--accent-primary); border:none; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">${data.btnLabel}</button>
  `;

  familyPanel.classList.add('open');
  familyPanel.style.zIndex = '1000';
}

window.closeAgePanel = function () {
  if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');

  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.opacity = '1';
    nav.style.pointerEvents = 'auto';
    nav.style.zIndex = '1000';
  }

  const heroImg = document.querySelector('.family-image');
  if (heroImg) {
    heroImg.style.filter = 'none';
  }

  hoverZones.forEach(z => {
    z.style.opacity = '1';
    z.style.pointerEvents = 'auto';
  });

  if (familyPanel) {
    familyPanel.classList.remove('open');
  }
};

// FAQs Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const q = item.querySelector('.faq-q');
  q.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    // close others
    faqItems.forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

/* =====================================
   DENTY AI CHATBOT LOGIC
======================================= */
const dtTrigger = document.getElementById('denty-trigger');
const dtWindow = document.getElementById('denty-window');
const dtClose = document.getElementById('dt-close');
const dtBody = document.getElementById('dt-body');
let botThinking = false;

if (dtTrigger && dtWindow) {
  dtTrigger.addEventListener('click', () => {
    dtWindow.classList.add('active');
    dtTrigger.style.display = 'none';
    if (dtBody.innerHTML.trim() === '') {
      startChatSequence();
    }
  });

  dtClose.addEventListener('click', () => {
    dtWindow.classList.remove('active');
    setTimeout(() => { dtTrigger.style.display = 'flex'; }, 300);
  });
}

function scrollToBottom() {
  setTimeout(() => { dtBody.scrollTop = dtBody.scrollHeight; }, 100);
}

function appendBotMessage(text, options = []) {
  botThinking = true;
  // Show typing
  const typing = document.createElement('div');
  typing.className = 'bot-typing fade-in visible';
  typing.innerHTML = '<span></span><span></span>';
  dtBody.appendChild(typing);
  scrollToBottom();

  setTimeout(() => {
    typing.remove();
    botThinking = false;

    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg-bot fade-in visible';
    msgDiv.innerHTML = `<div class="msg-bot-content">${text}</div>`;
    dtBody.appendChild(msgDiv);

    if (options.length > 0) {
      const optsDiv = document.createElement('div');
      optsDiv.className = 'dt-options fade-in visible';

      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'dt-opt-btn';
        btn.innerHTML = opt.label;
        btn.onclick = () => {
          handleUserReply(opt.label);
          // Disable all buttons in this group
          Array.from(optsDiv.children).forEach(b => b.style.pointerEvents = 'none');
          setTimeout(() => opt.action(), 500);
        };
        optsDiv.appendChild(btn);
      });
      dtBody.appendChild(optsDiv);
    }
    scrollToBottom();
  }, 800); // reduced thinking time
}

function handleUserReply(text) {
  if (botThinking) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = 'msg-user fade-in visible';
  msgDiv.innerHTML = `<div class="msg-user-content">${text}</div>`;
  dtBody.appendChild(msgDiv);
  scrollToBottom();
}

function showUniversalEnd() {
  appendBotMessage("Denty has shared what she knows — but Dr. Ramesh can give you the real answer in minutes. 😊", [
    { label: "📅 Book Appointment", action: () => window.location.href = "contact.html" },
    { label: "💬 WhatsApp Us", action: () => window.open('https://wa.me/919876543210', '_blank') },
    { label: "🔙 Start Over", action: () => { dtBody.innerHTML = ''; startChatSequence(); } }
  ]);
}

// ------ FLOW DEFINITIONS ------ //

const flowToothache = () => {
  appendBotMessage("How long have you had this pain?", [
    { label: "Just started today", action: endToothache },
    { label: "2–3 days", action: endToothache },
    { label: "Over a week", action: endToothache }
  ]);
};
const endToothache = () => {
  appendBotMessage("<b>Home remedy:</b> Try rinsing with warm salt water 2–3 times a day. Clove oil on the affected area can help reduce pain temporarily. Avoid very hot or cold foods.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> That said, pain lasting more than 3 days usually means something deeper is going on — often a cavity or early infection.", [
      { label: "Book a Checkup", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowSensitivity = () => {
  appendBotMessage("How sharp is the sensation?", [
    { label: "Mild twinge", action: endSensitivity },
    { label: "Sharp quick pain", action: endSensitivity },
    { label: "Lingers for several seconds", action: endSensitivity }
  ]);
};
const endSensitivity = () => {
  appendBotMessage("<b>Home remedy:</b> Try a sensitivity toothpaste (Sensodyne) for 2–3 weeks — it helps block exposed dentinal tubules. Avoid acidic drinks like lemon juice.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> If the sensitivity is sharp or lingers, it could mean enamel erosion or a cavity. Worth a quick look — catching it early keeps it simple.", [
      { label: "Book a Checkup", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowStains = () => {
  appendBotMessage("Have you tried whitening before?", [
    { label: "Yes, at-home strips", action: endStains },
    { label: "Yes, professional", action: endStains },
    { label: "No, first time", action: endStains }
  ]);
};
const endStains = () => {
  appendBotMessage("<b>Home remedy:</b> Baking soda with your toothpaste 2–3 times a week can help with surface stains. Oil pulling with coconut oil for 10 minutes daily is also a gentle natural aid.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> For deeper stains, professional whitening gets results in a single session that strips can't match — up to 8 shades brighter, safely done.", [
      { label: "Book Whitening", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowBleeding = () => {
  appendBotMessage("Any other symptoms?", [
    { label: "Red/swollen gums", action: endBleeding },
    { label: "Bad taste in mouth", action: endBleeding },
    { label: "None", action: endBleeding }
  ]);
};
const endBleeding = () => {
  appendBotMessage("<b>Home remedy:</b> Rinse with warm salt water daily. Improve brushing technique — use a soft-bristled brush at a 45° angle. Floss gently every night.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> Bleeding gums that persist are often an early sign of gum disease. Caught early, it's completely reversible with a professional cleaning.", [
      { label: "Book Scaling", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowBadBreath = () => {
  appendBotMessage("<b>Home remedy:</b> Scrape your tongue every morning. Stay hydrated — dry mouth is a major cause. Chew fennel seeds or cardamom after meals.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> Persistent bad breath despite hygiene usually means bacteria buildup below the gum line — a professional clean gets rid of it completely.", [
      { label: "Book Cleaning", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowCrooked = () => {
  appendBotMessage("<b>Home remedy:</b> There's no home remedy for structural alignment — but good news: modern aligners are invisible and comfortable.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> A 20-minute consultation is all it takes to know your options and timeline. No commitment, just clarity.", [
      { label: "Book Consultation", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowSwollen = () => {
  appendBotMessage("How severe is the swelling?", [
    {
      label: "Mild puffiness", action: () => {
        appendBotMessage("<b>Home remedy:</b> Apply a cold compress on the outside for 15 mins. Jaw swelling with tooth pain usually means infection. Early treatment is much simpler than waiting.");
        showUniversalEnd();
      }
    },
    {
      label: "Swelling + fever", action: () => {
        appendBotMessage("⚠️ This could be a dental abscess — please visit us or an emergency clinic today. Don't delay.");
        setTimeout(() => {
          appendBotMessage("Call us: +91 98765 43210", [{ label: "Call Now", action: () => window.location.href = "tel:+919876543210" }]);
        }, 500);
      }
    }
  ]);
};

const flowChild = () => {
  appendBotMessage("Dr. Ramesh is great with kids — our clinic is designed to keep little ones calm and comfortable. We make first visits fun, not scary. 😊");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> The earlier kids start regular checkups, the fewer problems they have later. First visit is completely gentle.", [
      { label: "Book Appointment", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowElderly = () => {
  appendBotMessage("<b>Home remedy:</b> Use a soft-bristled brush and fluoride toothpaste. Stay hydrated — many medications cause dry mouth which increases decay risk.");
  setTimeout(() => {
    appendBotMessage("<b>Smart tip:</b> Oral health after 55 is closely linked to heart and bone health. A yearly deep clean makes a huge difference in overall wellbeing.", [
      { label: "Book Senior Consultation", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowRoutine = () => {
  appendBotMessage("Smart move — prevention is always better than treatment. Dr. Ramesh recommends visits every 6 months.");
  setTimeout(() => {
    appendBotMessage("Ready to book?", [
      { label: "Book Checkup — ₹300", action: showUniversalEnd }
    ]);
  }, 1000);
};

const flowEmergency = () => {
  appendBotMessage("⚠️ We're here for you. For knocked out teeth, keep it moist in milk. For all severe pain and chips, please call us directly for same-day emergency slots.");
  setTimeout(() => {
    appendBotMessage("Call us: +91 98765 43210", [{ label: "Call Now 📞", action: () => window.location.href = "tel:+919876543210" }]);
  }, 1000);
};

function startChatSequence() {
  appendBotMessage("Hey there! 👋 I'm Denty, your Smile Studio guide. What's stopping your smile today?", [
    { label: "🦷 Toothache / Pain", action: flowToothache },
    { label: "😬 Sensitivity", action: flowSensitivity },
    { label: "🟡 Stained Teeth", action: flowStains },
    { label: "🩸 Bleeding Gums", action: flowBleeding },
    { label: "😮 Bad Breath", action: flowBadBreath },
    { label: "📐 Crooked Teeth", action: flowCrooked },
    { label: "😟 Swollen Face", action: flowSwollen },
    { label: "🧒 Bringing Child", action: flowChild },
    { label: "👴 Elderly Care", action: flowElderly },
    { label: "🔄 Routine Checkup", action: flowRoutine },
    { label: "🚨 Emergency", action: flowEmergency }
  ]);
}