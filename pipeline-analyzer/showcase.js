(() => {
  const workstation = document.getElementById('analyzer-workstation');
  const run = document.getElementById('analyzer-run');
  const status = document.getElementById('analyzer-status');
  const review = document.getElementById('analyzer-review');
  const navigation = document.getElementById('analyzer-review-nav');
  const ready = document.getElementById('analyzer-ready');
  const metrics = workstation.querySelectorAll('.analyzer-result');
  const dealName = document.getElementById('analyzer-deal-name');
  const dealStage = document.getElementById('analyzer-deal-stage');
  const dealAmount = document.getElementById('analyzer-deal-amount');
  const dealEvidence = document.getElementById('analyzer-deal-evidence');
  const reviewCount = document.getElementById('analyzer-review-count');

  const deals = [
    {
      name: 'Acme Global Expansion',
      stage: 'Negotiation · Commit',
      amount: '$240K',
      evidence: 'Buyer activity is stale. The economic buyer is unconfirmed.',
      supported: false,
    },
    {
      name: 'Northstar Logistics',
      stage: 'Proposal · Best Case',
      amount: '$185K',
      evidence: 'Budget and buyer authority are confirmed. A customer meeting is scheduled.',
      supported: true,
    },
  ];
  let selected = 0;

  function showDeal(index) {
    selected = (index + deals.length) % deals.length;
    const deal = deals[selected];
    dealName.textContent = deal.name;
    dealStage.textContent = deal.stage;
    dealAmount.textContent = deal.amount;
    dealEvidence.textContent = deal.evidence;
    dealEvidence.dataset.supported = deal.supported;
    reviewCount.textContent = `${selected + 1} / ${deals.length}`;
  }

  function prepareDemo() {
    workstation.classList.remove('is-complete');
    review.hidden = true;
    ready.hidden = false;
    status.textContent = 'Sample pipeline · 12 fictional deals';
    metrics.forEach(metric => { metric.textContent = '—'; });
    run.textContent = 'Analyze sample pipeline';
  }

  function showResults() {
    workstation.classList.remove('is-running');
    workstation.classList.add('is-complete');
    status.textContent = 'Sample analysis complete · 12 fictional deals';
    metrics.forEach(metric => { metric.textContent = metric.dataset.value; });
    showDeal(0);
    ready.hidden = true;
    review.hidden = false;
    navigation.hidden = false;
    run.textContent = 'Reset sample';
    run.removeAttribute('aria-disabled');
  }

  run.addEventListener('click', () => {
    if (workstation.classList.contains('is-running')) return;
    if (workstation.classList.contains('is-complete')) {
      prepareDemo();
      return;
    }
    workstation.classList.add('is-running');
    run.setAttribute('aria-disabled', 'true');
    status.textContent = 'Reviewing the sample pipeline…';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) showResults();
    else window.setTimeout(showResults, 480);
  });

  document.getElementById('analyzer-prev').addEventListener('click', () => showDeal(selected - 1));
  document.getElementById('analyzer-next').addEventListener('click', () => showDeal(selected + 1));
  prepareDemo();
  run.hidden = false;
})();
