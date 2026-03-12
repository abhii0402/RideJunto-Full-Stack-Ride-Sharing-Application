import { useEffect, useRef } from "react";
import { COLORS } from "../constants";

export default function FakeMap({ stage }) {
  const canvasRef = useRef();

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    c.width = c.offsetWidth;
    c.height = c.offsetHeight;

    ctx.fillStyle = "#E8E4DC";
    ctx.fillRect(0, 0, c.width, c.height);

    const drawRoad = (x1, y1, x2, y2, w = 8) => {
      ctx.strokeStyle = "#D0CBbf"; ctx.lineWidth = w + 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };
    drawRoad(0, c.height * 0.5, c.width, c.height * 0.5, 12);
    drawRoad(c.width * 0.35, 0, c.width * 0.35, c.height, 10);
    drawRoad(c.width * 0.7, 0, c.width * 0.7, c.height * 0.4, 8);
    drawRoad(0, c.height * 0.25, c.width * 0.7, c.height * 0.25, 8);
    drawRoad(c.width * 0.35, c.height * 0.5, c.width * 0.7, c.height * 0.25, 8);

    ctx.strokeStyle = COLORS.green; ctx.lineWidth = 4; ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(c.width * 0.15, c.height * 0.5);
    ctx.lineTo(c.width * 0.35, c.height * 0.5);
    ctx.lineTo(c.width * 0.35, c.height * 0.25);
    ctx.lineTo(c.width * 0.55, c.height * 0.25);
    ctx.stroke(); ctx.setLineDash([]);

    ctx.fillStyle = COLORS.navy; ctx.beginPath();
    ctx.arc(c.width * 0.15, c.height * 0.5, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath();
    ctx.arc(c.width * 0.15, c.height * 0.5, 4, 0, Math.PI * 2); ctx.fill();

    const carX = stage === "pickup" ? c.width * 0.22 : stage === "enroute" ? c.width * 0.35 : c.width * 0.47;
    const carY = stage === "pickup" ? c.height * 0.5 : stage === "enroute" ? c.height * 0.38 : c.height * 0.25;
    ctx.fillStyle = COLORS.green; ctx.beginPath();
    ctx.arc(carX, carY, 11, 0, Math.PI * 2); ctx.fill();
    ctx.font = "13px sans-serif"; ctx.fillStyle = "#fff";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("🛵", carX, carY);

    ctx.fillStyle = COLORS.orange; ctx.beginPath();
    ctx.arc(c.width * 0.55, c.height * 0.25, 8, 0, Math.PI * 2); ctx.fill();
    ctx.font = "12px sans-serif"; ctx.fillStyle = "#fff";
    ctx.fillText("📍", c.width * 0.55, c.height * 0.25);

    ctx.font = "bold 11px sans-serif"; ctx.fillStyle = COLORS.navy; ctx.textAlign = "left";
    ctx.fillText("Campus", c.width * 0.06, c.height * 0.43);
    ctx.fillText("Koramangala", c.width * 0.52, c.height * 0.19);
  }, [stage]);

  return <canvas ref={canvasRef} style={{ width: "100%", height: "100%", borderRadius: 16 }} />;
}
