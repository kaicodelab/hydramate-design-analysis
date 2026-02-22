// Screen: Set Goal (Keyboard)
// Figma Node: 52:3194
// Description: Goal setting with keyboard visible for template search

const imgShape = "https://www.figma.com/api/mcp/asset/b981a3eb-f397-4b13-9811-53a55615d774";
const imgShape1 = "https://www.figma.com/api/mcp/asset/37d0c4b1-5d7f-46b3-9624-c5b254bed916";
const imgGroup = "https://www.figma.com/api/mcp/asset/b556b393-d828-464f-b087-de1829fab707";
const imgLeftCircle1 = "https://www.figma.com/api/mcp/asset/dde4be7c-bdad-4c4a-8f09-ea76656e17e2";
const imgHiconBoldLeftCircle2 = "https://www.figma.com/api/mcp/asset/4842446d-2ddb-465a-bdea-a2f3b6428763";
const imgLine7 = "https://www.figma.com/api/mcp/asset/4324b474-ec0d-4266-9b9f-ad10a1803357";
const imgSearch1 = "https://www.figma.com/api/mcp/asset/05747e0e-db4c-448e-ada3-6249c999c042";
const imgArrowDown = "https://www.figma.com/api/mcp/asset/76238f7c-1f1d-48aa-8c50-ecb45e6bb354";
const imgDictation = "https://www.figma.com/api/mcp/asset/dcc8bad3-ca24-471f-a884-ca2e5480b177";
const imgEmoji = "https://www.figma.com/api/mcp/asset/91a74c4d-09cc-40be-97c4-df6904937bb5";
const imgReturn = "https://www.figma.com/api/mcp/asset/27d24e27-468f-4b79-9a8f-c85357e63ea5";
const imgSpace = "https://www.figma.com/api/mcp/asset/7626988d-d9df-4e3d-ac6c-bba572308c57";
const img123 = "https://www.figma.com/api/mcp/asset/c6c2dc2a-6e3c-49d5-bbaa-b9b19b66bdfa";
const imgKeyLight = "https://www.figma.com/api/mcp/asset/6f6f2c60-8eb2-4910-b34b-7d82375d83c4";
const imgDeleteButton = "https://www.figma.com/api/mcp/asset/f0cb1253-dbf3-4804-8d4d-36a2aafd99ba";
const imgShift = "https://www.figma.com/api/mcp/asset/3b6b5ee5-15b5-46b2-9f08-fb36a8b7128d";

function HomeIndicator({ className }: { className?: string }) {
  return (
    <div className={className || "absolute bottom-0 h-[34px] left-0 w-[375px]"} data-name="Home Indicator" data-node-id="52:3300">
      <div className="-translate-x-1/2 absolute bg-[#141a1e] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-name="Color" />
    </div>
  );
}

