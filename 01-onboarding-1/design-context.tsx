// Screen: Onboarding/1 (Splash Screen)
// Figma Node: 52:1635
// Description: Splash screen — app logo, tagline, water bottle illustration, pagination dots

const imgDot = "https://www.figma.com/api/mcp/asset/27d05547-34b0-4cbc-bede-711ed5655c38";
const imgA = "https://www.figma.com/api/mcp/asset/9023aa17-7e99-4dbc-a7f7-8bd4a7cf1d06";
const imgVector = "https://www.figma.com/api/mcp/asset/c6ac8766-4e78-4e7c-a6ec-f45c839b507f";
const imgGroup = "https://www.figma.com/api/mcp/asset/0e515f6b-61b0-482b-b3c6-6d53ae8c1d82";
const imgVector1 = "https://www.figma.com/api/mcp/asset/5d2f95c9-175c-4b74-bbab-90f87275b40a";
const imgVector2 = "https://www.figma.com/api/mcp/asset/d44e06a8-541e-43ea-8100-24071ff189e8";
const imgVector3 = "https://www.figma.com/api/mcp/asset/9ecc15a7-fe88-4e7b-b292-c4533d7268b4";
const imgVector4 = "https://www.figma.com/api/mcp/asset/b247a8ba-b43b-496e-b92e-91ece98d6d88";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/57eacaca-3ee2-4587-aa0f-cc8888d26bb2";
const imgGroup2 = "https://www.figma.com/api/mcp/asset/0ae42ace-9ade-4f0e-b165-ea17d20943a6";
const imgGroup3 = "https://www.figma.com/api/mcp/asset/d1caba30-caa0-4840-a403-4aeabaa7352f";
const imgGroup4 = "https://www.figma.com/api/mcp/asset/ad057d6d-51b5-4435-8ba6-c159facfa8c0";
const imgGroup5 = "https://www.figma.com/api/mcp/asset/4b03c36d-8d67-4bbf-95e5-d060013bf23d";
const imgProcess = "https://www.figma.com/api/mcp/asset/fb9322b3-b25b-4caa-8983-4a2a5f579d68";
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/d3c349db-e2f9-451e-b298-40fa4eb5c713";

function Loading({ className }: { className?: string }) {
  return (
    <div className={className || "h-[18px] relative w-[42px]"} data-name="Loading" data-node-id="41:2639">
      <div className="absolute left-0 size-[6px] top-[12px]" data-name="dot" data-node-id="41:2640">
        <img alt="" className="absolute block max-w-none size-full" src={imgDot} />
      </div>
      <div className="absolute left-[12px] size-[6px] top-[8px]" data-name="dot" data-node-id="41:2641">
        <img alt="" className="absolute block max-w-none size-full" src={imgDot} />
      </div>
      <div className="absolute left-[24px] size-[6px] top-0" data-name="dot" data-node-id="41:2642">
        <img alt="" className="absolute block max-w-none size-full" src={imgDot} />
      </div>
      <div className="absolute left-[36px] size-[6px] top-[9px]" data-name="dot" data-node-id="41:2643">
        <img alt="" className="absolute block max-w-none size-full" src={imgDot} />
      </div>
    </div>
  );
}

export default function Onboarding() {
  return (
    <div className="bg-[#141a1e] relative size-full" data-name="Onboarding/1" data-node-id="52:1635">
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-name="Home Indicator" data-node-id="52:1750">
        <div className="-translate-x-1/2 absolute bg-[#141a1e] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-name="Color" data-node-id="I52:1750;1:4440" />
      </div>
      <div className="absolute h-[121.75px] left-[-31px] top-[-16px] w-[104.04px]" data-name="a" data-node-id="52:1636">
        <img alt="" className="absolute block max-w-none size-full" src={imgA} />
      </div>
      <div className="absolute inset-[-8.5%_-6.93%_-8.5%_-26.4%]" data-name="Vector" data-node-id="52:1656">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector} />
      </div>
      <div className="absolute flex inset-[88.3%_86.39%_-3.3%_-14.13%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[121.761px] rotate-180 w-[104.039px]">
          <div className="relative size-full" data-name="Group" data-node-id="52:1657">
            <img alt="" className="absolute block max-w-none size-full" src={imgGroup} />
          </div>
        </div>
      </div>
      <div className="absolute inset-[15.76%_4.64%_79.87%_89.33%]" data-name="Vector" data-node-id="52:1676">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector1} />
      </div>
      <div className="absolute flex inset-[8.37%_26.4%_85.96%_65.6%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[46px] rotate-180 w-[30px]">
          <div className="relative size-full" data-name="Vector" data-node-id="52:1677">
            <img alt="" className="absolute block max-w-none size-full" src={imgVector2} />
          </div>
        </div>
      </div>
      <div className="absolute inset-[11.95%_9.43%_86.99%_88.27%]" data-name="Vector" data-node-id="52:1678">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector3} />
      </div>
      <div className="absolute inset-[16.38%_30.45%_82.04%_66.13%]" data-name="Vector" data-node-id="52:1679">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector4} />
      </div>
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-name="Status Bar" data-node-id="52:1680" />
      <div className="absolute bottom-0 h-[261px] overflow-clip right-0 w-[184px]" data-name="leaf" data-node-id="52:1681">
        <div className="absolute contents inset-[0_-0.56%_0.02%_0]" data-name="Clip path group" data-node-id="52:1682">
          <div className="absolute contents inset-[8.43%_-25.98%_-14.23%_8.32%]" data-name="Group" data-node-id="52:1685">
            <div className="absolute contents inset-[8.43%_-25.98%_-14.23%_8.32%]" data-name="Group" data-node-id="52:1686" />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute left-[calc(50%+1.5px)] size-[124px] top-[304px]" data-name="Logo" data-node-id="52:1746">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[104.923px] top-1/2" data-name="Process" data-node-id="I52:1746;41:2613">
          <img alt="" className="absolute block max-w-none size-full" src={imgProcess} />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[124px] top-1/2" data-node-id="I52:1746;41:2618">
          <img alt="" className="absolute block max-w-none size-full" src={imgEllipse1} />
        </div>
      </div>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[32px] left-[calc(50%-71.5px)] not-italic text-[24px] text-white top-[460px]" data-node-id="52:1747">
        Hydramate
      </p>
      <p className="-translate-x-1/2 absolute font-['Poppins:Medium',sans-serif] leading-[20px] left-[calc(50%+1.5px)] not-italic opacity-70 text-[#141a1e] text-[14px] text-center top-[504px] tracking-[-0.14px] w-[206px] whitespace-pre-wrap" data-node-id="52:1748">
        Stay hydrated and track your daily water intake
      </p>
      <Loading className="absolute h-[18px] left-[167px] top-[592px] w-[42px]" />
    </div>
  );
}
