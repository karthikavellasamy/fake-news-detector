const fakeKeywords = [
  "shocking", "unbelievable", "miracle", "secret", "conspiracy",
  "they don't want you to know", "hoax", "fake", "fraud",
  "clickbait", "viral", "exposed", "hidden truth", "banned",
  "what they're hiding", "breaking", "urgent", "alert",
  "100% proven", "doctors hate", "big pharma", "illuminati"
];

const realKeywords = [
  "according to", "research shows", "study finds", "reported by",
  "government", "official", "confirmed", "published", "scientists",
  "university", "evidence", "data shows", "statistics", "analysis"
];

function detectNews() {
  let input = document.getElementById('newsInput').value.trim().toLowerCase();
  let result = document.getElementById('result');

  if (input === '') {
    alert('Please paste some news first!');
    return;
  }

  let fakeScore = 0;
  let realScore = 0;

  fakeKeywords.forEach(keyword => {
    if (input.includes(keyword.toLowerCase())) {
      fakeScore++;
    }
  });

  realKeywords.forEach(keyword => {
    if (input.includes(keyword.toLowerCase())) {
      realScore++;
    }
  });

  result.classList.remove('hidden', 'fake', 'real', 'neutral');

  if (fakeScore > realScore) {
    result.classList.add('fake');
    document.getElementById('resultIcon').textContent = '❌';
    document.getElementById('resultText').textContent = 'Likely Fake News!';
    document.getElementById('resultReason').textContent =
      'This article contains suspicious keywords often found in fake news. Please verify from trusted sources like BBC, Reuters, or official government websites.';
  } else if (realScore > fakeScore) {
    result.classList.add('real');
    document.getElementById('resultIcon').textContent = '✅';
    document.getElementById('resultText').textContent = 'Likely Real News!';
    document.getElementById('resultReason').textContent =
      'This article uses credible language and references. However, always double-check from multiple trusted sources.';
  } else {
    result.classList.add('neutral');
    document.getElementById('resultIcon').textContent = '⚠️';
    document.getElementById('resultText').textContent = 'Cannot Determine!';
    document.getElementById('resultReason').textContent =
      'We could not clearly identify this as fake or real. Please verify from trusted news sources before sharing.';
  }
}