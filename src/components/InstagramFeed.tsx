import InstagramGrid from '@/components/social/InstagramGrid';
import FollowInstagram from '@/components/social/FollowInstagram';
import { getInstagramPosts, homeInstagram } from '@/data/social';

export default function InstagramFeed() {
 const posts = getInstagramPosts(homeInstagram);
 if (posts.length === 0) return null;

 return (
  <section
   id="instagram"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-3xl sm:text-4xl font-bold text-center mb-4"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     From Dr. Varadharajan&apos;s Instagram
    </h2>
    <p className="text-center max-w-2xl mx-auto mb-12" style={{ color: 'var(--color-text-muted)' }}>
     Short explainers on cancer signs, tests and surgery, in English and Tamil.
    </p>
    <InstagramGrid posts={posts} location="home_instagram" />
    <div className="mt-10 flex justify-center">
     <FollowInstagram location="home_instagram" />
    </div>
   </div>
  </section>
 );
}
