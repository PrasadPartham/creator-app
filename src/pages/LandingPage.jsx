import Header from "../components/Header";

function LandingPage({ onOpenAuth, onPreviewDashboard }) {
  return (
    <div className="min-h-screen w-full bg-white text-[#171717]">
      <Header onOpenAuth={onOpenAuth} />

      <main
        id="home"
        className="w-full max-w-[1440px] mx-auto px-8 pt-[65px] pb-[100px] max-md:px-5 max-md:pt-[85px] max-sm:px-4 max-sm:pt-[70px]"
      >

        {/* Hero Content */}
        <div className="max-w-[650px] mx-auto text-center">

          <p className="text-[#999999] text-[11px] font-medium tracking-[1px] mb-[18px]">
            Full stack developer
          </p>

          <h1 className="text-[44px] max-md:text-[36px] max-sm:text-[31px] font-bold leading-[1.12] tracking-[-1.3px] text-[#252525] mb-[18px]">
            Hi, Tejaswini Uppu
            <br />
            Here
          </h1>

          <p className="max-w-[460px] mx-auto text-[#777777] text-[14px] max-sm:text-[13px] leading-[1.55]">
            I've created this website for the assignment purpose,
            please check all the functions and features of this website
            thank you !
            <br />
            <br />use these dummy credentials incase of speed login to dashboard
            <br />"anyaa@example.com"
            <br />"Creator@123"
          </p>

          {/* Buttons */}
          <div className="flex justify-center items-center gap-[10px] mt-[18px]">

            <button className="min-w-[115px] px-[18px] py-[11px] bg-[#171717] text-white text-[12px] rounded border border-[#171717] hover:bg-[#444444] transition-all">
              Get Started
            </button>

            <button onClick={onOpenAuth} className="min-w-[115px] px-[18px] py-[11px] bg-white text-[#333333] text-[12px] rounded border border-[#d5d5d5] hover:bg-gray-100 transition-all">
              Learn More
            </button>

            {/* the dashboard preview button */}
            {/* <button
              onClick={onPreviewDashboard}
              className="rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-gray-800 transition hover:bg-gray-100"
            >
              Preview Dashboard →
            </button> */}

          </div>
        </div>

        {/* Image Placeholder */}
        <div className="w-full max-w-[1000px] aspect-[2.18/1] mx-auto mt-4 bg-[#d9d9d9] flex justify-center items-center max-md:aspect-[1.5/1]">

          <img
            src="/landing-hero.png"
            alt="Woman developer working in a noir-inspired workspace"
            className="w-full h-full object-cover rounded-2xl"
          />

        </div>

      </main>
    </div>
  );
}

export default LandingPage;
