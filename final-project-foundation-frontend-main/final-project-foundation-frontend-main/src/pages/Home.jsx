import Hero from '../components/home/Hero';
import TeaserCards from '../components/home/TeaserCards';
import BrandStatement from '../components/home/BrandStatement';
import EditorialSplit from '../components/home/EditorialSplit';
import CaseStudiesGrid from '../components/home/CaseStudiesGrid';
import PodcastsSplit from '../components/home/PodcastsSplit';
import NewsRow from '../components/home/NewsRow';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <TeaserCards />
      <BrandStatement />
      <EditorialSplit />
      <CaseStudiesGrid />
      <PodcastsSplit />
      <NewsRow />
    </div>
  );
}
