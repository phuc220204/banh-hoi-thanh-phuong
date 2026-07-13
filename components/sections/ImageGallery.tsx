import { GalleryImage } from "@/types/content";
import { galleryContent } from "@/content/gallery";

interface ImageGalleryProps {
  images: GalleryImage[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 lg:mb-16">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            {galleryContent.eyebrow}
          </p>
          <h2 className="text-h2 lg:text-h2-lg mb-4 text-heading font-semibold">
            {galleryContent.title}
          </h2>
          <p className="text-body-lg text-brown-700 max-w-2xl">
            {galleryContent.lead}
          </p>
        </div>

        {/* Gallery Grid: 2 columns on mobile → 3 on tablet → 4 on desktop */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, idx) => {
            const aspectClass =
              image.aspectRatio === "16/9" ? "aspect-[16/9]" : "aspect-[4/5]";
            return (
              <div
                key={`${image.shotCode}-${idx}`}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-cream-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${aspectClass}`}
              >
                {/* Visual Placeholder for Photos */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-brown-500">
                  <span className="text-small font-medium mb-1">
                    Shot: {image.shotCode}
                  </span>
                  <span className="text-eyebrow text-brown-300 line-clamp-2">
                    {image.alt}
                  </span>
                  <span className="text-eyebrow text-brown-300 mt-1">
                    {image.imageFileName}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
