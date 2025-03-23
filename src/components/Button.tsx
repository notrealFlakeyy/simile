import Link from "next/link";
import clsx from "clsx";

type ButtonProps =
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<"button"> & { href?: undefined });

export function Button({ className, ...props }: ButtonProps) {
  className = clsx(
    "inline-flex justify-center rounded-2xl bg-[#488a80] p-4 text-base font-semibold text-white hover:pointer hover:bg-[#3d7b72] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d7b72] active:text-white/70",
    className
  );

  return typeof props.href === "undefined" ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  );
}
