"use client";

type ListingImageProps = {
  src: string;
  fallback: string;
  alt: string;
};

export default function ListingImage({ src, fallback, alt }: ListingImageProps) {
  return (
    <img
      src={src || fallback}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src.endsWith(fallback)) return;
        image.onerror = null;
        image.src = fallback;
      }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", background: "#e8e7e2" }}
    />
  );
}
