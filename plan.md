1. The request
An Air Traffic Manager is looking to build a report on late arrivals into KCLE to see if any actionable plan can be made. He has compiled a list of arrivals for a date and wants a sheet that shows which air carriers arrived after their scheduled arrival time. He is less concerned about late arrivals due to weather deviations and doesn't want to see aircraft early or on time.
2. Questions to ask (with the answers)
What should the data on the sheet hold? Air Carrier Name, Flight#, Departure Airport, WX?Scheduled Arrival time. Actual Arrival time.
Do you want the weather related late arrivals in the list? No.
What order should the list be? Order in time of actual arrival.
Do you want total delay time added in the data? Yes
What should the end of the list be? Total aircraft arriving late.
Would you like to add more flights to the list? Yes
4. Inputs
Flight, Departure Airport, WX(T,F), Scheduled Arrival Time, Actual Arrival Time
5. Steps
Compile a list of flights for the day
Create a filter for aircraft arriving after their scheduled time and not affected by weather
Create a sorted list by their actual arrival time
Create a total number of flights in list line at the bottom of list
Create a form to add additional flights.
7. Outputs
FLT, Airport, delay, Actual time of arrival
8. Test cases (input row, expected result, why)
UAL777 KLAX - 1 minute delayed at 1354.
Will show since the flight was late by how many minutes and what time.
DAL555 KPHX WX: True. Scheduled: 1545. Arrived 1601.
Omitted since the flight was delayed due to wx deviations.
JBU321 KDEN WX: False. Scheduled: 1240. Arrived 1240.
Omitted since the flight was on time.
9. Pseudocode
Const arrivals name, departure airport, wx, scheduled arrival, actual arrival
Const action aircraft late and not due to weather
Sort the list by actual arrival time
Create a length of actionables list
Add a minute word
