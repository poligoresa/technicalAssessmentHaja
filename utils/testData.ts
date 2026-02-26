export const testScenarios = [
  {
    principal: 0,
    rate: "0%",
    duration: "Yearly" as const,
    expected: 0,
  },
  {
    principal: 1000,
    rate: "5%",
    duration: "Daily" as const,
    expected: 0,
  },
  {
    principal: 2500,
    rate: "10%",
    duration: "Monthly" as const,
    expected: 0,
  },
  {
    principal: 5000,
    rate: "15%",
    duration: "Yearly" as const,
    expected: 0,
  },
];
