import Image from "next/image";
import { profile } from "@/data/portfolio";
import portrait from "../../public/images/hiral-portrait.jpg";

export default function Portrait() {
  return (
    <div className="portrait-slot" data-portrait-slot>
      <div className="portrait-frame">
        <canvas className="portrait-canvas" width={1} height={1} aria-hidden="true" />
        <Image
          className="portrait-photo"
          src={portrait}
          alt={`Formal portrait of ${profile.name}`}
          sizes="(max-width: 620px) 84vw, (max-width: 1024px) 41vw, 500px"
          fill
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
