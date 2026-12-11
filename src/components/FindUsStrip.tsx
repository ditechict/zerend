import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteBrand } from '@/lib/siteBrand';
import { storefrontMedia } from '@/lib/storefrontMedia';

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=82+Bolton+Crescent+Oval+SE5+0SE';

const FindUsStrip = () => (
  <section className="py-16 bg-background" aria-labelledby="find-us-heading">
    <div className="container mx-auto px-4">
      <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,7rem)_1fr] items-center gap-6 sm:grid-cols-[minmax(0,10rem)_1fr] md:gap-10">
        <picture>
          <source srcSet={storefrontMedia.photo.webp} type="image/webp" />
          <img
            src={storefrontMedia.photo.jpg}
            alt={storefrontMedia.alt}
            width={490}
            height={726}
            loading="lazy"
            decoding="async"
            className="block w-full aspect-[2/3] object-cover rounded-lg shadow-soft"
          />
        </picture>

        <div>
          <p className="eyebrow mb-3">Find us</p>
          <h2
            id="find-us-heading"
            className="text-3xl md:text-4xl font-elegant font-light text-primary mb-3"
          >
            Look for the sage-green front
          </h2>
          <address className="not-italic text-muted-foreground flex items-start gap-2 mb-5">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              {siteBrand.address[0]}, {siteBrand.address[1]}
            </span>
          </address>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button asChild variant="link" className="h-auto px-0 text-primary">
              <a href={directionsUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="link" className="h-auto px-0 text-primary">
              <Link to="/contact">Visit details</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FindUsStrip;
