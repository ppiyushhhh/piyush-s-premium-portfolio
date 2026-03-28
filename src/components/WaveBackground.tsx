import { useEffect, useRef } from "react";

const WaveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawWave = (
      yBase: number,
      amplitude: number,
      frequency: number,
      speed: number,
      color: string,
      lineWidth: number
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      const w = canvas.offsetWidth;
      for (let x = 0; x <= w; x += 2) {
        const y =
          yBase +
          Math.sin((x * frequency) / w + time * speed) * amplitude +
          Math.sin((x * frequency * 1.5) / w + time * speed * 0.8) * (amplitude * 0.5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const centerY = h * 0.55;
      const waves = [
        { offset: -60, color: "rgba(168, 85, 247, 0.12)", width: 1.5 },
        { offset: -40, color: "rgba(168, 85, 247, 0.18)", width: 1.5 },
        { offset: -20, color: "rgba(192, 80, 220, 0.25)", width: 2 },
        { offset: 0, color: "rgba(217, 70, 190, 0.35)", width: 2.5 },
        { offset: 20, color: "rgba(236, 72, 153, 0.30)", width: 2 },
        { offset: 40, color: "rgba(244, 63, 94, 0.20)", width: 1.5 },
        { offset: 60, color: "rgba(251, 113, 133, 0.12)", width: 1 },
      ];

      waves.forEach((wave, i) => {
        drawWave(
          centerY + wave.offset,
          30 + i * 5,
          2 + i * 0.3,
          0.5 + i * 0.1,
          wave.color,
          wave.width
        );
      });

      time += 0.015;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.8 }}
    />
  );
};

export default WaveBackground;
