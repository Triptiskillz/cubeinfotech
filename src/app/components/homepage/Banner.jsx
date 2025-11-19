import Image from "next/image";

import PrimaryButton from "../comman/PrimaryButton";
import SecondaryButton from "../comman/SecondaryButton";

export default function Banner({
  bannerBg,
  title,
  subtitle,
  showbutton,
  primaryShowbutton,
  secondaryShowbutton,
}) {
  return (
    <div className=" banner flex w-full h-[700px] md:h-[800px] overflow-hidden border-2">
      <div className="h-[700px] md:h-[800px] w-1/2">
        {/* Background Image  */}
        {/* <Image
          src={bannerBg}
          alt="Banner Background"
          fill
          className="object-cover  h-[400px] md:h-[600px] z-0"
          priority
        /> */}

        {/* Dark Overlay */}
        {/* <div className="absolute inset-0 bg-opacity-50 z-10"></div> */}

        {/* Content */}
        <div
          className="absolute bottom-30 left-6 text-center md:left-16  z-20 text-white flex flex-col 
        gap-4 max-w-xl md:text-left"
        >
          <h1>{title}</h1>

          <p>{subtitle}</p>
          {showbutton && (
            <div className="flex flex-wrap justify-center gap-5 sm:justify-start">
              {primaryShowbutton?.status && (
                <div className="col">
                  <PrimaryButton
                    url={primaryShowbutton.url}
                    title={primaryShowbutton.title}
                  />
                </div>
              )}
              {secondaryShowbutton?.status && (
                <div className="col">
                  <SecondaryButton
                    url={secondaryShowbutton.url}
                    title={secondaryShowbutton.title}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="w-1/2 z-0 ">
        <Image
          src={bannerBg}
          alt="Banner Background"
          // fill
          className="object-cover h-[700px] md:h-[600px] "
          priority
        />
      </div>
    </div>
  );
}
