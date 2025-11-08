// Run once the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const message = document.getElementById("message");
  const button = document.getElementById("changeTextBtn");

  button.addEventListener("click", () => {
    message.textContent = "Burger is on the way!";
  });
});

var options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0
};

function success(pos) {
  var crd = pos.coords;

  console.log('Your current position is:');
  console.log(`Latitude : ${crd.latitude}`);
  console.log(`Longitude: ${crd.longitude}`);
  console.log(`More or less ${crd.accuracy} meters.`);
};

function error(err) {
  console.warn(`ERROR(${err.code}): ${err.message}`);
};

navigator.geolocation.getCurrentPosition(success, error, options);
