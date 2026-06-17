"use client";

import React, { useState, useRef, useCallback } from "react";
import { QRCodeCanvas } from "qrcode.react";

const MAX_CHARS = 2048;

export default function QRGenerator() {
  const [text, setText] = useState("");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(256);
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [showOptions, setShowOptions] = useState(false);
  const [toast, setToast] = useState("");

  const canvasRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }, []);

  const handleDownloadPNG = useCallback(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector("canvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `qr-code-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("✓ PNG downloaded successfully");
  }, [showToast]);

  const handleCopySVG = useCallback(async () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector("canvas");
    if (!canvas) return;

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        showToast("✓ Copied to clipboard");
      }
    } catch {
      showToast("⚠ Copy failed — try downloading instead");
    }
  }, [showToast]);

  const charRatio = text.length / MAX_CHARS;
  const charClass =
    charRatio >= 1 ? "at-limit" : charRatio >= 0.8 ? "near-limit" : "";

  return (
    <div className="main-container">
      {/* Hero */}
      <section className="hero-section">
        <h1 className="hero-title">
          Text to <span className="gradient-text">QR Code</span>
        </h1>
        <p className="hero-subtitle">
          Paste any text or URL and instantly generate a beautiful, downloadable
          QR code. Customize colors and size to match your brand.
        </p>
      </section>

      {/* Tool Grid */}
      <div className="tool-grid">
        {/* ─── Input Panel ─── */}
        <div className="glass-card panel">
          <div className="panel-title">Input</div>

          <div className="input-group">
            <label htmlFor="qr-text" className="input-label">
              Text or URL
            </label>
            <textarea
              id="qr-text"
              className="text-input"
              placeholder="Enter your text, URL, email, phone number…"
              value={text}
              maxLength={MAX_CHARS}
              onChange={(e) => setText(e.target.value)}
            />
            <div className={`char-count ${charClass}`}>
              {text.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
            </div>
          </div>

          {/* Collapsible Options */}
          <button
            type="button"
            className="collapsible-toggle"
            onClick={() => setShowOptions((p) => !p)}
            aria-expanded={showOptions}
          >
            Customization Options
            <span className={`collapsible-chevron ${showOptions ? "open" : ""}`}>
              ▼
            </span>
          </button>

          <div className={`collapsible-content ${showOptions ? "open" : ""}`}>
            {/* Colors */}
            <div className="color-row" style={{ marginTop: 16 }}>
              <div className="color-field">
                <label className="input-label">Foreground</label>
                <div className="color-picker-wrap">
                  <input
                    type="color"
                    id="fg-color"
                    className="color-swatch-input"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                  />
                  <input
                    type="text"
                    className="color-hex"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    aria-label="Foreground color hex"
                  />
                </div>
              </div>
              <div className="color-field">
                <label className="input-label">Background</label>
                <div className="color-picker-wrap">
                  <input
                    type="color"
                    id="bg-color"
                    className="color-swatch-input"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                  />
                  <input
                    type="text"
                    className="color-hex"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    aria-label="Background color hex"
                  />
                </div>
              </div>
            </div>

            {/* Size slider */}
            <div className="input-group">
              <div className="slider-header">
                <label htmlFor="qr-size" className="input-label" style={{ marginBottom: 0 }}>
                  Size
                </label>
                <span className="slider-value">{size}px</span>
              </div>
              <input
                type="range"
                id="qr-size"
                className="range-slider"
                min={128}
                max={512}
                step={8}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
              />
            </div>

            {/* EC Level */}
            <div className="input-group">
              <label htmlFor="ec-level" className="input-label">
                Error Correction
              </label>
              <select
                id="ec-level"
                className="ec-select"
                value={ecLevel}
                onChange={(e) =>
                  setEcLevel(e.target.value as "L" | "M" | "Q" | "H")
                }
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </div>
          </div>
        </div>

        {/* ─── Preview Panel ─── */}
        <div className="glass-card panel">
          <div className="panel-title">Preview</div>

          <div className="qr-preview-container">
            {text.trim() ? (
              <>
                <div className="qr-canvas-wrapper" ref={canvasRef}>
                  <QRCodeCanvas
                    value={text}
                    size={size}
                    fgColor={fgColor}
                    bgColor={bgColor}
                    level={ecLevel}
                    marginSize={2}
                  />
                </div>

                <div className="btn-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleDownloadPNG}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 2v8m0 0L5 7m3 3l3-3" />
                      <path d="M2 12v1.5a.5.5 0 00.5.5h11a.5.5 0 00.5-.5V12" />
                    </svg>
                    Download PNG
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopySVG}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="5" width="9" height="9" rx="1" />
                      <path d="M11 5V3a1 1 0 00-1-1H3a1 1 0 00-1 1v7a1 1 0 001 1h2" />
                    </svg>
                    Copy
                  </button>
                </div>
              </>
            ) : (
              <div className="qr-placeholder">
                <div className="qr-placeholder-icon">⬚</div>
                <div className="qr-placeholder-text">
                  Type something on the left
                  <br />
                  to generate your QR code
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className={`toast ${toast ? "visible" : ""}`}>{toast}</div>
    </div>
  );
}
