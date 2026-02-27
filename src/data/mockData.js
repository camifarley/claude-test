export const hourlyUsage = [
  { time: '12am', kw: 0.8 },
  { time: '1am', kw: 0.7 },
  { time: '2am', kw: 0.6 },
  { time: '3am', kw: 0.6 },
  { time: '4am', kw: 0.7 },
  { time: '5am', kw: 0.9 },
  { time: '6am', kw: 1.4 },
  { time: '7am', kw: 2.1 },
  { time: '8am', kw: 2.8 },
  { time: '9am', kw: 2.3 },
  { time: '10am', kw: 1.9 },
  { time: '11am', kw: 1.7 },
  { time: '12pm', kw: 2.4 },
  { time: '1pm', kw: 2.2 },
  { time: '2pm', kw: 2.6 },
  { time: '3pm', kw: 3.1 },
  { time: '4pm', kw: 3.4 },
  { time: '5pm', kw: 4.2 },
  { time: '6pm', kw: 5.1 },
  { time: '7pm', kw: 4.8 },
  { time: '8pm', kw: 4.3 },
  { time: '9pm', kw: 3.6 },
  { time: '10pm', kw: 2.4 },
  { time: '11pm', kw: 1.5 },
]

export const weeklyUsage = [
  { day: 'Mon', kwh: 28.4 },
  { day: 'Tue', kwh: 31.2 },
  { day: 'Wed', kwh: 27.6 },
  { day: 'Thu', kwh: 33.1 },
  { day: 'Fri', kwh: 35.8 },
  { day: 'Sat', kwh: 42.3 },
  { day: 'Sun', kwh: 38.9 },
]

export const devices = [
  { name: 'HVAC', watts: 3200, icon: 'wind', color: '#3b82f6', on: true },
  { name: 'Water Heater', watts: 1800, icon: 'droplets', color: '#06b6d4', on: true },
  { name: 'EV Charger', watts: 7200, icon: 'zap', color: '#a855f7', on: false },
  { name: 'Washer/Dryer', watts: 1500, icon: 'loader', color: '#f59e0b', on: true },
  { name: 'Refrigerator', watts: 150, icon: 'thermometer', color: '#10b981', on: true },
  { name: 'Lighting', watts: 320, icon: 'lightbulb', color: '#fbbf24', on: true },
  { name: 'Oven', watts: 0, icon: 'flame', color: '#ef4444', on: false },
  { name: 'TV / Media', watts: 180, icon: 'monitor', color: '#8b5cf6', on: true },
]

export const tariffSchedule = [
  { period: 'Off-peak', hours: '10pm – 7am', rate: 0.09 },
  { period: 'Standard', hours: '7am – 4pm', rate: 0.14 },
  { period: 'Peak', hours: '4pm – 10pm', rate: 0.28 },
]

export const monthlySummary = {
  currentMonth: { kwh: 612, cost: 89.14 },
  lastMonth: { kwh: 648, cost: 94.37 },
  yearAvg: { kwh: 631, cost: 91.50 },
}
