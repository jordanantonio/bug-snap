export const samples = {
  billing: {
    name: "Billing overlap",
    note: "Manage billing button overlaps the renewal date. Open Settings, then select Billing. Expected: the full date is visible. Actual: the button covers the end of the date.",
    area: "Billing",
    box: { x: 702, y: 530, width: 311, height: 89 },
  },
  team: {
    name: "Clipped invite",
    note: "Invite button is clipped. Open Members, then click Invite. Expected: the entire button is visible. Actual: the right edge is missing.",
    area: "Members",
    box: { x: 667, y: 480, width: 234, height: 100 },
  },
};
export type Sample = keyof typeof samples;
