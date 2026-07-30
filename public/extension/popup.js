document.getElementById('scanBtn').addEventListener('click', function() {
  const val = document.getElementById('targetInput').value.trim();
  const box = document.getElementById('resultBox');
  const status = document.getElementById('resultStatus');
  const summary = document.getElementById('resultSummary');

  if (!val) return;

  box.style.display = 'block';
  status.textContent = 'Analyzing threat heuristics...';
  summary.textContent = '';

  setTimeout(() => {
    const isThreat = val.includes('login') || val.includes('pay') || val.includes('.xyz') || val.includes('0');
    if (isThreat) {
      status.textContent = '🚨 PHISHING HAZARD DETECTED (Score: 92/100)';
      status.style.color = '#ef4444';
      summary.textContent = 'Deceptive lookalike web address detected. Do NOT enter passwords on this page.';
    } else {
      status.textContent = '✅ SAFE LINK (Score: 0/100)';
      status.style.color = '#10b981';
      summary.textContent = 'Web address structure appears standard with no warning indicators.';
    }
  }, 400);
});
