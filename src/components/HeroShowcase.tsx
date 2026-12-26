import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import orchardDevice from "@/assets/showcase/orchard-device.webp";
import orchardShadow from "@/assets/showcase/orchard-shadow.webp";
import pathwayDevice from "@/assets/showcase/pathway-device.webp";
import pathwayShadow from "@/assets/showcase/pathway-shadow.webp";
import utlamDevice from "@/assets/showcase/utlam-device.webp";
import utlamShadow from "@/assets/showcase/utlam-shadow.webp";
import { cn } from "@/lib/utils";

// [left, top, width] of an image, in % of the 1600 × 1330 showcase.
type Box = [number, number, number];

type Device = {
  slug: string;
  title: string;
  device: string;
  shadow: string;
  deviceBox: Box;
  shadowBox: Box;
  // The device's own outline, for the link: centre x, centre y, width and
  // height in % of the showcase, and its tilt in degrees.
  hit: [number, number, number, number, number];
  // Corner radius as % of the outline's width / height.
  radius: string;
};

const PHONE_RADIUS = "14% / 6.8%";

// Listed back to front: later devices sit on top of earlier ones.
const devices: Device[] = [
  {
    slug: "pathway-asset-management-web-app",
    title: "Pathway Asset Management",
    device: pathwayDevice,
    shadow: pathwayShadow,
    deviceBox: [4.969, 9.078, 41.595],
    shadowBox: [-0.491, 5.019, 52.515],
    hit: [25.767, 50.408, 31.902, 79.266, -11],
    radius: PHONE_RADIUS,
  },
  {
    slug: "orchard",
    title: "Orchard",
    device: orchardDevice,
    shadow: orchardShadow,
    deviceBox: [53.374, 9.078, 41.718],
    shadowBox: [47.975, 5.019, 52.515],
    hit: [74.233, 50.408, 31.902, 79.266, 11],
    radius: PHONE_RADIUS,
  },
  {
    slug: "utlam-mobile",
    title: "UTLAM Mobile",
    device: utlamDevice,
    shadow: utlamShadow,
    deviceBox: [34.049, 4.133, 31.902],
    shadowBox: [28.405, -0.369, 43.19],
    hit: [50, 43.766, 31.902, 79.266, 0],
    radius: PHONE_RADIUS,
  },
];

const boxStyle = ([left, top, width]: Box) => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

type HeroShowcaseProps = {
  className?: string;
};

// Mockups of three mobile projects. Each device links to its project and lifts on
// hover or keyboard focus, like the images on the project cards.
const HeroShowcase = ({ className }: HeroShowcaseProps) => {
  const [active, setActive] = useState<string | null>(null);
  // Show the devices together once every image has loaded, so the soft
  // shadows never appear on their own as grey shapes on a slow connection.
  const [settled, setSettled] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const total = devices.length * 2;
  const ready = settled >= total;
  const onSettle = () => setSettled((count) => count + 1);

  useEffect(() => {
    // Images that were already cached may finish before React listens.
    const images = ref.current?.querySelectorAll("img") ?? [];
    if ([...images].every((image) => image.complete)) setSettled(total);
  }, [total]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[1600/1330] w-full transition-opacity duration-300 ease-out motion-reduce:transition-none",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {devices.map((item) => {
        const isActive = active === item.slug;
        return (
          <div key={item.slug} className="pointer-events-none absolute inset-0">
            <img
              src={item.shadow}
              alt=""
              decoding="async"
              onLoad={onSettle}
              onError={onSettle}
              style={boxStyle(item.shadowBox)}
              className={cn(
                "absolute h-auto max-w-none origin-center transition-[transform,opacity] duration-250 ease-out motion-reduce:transition-none",
                isActive && "scale-[1.04] opacity-70 motion-reduce:scale-100 motion-reduce:opacity-100",
              )}
            />
            <img
              src={item.device}
              alt=""
              decoding="async"
              onLoad={onSettle}
              onError={onSettle}
              style={boxStyle(item.deviceBox)}
              className={cn(
                "absolute h-auto max-w-none transition-transform duration-250 ease-out motion-reduce:transition-none",
                isActive && "-translate-y-2 motion-reduce:translate-y-0",
              )}
            />
          </div>
        );
      })}

      {devices.map((item) => {
        const [x, y, width, height, tilt] = item.hit;
        return (
          <Link
            key={item.slug}
            to={`/projects/${item.slug}`}
            aria-label={`View ${item.title}`}
            title={item.title}
            onMouseEnter={() => setActive(item.slug)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(item.slug)}
            onBlur={() => setActive(null)}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${width}%`,
              height: `${height}%`,
              borderRadius: item.radius,
              transform: `translate(-50%, -50%) rotate(${tilt}deg)`,
            }}
            className="absolute focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-night"
          />
        );
      })}
    </div>
  );
};

export default HeroShowcase;
