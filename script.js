/* =============================================
   OLA ANALYTICS DASHBOARD — JAVASCRIPT
   ============================================= */

// ---- Page metadata ----
const pageInfo = {
  overall: {
    label: "Overall",
    desc: "Tracks total bookings, booking value, date-wise ride volumes, and booking status breakdown across all time.",
    pageIndex: 0
  },
  vehicle: {
    label: "Vehicle Type",
    desc: "Compares performance across Ola vehicle categories — Mini, Micro, Prime, Auto and more — across bookings, distances, and values.",
    pageIndex: 1
  },
  revenue: {
    label: "Revenue",
    desc: "Examines revenue by payment method, date-wise distance trends, and highlights the top 6 high-value customers.",
    pageIndex: 2
  },
  cancellation: {
    label: "Cancellation",
    desc: "Breaks down cancellations by customer and driver side, with KPI cards for total, succeeded, cancelled bookings and cancellation rate.",
    pageIndex: 3
  },
  ratings: {
    label: "Ratings",
    desc: "Explores driver and customer rating distributions across vehicle types to surface service quality trends.",
    pageIndex: 4
  }
};

// ---- Tab switcher ----
function switchTab(el, page) {
  // Update active tab
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  // Update description strip
  const info = pageInfo[page];
  const desc = document.getElementById('page-desc');
  desc.innerHTML = `<strong>${info.label}</strong> — ${info.desc}`;

  // If Power BI is embedded, navigate to the correct page
  navigatePowerBIPage(info.pageIndex);
}

// ---- Power BI Page Navigation ----
// If you're using the Power BI JavaScript SDK for more control,
// you can use the powerbi-client library to switch pages programmatically.
// For a simple embed with pageName in the URL, we update the iframe src.
function navigatePowerBIPage(pageIndex) {
  const frame = document.getElementById('powerbi-frame');
  const currentSrc = frame.getAttribute('src');

  // Only try if there's a real embed URL set
  if (!currentSrc || currentSrc === 'YOUR_POWERBI_EMBED_URL_HERE') return;

  // Power BI supports ?pageName= param to jump to a page
  // The page names come from your report's internal page names.
  // If you know your page names, replace the array below:
  const powerBIPageNames = [
    // These are the internal page names from your .pbix file
    '0681d87429ceb34860cb', // Overall
    // Add your other page names here after publishing
  ];

  if (powerBIPageNames[pageIndex]) {
    const baseUrl = currentSrc.split('&pageName=')[0];
    frame.src = baseUrl + '&pageName=' + powerBIPageNames[pageIndex];
  }
}

// ---- Detect if embed URL has been set ----
function checkEmbedUrl() {
  const frame = document.getElementById('powerbi-frame');
  const placeholder = document.getElementById('embed-placeholder');
  const src = frame.getAttribute('src');

  if (src && src !== 'YOUR_POWERBI_EMBED_URL_HERE' && src.trim() !== '') {
    // Real URL set — hide placeholder
    placeholder.classList.add('hidden');
  } else {
    // No URL — show placeholder, hide iframe
    frame.style.display = 'none';
    placeholder.classList.remove('hidden');
  }
}

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Navbar scroll effect ----
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.12)';
  } else {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.08)';
  }
});

// ---- Animate insight cards on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.insight-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = `opacity 0.5s ${i * 0.07}s ease, transform 0.5s ${i * 0.07}s ease`;
  observer.observe(card);
});

// ---- Init ----
window.addEventListener('DOMContentLoaded', () => {
  checkEmbedUrl();
});
