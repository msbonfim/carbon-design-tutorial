'use client';

import TutorialHeader from '@/components/TutorialHeader/TutorialHeader.js';
import { Content, Theme } from '@carbon/react';

export function Providers({ children }) {
  return (
    <Theme theme="g100">
      <div>
        <TutorialHeader />
        <Content>{children}</Content>
      </div>
    </Theme>
  );
}
