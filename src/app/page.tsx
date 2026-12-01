import Silk from "@/components/animated/Silk";
import WarpText from "@/components/animated/WarpText";
import GlassSurface from "@/components/animated/GlassSurface";
import RegisterForm from "@/components/register/form/RegisterForm";
import { Autocomplete } from "@base-ui/react";

export default function Homepage() {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Silk
          color="#5227FF"
          sheenColor="#ffffff"
          speed={5}
          scale={1}
          rotation={0}
          sheen={0.5}
          depth={0.5}
          glow={0.3}
          noiseIntensity={1.5}
          mouseInteraction
          clickRipple
          intro
          ripple={1}
          wave={1}
          variation={0}
          interactionStrength={1}
          fade={0}
          lightMode={false}
          dpr={1}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[86rem] flex-col px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <header className="flex items-center border-b-2 border-[#cab0ef24] py-2 lg:py-4">
          <svg
            width="31"
            height="31"
            viewBox="0 0 108 108"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="8"
              y="5"
              width="87"
              height="86"
              rx="19"
              fill="#21152E"
              stroke="#B477E5"
              strokeWidth="5"
            />
            <path
              d="M27 27H42L51.5 51L65.5 27H81L51.5 77L27 27Z"
              fill="#DDB5FF"
            />
          </svg>

          <div className="ml-2 bg-gradient-to-r from-[#B477E5] via-[#DDB5FF] to-[#8B5CF6] bg-clip-text font-bold font-serif text-transparent text-[24px]">
            ASTRA
          </div>
        </header>

        <div className="mx-auto grid min-h-0 w-full max-w-[38rem] flex-1 grid-cols-1 content-center gap-8 py-3 sm:py-5 lg:max-w-[76rem] lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-8 xl:gap-20">
          <div className="flex flex-col items-center justify-center">
            <WarpText
              text={
                "Every great story\nbegins with a name.\nLet this be the start\nof yours."
              }
              warpStrength={0.08}
              warpScale={1.7}
              speed={0.55}
              lens="bulge"
              pointerInfluence={0.42}
              pointerStrength={0.38}
              refraction={0.018}
              chromatic={0.35}
              idleDrift={0.2}
              ripple
              clickRipple
              intro
              fontSize="116px"
              fontWeight={800}
              style={{ height: "320px" }}
              color="#7134db"
              fontFamily="inherit"
              letterSpacing="-0.06em"
              lineHeight={0.9}
            />

            <div className="mx-[5%] mt-4 hidden max-w-[32ch] text-[19px] leading-[1.8] font-[500] text-[#cdb9e5] lg:block">
              Create your Astra profile in three steps.
              <br />
              Your progress is saved each time you select Continue.
            </div>
          </div>

          <div className="flex w-full min-w-0 items-center justify-center">
            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={28}
              distortionScale={-180}
              displace={0.5}
              backgroundOpacity={0.1}
              backdrop={null}
              shape={null}
              className="min-h-[470px] w-full max-w-[544px]"
            >
              <RegisterForm />
            </GlassSurface>
          </div>
        </div>
        <div className="relative  border border-[#cab0ef24] bg-gradient-to-r from-[#8f47ca] via-[#c4a2e1] to-[#6e44d2]  mb-2.5 flex w-full flex-none flex-col-reverse items-center justify-between gap-1 rounded-2xl p-5 sm:flex-row sm:gap-4">
          <div className=" gap-2 flex items-center  ">
            <div className="">
              {" "}
              <svg
                width="20"
                height="20"
                viewBox="0 0 108 108"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="8"
                  y="5"
                  width="87"
                  height="86"
                  rx="19"
                  fill="#21152E"
                  stroke="#B477E5"
                  strokeWidth="5"
                />
                <path
                  d="M27 27H42L51.5 51L65.5 27H81L51.5 77L27 27Z"
                  fill="#DDB5FF"
                />
              </svg>
            </div>
            <div className="text-[#3e145d] font-sans font-normal text-[15px] [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">
              © 2026 Astra
            </div>
          </div>

          <div className="text-[#3e145d] font-sans font-normal text-[18px] [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">
            Take the first step toward something only you can build.
          </div>
        </div>
      </div>
    </main>
  );
}
