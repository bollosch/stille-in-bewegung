import { isFilled, type LinkField, type KeyTextField } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";

type LinkButtonProps = {
  field: LinkField;
  label: KeyTextField;
  variant?: "primary" | "secondary";
};

/*
  Knopf oder Textlink aus einem Prismic-Link-Feld.
  Wird nur angezeigt, wenn Link UND Beschriftung in Prismic ausgefüllt sind.
  Links, die in einem neuen Tab öffnen (z. B. Calendly), bekommen
  rel="noopener noreferrer".
*/
export function LinkButton({ field, label, variant = "primary" }: LinkButtonProps) {
  if (!isFilled.link(field) || !isFilled.keyText(label)) {
    return null;
  }

  return (
    <PrismicNextLink
      field={field}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-secondary"}`}
      rel={({ target }) => (target === "_blank" ? "noopener noreferrer" : undefined)}
    >
      {label}
    </PrismicNextLink>
  );
}
