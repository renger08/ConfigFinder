const clipboard = new ClipboardJS('.copy-btn', {
  text: function (trigger) {
    const card = trigger.closest('.card');
    const box  = card.querySelector('.link-box');
    return box.textContent;
  }
});
