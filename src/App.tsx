/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { ArchSection } from './components/ArchSection';
import { ClosingSection } from './components/ClosingSection';
import { CountdownSection } from './components/CountdownSection';
import { CoverSection } from './components/CoverSection';
import { EventsSection } from './components/EventsSection';
import { GlobalNav } from './components/GlobalNav';
import { InvitationSection } from './components/InvitationSection';
import { JourneySection } from './components/JourneySection';
import { RsvpSection } from './components/RsvpSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#1B2547]">
        <GlobalNav />
        <main>
          <CoverSection />
          <JourneySection />
          <ArchSection />
          <InvitationSection />
          <EventsSection />
          <CountdownSection />
          <RsvpSection />
        </main>
        <ClosingSection />
      </div>
    </MotionConfig>
  );
}
