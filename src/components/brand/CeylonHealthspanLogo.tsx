import ceylonHealthspanLogoImg from '../../assets/images/ceylon_healthspan_logo.png';
import { SITE_CONTENT } from '../../content/siteContent';

export interface CeylonHealthspanLogoProps {
  /** Optional override image path; defaults to the verified local Ceylon Healthspan logo asset. */
  logoSrc?: string;
  className?: string;
  imgClassName?: string;
}

export function CeylonHealthspanLogo({
  logoSrc,
  className = '',
  imgClassName = '',
}: CeylonHealthspanLogoProps) {
  return (
    <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={logoSrc ?? ceylonHealthspanLogoImg}
        alt={SITE_CONTENT.brand.name}
        width={372}
        height={105}
        decoding="async"
        className={`block w-[138px] sm:w-[148px] md:w-[160px] lg:w-[180px] xl:w-[192px] h-auto object-contain ${imgClassName}`}
      />
    </span>
  );
}
