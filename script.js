function calculate() {
   let n = Number(document.getElementById("number").value);

   // validation
   if (isNaN(n) || n < 0) {
      document.getElementById("result").textContent = "Enter a valid number";
      return;
   }

   if (n <= 1) {
      document.getElementById("result").textContent = n;
      return;
   }

   let a = 0, b = 1;

   for (let i = 2; i <= n; i++) {
      let temp = a + b;
      a = b;
      b = temp;
   }

   document.getElementById("result").textContent = b;
}


// =======================
// BACKGROUND ANIMATION
// =======================

const gradients = [
   "linear-gradient(135deg, #1e3c72, #2a5298)",
   "linear-gradient(135deg, #ff512f, #dd2476)",
   "linear-gradient(135deg, #11998e, #38ef7d)",
   "linear-gradient(135deg, #fc466b, #3f5efb)",
   "linear-gradient(135deg, #f7971e, #ffd200)"
];

let index = 0;

function changeBackground() {
   document.body.style.background = gradients[index];

   index++;

   if (index >= gradients.length) {
      index = 0;
   }
}

// run immediately
changeBackground();

// change every 20 seconds
setInterval(changeBackground, 20000);