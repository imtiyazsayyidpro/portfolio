import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { trackClick } from "@/lib/analytics";

type BookCallButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children"> & {
  /** Where the button sits, sent with the book_call_click Analytics event. */
  location: "nav" | "hero" | "contact" | "products" | "work" | "not_found";
  /** "Book a free call" by default; the nav uses the shorter "Book a call". */
  label?: string;
};

/** "Book a free call": goes to the "Book your free call" form on the home page. */
export function BookCallButton({ location, label = "Book a free call", ...props }: BookCallButtonProps) {
  return (
    <ButtonLink
      href="/#enquiry"
      {...trackClick("book_call_click", { location })}
      {...props}
    >
      {label}
    </ButtonLink>
  );
}
