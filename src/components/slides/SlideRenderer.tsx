import type { Slide } from "@/types/slides";
import CoverSlide from "./CoverSlide";
import AgendaSlide from "./AgendaSlide";
import SectionDividerSlide from "./SectionDividerSlide";
import SectionContentSlide from "./SectionContentSlide";
import ContentThreeUpSlide from "./ContentThreeUpSlide";
import PillarsSlide from "./PillarsSlide";
import BigStatSlide from "./BigStatSlide";
import StatsYoYSlide from "./StatsYoYSlide";
import QuoteSlide from "./QuoteSlide";
import ClosingCTASlide from "./ClosingCTASlide";

export default function SlideRenderer({ slide }: { slide: Slide }) {
  switch (slide.template) {
    case "cover":           return <CoverSlide data={slide} />;
    case "agenda":          return <AgendaSlide data={slide} />;
    case "section-divider": return <SectionDividerSlide data={slide} />;
    case "section-content": return <SectionContentSlide data={slide} />;
    case "content-three-up":return <ContentThreeUpSlide data={slide} />;
    case "pillars":         return <PillarsSlide data={slide} />;
    case "big-stat":        return <BigStatSlide data={slide} />;
    case "stats-yoy":       return <StatsYoYSlide data={slide} />;
    case "quote":           return <QuoteSlide data={slide} />;
    case "closing-cta":     return <ClosingCTASlide data={slide} />;
    default:                return null;
  }
}
