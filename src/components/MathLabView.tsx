import React, { useState, useEffect, useRef } from 'react';

type LabMode = 'quadratic' | 'trig' | 'pythagoras';

export const MathLabView: React.FC = () => {
  const [mode, setMode] = useState<LabMode>('quadratic');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Parabola params
  const [paramA, setParamA] = useState<number>(1);
  const [paramB, setParamB] = useState<number>(0);
  const [paramC, setParamC] = useState<number>(0);

  // Trig params
  const [theta, setTheta] = useState<number>(45);

  // Pythagoras params
  const [pyA, setPyA] = useState<number>(3);
  const [pyB, setPyB] = useState<number>(4);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Clear background
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    if (mode === 'quadratic') {
      const originX = w / 2;
      const originY = h / 2;
      const scale = 25;

      // Draw Grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += scale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += scale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw Axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, originY);
      ctx.lineTo(w, originY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(originX, 0);
      ctx.lineTo(originX, h);
      ctx.stroke();

      // Draw Axis labels
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px Inter, sans-serif';
      ctx.fillText('x', w - 15, originY - 6);
      ctx.fillText('y', originX + 6, 15);
      ctx.fillText('O', originX - 12, originY + 12);

      // Plot Parabola
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      let started = false;

      for (let px = 0; px <= w; px += 2) {
        const x = (px - originX) / scale;
        const y = paramA * x * x + paramB * x + paramC;
        const py = originY - y * scale;

        if (py >= -100 && py <= h + 100) {
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
      }
      ctx.stroke();

      // Vertex
      const vx = -paramB / (2 * paramA || 0.001);
      const vy = paramA * vx * vx + paramB * vx + paramC;
      const vpx = originX + vx * scale;
      const vpy = originY - vy * scale;

      if (vpx >= 0 && vpx <= w && vpy >= 0 && vpy <= h) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(vpx, vpy, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fbbf24';
        ctx.font = '11px sans-serif';
        ctx.fillText(`កំពូល V(${vx.toFixed(1)}, ${vy.toFixed(1)})`, vpx + 8, vpy - 5);
      }
    } else if (mode === 'trig') {
      const originX = w / 2;
      const originY = h / 2;
      const radius = 120;

      // Draw Axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, originY);
      ctx.lineTo(w, originY);
      ctx.moveTo(originX, 0);
      ctx.lineTo(originX, h);
      ctx.stroke();

      // Draw Unit Circle
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(originX, originY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Convert Angle
      const rad = (theta * Math.PI) / 180;
      const cosVal = Math.cos(rad);
      const sinVal = Math.sin(rad);

      const px = originX + radius * cosVal;
      const py = originY - radius * sinVal;

      // Draw triangle
      ctx.fillStyle = 'rgba(99, 102, 241, 0.15)';
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(px, originY);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();

      // Cosine line (horizontal)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(px, originY);
      ctx.stroke();

      // Sine line (vertical)
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, originY);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Radius hypotenuse
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Point P on circle
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();

      // Angle arc
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(originX, originY, 30, 0, -rad, true);
      ctx.stroke();

      // Text labels
      ctx.fillStyle = '#f8fafc';
      ctx.font = '12px sans-serif';
      ctx.fillText(`P(cos θ, sin θ)`, px + 8, py - 8);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`cos = ${cosVal.toFixed(2)}`, originX + (radius * cosVal) / 2 - 20, originY + 16);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`sin = ${sinVal.toFixed(2)}`, px + 8, originY - (radius * sinVal) / 2);
    } else if (mode === 'pythagoras') {
      const scale = 22;
      const startX = 140;
      const startY = h - 100;

      const sideA = pyA * scale;
      const sideB = pyB * scale;
      const c = Math.sqrt(pyA * pyA + pyB * pyB);
      const sideC = c * scale;

      // Right angle vertex: (startX, startY)
      const p1 = { x: startX, y: startY }; // Right angle vertex
      const p2 = { x: startX + sideB, y: startY }; // Base end
      const p3 = { x: startX, y: startY - sideA }; // Height end

      // Draw Square A (Left)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(p1.x - sideA, p3.y, sideA, sideA);
      ctx.strokeRect(p1.x - sideA, p3.y, sideA, sideA);

      // Draw Square B (Bottom)
      ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.fillRect(p1.x, p1.y, sideB, sideB);
      ctx.strokeRect(p1.x, p1.y, sideB, sideB);

      // Draw Main Right Triangle
      ctx.fillStyle = 'rgba(99, 102, 241, 0.35)';
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right angle symbol
      const sq = 12;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p1.x, p1.y - sq, sq, sq);

      // Text Labels
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`a = ${pyA}`, p1.x - 28, p1.y - sideA / 2);
      ctx.fillText(`b = ${pyB}`, p1.x + sideB / 2 - 10, p1.y + 16);
      ctx.fillText(`c = ${c.toFixed(2)}`, p1.x + sideB / 2 + 10, p1.y - sideA / 2 - 10);

      // Square areas
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`a² = ${pyA * pyA}`, p1.x - sideA / 2 - 15, p3.y + sideA / 2);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`b² = ${pyB * pyB}`, p1.x + sideB / 2 - 15, p1.y + sideB / 2 + 5);
    }
  }, [mode, paramA, paramB, paramC, theta, pyA, pyB]);

  const radVal = ((theta * Math.PI) / 180).toFixed(2);
  const sinVal = Math.sin((theta * Math.PI) / 180).toFixed(3);
  const cosVal = Math.cos((theta * Math.PI) / 180).toFixed(3);
  const pyC = Math.sqrt(pyA * pyA + pyB * pyB).toFixed(2);

  return (
    <section className="space-y-6">
      {/* Header Bento Tile */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 text-neutral-900 dark:text-neutral-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="z-10">
          <span className="text-xs uppercase tracking-widest bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 px-3.5 py-1 rounded-full font-semibold">
            Interactive Simulation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">បន្ទប់ពិសោធន៍គណិតវិទ្យា (Math Lab)</h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 max-w-md leading-relaxed">
            មើលការផ្លាស់ប្តូររូបមន្ត ក្រាបប៉ារ៉ាបូល រង្វង់ត្រីកោណមាត្រ និងទ្រឹស្តីបទពីតាក័រជាក់ស្តែង
          </p>
        </div>
        <div className="flex flex-wrap gap-2 z-10">
          <button
            onClick={() => setMode('quadratic')}
            className={`text-xs px-4 py-2 rounded-full font-semibold transition cursor-pointer ${
              mode === 'quadratic'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
            }`}
          >
            📈 ក្រាប Parabola
          </button>
          <button
            onClick={() => setMode('trig')}
            className={`text-xs px-4 py-2 rounded-full font-semibold transition cursor-pointer ${
              mode === 'trig'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
            }`}
          >
            ⭕ រង្វង់ត្រីកោណមាត្រ
          </button>
          <button
            onClick={() => setMode('pythagoras')}
            className={`text-xs px-4 py-2 rounded-full font-semibold transition cursor-pointer ${
              mode === 'pythagoras'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
            }`}
          >
            📐 ពីតាក័រ
          </button>
        </div>
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Canvas Bento Tile */}
        <div className="lg:col-span-8 bg-neutral-950 rounded-[2.5rem] border border-neutral-800 p-6 shadow-sm flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          <canvas
            ref={canvasRef}
            width={600}
            height={380}
            className="w-full h-auto max-w-full rounded-2xl bg-neutral-950 border border-neutral-800/80"
          />
          <div className="absolute top-8 left-8 bg-neutral-900/90 backdrop-blur text-indigo-400 px-4 py-2 rounded-full text-xs font-mono border border-neutral-800 shadow">
            {mode === 'quadratic' && `y = ${paramA}x² + ${paramB}x + ${paramC}`}
            {mode === 'trig' && `θ = ${theta}° (${radVal} rad)`}
            {mode === 'pythagoras' && `c = √(${pyA}² + ${pyB}²) = ${pyC}`}
          </div>
        </div>

        {/* Controls Panel Bento Tile */}
        <div className="lg:col-span-4 bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 shadow-sm space-y-5 flex flex-col justify-between">
          <div>
            <span className="text-xs text-neutral-500 uppercase tracking-widest block">Parameters</span>
            <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100 mt-1 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              🎛️ ប៉ារ៉ាម៉ែត្រកែសម្រួល
            </h3>
          </div>

          {/* Parabola Controls */}
          {mode === 'quadratic' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>មេគុណ a:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{paramA}</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.2"
                  value={paramA}
                  onChange={(e) => setParamA(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>មេគុណ b:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{paramB}</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="6"
                  step="0.5"
                  value={paramB}
                  onChange={(e) => setParamB(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>តួថេរ c:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{paramC}</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="6"
                  step="0.5"
                  value={paramC}
                  onChange={(e) => setParamC(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div className="p-4 bg-neutral-50 dark:bg-neutral-950/60 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-1.5 text-neutral-600 dark:text-neutral-400 text-xs">
                <p>
                  • <b>a &gt; 0</b>: ប៉ារ៉ាបូលបែរខ្នងឡើងលើ (Minimum)
                </p>
                <p>
                  • <b>a &lt; 0</b>: ប៉ារ៉ាបូលបែរខ្នងចុះក្រោម (Maximum)
                </p>
              </div>
            </div>
          )}

          {/* Trig Controls */}
          {mode === 'trig' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>មុំ θ (ដឺក្រេ):</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{theta}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="5"
                  value={theta}
                  onChange={(e) => setTheta(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-100 dark:border-neutral-800 p-4 rounded-2xl space-y-2.5 font-mono">
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>sin(θ):</span>
                  <span className="text-emerald-500 font-bold">{sinVal}</span>
                </div>
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>cos(θ):</span>
                  <span className="text-sky-500 font-bold">{cosVal}</span>
                </div>
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>កាំរ៉ាដ្យង់:</span>
                  <span className="text-amber-500 font-bold">{radVal} rad</span>
                </div>
              </div>
            </div>
          )}

          {/* Pythagoras Controls */}
          {mode === 'pythagoras' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>ជ្រុងជាប់ a:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{pyA}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={pyA}
                  onChange={(e) => setPyA(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  <span>ជ្រុងជាប់ b:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{pyB}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={pyB}
                  onChange={(e) => setPyB(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800/60 font-bold text-amber-600 dark:text-amber-400">
                c = √({pyA}² + {pyB}²) = {pyC}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
