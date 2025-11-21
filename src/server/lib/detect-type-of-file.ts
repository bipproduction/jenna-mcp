function getExtension(fileName: string): string | null {
   if (!fileName || typeof fileName !== "string") return null;

   const parts = fileName.split(".");
   if (parts.length <= 1) return null;

   return parts.pop()?.toLowerCase() || null;
}


export function detectFileType(fileName: string) {
   const ext = getExtension(fileName);

   if (!ext) return { ext: null, type: "unknown" };

   if (["jpg", "jpeg", "png", "gif", "webp", "bmp"].includes(ext)) {
      return { ext, type: "image" };
   }

   if (ext === "pdf") {
      return { ext, type: "pdf" };
   }

   return { ext, type: "other" };
}
