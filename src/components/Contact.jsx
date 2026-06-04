import React from "react";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} alt="contact" className="object-cover size-full" />
  </div>
);

const Contact = () => {
  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        {/* Left Side Images */}
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-1.webp"
            clipClass="contact-clip-path-1"
          />
          <ImageClipBox
            src="/img/contact-2.webp"
            clipClass="contact-clip-path-2 lg:translate-y-40"
          />
        </div>

        {/* Right Side/Middle Images */}
        <div className="absolute -right-10 top-0 hidden h-full w-96 overflow-hidden sm:block lg:right-20">
          <ImageClipBox
            src="/img/swordman.webp"
            clipClass="sword-man-clip-path w-full h-[500px]"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <p className="font-general text-xs uppercase text-blue-100">Join Zentry</p>
          <AnimatedTitle
            title="let's b<b>u</b>ild the <br /> new er<b>a</b> of <br /> g<b>a</b>ming t<b>o</b>gether."
            containerClass="mt-5 text-center text-blue-50 font-zentry font-black"
          />

          <Button
            id="contact-btn"
            title="contact us"
            containerClass="mt-10 bg-white text-black"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
