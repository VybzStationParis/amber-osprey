"use client";

import { useRive } from "@rive-app/react-canvas";

type Props = {
  src: string;
  stateMachines?: string;
  className?: string;
  ariaLabel?: string;
};

export default function RiveMotion({
  src,
  stateMachines,
  className = "",
  ariaLabel = "Animation interactive VYBZ",
}: Props) {
  const { RiveComponent } = useRive({
    src,
    stateMachines,
    autoplay: true,
  });

  return (
    <div className={`vybz-rive-motion ${className}`} role="img" aria-label={ariaLabel}>
      <RiveComponent />
    </div>
  );
}
