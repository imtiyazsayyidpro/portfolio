import Image from "next/image";
import type { Shot } from "@/lib/projects";
import { SampleDataTag } from "@/components/work/SampleDataTag";

/**
 * A real product screenshot in a light browser frame, with a caption.
 * Clicking opens the full-size image in a new tab.
 */
export function Screenshot({
  shot,
  sizes,
  priority = false,
}: {
  shot: Shot;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="group">
      <a
        href={shot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-card transition-shadow duration-300 hover:shadow-[0_30px_60px_-36px_rgb(21_32_58/0.5)]"
      >
        <span className="flex h-8 items-center gap-2 border-b border-hairline bg-wash px-3.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-pill bg-line-strong" />
            <span className="size-2.5 rounded-pill bg-line-strong" />
            <span className="size-2.5 rounded-pill bg-line-strong" />
          </span>
          <span className="ml-2 truncate text-[12px] text-muted">{shot.bar}</span>
          {shot.sample && <SampleDataTag className="ml-auto" />}
        </span>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          quality={90}
          priority={priority}
          className="block h-auto w-full"
        />
        <span className="sr-only"> (opens the full-size image in a new tab)</span>
      </a>
      <figcaption className="mt-3 max-w-[560px] text-[14px] leading-[1.5] text-muted">
        {shot.caption}
      </figcaption>
    </figure>
  );
}
