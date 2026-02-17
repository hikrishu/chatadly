import { useEffect, useRef } from "react";

const CursorFollower = ({ size = 8, color = "rgba(204, 153, 0, 0.8)" }) => {
  const cursorRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    const speed = 0.1; // lower = smoother

    const handleMouseMove = (e) => {
      mouseX = e.clientX - size / 2;
      mouseY = e.clientY - size / 2;
    };

    const animate = () => {
      // Smooth follow using lerp
      currentX += (mouseX - currentX) * speed;
      currentY += (mouseY - currentY) * speed;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [size]);

  // Bobble + pulse using CSS animation
  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: size,
        height: size,
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 999,
      }}
    >
      <div
        ref={innerRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          backgroundColor: color,
          animation: "bobble 2s ease-in-out infinite",
        }}
      />
      <style>{`
        @keyframes bobble {
          0% { transform: translateY(0px) scale(1) rotate(0deg); }
          20% { transform: translateY(-5px) scale(1.2) rotate(6deg); }
          40% { transform: translateY(0px) scale(1) rotate(0deg); }
          60% { transform: translateY(5px) scale(0.8) rotate(-6deg); }
          80% { transform: translateY(0px) scale(1) rotate(0deg); }
          100% { transform: translateY(0px) scale(1) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

export default CursorFollower;
