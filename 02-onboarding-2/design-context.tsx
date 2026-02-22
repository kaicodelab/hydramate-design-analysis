// Screen: Onboarding/2 (Get Started)
// Figma Node: 52:1751
// Description: Onboarding screen 2 — character illustration, "Hydramate" title in blue, tagline, "Get Started!!" button, pagination dots

const imgEllipse64 = "https://www.figma.com/api/mcp/asset/a7f4a668-6374-46ed-94e7-4860e79fd167";
const imgEllipse65 = "https://www.figma.com/api/mcp/asset/62e29915-0582-4b6a-8d89-caf0a6c98d9a";
const imgEllipse66 = "https://www.figma.com/api/mcp/asset/3a45b9e1-7c82-4d15-a3f0-1e8d0b5c6a72";
const imgEllipse67 = "https://www.figma.com/api/mcp/asset/b1c2d3e4-5f6a-7b8c-9d0e-1f2a3b4c5d6e";
const imgVector5 = "https://www.figma.com/api/mcp/asset/c2d3e4f5-6a7b-8c9d-0e1f-2a3b4c5d6e7f";
const imgVector6 = "https://www.figma.com/api/mcp/asset/d3e4f5a6-7b8c-9d0e-1f2a-3b4c5d6e7f8a";
const imgVector7 = "https://www.figma.com/api/mcp/asset/e4f5a6b7-8c9d-0e1f-2a3b-4c5d6e7f8a9b";
const imgVector8 = "https://www.figma.com/api/mcp/asset/f5a6b7c8-9d0e-1f2a-3b4c-5d6e7f8a9b0c";
const imgVector9 = "https://www.figma.com/api/mcp/asset/a6b7c8d9-0e1f-2a3b-4c5d-6e7f8a9b0c1d";
const imgVector10 = "https://www.figma.com/api/mcp/asset/b7c8d9e0-1f2a-3b4c-5d6e-7f8a9b0c1d2e";
const imgVector11 = "https://www.figma.com/api/mcp/asset/c8d9e0f1-2a3b-4c5d-6e7f-8a9b0c1d2e3f";
const imgVector12 = "https://www.figma.com/api/mcp/asset/d9e0f1a2-3b4c-5d6e-7f8a-9b0c1d2e3f4a";
const imgVector13 = "https://www.figma.com/api/mcp/asset/e0f1a2b3-4c5d-6e7f-8a9b-0c1d2e3f4a5b";
const imgVector14 = "https://www.figma.com/api/mcp/asset/f1a2b3c4-5d6e-7f8a-9b0c-1d2e3f4a5b6c";
const imgVector15 = "https://www.figma.com/api/mcp/asset/a2b3c4d5-6e7f-8a9b-0c1d-2e3f4a5b6c7d";
const imgGroup6 = "https://www.figma.com/api/mcp/asset/b3c4d5e6-7f8a-9b0c-1d2e-3f4a5b6c7d8e";
const imgGroup7 = "https://www.figma.com/api/mcp/asset/c4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f";
const imgGroup8 = "https://www.figma.com/api/mcp/asset/d5e6f7a8-9b0c-1d2e-3f4a-5b6c7d8e9f0a";
const imgGroup9 = "https://www.figma.com/api/mcp/asset/e6f7a8b9-0c1d-2e3f-4a5b-6c7d8e9f0a1b";
const imgGroup10 = "https://www.figma.com/api/mcp/asset/f7a8b9c0-1d2e-3f4a-5b6c-7d8e9f0a1b2c";
const imgGroup11 = "https://www.figma.com/api/mcp/asset/a8b9c0d1-2e3f-4a5b-6c7d-8e9f0a1b2c3d";
const imgGroup12 = "https://www.figma.com/api/mcp/asset/b9c0d1e2-3f4a-5b6c-7d8e-9f0a1b2c3d4e";
const imgGroup13 = "https://www.figma.com/api/mcp/asset/c0d1e2f3-4a5b-6c7d-8e9f-0a1b2c3d4e5f";
const imgGroup14 = "https://www.figma.com/api/mcp/asset/d1e2f3a4-5b6c-7d8e-9f0a-1b2c3d4e5f6a";
const imgGroup15 = "https://www.figma.com/api/mcp/asset/e2f3a4b5-6c7d-8e9f-0a1b-2c3d4e5f6a7b";
const imgGroup16 = "https://www.figma.com/api/mcp/asset/f3a4b5c6-7d8e-9f0a-1b2c-3d4e5f6a7b8c";
const imgCharacter = "https://www.figma.com/api/mcp/asset/a4b5c6d7-8e9f-0a1b-2c3d-4e5f6a7b8c9d";
const imgLeaf1 = "https://www.figma.com/api/mcp/asset/b5c6d7e8-9f0a-1b2c-3d4e-5f6a7b8c9d0e";
const imgLeaf2 = "https://www.figma.com/api/mcp/asset/c6d7e8f9-0a1b-2c3d-4e5f-6a7b8c9d0e1f";
const imgWaterDrop1 = "https://www.figma.com/api/mcp/asset/d7e8f9a0-1b2c-3d4e-5f6a-7b8c9d0e1f2a";
const imgWaterDrop2 = "https://www.figma.com/api/mcp/asset/e8f9a0b1-2c3d-4e5f-6a7b-8c9d0e1f2a3b";
const imgWaterDrop3 = "https://www.figma.com/api/mcp/asset/f9a0b1c2-3d4e-5f6a-7b8c-9d0e1f2a3b4c";
const imgShadow = "https://www.figma.com/api/mcp/asset/a0b1c2d3-4e5f-6a7b-8c9d-0e1f2a3b4c5d";
const imgBottle = "https://www.figma.com/api/mcp/asset/b1c2d3e4-5f6a-7b8c-9d0e-1f2a3b4c5d6f";
const imgProcess = "https://www.figma.com/api/mcp/asset/fb9322b3-b25b-4caa-8983-4a2a5f579d68";
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/d3c349db-e2f9-451e-b298-40fa4eb5c713";
const imgDot = "https://www.figma.com/api/mcp/asset/27d05547-34b0-4cbc-bede-711ed5655c38";

