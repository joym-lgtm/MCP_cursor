const imgGroup = "https://www.figma.com/api/mcp/asset/91deaeec-7236-475f-93f5-b982dcad7b31";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/aa4762d7-c0a6-4e51-8be0-2891d221b74f";

export default function Login() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 본문 영역 */}
      <div className="flex flex-col flex-1 w-full max-w-sm mx-auto px-5">

        {/* 로고 */}
        <div className="flex justify-center mt-16 mb-12">
          <div className="relative w-[178px] h-[64px]">
            <div className="absolute inset-[11.29%_0_46.91%_0]">
              <img alt="Roouty" className="absolute block size-full" src={imgGroup} />
            </div>
            <div className="absolute inset-[67.72%_19.52%_11.29%_19.45%]">
              <img alt="Cold Eye" className="absolute block size-full" src={imgGroup1} />
            </div>
          </div>
        </div>

        {/* 입력 폼 */}
        <div className="flex flex-col gap-3">
          <p className="text-[#737783] text-lg font-semibold tracking-[-0.36px]">전화번호</p>

          <div className="flex flex-col gap-4">
            {/* 전화번호 입력 */}
            <input
              type="tel"
              placeholder='"-"없이 번호 입력'
              className="w-full h-[60px] border border-[#9aa0ac] rounded-[10px] px-4 text-xl text-[#9aa0ac] tracking-[-0.4px] outline-none focus:border-[#2BB6E7] transition-colors"
            />

            {/* 인증번호 입력 + 버튼 */}
            <div className="flex gap-3">
              <input
                type="number"
                placeholder="인증 번호 입력"
                className="flex-1 min-w-0 h-[60px] border border-[#9aa0ac] rounded-[10px] px-4 text-xl text-[#9aa0ac] tracking-[-0.4px] outline-none focus:border-[#2BB6E7] transition-colors"
              />
              <button className="h-[60px] px-5 bg-[#9aa0ac] rounded-[8px] text-[#eceef4] text-xl font-semibold tracking-[-0.4px] whitespace-nowrap hover:bg-[#2BB6E7] transition-colors">
                인증요청
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 로그인 버튼 */}
      <div className="w-full max-w-sm mx-auto px-2 pb-4">
        <button className="w-full h-16 bg-[#9aa0ac] rounded-[8px] text-[#eceef4] text-2xl font-semibold tracking-[-0.48px] hover:bg-[#2BB6E7] transition-colors">
          로그인
        </button>
      </div>
    </div>
  );
}
