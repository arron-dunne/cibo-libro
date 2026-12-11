import type { ComponentProps } from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

/** Complete Tailwind class strings, including any responsive prefixes. */
export type ButtonStyleProps = {
  variant?: ButtonVariant;
  width?: string;
  height?: string;
  padding?: string;
  textSize?: string;
  fontWeight?: string;
  gap?: string;
  display?: string;
  rounded?: string;
  className?: string;
};

export type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;
export type LinkButtonProps = ComponentProps<typeof Link> & ButtonStyleProps;

const baseStyles = [
  "items-center justify-center border cursor-pointer",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600",
  "disabled:pointer-events-none disabled:opacity-50",
].join(" ");

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-linear-to-r from-orange-500 to-rose-500 text-white hover:brightness-90 active:brightness-75",
  secondary:
    "border-orange-500/70 bg-white/50 backdrop-blur-lg text-orange-500 hover:bg-orange-600/5 active:bg-orange-600/10",
  tertiary:
    "border-transparent text-orange-600 underline hover:brightness-125 active:brightness-90",
};

function buttonStyles({
  variant = "primary",
  width = "w-max",
  height = "h-auto",
  padding = "px-4 py-2",
  textSize = "text-base",
  fontWeight = "font-bold",
  gap = "gap-2",
  display = "inline-flex",
  rounded = "rounded-full",
  className,
}: ButtonStyleProps) {
  // Each supplied styling prop replaces its default, rather than appending to it.
  return [
    baseStyles,
    variantStyles[variant],
    width,
    height,
    padding,
    textSize,
    fontWeight,
    gap,
    display,
    rounded,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant,
  width,
  height,
  padding,
  textSize,
  fontWeight,
  gap,
  display,
  rounded,
  className,
  type = "button", // change button default from "submit"
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={buttonStyles({
        variant,
        width,
        height,
        padding,
        textSize,
        fontWeight,
        gap,
        display,
        rounded,
        className,
      })}
    />
  );
}

export function LinkButton({
  variant,
  width,
  height,
  padding,
  textSize,
  fontWeight,
  gap,
  display,
  rounded,
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      {...props}
      className={buttonStyles({
        variant,
        width,
        height,
        padding,
        textSize,
        fontWeight,
        gap,
        display,
        rounded,
        className,
      })}
    />
  );
}