export default function SetGoalKeyboard() {
  return (
    <div className="bg-[#369FFF] relative size-full" data-name="Set Goal / Keyboard" data-node-id="52:3194">
      {/* Status Bar */}
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-name="Status Bar" data-node-id="52:3195" />

      {/* Home Indicator */}
      <HomeIndicator />

      {/* Decorative shapes */}
      <div className="absolute h-[200px] left-0 opacity-20 top-0 w-[375px]" data-name="Shape" data-node-id="52:3196">
        <img alt="" className="absolute block max-w-none size-full" src={imgShape} />
      </div>
      <div className="absolute bottom-[400px] h-[180px] opacity-20 right-0 w-[375px]" data-name="Shape" data-node-id="52:3197">
        <img alt="" className="absolute block max-w-none size-full" src={imgShape1} />
      </div>

      {/* Decorative group */}
      <div className="absolute h-[120px] left-[20px] top-[80px] w-[120px]" data-name="Group" data-node-id="52:3198">
        <img alt="" className="absolute block max-w-none size-full" src={imgGroup} />
      </div>

      {/* Header */}
      <div className="absolute flex h-[44px] items-center left-0 px-[20px] top-[56px] w-[375px]" data-name="Header" data-node-id="52:3200">
        {/* Back button */}
        <div className="h-[24px] w-[24px]" data-name="Left Circle 1" data-node-id="52:3201">
          <img alt="" className="absolute block max-w-none size-full" src={imgLeftCircle1} />
        </div>
        {/* Title */}
        <p className="flex-1 font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic text-[20px] text-center text-white" data-node-id="52:3203">
          Setting Goal
        </p>
        {/* Menu button */}
        <div className="h-[24px] w-[24px]" data-name="Hicon / Bold / Left Circle 2" data-node-id="52:3202">
          <img alt="" className="absolute block max-w-none size-full" src={imgHiconBoldLeftCircle2} />
        </div>
      </div>

      {/* Large number input area */}
      <div className="-translate-x-1/2 absolute flex flex-col gap-[8px] items-center left-1/2 top-[140px]" data-name="Input Area" data-node-id="52:3210">
        {/* Number display with cursor */}
        <div className="flex items-center gap-[2px]" data-name="Number Input" data-node-id="52:3211">
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[72px] not-italic text-[64px] text-white" data-node-id="52:3212">
            200
          </p>
          {/* Cursor line */}
          <div className="h-[48px] w-[2px]" data-name="Line 7" data-node-id="52:3213">
            <img alt="" className="absolute block max-w-none h-full" src={imgLine7} />
          </div>
        </div>

        {/* Unit dropdown */}
        <div className="flex gap-[4px] items-center" data-name="Unit Dropdown" data-node-id="52:3215">
          <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic text-[14px] text-white/70" data-node-id="52:3216">
            Unit: ml
          </p>
          <div className="h-[16px] w-[16px]" data-name="Arrow Down" data-node-id="52:3217">
            <img alt="" className="absolute block max-w-none size-full" src={imgArrowDown} />
          </div>
        </div>
      </div>

      {/* Bottom Sheet - Template Goal (shorter due to keyboard) */}
      <div className="absolute bg-[#141A1E] bottom-[260px] left-0 rounded-t-[24px] w-[375px]" data-name="Template Goal Sheet" data-node-id="52:3220">
        {/* Sheet handle */}
        <div className="-translate-x-1/2 absolute bg-[#465763] h-[4px] left-1/2 rounded-full top-[8px] w-[40px]" data-name="Handle" data-node-id="52:3221" />

        {/* Sheet header */}
        <div className="flex items-center justify-between px-[24px] pt-[24px]" data-name="Sheet Header" data-node-id="52:3222">
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic text-[20px] text-white" data-node-id="52:3223">
            Template Goal
          </p>
        </div>

        {/* Search bar (active/focused) */}
        <div className="flex gap-[8px] items-center mx-[24px] mt-[16px] mb-[16px] px-[16px] py-[12px] rounded-[12px] bg-[#262E33] border border-[#369FFF]" data-name="Search Bar Active" data-node-id="52:3224">
          <div className="h-[20px] w-[20px]" data-name="Search 1" data-node-id="52:3225">
            <img alt="" className="block max-w-none size-full" src={imgSearch1} />
          </div>
          <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic text-[14px] text-[#90A5B4]" data-node-id="52:3226">
            Search template
          </p>
        </div>
      </div>

      {/* iOS Keyboard */}
      <div className="absolute bg-[#D1D5DB] bottom-0 left-0 w-[375px]" data-name="Keyboard" data-node-id="52:3230">
        {/* Keyboard background */}
        <div className="relative w-[375px]" data-name="Keys" data-node-id="52:3231">
          <img alt="" className="absolute block max-w-none w-full" src={imgKeyLight} />

          {/* Row 1: Q - P */}
          <div className="flex gap-[6px] justify-center px-[3px] pt-[8px]" data-name="Row 1" data-node-id="52:3232">
            {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((key) => (
              <div key={key} className="bg-white flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[32px]" data-name={`Key-${key}`}>
                <p className="font-['SF_Pro',sans-serif] text-[22.5px] text-[#141A1E]">{key}</p>
              </div>
            ))}
          </div>

          {/* Row 2: A - L */}
          <div className="flex gap-[6px] justify-center px-[20px] pt-[12px]" data-name="Row 2" data-node-id="52:3240">
            {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((key) => (
              <div key={key} className="bg-white flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[32px]" data-name={`Key-${key}`}>
                <p className="font-['SF_Pro',sans-serif] text-[22.5px] text-[#141A1E]">{key}</p>
              </div>
            ))}
          </div>

          {/* Row 3: Shift + Z - M + Delete */}
          <div className="flex gap-[6px] items-center justify-center px-[3px] pt-[12px]" data-name="Row 3" data-node-id="52:3250">
            {/* Shift key */}
            <div className="bg-white flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[42px]" data-name="Shift">
              <img alt="Shift" className="h-[16px] w-[16px]" src={imgShift} />
            </div>
            {["Z", "X", "C", "V", "B", "N", "M"].map((key) => (
              <div key={key} className="bg-white flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[32px]" data-name={`Key-${key}`}>
                <p className="font-['SF_Pro',sans-serif] text-[22.5px] text-[#141A1E]">{key}</p>
              </div>
            ))}
            {/* Delete key */}
            <div className="bg-[#ADB5BD] flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[42px]" data-name="Delete">
              <img alt="Delete" className="h-[17px] w-[22px]" src={imgDeleteButton} />
            </div>
          </div>

          {/* Row 4: 123 + Emoji + Space + Go */}
          <div className="flex gap-[6px] items-center justify-center px-[3px] py-[12px]" data-name="Row 4" data-node-id="52:3260">
            {/* 123 key */}
            <div className="bg-[#ADB5BD] flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[42px]" data-name="123">
              <img alt="123" className="h-[16px] w-[24px]" src={img123} />
            </div>
            {/* Emoji key */}
            <div className="flex h-[42px] items-center justify-center w-[36px]" data-name="Emoji">
              <img alt="Emoji" className="h-[26px] w-[26px]" src={imgEmoji} />
            </div>
            {/* Space bar */}
            <div className="bg-white flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[158px]" data-name="Space">
              <img alt="space" className="h-[16px] w-[52px]" src={imgSpace} />
            </div>
            {/* Go/Return key */}
            <div className="bg-[#ADB5BD] flex h-[42px] items-center justify-center rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.3)] w-[84px]" data-name="Go">
              <img alt="Go" className="h-[16px] w-[24px]" src={imgReturn} />
            </div>
          </div>

          {/* Bottom bar: Dictation */}
          <div className="flex items-center justify-center pb-[4px]" data-name="Bottom Bar" data-node-id="52:3270">
            <div className="h-[26px] w-[18px]" data-name="Dictation">
              <img alt="Dictation" className="block max-w-none size-full" src={imgDictation} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
