import React, { useCallback, useEffect, useRef } from "react";

function Starfield() {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  const numStars = 200;
  const stars = useRef([]);

  const initStars = useCallback((canvas) => {
    stars.current.length = 0; // Clear existing stars
    for (let i = 0; i < numStars; i++) {
      stars.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5, // Small stars
        speed: Math.random() * 0.5 + 0.1,
        color: `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`,
      });
    }
  }, []); // Empty dependency array as stars.current is a ref

  // Draw stars
  const drawStars = useCallback((ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    stars.current.forEach((star) => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.fill();
    });
  }, []); // Empty dependency array as stars.current is a ref

  // Update star positions
  const updateStars = useCallback((canvas) => {
    stars.current.forEach((star) => {
      star.x += star.speed * 0.1; // Subtle horizontal movement
      star.y += star.speed * 0.05; // Subtle vertical movement

      // Add subtle parallax based on mouse position
      const dx = star.x - mouse.current.x;
      const dy = star.y - mouse.current.y; // Corrected from star.y - star.y
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        // Only affect stars close to the mouse
        const angle = Math.atan2(dy, dx);
        star.x += Math.cos(angle) * (200 - dist) * 0.0005;
        star.y += Math.sin(angle) * (200 - dist) * 0.0005;
      }

      // Reset star if it goes off screen
      if (star.x - star.radius > canvas.width) {
        star.x = -star.radius;
        star.y = Math.random() * canvas.height;
      }
      if (star.y - star.radius > canvas.height) {
        star.y = -star.radius;
        star.x = Math.random() * canvas.width;
      }
    });
  }, []); // Empty dependency array as stars.current is a ref

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; // Ensure canvas exists

    const ctx = canvas.getContext("2d");

    updateStars(canvas);
    drawStars(ctx);

    animationFrameId.current = requestAnimationFrame(animate);
  }, [updateStars, drawStars]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set canvas dimensions to fill parent
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(canvas, ctx); // Re-initialize stars on resize
    };

    resizeCanvas(); // Initial resize
    window.addEventListener("resize", resizeCanvas);

    // Mouse move handler
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Start animation
    animationFrameId.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [animate, initStars]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #1a0000 100%)",
      }} // Dark gradient background
    />
  );
}

export default Starfield;
