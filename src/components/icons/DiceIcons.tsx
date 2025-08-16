import type { SVGProps } from "react";

const DiceIcon = (props: SVGProps<SVGSVGElement> & { children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" fill="hsl(var(--card))" stroke="hsl(var(--foreground))" />
    {props.children}
  </svg>
);

const Dot = ({ cx, cy }: { cx: number; cy: number }) => (
  <circle cx={cx} cy={cy} r="1.5" fill="hsl(var(--foreground))" strokeWidth="0"/>
);

export const Dice1 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={12} cy={12} /></DiceIcon>
);

export const Dice2 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={8.5} cy={8.5} /><Dot cx={15.5} cy={15.5} /></DiceIcon>
);

export const Dice3 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={8.5} cy={8.5} /><Dot cx={12} cy={12} /><Dot cx={15.5} cy={15.5} /></DiceIcon>
);

export const Dice4 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={8.5} cy={8.5} /><Dot cx={8.5} cy={15.5} /><Dot cx={15.5} cy={8.5} /><Dot cx={15.5} cy={15.5} /></DiceIcon>
);

export const Dice5 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={8.5} cy={8.5} /><Dot cx={8.5} cy={15.5} /><Dot cx={12} cy={12} /><Dot cx={15.5} cy={8.5} /><Dot cx={15.5} cy={15.5} /></DiceIcon>
);

export const Dice6 = (props: SVGProps<SVGSVGElement>) => (
  <DiceIcon {...props}><Dot cx={8.5} cy={8.5} /><Dot cx={8.5} cy={12} /><Dot cx={8.5} cy={15.5} /><Dot cx={15.5} cy={8.5} /><Dot cx={15.5} cy={12} /><Dot cx={15.5} cy={15.5} /></DiceIcon>
);
