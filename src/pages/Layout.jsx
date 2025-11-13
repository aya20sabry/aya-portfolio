import React from "react";
import BubblesBackground from "./Home"; // غير المسار حسب مكانه

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* الخلفية المتحركة */}
      <BubblesBackground />
      
      {/* المحتوى */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
