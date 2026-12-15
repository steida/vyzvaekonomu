export interface SignatoryLink {
  readonly label: string;
  readonly href: string;
  readonly muted?: boolean;
}

export interface Signatory {
  readonly name: string;
  readonly links: readonly SignatoryLink[];
}

export const SIGNATORIES_UPDATED = {
  label: "15. prosince 2026",
  iso: "2026-12-15",
} as const;

export const SIGNATORIES: readonly Signatory[] = [
  {
    name: "Daniel Steigerwald",
    links: [
      {
        label: "Dekonstrukce státu",
        href: "https://www.dekonstrukcestatu.cz",
      },
      {
        label: "Daňová reforma na dvě pohlednice",
        href: "https://www.dekonstrukcestatu.cz/danova-reforma",
        muted: true,
      },
      {
        label: "@steidacz",
        href: "https://x.com/steidacz",
        muted: true,
      },
    ],
  },
];
