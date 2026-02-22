// Screen: Home/Default
// Figma Node: 52:2836
// Description: Home default screen — greeting, notification/settings icons, water progress ring (1000ml), stats card, target card, Add button, motivational text, Today chart, History section with 3 items, NavBar

const imgNotification = "https://www.figma.com/api/mcp/asset/a1b2c3d4-e5f6-7a8b-9c0d-e1f2a3b4c5d6";
const imgSettings = "https://www.figma.com/api/mcp/asset/b2c3d4e5-f6a7-8b9c-0d1e-f2a3b4c5d6e7";
const imgProgressRing = "https://www.figma.com/api/mcp/asset/c3d4e5f6-a7b8-9c0d-1e2f-a3b4c5d6e7f8";
const imgWaterWave = "https://www.figma.com/api/mcp/asset/d4e5f6a7-b8c9-0d1e-2f3a-b4c5d6e7f8a9";
const imgWaterIcon = "https://www.figma.com/api/mcp/asset/e5f6a7b8-c9d0-1e2f-3a4b-c5d6e7f8a9b0";
const imgSoupIcon = "https://www.figma.com/api/mcp/asset/f6a7b8c9-d0e1-2f3a-4b5c-d6e7f8a9b0c1";
const imgDrinkIcon = "https://www.figma.com/api/mcp/asset/a7b8c9d0-e1f2-3a4b-5c6d-e7f8a9b0c1d2";
const imgAddIcon = "https://www.figma.com/api/mcp/asset/b8c9d0e1-f2a3-4b5c-6d7e-f8a9b0c1d2e3";
const imgChartLine = "https://www.figma.com/api/mcp/asset/c9d0e1f2-a3b4-5c6d-7e8f-a9b0c1d2e3f4";
const imgNavHome = "https://www.figma.com/api/mcp/asset/d0e1f2a3-b4c5-6d7e-8f9a-b0c1d2e3f4a5";
const imgNavStat = "https://www.figma.com/api/mcp/asset/e1f2a3b4-c5d6-7e8f-9a0b-c1d2e3f4a5b6";
const imgNavReminder = "https://www.figma.com/api/mcp/asset/f2a3b4c5-d6e7-8f9a-0b1c-d2e3f4a5b6c7";
const imgRedDot = "https://www.figma.com/api/mcp/asset/a3b4c5d6-e7f8-9a0b-1c2d-e3f4a5b6c7d8";
const imgTargetIcon = "https://www.figma.com/api/mcp/asset/b4c5d6e7-f8a9-0b1c-2d3e-f4a5b6c7d8e9";
const imgHistoryWater1 = "https://www.figma.com/api/mcp/asset/c5d6e7f8-a9b0-1c2d-3e4f-a5b6c7d8e9f0";
const imgHistoryWater2 = "https://www.figma.com/api/mcp/asset/d6e7f8a9-b0c1-2d3e-4f5a-b6c7d8e9f0a1";
const imgHistorySoup = "https://www.figma.com/api/mcp/asset/e7f8a9b0-c1d2-3e4f-5a6b-c7d8e9f0a1b2";
const imgViewAll = "https://www.figma.com/api/mcp/asset/f8a9b0c1-d2e3-4f5a-6b7c-d8e9f0a1b2c3";

function NavBar({ className, active = "home" }: { className?: string; active?: "home" | "statistic" | "reminder" }) {
  return (
    <div className={className || "-translate-x-1/2 absolute bg-white bottom-[24px] flex h-[64px] items-center justify-around left-1/2 rounded-[100px] w-[290px]"} data-name="NavBar" data-node-id="52:2900">
      {/* Home tab - active */}
      <div className={`flex gap-[8px] h-[40px] items-center justify-center px-[16px] rounded-[100px] ${active === "home" ? "bg-[#369FFF]" : ""}`}>
        <img alt="" className="size-[24px]" src={imgNavHome} />
        {active === "home" && (
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-white leading-[20px]">Home</span>
        )}
      </div>
      {/* Statistic tab */}
      <div className={`flex gap-[8px] h-[40px] items-center justify-center px-[16px] rounded-[100px] ${active === "statistic" ? "bg-[#369FFF]" : ""}`}>
        <img alt="" className="size-[24px]" src={imgNavStat} />
        {active === "statistic" && (
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-white leading-[20px]">Statistic</span>
        )}
      </div>
      {/* Reminder tab */}
      <div className={`flex gap-[8px] h-[40px] items-center justify-center px-[16px] rounded-[100px] ${active === "reminder" ? "bg-[#369FFF]" : ""}`}>
        <img alt="" className="size-[24px]" src={imgNavReminder} />
        {active === "reminder" && (
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-white leading-[20px]">Reminder</span>
        )}
      </div>
    </div>
  );
}

