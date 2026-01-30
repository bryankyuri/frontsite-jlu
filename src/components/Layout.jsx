import { Outlet, useLocation } from "react-router-dom";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";
import { PageTransition } from "./PageTransition";

const Layout = () => {
  const { deviceType } = useContext(AppContext);
  const location = useLocation();
  console.log(deviceType)

  // Define which URLs should have scroll-based header behavior
  const urlsWithScrollLogic = ['/', '/company'];
  const enableScrollLogic = urlsWithScrollLogic.includes(location.pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation 
        deviceType={deviceType} 
        mobileOpacity={10} 
        enableScrollLogic={enableScrollLogic}
      />
      <main className="flex-1 lg:mt-[50px]">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer deviceType={deviceType} />
    </div>
  );
};

export default Layout;
