import { useEffect, useState } from "react";
import QRCode from "qrcode";

// Renders a QR code as a data-URL <img>. Generation is pure JS (no
// network), so it works offline and from the file:// standalone build.
// Primary path is qrcode.toDataURL (PNG); if canvas is unavailable the
// SVG renderer is used and wrapped as an SVG data URL instead.
export default function QrCode({ text, alt, size = 120 }: { text: string; alt: string; size?: number }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const url = await QRCode.toDataURL(text, { width: size * 2, margin: 1, errorCorrectionLevel: "M" });
        if (alive) setSrc(url);
      } catch {
        try {
          const svg = await QRCode.toString(text, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
          if (alive) setSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
        } catch { /* QR is decorative next to the printed URL; leave empty */ }
      }
    })();
    return () => { alive = false; };
  }, [text, size]);
  if (!src) return <span className="qr-placeholder" aria-hidden="true" style={{ width: size, height: size, display: "inline-block" }} />;
  return <img className="qr-img" src={src} alt={alt} width={size} height={size} />;
}
