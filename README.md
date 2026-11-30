# Flight Delay Tracker

Displays a report of flights that were delayed beyond their scheduled arrival times not due to weather.

## The prooblem

Flights are being delayed. I want a list of all flights that weren't delayed due to weather so they can be looked into to see if there are is any actionable data.

## How to run it

1. Open the [live page](https://charlesburden-dev.github.io/Flight-Delay-Tracker/). Or click Code, then Download ZIP, unzip it, and open index.html in your browser.
2. The list of flights already logged for the day are listed below the "Flight Delay Tracker".
3. Any additional flight landing at the airport can be entered and added to the tracker if a delay is incurred not related to weather.

## What it looks like when it works

Fight Delay Tracker

- SWA1294 - 6 minutes delayed. Actual arrival: 1001
- DAL555 - 2 minutes delayed. Actual arrival: 1207
- UAL777 - 1 minute delayed. Actual arrival: 1501

When adding a flight, for example TEST123, departed KLAX, no WX, scheduled arrival 1600, actual arrival 1601, click add, and the new list should read...

- SWA1294 - 6 minutes delayed. Actual arrival: 1001
- DAL555 - 2 minutes delayed. Actual arrival: 1207
- UAL777 - 1 minute delayed. Actual arrival: 1501
- TEST123 - 1 minute delayed. Actual arrival: 1601

The list is sorted by time of actual arrival instead of total minutes delayed since this helps isolate congestion times better.

- The rules are in `script.js`.
- The data is invented.
