//opdracht 5
let count = 0;
const tellerWaarde = document.getElementById('tellerWaarde');
const tellerBtn = document.getElementById('tellerKnop');

tellerBtn.addEventListener('click', () => {
  count++;
  tellerWaarde.textContent = count;
});


// Mouseover
const hoverBox = document.getElementById('hoverBox');

    function getRandomColor() {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      return `rgb(${r}, ${g}, ${b})`;
    }

    hoverBox.addEventListener('mouseenter', () => {
      hoverBox.style.backgroundColor = getRandomColor();
    });

    hoverBox.addEventListener('mouseleave', () => {
      hoverBox.style.backgroundColor = getRandomColor();
    });
