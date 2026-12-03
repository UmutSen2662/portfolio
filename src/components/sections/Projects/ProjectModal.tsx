import { useCallback, useEffect, useRef, useState } from "react";
import type { Language, ResolvedProject } from "@/data/types";
import { t } from "@/lib/localization";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import useEmblaCarousel from "embla-carousel-react";

interface ProjectModalProps {
  project: ResolvedProject;
  lang: Language;
  onClose: () => void;
  initialImageIndex: number;
  onIndexChange: (index: number) => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  initialImageIndex,
  onIndexChange,
}: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  // Capture mount index to prevent Embla re-initialization on parent updates
  const [mountIndex] = useState(initialImageIndex);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "center",
    containScroll: "trimSnaps",
    startIndex: mountIndex,
  });

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Lock scrolling, move focus into the dialog, trap Tab, and restore focus on close.
  useEffect(() => {
    const modal = modalRef.current;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    modal?.focus();

    const getFocusableElements = () => {
      if (!modal) return [];
      return Array.from(
        modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!modal?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === modal)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, []);

  // Sync Embla state with parent
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    onIndexChange(index);
  }, [emblaApi, onIndexChange]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const carouselImages =
    project.images && project.images.length > 0
      ? project.images
      : [
          "bg-gradient-to-br from-ndark-800 to-ndark-700",
          "bg-gradient-to-bl from-ndark-700 to-ndark-800",
          "bg-gradient-to-tr from-ndark-800 to-ndark-900",
        ];

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm transition-all duration-200"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="w-full max-w-3xl max-h-[90dvh] h-[90dvh] bg-ndark-900 rounded-2xl border border-nlight-200/10 shadow-2xl overflow-hidden flex flex-col relative outline-none"
        onClick={(e) => e.stopPropagation()}
        style={{ viewTransitionName: `project-${project.id}` } as React.CSSProperties}
      >
        <div className="absolute top-4 right-4 z-50">
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            aria-label={t(lang, "projects.closeDialog")}
          >
            <FaTimes size={20} />
          </Button>
        </div>

        <div className="shrink-0 aspect-[16/9] w-full relative overflow-hidden bg-ndark-950 group/carousel">
          <div className="overflow-hidden h-full" ref={emblaRef}>
            <div className="flex touch-pan-y h-full">
              {carouselImages.map((imgClass, idx) => (
                <div
                  key={idx}
                  className={`shrink-0 flex-[0_0_100%] min-w-0 w-full h-full flex items-center justify-center ${imgClass.startsWith("bg-") ? imgClass : ""} relative`}
                  style={
                    idx === initialImageIndex
                      ? ({
                          viewTransitionName: `project-${project.id}-image`,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  {!imgClass.startsWith("bg-") && (
                    <img
                      loading="lazy"
                      src={imgClass}
                      alt=""
                      className="w-full h-full object-cover select-none"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {carouselImages.length > 1 && (
            <>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  scrollPrev();
                }}
                disabled={initialImageIndex === 0}
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:opacity-0"
                aria-label={t(lang, "projects.previousImage")}
              >
                <FaChevronLeft size={20} />
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  scrollNext();
                }}
                disabled={initialImageIndex === carouselImages.length - 1}
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:opacity-0"
                aria-label={t(lang, "projects.nextImage")}
              >
                <FaChevronRight size={20} />
              </Button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-full bg-black/20 backdrop-blur-sm z-10">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollTo(idx);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ndark-900 ${
                      idx === initialImageIndex ? "bg-primary-500" : "bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`${t(lang, "projects.goToImage")} ${idx + 1}`}
                    aria-current={idx === initialImageIndex ? "true" : undefined}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Scrollable Content */}
        <div
          role="region"
          tabIndex={0}
          aria-label={t(lang, "projects.details")}
          className="flex-1 overflow-y-auto bg-ndark-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500"
        >
          <div className="p-8 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h3 id="project-modal-title" className="text-3xl font-bold text-primary-400">
                  {project.title}
                </h3>

                {/* Dynamic Links - Right Aligned, Horizontal, Simple Text */}
                {project.links && project.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 items-center">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-nlight-200 hover:text-nlight-100 flex items-center gap-2 group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                      >
                        <span className="group-hover:underline">{link.title}</span>
                        {link.icon == "github" && <FaGithub size={20} />}
                        {link.icon == "external" && <FaExternalLinkAlt size={18} />}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono text-nlight-300 bg-ndark-800/50 border border-nlight-200/10 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="prose prose-invert max-w-none text-nlight-200">
              <p className="text-lg leading-relaxed">
                {project.detailedDescription || project.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
