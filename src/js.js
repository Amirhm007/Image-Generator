document.addEventListener('DOMContentLoaded', function () {
  const dropdownButton = document.getElementById('dropdown-button-2');
  const dropdownMenu = document.getElementById('dropdown-search-city');
  const dropdownItems = dropdownMenu.querySelectorAll(
    'button[role="menuitem"]'
  );
  const dropdownButtonText = document.getElementById('dropdown-button-text');

  if (
    !dropdownButton ||
    !dropdownMenu ||
    !dropdownItems.length ||
    !dropdownButtonText
  ) {
    console.error('Some required elements are missing');
    return;
  }
  dropdownButton.addEventListener('click', function (e) {
    e.stopPropagation();
    dropdownMenu.classList.toggle('hidden');

    dropdownMenu.style.top = `${46}px`;
  });

  dropdownItems.forEach((item) => {
    item.addEventListener('click', function (e) {
      e.stopPropagation();

      const selectedText = this.querySelector('div')?.textContent.trim() || '';

      dropdownButtonText.textContent = selectedText;

      dropdownMenu.classList.add('hidden');
    });
  });
});

////////////////////////////////////////////////////////////////

//   // بستن dropdown با کلیک در هر جای دیگر صفحه
//   document.addEventListener('click', function(e) {
//     // اگر کلیک روی دکمه اصلی دراپ‌داون یا داخل خود منوی دراپ‌داون نبود، منو را ببند
//     if (!dropdownButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
//       dropdownMenu.classList.add('hidden');
//     }
//   });

//   // بستن dropdown با کلید Escape
//   document.addEventListener('keydown', function(e) {
//     if (e.key === 'Escape') {
//       dropdownMenu.classList.add('hidden');
//     }
//   });
// });
