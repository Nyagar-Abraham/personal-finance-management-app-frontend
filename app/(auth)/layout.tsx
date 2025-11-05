import React from 'react';
import OnBoardingSlider from "@/components/shared/OnBoardingSlider";

const Layout = ({
                    children,
                }: Readonly<{
    children: React.ReactNode;
}>) => {
  return (
    <div className="h-screen overflow-hidden grid max-md:grid-rows-2 md:grid-cols-2">
      <OnBoardingSlider />
      <div className="flex items-center justify-center h-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default Layout;