function Pagination({ className }: { className?: string }) {
  return (
    <div className={className || "flex gap-[8px] items-center"} data-name="Pagination" data-node-id="52:1752">
      <div className="bg-[#369FFF] h-[6px] rounded-full w-[20px]" data-name="dot-active" />
      <div className="bg-[#465763] h-[6px] rounded-full w-[6px]" data-name="dot" />
      <div className="bg-[#465763] h-[6px] rounded-full w-[6px]" data-name="dot" />
    </div>
  );
}

export default function Onboarding2() {
  return (
    <div className="bg-[#141a1e] relative size-full" data-name="Onboarding/2" data-node-id="52:1751">
      {/* Home Indicator */}
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-name="Home Indicator" data-node-id="52:1920">
        <div className="-translate-x-1/2 absolute bg-white bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-name="Color" />
      </div>

      {/* Status Bar */}
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-name="Status Bar" data-node-id="52:1850" />

      {/* Background decorations - leaves */}
      <div className="absolute h-[121.75px] left-[-31px] top-[-16px] w-[104.04px]" data-name="leaf-top-left">
        <img alt="" className="absolute block max-w-none size-full" src={imgLeaf1} />
      </div>
      <div className="absolute bottom-0 h-[261px] right-0 w-[184px]" data-name="leaf-bottom-right">
        <img alt="" className="absolute block max-w-none size-full" src={imgLeaf2} />
      </div>

      {/* Water drops decoration */}
      <div className="absolute h-[35.56px] left-[335px] top-[128px] w-[22.63px]" data-name="Vector">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector5} />
      </div>
      <div className="absolute h-[46px] left-[100px] top-[68px] w-[30px]" data-name="Vector">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector6} />
      </div>
      <div className="absolute h-[8.59px] left-[35.3px] top-[97.18px] w-[8.61px]" data-name="Vector">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector7} />
      </div>
      <div className="absolute h-[12.85px] left-[114.2px] top-[133.07px] w-[12.82px]" data-name="Vector">
        <img alt="" className="absolute block max-w-none size-full" src={imgVector8} />
      </div>

      {/* Character illustration area */}
      <div className="-translate-x-1/2 absolute h-[320px] left-1/2 top-[120px] w-[280px]" data-name="Character" data-node-id="52:1800">
        {/* Character with water bottle illustration */}
        <div className="relative size-full">
          <img alt="" className="absolute block max-w-none size-full" src={imgCharacter} />
        </div>
        {/* Shadow under character */}
        <div className="absolute bottom-[10px] h-[20px] left-1/2 -translate-x-1/2 w-[120px]">
          <img alt="" className="absolute block max-w-none size-full" src={imgShadow} />
        </div>
      </div>

      {/* Ellipse decorations */}
      <div className="absolute h-[80px] left-[20px] top-[200px] w-[80px]">
        <img alt="" className="absolute block max-w-none size-full" src={imgEllipse64} />
      </div>
      <div className="absolute h-[60px] right-[30px] top-[160px] w-[60px]">
        <img alt="" className="absolute block max-w-none size-full" src={imgEllipse65} />
      </div>

      {/* Title */}
      <p className="-translate-x-1/2 absolute font-['Poppins:SemiBold',sans-serif] leading-[32px] left-1/2 not-italic text-[24px] text-[#369FFF] top-[480px]" data-node-id="52:1880">
        Hydramate
      </p>

      {/* Tagline */}
      <p className="-translate-x-1/2 absolute font-['Poppins:Medium',sans-serif] leading-[20px] left-1/2 not-italic opacity-70 text-[14px] text-center text-white top-[520px] tracking-[-0.14px] w-[260px]" data-node-id="52:1881">
        Stay hydrated and track your daily water intake effortlessly
      </p>

      {/* Pagination dots */}
      <Pagination className="absolute flex gap-[8px] items-center left-1/2 -translate-x-1/2 top-[572px]" />

      {/* Get Started Button */}
      <div className="-translate-x-1/2 absolute left-1/2 top-[620px] w-[194px]" data-name="Button" data-node-id="52:1900">
        {/* Button glow shadow */}
        <div className="absolute bg-[#3190E8] blur-[16px] h-[48px] left-0 opacity-30 rounded-[14px] top-[4px] w-full" />
        <button className="bg-[#369FFF] flex h-[48px] items-center justify-center relative rounded-[14px] w-full" data-name="Add" data-node-id="52:1901">
          <span className="font-['Poppins:SemiBold',sans-serif] leading-[20px] not-italic text-[14px] text-white">
            Get Started!!
          </span>
        </button>
      </div>
    </div>
  );
}
