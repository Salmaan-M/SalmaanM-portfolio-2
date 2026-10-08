import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Type from "./Type";
import Home2 from "./Home2";

const TOTAL_FRAMES = 240;

// Build frame URLs array
const frameUrls = [];
for (let i = 1; i <= TOTAL_FRAMES; i++) {
  const padded = String(i).padStart(3, "0");
  frameUrls.push(`${process.env.PUBLIC_URL}/ezgif-frames/ezgif-frame-${padded}.png`);
}

function Home() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef(null);

  // Preload all images
  useEffect(() => {
    let loaded = 0;
    const images = [];

    frameUrls.forEach((url, index) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
      };
      images[index] = img;
    });

    imagesRef.current = images;
  }, []);

  // Draw frame on canvas with high-DPI / Retina support
  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete) return;

    const canvasW = canvas.width;
    const canvasH = canvas.height;
    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;

    // Cover fill: scale to fill the canvas while keeping aspect ratio
    const scale = Math.max(canvasW / imgW, canvasH / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const offsetX = (canvasW - drawW) / 2;
    const offsetY = (canvasH - drawH) / 2;

    // High quality smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Handle resize — set canvas physical pixel size using devicePixelRatio
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      // Physical pixels = CSS pixels × DPR for sharpness on Retina displays
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-driven animation
  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY || document.documentElement.scrollTop;
      const progress = scrollableHeight > 0 ? Math.min(Math.max(scrolled / scrollableHeight, 0), 1) : 0;
      
      const frameIndex = Math.min(
        Math.floor(progress * (TOTAL_FRAMES - 1)),
        TOTAL_FRAMES - 1
      );

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Initial call
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedCount]);

  const isLoading = loadedCount < TOTAL_FRAMES;

  return (
    <>
      {/* Loading indicator overlay */}
      {isLoading && (
        <div className="frame-loader">
          <div className="frame-loader-inner">
            <div
              className="frame-loader-bar"
              style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
          <span className="frame-loader-text">
            Loading... {Math.round((loadedCount / TOTAL_FRAMES) * 100)}%
          </span>
        </div>
      )}

      {/* Full-viewport canvas — the scroll-driven background */}
      <canvas ref={canvasRef} className="scroll-animation-canvas" />

      {/* Gradient overlay for text legibility */}
      <div className="hero-overlay" />

      {/* Hero content */}
      <div className="hero-content">
        <Container fluid className="px-md-5">
          <Row>
            <Col md={7} className="home-header">
              <h1 className="heading">
                HELLO, I'M
              </h1>

              <h1 className="heading-name">
                <strong className="main-name">Salmaan M</strong>
              </h1>

              <div className="hero-type-wrapper">
                <Type />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* About / intro section below the animation */}
      <Home2 />
    </>
  );
}

export default Home;
