import React from "react";
import BreadCrumb from "../Components/BreadCrumb";
import CardSection from "../Components/Home-Components/CardSection";
import InformationSection from "../Components/Home-Components/InformationSection";
import FeeSection from "../Components/Home-Components/FeeSection";
import QuickLinksSection from "../Components/Home-Components/QuickLinksSection";
import NoticeSection from "../Components/Home-Components/NoticeSection";
import FooterSection from "../Components/Home-Components/FooterSection";

function Home({ darkMode }) {
  return (
    <div className="mt-24 bg-[var(--bg-main)] px-6 md:px-0">
      <BreadCrumb data={"Admin Dashboard"} />
      <div className="max-w-7xl mx-auto mb-3 md:mb-6">
        <div className="bg-[url(/Images/Pattern/pattern.webp)] bg-center bg-cover bg-no-repeat  h-fit px-6 py-6 md:rounded-md text-gray-100">
          <h2 className="text-2xl md:text-3xl mb-1">
            Welcome Back, Mr. Jhon Doe
          </h2>
          <p className="text-lg">Have a Good day at Work.</p>
        </div>
      </div>
      <CardSection />
      <InformationSection darkMode={darkMode} />
      <FeeSection />
      <QuickLinksSection />
      <NoticeSection darkMode={darkMode} />
      <FooterSection />
    </div>
  );
}

export default Home;
