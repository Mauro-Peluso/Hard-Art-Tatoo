window.addEventListener('DOMContentLoaded', () => {
  alert('El local estará abierto de 11 a 18 hs');

  const buttons = document.querySelectorAll('button');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert(btn.dataset.msg);
    });
  });
});