import React, { useEffect, useRef } from "react";

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Multi-layered Aurora Borealis WebGL fragment shader
// Palette: Purple #7028D8, Deep Blue #172A83, Electric Blue #2563EB, Light Blue #38BDF8, Cyan #22D3EE
const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;

  uniform vec2 iResolution;
  uniform float iTime;
  uniform vec2 iMouse;
  uniform float uFlowSpeed;
  uniform float uColorIntensity;
  uniform float uNoiseLayers;
  uniform float uMouseInfluence;
  uniform float uIsMobile;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Smooth interpolated 2D value noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float f = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      if (float(i) >= uNoiseLayers) break;
      f += amp * noise(p);
      p = rot(0.42) * p * 2.03 + vec2(1.7, 3.1);
      amp *= 0.5;
    }
    return f;
  }

  // Computes one realistic flowing Aurora Borealis curtain ribbon:
  // crisp luminous bottom edge + tall upward-fading vertical rays
  vec3 auroraRibbon(
    vec2 uv,
    float t,
    float baseY,
    float amp1,
    float freq1,
    float speed1,
    float phase,
    float curtainHeight,
    vec3 lowCol,
    vec3 midCol,
    vec3 highCol,
    float rayScale
  ) {
    float x = uv.x;
    // Organic double-wave spine + stronger flowing FBM turbulence warp
    float warp = (fbm(vec2(x * 1.45 + t * speed1 * 0.95, phase + t * 0.35)) - 0.5) * 0.32;
    float spine =
      baseY +
      sin(x * freq1 + t * speed1 * 1.35 + phase) * amp1 +
      cos(x * (freq1 * 1.65) - t * (speed1 * 1.05) + phase * 1.7) * (amp1 * 0.5) +
      warp;

    float dy = uv.y - spine;

    // Asymmetric northern-lights profile: crisp glowing rim underneath, tall soft curtain rising above
    float bottomRim = exp(-max(0.0, -dy) * 18.0);
    float upperCurtain = exp(-max(0.0, dy) * curtainHeight);
    float envelope = bottomRim * upperCurtain;

    // Vivid moving vertical shimmer striations (aurora rays)
    float rays = fbm(vec2(x * rayScale + warp * 3.5 + t * speed1 * 0.8, uv.y * 0.8 - t * 0.28));
    float rayMask = 0.45 + 0.95 * smoothstep(0.18, 0.82, rays);

    // Bright luminous glowing crest right along the ribbon spine
    float coreGlow = exp(-abs(dy) * 11.5) * (0.75 + 0.65 * rays);

    // Color transition from bright cyan/light-blue rim -> electric blue -> vivid purple crown
    float heightMix = smoothstep(-0.03, 0.34, dy);
    vec3 col = mix(lowCol, midCol, smoothstep(0.0, 0.45, heightMix));
    col = mix(col, highCol, smoothstep(0.32, 0.92, heightMix));

    // Flowing horizontal pulse waves gliding across the curtain
    float horiz = 0.55 + 0.45 * sin(x * 1.8 - t * 0.75 + phase);

    return col * (envelope * rayMask * 1.12 + coreGlow * 0.58) * horiz;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / iResolution.xy;
    float aspect = iResolution.x / max(iResolution.y, 1.0);
    // On portrait phones, expand horizontal domain so curved aurora ribbons & ray textures are clearly visible
    float xScale = uIsMobile > 0.5 ? max(aspect, 0.92) : aspect;
    vec2 aspectUv = vec2((uv.x - 0.5) * xScale, uv.y);

    // Subtle cursor influence (desktop only)
    vec2 mouseOffset = (iMouse - 0.5) * uMouseInfluence * (1.0 - uIsMobile);
    vec2 p = aspectUv + vec2(mouseOffset.x * 0.22, mouseOffset.y * 0.14);

    float t = iTime * uFlowSpeed;

    // Deep dark sapphire sky base so aurora colors pop vividly
    vec3 cSkyDark  = vec3(0.016, 0.039, 0.118); // Deeper night sapphire for stronger contrast
    vec3 cSkyMid   = vec3(0.035, 0.086, 0.212);
    vec3 cPurple   = vec3(0.439, 0.157, 0.847); // #7028D8
    vec3 cDeepBlue = vec3(0.090, 0.165, 0.514); // #172A83
    vec3 cElectric = vec3(0.145, 0.388, 0.922); // #2563EB
    vec3 cLightBlu = vec3(0.220, 0.741, 0.973); // #38BDF8
    vec3 cCyan     = vec3(0.133, 0.827, 0.933); // #22D3EE

    // Base night sky gradient
    vec3 col = mix(cSkyDark, cSkyMid, smoothstep(0.0, 1.0, uv.y * 0.75 + uv.x * 0.25));

    // Soft atmospheric purple & deep-blue ambient nebula in upper sky
    float nebula = fbm(vec2(p.x * 0.9 + t * 0.22, p.y * 1.2 - t * 0.14));
    col += mix(cDeepBlue, cPurple, nebula) * smoothstep(0.12, 0.95, uv.y) * 0.38;

    // Layer 1 (Back): Tall sweeping violet-purple & deep-blue aurora veil in upper hero
    vec3 layer1 = auroraRibbon(
      p, t,
      0.58, 0.17, 1.45, 0.58, 0.6,
      3.1,
      cElectric, cPurple, cDeepBlue,
      4.4
    );

    // Layer 2 (Mid-Primary): Prominent curved electric-blue -> light-blue -> purple ribbon
    vec3 layer2 = auroraRibbon(
      p, t,
      0.46, 0.20, 1.85, -0.72, 2.4,
      3.8,
      cLightBlu, cElectric, cPurple,
      5.8
    );

    // Layer 3 (Front-Luminous): Bright cyan & light-blue glowing edge ribbon across upper-middle
    vec3 layer3 = auroraRibbon(
      p, t,
      0.36, 0.15, 2.25, 0.86, 4.5,
      4.8,
      cCyan, cLightBlu, cElectric,
      7.2
    );

    vec3 aurora = layer1 * 0.95 + layer2 * 1.22 + layer3 * 1.08;

    // Layer 4 (Desktop extra depth): High upper-right luminous purple-cyan shimmer arc
    if (uIsMobile < 0.5) {
      vec3 layer4 = auroraRibbon(
        p, t,
        0.69, 0.13, 2.1, -0.58, 6.1,
        4.2,
        cCyan, cPurple, cDeepBlue,
        6.4
      );
      aurora += layer4 * 0.78;
    }

    // Tone-mapped additive blend so highlights glow vividly without harsh clipping
    float mobileScale = uIsMobile > 0.5 ? 1.05 : 1.32;
    aurora *= uColorIntensity * mobileScale;
    col += aurora;

    // Soft filmic compression to preserve rich saturation & luminous cyan highlights
    col = col / (1.0 + col * 0.22);

    // Keep bottom edge gently anchored in deep sapphire for seamless transition into marquee
    float bottomAnchor = smoothstep(0.0, 0.20, uv.y);
    col = mix(cSkyMid * 0.9, col, 0.52 + 0.48 * bottomAnchor);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export default function AuroraShader({
  flowSpeed = 0.42,
  colorIntensity = 1.15,
  noiseLayers = 4.0,
  mouseInfluence = 0.22,
  className = "",
  onUnavailable,
}) {
  const canvasRef = useRef(null);
  const propsRef = useRef({ flowSpeed, colorIntensity, noiseLayers, mouseInfluence });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const smoothMouseRef = useRef({ x: 0.5, y: 0.5 });

  propsRef.current = { flowSpeed, colorIntensity, noiseLayers, mouseInfluence };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      if (onUnavailable) onUnavailable();
      return;
    }

    const compileShader = (source, type) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(VERTEX_SHADER_SOURCE, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(FRAGMENT_SHADER_SOURCE, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) {
      if (onUnavailable) onUnavailable();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      if (onUnavailable) onUnavailable();
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      if (onUnavailable) onUnavailable();
      return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      iResolution: gl.getUniformLocation(program, "iResolution"),
      iTime: gl.getUniformLocation(program, "iTime"),
      iMouse: gl.getUniformLocation(program, "iMouse"),
      uFlowSpeed: gl.getUniformLocation(program, "uFlowSpeed"),
      uColorIntensity: gl.getUniformLocation(program, "uColorIntensity"),
      uNoiseLayers: gl.getUniformLocation(program, "uNoiseLayers"),
      uMouseInfluence: gl.getUniformLocation(program, "uMouseInfluence"),
      uIsMobile: gl.getUniformLocation(program, "uIsMobile"),
    };

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;
    let isMobile = window.innerWidth < 1024;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let animationFrameId = 0;
    let elapsedSeconds = 0;
    let lastFrameTime = performance.now();

    const resizeCanvas = () => {
      if (!canvas || gl.isContextLost()) return;
      isMobile = window.innerWidth < 1024;
      const dpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.0)
        : Math.min(window.devicePixelRatio || 1, 1.35);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(loc.iResolution, width, height);
      }
    };

    const renderFrame = (timeSec) => {
      if (!gl || gl.isContextLost()) return;
      const { flowSpeed: fs, colorIntensity: ci, noiseLayers: nl, mouseInfluence: mi } =
        propsRef.current;

      smoothMouseRef.current.x += (targetMouseRef.current.x - smoothMouseRef.current.x) * 0.05;
      smoothMouseRef.current.y += (targetMouseRef.current.y - smoothMouseRef.current.y) * 0.05;

      gl.uniform1f(loc.iTime, timeSec);
      gl.uniform2f(loc.iMouse, smoothMouseRef.current.x, 1.0 - smoothMouseRef.current.y);
      gl.uniform1f(loc.uFlowSpeed, isMobile ? fs * 0.85 : fs);
      gl.uniform1f(loc.uColorIntensity, ci);
      gl.uniform1f(loc.uNoiseLayers, nl);
      gl.uniform1f(loc.uMouseInfluence, mi);
      gl.uniform1f(loc.uIsMobile, isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now) => {
      if (!isVisible || !isTabVisible || prefersReducedMotion || gl.isContextLost()) {
        animationFrameId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      elapsedSeconds += dt;
      renderFrame(elapsedSeconds);
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (animationFrameId || prefersReducedMotion || !isVisible || !isTabVisible) return;
      lastFrameTime = performance.now();
      animationFrameId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const handleMouseMove = (e) => {
      if (isMobile || !isVisible) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        targetMouseRef.current = { x: nx, y: ny };
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        renderFrame(elapsedSeconds);
      } else {
        startLoop();
      }
    };

    const handleContextLost = (e) => {
      e.preventDefault();
      stopLoop();
      if (onUnavailable) onUnavailable();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resizeCanvas();
            if (prefersReducedMotion) renderFrame(elapsedSeconds);
          })
        : null;
    if (resizeObserver) resizeObserver.observe(canvas);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { threshold: 0.02 }
          )
        : null;
    if (intersectionObserver) intersectionObserver.observe(canvas);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", handleMotionChange);
    }

    resizeCanvas();
    renderFrame(0);
    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener("change", handleMotionChange);
      }
      if (!gl.isContextLost()) {
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteBuffer(vertexBuffer);
      }
    };
  }, [onUnavailable]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
