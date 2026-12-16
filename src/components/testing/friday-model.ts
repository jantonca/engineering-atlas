export const budget = 10;
export const faults = [
  { id: 'F1', title: 'Wrong status', detail: 'A cancelled order shows “cooking”.' },
  { id: 'F2', title: 'Retry storm', detail: 'The client retries a 503 forever.' },
  { id: 'F3', title: 'Renamed field', detail: 'The kitchen drops orderId. v41 still reads it.' },
  { id: 'F4', title: 'Covered Retry', detail: 'The basket bar covers Retry at 390 px.' },
  { id: 'F5', title: 'Safari date', detail: 'The ETA shows “Invalid Date” in WebKit.' },
  { id: 'F6', title: 'Nameless button', detail: 'The call button is an icon with no name.' },
];

export const checks = [
  { title: 'Component tests', detail: 'Vitest + Testing Library', minutes: 1, catches: ['F1'], falseAlarms: 0 },
  { title: 'Network double', detail: 'MSW with scripted errors', minutes: 2, catches: ['F1', 'F2'], falseAlarms: 0 },
  { title: 'Contract verification', detail: 'Pact with deployed and released versions', minutes: 2, catches: ['F3'], falseAlarms: 0 },
  { title: 'E2E desktop Chromium', detail: 'Playwright', minutes: 4, catches: ['F1'], falseAlarms: 2 },
  { title: 'E2E mobile WebKit', detail: 'Playwright at 390 px', minutes: 4, catches: ['F1', 'F4', 'F5'], falseAlarms: 3 },
  { title: 'Screenshots at 390 px', detail: 'Playwright toHaveScreenshot', minutes: 3, catches: ['F4'], falseAlarms: 1 },
  { title: 'Accessibility scan', detail: 'axe-core in Playwright', minutes: 1, catches: ['F6'], falseAlarms: 0 },
];

export const leanSet = [checks[1], checks[2], checks[4], checks[6]];
export const falseAlarmLabel = (count: number) => count === 1 ? 'false alarm' : 'false alarms';
