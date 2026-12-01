"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function BrandLogo({ priority = false }: { priority?: boolean }) {
  const [imageStatus, setImageStatus] = useState<"pending" | "loaded" | "missing">("pending");

  return (
    <Link href="/" className="brand" aria-label="Restore Health Services home">
      {imageStatus === "missing" ? (
        <>
          <span className="brand-symbol" aria-hidden="true">
            <span />
          </span>
          <span className="brand-copy">
            <strong>RESTORE</strong>
            <span>HEALTH SERVICES</span>
          </span>
        </>
      ) : (
        <Image
          src="/logo.png"
          alt="Restore Health Services"
          width={70}
          height={70}
          preload={priority}
          sizes="70px"
          className={imageStatus === "loaded" ? "brand-image" : "brand-image brand-image-pending"}
          onLoad={() => setImageStatus("loaded")}
          onError={() => setImageStatus("missing")}
        />
      )}
    </Link>
  );
}
