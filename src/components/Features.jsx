import React, { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle, transition: "transform 0.1s ease-out" }}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({ src, title, description, isComingSoon }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="special-font font-zentry text-3xl font-black uppercase tracking-wider">{title}</h1>
          {description && (
            <p className="mt-3 max-w-xs text-xs font-circular-web text-blue-50/70">{description}</p>
          )}
        </div>
        {isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 rounded-full bg-black px-5 py-2 text-xs uppercase text-white/50"
          >
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(255,255,255,0.15), transparent 80%)`,
              }}
            />
            <TiLocationArrow className="relative z-20 text-white" />
            <span className="relative z-20 font-general">coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32 text-blue-50">
          <p className="font-circular-web text-lg text-blue-50">
            Into the Metagame Layer
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50/50 mt-4">
            Explore a new universe of gamified products, social modules, and
            economy engines where player interactions shape the world.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
          <BentoCard
            src="/videos/feature-1.mp4"
            title={<>radia<b>n</b>t</>}
            description="A cross-platform metagame app, turning your activities into a rewarding adventure."
            isComingSoon
          />
        </BentoTilt>

        <div className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
          <BentoTilt className="border-hsla row-span-1 col-span-2 overflow-hidden rounded-md md:col-span-1 md:row-span-2">
            <BentoCard
              src="/videos/feature-2.mp4"
              title={<>zig<b>m</b>a</>}
              description="An anime and gaming-inspired NFT collection - the IP expansion model."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="border-hsla row-span-1 col-span-1 overflow-hidden rounded-md md:row-span-1">
            <BentoCard
              src="/videos/feature-3.mp4"
              title={<>ne<b>x</b>us</>}
              description="A player-owned social hub for Web3 gaming communities."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="border-hsla row-span-1 col-span-1 overflow-hidden rounded-md md:row-span-1">
            <BentoCard
              src="/videos/feature-4.mp4"
              title={<>az<b>u</b>l</>}
              description="A cross-world gaming protocol for interoperable assets."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="border-hsla col-span-1 overflow-hidden rounded-md">
            <div className="flex size-full flex-col justify-between bg-violet-300 p-5 text-black">
              <h1 className="special-font font-zentry text-3xl font-black uppercase max-w-64">
                M<b>o</b>re co<b>m</b>ing s<b>o</b>on.
              </h1>
              <TiLocationArrow className="m-5 self-end text-3xl" />
            </div>
          </BentoTilt>

          <BentoTilt className="border-hsla col-span-1 overflow-hidden rounded-md">
            <video
              src="/videos/feature-5.mp4"
              loop
              muted
              autoPlay
              className="size-full object-cover object-center"
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
