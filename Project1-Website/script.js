function checkService() {
  const statusEl = document.getElementById("status");

  // Fake check for demo – you can later integrate real API calls
  const isUp = Math.random() > 0.2; // 80% chance service is up

  if (isUp) {
    statusEl.textContent = "✅ NGINX Service is UP";
    statusEl.style.color = "green";
  } else {
    statusEl.textContent = "❌ NGINX Service is DOWN";
    statusEl.style.color = "red";
  }
}

// Run check on page load
window.onload = checkService;
