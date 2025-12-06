import React from 'react';

const Background: React.FC = () => {
  return (
    <>
      {/* Base background color acting as a fallback and dark canvas */}
      <div className="fixed top-0 left-0 w-full h-screen bg-[#0f1116] -z-50"></div>

      {/* 3D Spline Background */}
      <div className="fixed top-0 left-0 w-full h-screen -z-40">
        <iframe 
          src="https://my.spline.design/3dgradient-AcpgG6LxFkpnJSoowRHPfcbO" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          id="aura-spline"
          title="3D Background"
          className="w-full h-full"
          style={{ pointerEvents: 'none' }} // Prevents iframe from hijacking scroll
        ></iframe>
      </div>
      
      {/* Decorative ambient glow to coordinate colors with the 3D design */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-30">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-600/10 blur-[100px] mix-blend-screen opacity-60"></div>
        <div className="absolute top-[20%] -right-40 h-[600px] w-[600px] rounded-full bg-purple-600/10 blur-[120px] mix-blend-screen opacity-60"></div>
        <div className="absolute -bottom-40 left-1/3 h-[600px] w-[600px] rounded-full bg-emerald-600/10 blur-[120px] mix-blend-screen opacity-60"></div>
      </div>
    </>
  );
};

export default Background;