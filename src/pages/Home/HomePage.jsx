import { memo } from 'react';
import { motion } from 'framer-motion';
import { pageFade } from '@utils/index';
import { HeroSection } from './sections/HeroSection';
import { FeaturedSection } from './sections/FeaturedSection';
import { LeaderboardSection } from './sections/LeaderboardSection';
import { DailyChallengeSection } from './sections/DailyChallengeSection';
import { RecommendedSection } from './sections/RecommendedSection';
import { QuickResumeSection } from './sections/QuickResumeSection';
import { ArcadeMomentumSection } from './sections/ArcadeMomentumSection';
import { DailyBonusSection } from './sections/DailyBonusSection';
import { HomePulseSection } from './sections/HomePulseSection';
import { HomeMiniFeaturesSection } from './sections/HomeMiniFeaturesSection';
import { ProfileLevelCard } from '@components/game';

function HomePageComponent() {
  return (
    <motion.div
      initial={pageFade.initial}
      animate={pageFade.animate}
      exit={pageFade.exit}
      transition={pageFade.transition}
      className="flex flex-col gap-10 pb-16 md:gap-16"
    >
      <HeroSection />
      
      <div className="container-app flex flex-col gap-10 md:gap-14">
        <HomePulseSection />
        <HomeMiniFeaturesSection />
        <QuickResumeSection />
        <FeaturedSection />
        <ArcadeMomentumSection />
        <DailyChallengeSection />
        <DailyBonusSection />
        <RecommendedSection />
        <ProfileLevelCard />
        <LeaderboardSection />
      </div>
    </motion.div>
  );
}

export const HomePage = memo(HomePageComponent);
export default HomePage;
