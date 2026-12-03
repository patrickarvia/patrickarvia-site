(() => {
  const workstation = document.getElementById('analyzer-workstation');
  const screen = document.getElementById('analyzer-screen-title');
  const run = document.getElementById('analyzer-run');
  const sound = document.getElementById('analyzer-sound');
  const clickAudio = document.getElementById('analyzer-click');
  const status = document.getElementById('analyzer-status');
  const navigation = document.getElementById('analyzer-review-nav');
  const metrics = document.getElementById('analyzer-metrics');
  const reportControls = document.getElementById('analyzer-report-controls');
  const reportButtons = [...reportControls.querySelectorAll('button')];
  const review = document.getElementById('analyzer-review');
  const dealName = document.getElementById('analyzer-deal-name');
  const dealStage = document.getElementById('analyzer-deal-stage');
  const dealAmount = document.getElementById('analyzer-deal-amount');
  const dealEvidence = document.getElementById('analyzer-deal-evidence');
  const dealStatus = document.getElementById('analyzer-deal-status');
  const reviewCount = document.getElementById('analyzer-review-count');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const deals = [
    {
      name: 'Acme Global Expansion',
      stage: 'Negotiation · Commit',
      amount: '$240K',
      evidence: 'Buyer activity is stale. Economic buyer unconfirmed.',
      supported: false,
    },
    {
      name: 'Northstar Logistics',
      stage: 'Proposal · Best Case',
      amount: '$185K',
      evidence: 'Budget and buyer authority confirmed. Meeting scheduled.',
      supported: true,
    },
  ];
  let selected = 0;
  let soundEnabled = true;
  try {
    soundEnabled = localStorage.getItem('cairn-analyzer-demo-sound') !== 'off';
  } catch {
    // Preferences still work for this visit when storage is blocked.
  }

  function renderSound() {
    sound.textContent = soundEnabled ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(soundEnabled));
  }

  function showDeal(index) {
    selected = (index + deals.length) % deals.length;
    const deal = deals[selected];
    dealName.textContent = deal.name;
    dealStage.textContent = deal.stage;
    dealAmount.textContent = deal.amount;
    dealEvidence.textContent = deal.evidence;
    dealStatus.textContent = deal.supported ? 'Evidence supported' : 'Assumption dependent';
    dealStatus.dataset.supported = deal.supported;
    reviewCount.textContent = `${selected + 1} / ${deals.length}`;
  }

  function showReport(active) {
    for (const button of reportButtons) {
      const isActive = button === active;
      button.setAttribute('aria-pressed', String(isActive));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !isActive;
    }
  }

  function prepareDemo() {
    workstation.classList.remove('is-complete');
    screen.textContent = 'Review pipeline';
    reportControls.hidden = true;
    showReport(null);
    metrics.hidden = false;
    review.hidden = false;
    showDeal(0);
    status.textContent = 'Sample pipeline · 12 fictional deals';
    run.textContent = 'Analyze sample pipeline';
  }

  function showResults() {
    workstation.classList.remove('is-running');
    workstation.classList.add('is-complete');
    screen.textContent = 'Analysis results';
    status.textContent = 'Analysis complete · 12 fictional deals reviewed';
    metrics.hidden = true;
    reportControls.hidden = false;
    showReport(reportButtons[0]);
    run.textContent = 'Reset sample';
    run.removeAttribute('aria-disabled');
  }

  run.addEventListener('click', () => {
    if (workstation.classList.contains('is-running')) return;
    if (workstation.classList.contains('is-complete')) {
      prepareDemo();
      return;
    }
    if (soundEnabled) clickAudio.play().catch(() => {});
    workstation.classList.add('is-running');
    run.setAttribute('aria-disabled', 'true');
    status.textContent = 'Checking evidence across 12 fictional deals…';
    if (reducedMotion.matches) showResults();
    else window.setTimeout(showResults, 700);
  });

  sound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    renderSound();
    try {
      localStorage.setItem('cairn-analyzer-demo-sound', soundEnabled ? 'on' : 'off');
    } catch {
      // The toggle still applies in memory.
    }
  });

  for (const button of reportButtons) {
    button.addEventListener('click', () => showReport(button));
  }
  document.getElementById('analyzer-prev').addEventListener('click', () => showDeal(selected - 1));
  document.getElementById('analyzer-next').addEventListener('click', () => showDeal(selected + 1));
  prepareDemo();
  renderSound();
  navigation.hidden = false;
  run.hidden = false;
  sound.hidden = false;
})();
