import React, { useEffect, useRef, useState } from "react";

let nextGradientId = 0;

const intensitySettings = {
  subtle: { strokeWidth: 1.2, opacity: 0.48 },
  medium: { strokeWidth: 1.7, opacity: 0.78 },
  hero: { strokeWidth: 2.4, opacity: 1 },
};

function BorderBeam({
  size = 120,
  duration = 12,
  delay = 0,
  colorFrom = "#22d3ee",
  colorTo = "#a855f7",
  reverse = false,
  intensity = "medium",
}) {
  const beamRef = useRef(null);
  const gradientId = useRef(null);
  const [geometry, setGeometry] = useState(null);

  if (!gradientId.current) {
    nextGradientId += 1;
    gradientId.current = `border-beam-${nextGradientId}`;
  }

  useEffect(() => {
    const element = beamRef.current;
    const parent = element && element.parentElement;
    if (!parent) return undefined;

    const measure = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (!width || !height) return;

      const styles = window.getComputedStyle(parent);
      const rawRadius = styles.borderTopLeftRadius || styles.borderRadius;
      const radiusValue = parseFloat(rawRadius) || 0;
      const radius = rawRadius && rawRadius.includes("%")
        ? Math.min(width, height) * radiusValue / 100
        : radiusValue;
      const strokeWidth = intensitySettings[intensity].strokeWidth;
      const innerWidth = Math.max(0, width - strokeWidth);
      const innerHeight = Math.max(0, height - strokeWidth);
      const innerRadius = Math.max(0, Math.min(radius - strokeWidth / 2, innerWidth / 2, innerHeight / 2));
      const perimeter = 2 * (innerWidth + innerHeight - 4 * innerRadius) + 2 * Math.PI * innerRadius;

      setGeometry((current) => {
        if (
          current &&
          current.width === width &&
          current.height === height &&
          current.radius === innerRadius &&
          current.perimeter === perimeter
        ) {
          return current;
        }
        return { width, height, radius: innerRadius, perimeter };
      });
    };

    measure();
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(measure);
      observer.observe(parent);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [intensity]);

  const settings = intensitySettings[intensity] || intensitySettings.medium;
  const perimeter = geometry ? geometry.perimeter : 0;
  const beamSize = Math.min(size, perimeter);
  const trailId = `${gradientId.current}-trail`;
  const coreId = `${gradientId.current}-core`;
  const blurId = `${gradientId.current}-blur`;

  const path = geometry
    ? `M ${settings.strokeWidth / 2 + geometry.radius} ${settings.strokeWidth / 2}
       H ${geometry.width - settings.strokeWidth / 2 - geometry.radius}
       Q ${geometry.width - settings.strokeWidth / 2} ${settings.strokeWidth / 2} ${geometry.width - settings.strokeWidth / 2} ${settings.strokeWidth / 2 + geometry.radius}
       V ${geometry.height - settings.strokeWidth / 2 - geometry.radius}
       Q ${geometry.width - settings.strokeWidth / 2} ${geometry.height - settings.strokeWidth / 2} ${geometry.width - settings.strokeWidth / 2 - geometry.radius} ${geometry.height - settings.strokeWidth / 2}
       H ${settings.strokeWidth / 2 + geometry.radius}
       Q ${settings.strokeWidth / 2} ${geometry.height - settings.strokeWidth / 2} ${settings.strokeWidth / 2} ${geometry.height - settings.strokeWidth / 2 - geometry.radius}
       V ${settings.strokeWidth / 2 + geometry.radius}
       Q ${settings.strokeWidth / 2} ${settings.strokeWidth / 2} ${settings.strokeWidth / 2 + geometry.radius} ${settings.strokeWidth / 2} Z`
    : "";

  return (
    <svg
      ref={beamRef}
      className="border-beam"
      aria-hidden="true"
      focusable="false"
      viewBox={geometry ? `0 0 ${geometry.width} ${geometry.height}` : "0 0 1 1"}
      preserveAspectRatio="none"
      style={{
        "--beam-duration": `${duration}s`,
        "--beam-delay": `${delay}s`,
        "--beam-perimeter": perimeter,
        "--beam-direction": reverse ? "reverse" : "normal",
        "--beam-opacity": settings.opacity,
      }}
    >
      {geometry && (
        <>
          <defs>
            <linearGradient id={trailId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colorTo} stopOpacity="0" />
              <stop offset="38%" stopColor={colorTo} stopOpacity="0.4" />
              <stop offset="76%" stopColor={colorFrom} stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ecfeff" stopOpacity="1" />
            </linearGradient>
            <linearGradient id={coreId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colorTo} stopOpacity="0" />
              <stop offset="62%" stopColor={colorFrom} stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={settings.strokeWidth * 1.6} />
            </filter>
          </defs>
          <path
            className="border-beam-path border-beam-halo"
            d={path}
            pathLength={perimeter}
            fill="none"
            stroke={`url(#${trailId})`}
            strokeWidth={settings.strokeWidth * 3}
            strokeDasharray={`${beamSize} ${perimeter}`}
            strokeLinecap="round"
            filter={`url(#${blurId})`}
          />
          <path
            className="border-beam-path border-beam-trail"
            d={path}
            pathLength={perimeter}
            fill="none"
            stroke={`url(#${trailId})`}
            strokeWidth={settings.strokeWidth}
            strokeDasharray={`${beamSize} ${perimeter}`}
            strokeLinecap="round"
          />
          <path
            className="border-beam-path border-beam-core"
            d={path}
            pathLength={perimeter}
            fill="none"
            stroke={`url(#${coreId})`}
            strokeWidth={settings.strokeWidth * 0.7}
            strokeDasharray={`${Math.min(beamSize * 0.2, 26)} ${perimeter}`}
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

export default BorderBeam;
