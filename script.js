const flights = [
  { flight: "UAL777", Departure: "KLAX", WX: false, ST: 1500, AT: 1501 },
  { flight: "DAL555", Departure: "KSFO", WX: false, ST: 1205, AT: 1207 },
  { flight: "JBU331", Departure: "KDEN", WX: false, ST: 1055, AT: 1055 },
  { flight: "FFT422", Departure: "KPHX", WX: true, ST: 1508, AT: 1515 },
  { flight: "AAL4484", Departure: "KDEN", WX: false, ST: 1620, AT: 1624 },
  { flight: "SWA1294", Departure: "KPHX", WX: false, ST: 0955, AT: 1001 },
  { flight: "FDX1410", Departure: "KORD", WX: false, ST: 1845, AT: 1845 },
  { flight: "UAL2162", Departure: "KSFO", WX: false, ST: 1920, AT: 1919 },
  { flight: "SWA1720", Departure: "KMDW", WX: true, ST: 1430, AT: 1438 },
  { flight: "UPS2654", Departure: "KORD", WX: false, ST: 1730, AT: 1731 },
  { flight: "FFT2284", Departure: "KIAD", WX: false, ST: 2050, AT: 2100 },
  { flight: "JBU745", Departure: "KDEN", WX: false, ST: 0755, AT: 0750 },
  { flight: "NKS760", Departure: "KPHX", WX: true, ST: 2100, AT: 2115 },
  { flight: "DAL1842", Departure: "KSFO", WX: false, ST: 1515, AT: 1512 },
  { flight: "UAL895", Departure: "KLAX", WX: false, ST: 1635, AT: 1635 },
];

const reportList = document.getElementById("report");
const summaryList = document.getElementById("summary");
const flightInput = document.getElementById("flightId");
const departure = document.getElementById("departure");
const wx = document.getElementById("wx");
const ST = document.getElementById("ST");
const AT = document.getElementById("AT");
const wxError = document.getElementById("wx-error");
const addForm = document.getElementById("add-form");

function convertToMinutes(time) {
  const hours = Math.floor(time / 100);
  const minutes = time % 100;

  return (hours * 60) + minutes;
}

function minuteWord(count) {
  if (count === 1) {
    return "minute";
  } else {
    return "minutes";
  }
}

function updateReport() {
  reportList.textContent = "";
  const delayedFlights =  flights.filter((flight) => {
    return flight.WX === false && convertToMinutes(flight.AT) - convertToMinutes(flight.ST) > 0;
  });

  delayedFlights.sort((first, second) => convertToMinutes(first.AT) - convertToMinutes(second.AT));
  for (const lateFlight of delayedFlights) {
    reportList.innerHTML += `<li> ${lateFlight.flight} - ${convertToMinutes(lateFlight.AT)} - ${convertToMinutes(lateFlight.ST)} ${minuteWord(convertToMinutes(lateFlight.AT) - convertToMinutes(lateFlight.ST))} delayed. Actual arrival: ${lateFlight.AT}</li>`;
  }
  summaryList.textContent = `${delayedFlights.length} flights delayed`
};

updateReport();

addForm.addEventListener("submit", (event) => {
  event.preventDefault()
  const newFlight = flightInput.value;
  const newDeparture = departure.value;
  let newWx;
  wxError.textContent = "";
  if (wx.value === "true") {
    newWx = true
}
  else if (wx.value === "false") {
    newWx = false
}
  else {
    wxError.textContent = "Please enter either true or false";
    return;
}
  const newST = Number(ST.value);
  const newAT = Number(AT.value);
  const newAddedFlight = {
    flight: newFlight,
    Departure: newDeparture,
    WX: newWx,
    ST: newST,
    AT: newAT
  };
  flights.push(newAddedFlight);
  updateReport();
});
