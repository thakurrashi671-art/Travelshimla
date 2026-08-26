# India AQI Implementation Notes

The India-specific AQI calculation uses Central Pollution Control Board (CPCB) National AQI category ranges: Good (0–50), Satisfactory (51–100), Moderately Polluted (101–200), Poor (201–300), Very Poor (301–400), and Severe (401–500). The Indian Economic Service’s National AQI explanation states that the overall index is the maximum pollutant sub-index and gives PM2.5 examples supporting the CPCB breakpoint interpolation approach.

For the live input layer, the implementation continues to use Open-Meteo’s Air Quality API. Its documentation specifies current-condition support for AQI, PM2.5, and PM10, and explains that hourly series begin at local midnight, so current-condition values are preferred for live display.

## Sources

1. [Indian Economic Service — National Air Quality Index](https://ies.gov.in/arthapedia/concept/national-air-quality-index)
2. [Central Pollution Control Board — National Air Quality Index](https://cpcb.nic.in/National-Air-Quality-Index/)
3. [Open-Meteo — Air Quality API](https://open-meteo.com/en/docs/air-quality-api)