function HistoryItem({ time, date, amount, progress, type, typeIcon }: {
  time: string; date: string; amount: string; progress: number; type: string; typeIcon: string;
}) {
  const typeColor = type === "Water" ? "#369FFF" : type === "Soup" ? "#FF7A00" : "#199E56";
  return (
    <div className="bg-[#262E33] flex gap-[12px] h-[92px] items-center p-[12px] rounded-[16px] w-full" data-name="History Item">
      {/* Time column */}
      <div className="flex flex-1 flex-col gap-[4px]">
        <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">Time</span>
        <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">{time}</span>
        <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">{date}</span>
      </div>
      {/* Amount column */}
      <div className="flex flex-1 flex-col gap-[4px]">
        <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">You got</span>
        <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">{amount}</span>
        <div className="bg-[#ADE5FC] h-[4px] rounded-full w-[44px]">
          <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: typeColor }} />
        </div>
      </div>
      {/* Type column */}
      <div className="flex flex-1 flex-col gap-[4px] items-center">
        <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">Type</span>
        <img alt="" className="size-[24px]" src={typeIcon} />
        <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">{type}</span>
      </div>
    </div>
  );
}

export default function HomeDefault() {
  return (
    <div className="bg-[#141a1e] relative size-full" data-name="Home/Default" data-node-id="52:2836">
      {/* Home Indicator */}
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-name="Home Indicator">
        <div className="-translate-x-1/2 absolute bg-white bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" />
      </div>

      {/* Status Bar */}
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-name="Status Bar" />

      {/* Header: Greeting + Icons */}
      <div className="absolute flex items-center justify-between left-[28px] right-[28px] top-[60px]" data-name="Header">
        <div className="flex flex-col">
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-[#90A5B4] leading-[20px]">Good Morning</span>
          <span className="font-['Poppins:SemiBold',sans-serif] text-[20px] text-white leading-[32px]">Harry Tran</span>
        </div>
        <div className="flex gap-[12px]">
          {/* Notification button */}
          <div className="bg-[#262E33] flex items-center justify-center relative rounded-[70px] shadow-[0px_4px_45px_0px_rgba(27,169,225,0.08)] size-[40px]">
            <img alt="" className="size-[24px]" src={imgNotification} />
            <div className="absolute bg-[#FF3868] right-[8px] rounded-full size-[10px] top-[8px]" />
          </div>
          {/* Settings button */}
          <div className="bg-[#262E33] flex items-center justify-center rounded-[70px] shadow-[0px_4px_45px_0px_rgba(27,169,225,0.08)] size-[40px]">
            <img alt="" className="size-[24px]" src={imgSettings} />
          </div>
        </div>
      </div>

      {/* Water Progress Ring */}
      <div className="-translate-x-1/2 absolute left-1/2 size-[156px] top-[140px]" data-name="Progress Ring">
        <div className="relative size-full">
          <img alt="" className="absolute block max-w-none size-full" src={imgProgressRing} />
          {/* Center text */}
          <div className="absolute flex flex-col inset-0 items-center justify-center">
            <span className="font-['Poppins:SemiBold',sans-serif] text-[20px] text-white leading-[32px]">1000ml</span>
          </div>
        </div>
      </div>

      {/* Stats Row: Statistic + Target */}
      <div className="absolute flex gap-[12px] left-[28px] right-[28px] top-[320px]" data-name="Stats Row">
        {/* Statistic card */}
        <div className="bg-[#262E33] flex flex-1 flex-col gap-[8px] p-[12px] rounded-[16px]">
          <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">Statistic</span>
          <div className="flex gap-[8px] items-center">
            <img alt="" className="size-[24px]" src={imgWaterIcon} />
            <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">800ml</span>
          </div>
          <div className="flex gap-[8px] items-center">
            <img alt="" className="size-[24px]" src={imgSoupIcon} />
            <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">300ml</span>
          </div>
          <div className="flex gap-[8px] items-center">
            <img alt="" className="size-[24px]" src={imgDrinkIcon} />
            <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">500ml</span>
          </div>
        </div>
        {/* Target card */}
        <div className="bg-[#262E33] flex flex-1 flex-col gap-[8px] p-[12px] rounded-[16px]">
          <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">Target</span>
          <div className="flex flex-col gap-[4px]">
            <img alt="" className="size-[24px]" src={imgTargetIcon} />
            <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-white leading-[20px]">2000ml</span>
            <span className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">Daily target</span>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <div className="-translate-x-1/2 absolute left-1/2 top-[492px] w-[194px]" data-name="Add Button">
        <div className="absolute bg-[#3190E8] blur-[16px] h-[48px] left-0 opacity-30 rounded-[14px] top-[4px] w-full" />
        <button className="bg-[#369FFF] flex h-[48px] items-center justify-center relative rounded-[14px] w-full">
          <img alt="" className="mr-[8px] size-[20px]" src={imgAddIcon} />
          <span className="font-['Poppins:SemiBold',sans-serif] leading-[20px] text-[14px] text-white">Add</span>
        </button>
      </div>

      {/* Motivational text */}
      <p className="-translate-x-1/2 absolute font-['Poppins:Medium',sans-serif] leading-[20px] left-1/2 text-[12px] text-[#90A5B4] text-center top-[556px] w-[260px]" data-name="Motivation">
        You're doing great! Keep drinking water regularly
      </p>

      {/* Today Chart */}
      <div className="absolute bg-[#262E33] left-[28px] p-[16px] right-[28px] rounded-[16px] top-[600px]" data-name="Today Chart">
        <div className="flex items-center justify-between mb-[12px]">
          <span className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-white leading-[24px]">Today chart</span>
          <button className="bg-[#369FFF] font-['Poppins:Medium',sans-serif] h-[24px] px-[10px] py-[4px] rounded-[25px] text-[10px] text-white shadow-[0px_4px_16px_0px_rgba(49,144,232,0.30)]">
            View all
          </button>
        </div>
        {/* Line chart area */}
        <div className="h-[120px] relative w-full">
          <img alt="" className="absolute block max-w-none size-full" src={imgChartLine} />
        </div>
        {/* Time labels */}
        <div className="flex justify-between mt-[8px]">
          {["5:00", "6:00", "7:00", "8:00", "9:00", "10:00"].map((t) => (
            <span key={t} className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#90A5B4] leading-[16px]">{t}</span>
          ))}
        </div>
      </div>

      {/* History Section */}
      <div className="absolute left-[28px] right-[28px] top-[808px]" data-name="History">
        <div className="flex items-center justify-between mb-[12px]">
          <span className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-white leading-[24px]">History</span>
          <button className="bg-[#369FFF] font-['Poppins:Medium',sans-serif] h-[24px] px-[10px] py-[4px] rounded-[25px] text-[10px] text-white shadow-[0px_4px_16px_0px_rgba(49,144,232,0.30)]">
            View all
          </button>
        </div>
        <div className="flex flex-col gap-[12px]">
          <HistoryItem time="9:30 AM" date="Today" amount="200ml" progress={40} type="Water" typeIcon={imgHistoryWater1} />
          <HistoryItem time="8:00 AM" date="Today" amount="300ml" progress={60} type="Soup" typeIcon={imgHistorySoup} />
          <HistoryItem time="7:00 AM" date="Today" amount="150ml" progress={30} type="Water" typeIcon={imgHistoryWater2} />
        </div>
      </div>

      {/* NavBar */}
      <NavBar active="home" />
    </div>
  );
}
