'use strict';

const quoteContainer = document.querySelector('.quote-container');
const copyBtn = document.querySelector('.copy-btn');
const newQuoteBtn = document.querySelector('.new-quote-btn');
const quoteText = document.querySelector('.quote-text');
const quoteAuthor = document.querySelector('.author');
const text = document.querySelector('.text');
const copyIcon = document.querySelector('.copy-icon');

const renderQuote = function (data) {
  quoteText.textContent = `"${data[0].quote}"`;
  quoteAuthor.textContent = `- ${data[0].author}`;
};

const getRandomQuote = function () {
  fetch(
    'https://api.api-ninjas.com/v2/randomquotes?categories=success,wisdom',
    {
      headers: {
        'X-Api-key': 'VLiaczpW3YG8yGho95DuFZERRxbHXFVZJ45uNJ2A',
      },
    },
  )
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then((data) => {
      console.log(data);
      renderQuote(data);
    });
};

getRandomQuote();

newQuoteBtn.addEventListener('click', function () {
  getRandomQuote();
});

copyBtn.addEventListener('click', function () {
  navigator.clipboard.writeText(quoteText.textContent);

  text.textContent = 'Copied!';

  copyIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 6L9 17l-5-5"></path>
</svg>`;

  setTimeout(() => {
    text.textContent = 'Copy';
    copyIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v1"></path>
  </svg>`;
  }, 3000);
});
