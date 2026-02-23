//opdracht 4
 function cijferFrequentie(str, num) {
      let count = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === num) {
          count++;
        }
      }
      return count;
    }

    function tellen() {
      const cijfers = document.getElementById('numbers').value;
      const cijfer = document.getElementById('digit').value;

      if (!/^[0-9]+$/.test(cijfers)) {
        alert('Voer alleen cijfers in!');
        return;
      }

      if (!/^[0-9]$/.test(cijfer)) {
        alert('Voer exact één cijfer in!');
        return;
      }

      const frequentie = cijferFrequentie(cijfers, cijfer);
      document.getElementById('result').textContent =
        `Het cijfer ${cijfer} komt ${frequentie} keer voor!`;
    }