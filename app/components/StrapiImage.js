"use client";

import { useState } from "react";
import Image from "next/image";

function DefaultImagePlaceholder({ className }) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    </div>
  );
}

/**
 * Renderiza uma imagem vinda do Strapi com fallback automático em caso de URL ausente ou erro de carregamento (ex.: 404).
 */
export default function StrapiImage({
  src,
  alt,
  className,
  placeholderClassName,
  showIcon = true,
  sizes,
  fill = true,
  priority = false,
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return showIcon ? (
      <DefaultImagePlaceholder className={placeholderClassName} />
    ) : (
      <div className={placeholderClassName} aria-hidden="true" />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={className}
      priority={priority}
      onError={() => setFailedSrc(src)}
    />
  );
}
