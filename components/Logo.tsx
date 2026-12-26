import Image from "next/image";

type Props = {
  className?: string;
  /* For navy backgrounds: white line and name, gold plug */
  onNavy?: boolean;
};

/* The navy one loads straight away, because it opens every page and the guides
   show it only when printed. The white one sits in the footer. */
export default function Logo({ className = "", onNavy = false }: Props) {
  return (
    <Image
      src={onNavy ? "/logo/erga-white.svg" : "/logo/erga-navy.svg"}
      alt="Erga"
      width={515}
      height={200}
      loading={onNavy ? "lazy" : "eager"}
      unoptimized
      className={className}
    />
  );
}
