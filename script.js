const clockEl = document.getElementById('clock');
const ampmEl = document.getElementById('ampm');
const dateEl = document.getElementById('date');
const formatToggleBtn = document.getElementById('formatToggle');
const themeToggleBtn = document.getElementById('themeToggle');
 
let is24Hour = false;
 
function pad(num) {
  return String(num).padStart(2, '0');
}
 
function updateClock() {
  const now = new Date();
  let hours = now.getHours ();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());
  let ampmText = '';
 
  if (is24Hour) {
    hours = pad(hours);
  } else {
    ampmText = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;
    hours = pad(hours);
  }
 
  clockEl.childNodes[0].nodeValue = `${hours}:${minutes}:${seconds}`;
  ampmEl.innerText = ampmText ? ' ' + ampmText : '';
 
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.innerText = now.toLocaleDateString(undefined, dateOptions);
}
 
formatToggleBtn.addEventListener('click', () => {
  is24Hour = !is24Hour;
  formatToggleBtn.innerText = is24Hour ? 'Switch to 12-Hour' : 'Switch to 24-Hour';
  updateClock();
});
 
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
 
updateClock();
setInterval(updateClock, 1000);