
import { apiUpload } from "@/lib/api";

const UPLOAD_ENDPOINT = "/api/v1/cms/media/upload";

const VARIANTS = [
  { name: "sm", width: 640 },
  { name: "md", width: 1280 },
  { name: "lg", width: 1920 },
] as const;

export interface UploadedImage {
  url: string;
  original: string;
  srcset: string;
  variants: Record<string, string>;
}

interface UploadResponse {
  id: string;
  url: string;
  original: string;
  srcset: string;
  variants: Record<string, string>;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Unable to read the selected image"));
    };

    img.src = objectUrl;
  });
}

async function resizeToWebp(
  img: HTMLImageElement,
  targetWidth: number,
  quality = 0.82
): Promise<Blob> {
  const width = Math.min(targetWidth, img.width);
  const height = Math.round((img.height / img.width) * width);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to process image");
  }

  context.drawImage(img, 0, 0, width, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Unable to generate WebP image"));
        }
      },
      "image/webp",
      quality
    );
  });
}

/**
 * Upload an image and generate responsive WebP variants (sm/md/lg).
 * Images are stored in PostgreSQL through the FastAPI backend.
 */
export async function uploadResponsiveImage(
  file: File,
  folder = "uploads"
): Promise<UploadedImage> {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG and WebP images are supported");
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Image must be 2 MB or smaller");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("folder", folder);

  try {
    const img = await loadImage(file);

    for (const variant of VARIANTS) {
      if (img.width < variant.width && variant.name !== "sm") {
        continue;
      }

      const blob = await resizeToWebp(img, variant.width);

      formData.append(
        variant.name,
        blob,
        `${variant.name}.webp`
      );
    }
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "Unable to process the selected image"
    );
  }

  const result = await apiUpload<UploadResponse>(
    UPLOAD_ENDPOINT,
    formData
  );

  if (!result?.url || !result?.original || !result?.variants) {
    throw new Error("Invalid image upload response from server");
  }

  return {
    url: result.url,
    original: result.original,
    srcset: result.srcset || "",
    variants: result.variants,
  };
}
