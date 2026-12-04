import { INSTAGRAM_PROFILE } from '@/data/social';
import InstagramIcon from './InstagramIcon';

export default function FollowInstagram({ location }: { location: string }) {
 return (
  <a
   href={INSTAGRAM_PROFILE.url}
   target="_blank"
   rel="noopener noreferrer"
   className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-medium"
   style={{
    color: 'var(--color-primary)',
    border: '1.5px solid var(--color-primary)',
    borderRadius: 'var(--radius-button)',
   }}
   data-ga-cta-location={location}
  >
   <InstagramIcon />
   Follow @{INSTAGRAM_PROFILE.handle}
   <span className="sr-only"> on Instagram (opens in a new tab)</span>
  </a>
 );
}
