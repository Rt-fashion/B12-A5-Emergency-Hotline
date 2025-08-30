document.addEventListener('DOMContentLoaded', () => {
  const heartsEl = document.getElementById('hearts');
  const coinsEl = document.getElementById('coins');
  const copyBtn = document.getElementById('copyBtn');
  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistory');
  const favIcons = document.querySelectorAll('.fav');
  const callButtons = document.querySelectorAll('.call');
  const copyButtons = document.querySelectorAll('.copy');

  let hearts = 0;
  let coins = 100;
  let copyCount = 0;
  let alertTimeout;
  const alertBanner = document.createElement('div');
  alertBanner.id = 'top-alert';
  alertBanner.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      padding: 10px 20px;
      background-color: #4CAF50;
      color: white;
      border-radius: 5px;
      z-index: 1000;
      text-align: center;
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
      visibility: hidden;
  `;
  document.body.appendChild(alertBanner);

  function showCustomAlert(message) {
      clearTimeout(alertTimeout);
      alertBanner.textContent = message;
      alertBanner.style.visibility = 'visible';
      alertBanner.style.opacity = '1';

      alertTimeout = setTimeout(() => {
          alertBanner.style.opacity = '0';
          setTimeout(() => {
              alertBanner.style.visibility = 'hidden';
          }, 500);
      }, 3000);
  }

  favIcons.forEach(icon => {
      icon.addEventListener('click', () => {
          const isFav = icon.classList.contains('active');
          if (!isFav) {
              icon.classList.add('active');
              hearts++;
              heartsEl.textContent = hearts;
          }
      });
  });

  callButtons.forEach(button => {
      button.addEventListener('click', () => {
          const serviceName = button.dataset.name;
          const serviceNumber = button.dataset.number;

          if (coins < 20) {
              showCustomAlert("You don't have enough coins to make a call!");
              return;
          }

          coins -= 20;
          coinsEl.textContent = coins;

          showCustomAlert(`Calling ${serviceName} at ${serviceNumber}...`);

          addHistoryItem(serviceName, serviceNumber);
      });
  });

  copyButtons.forEach(button => {
      button.addEventListener('click', async () => {
          const numberEl = button.closest('.card').querySelector('.number');
          const numberToCopy = numberEl.textContent.trim();

          try {
              await navigator.clipboard.writeText(numberToCopy);
              showCustomAlert(`Number ${numberToCopy} copied to clipboard!`);
              copyCount++;
              copyBtn.querySelector('span').textContent = copyCount;
          } catch (err) {
              console.error('Failed to copy text: ', err);
              showCustomAlert('Failed to copy the number. Please try again.');
          }
      });
  });

  function addHistoryItem(name, number) {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      const currentTime = `${hours}:${minutes}:${seconds}`;

      const listItem = document.createElement('li');
      listItem.textContent = `${name}: ${number} (Called at ${currentTime})`;
      historyList.prepend(listItem);
  }

  clearHistoryBtn.addEventListener('click', () => {
      historyList.innerHTML = '';
      showCustomAlert('Call history cleared.');
  });
});
