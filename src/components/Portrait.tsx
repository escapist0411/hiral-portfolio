import Image from "next/image";
import portrait from "../../public/images/hiral-portrait-cutout.png";

export default function Portrait() {
  return (
    <div className="portrait-slot" data-portrait-slot>
      <div className="portrait-motion">
        <canvas className="portrait-canvas" width={1} height={1} aria-hidden="true" />
        <Image
          className="portrait-photo"
          src={portrait}
          alt="Professional portrait of Hiral Waghela"
          sizes="(max-width: 620px) 90vw, (max-width: 1024px) 43vw, 530px"
          fill
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
