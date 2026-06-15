const toast = document.querySelector("#toast");
const couponButton = document.querySelector("#couponButton");
const birthdayButton = document.querySelector("#birthdayButton");
const couponCode = document.querySelector("#couponCode");

let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

async function copyCoupon() {
  const code = couponCode.textContent.trim();
  try {
    await navigator.clipboard.writeText(code);
    showToast(`Coupon ${code} copied. Bring it to the counter for $2 off.`);
  } catch {
    showToast(`Use coupon code ${code} for $2 off any Fresh Forward meal.`);
  }
}

function celebrateBirthdayClub() {
  showToast("Birthday Club added: free Peach Tea + side during your birthday month.");
}

couponButton.addEventListener("click", copyCoupon);
birthdayButton.addEventListener("click", celebrateBirthdayClub);
