import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { How, Inside, Techniques } from './sections/Kit';
import { Adult, Buy, Questions, Sample } from './sections/Offer';

/*
 * Home (06): uma página longa em que cada seção é uma ficha com aba, empilhada sobre a anterior. Ordem: herói ·
 * What's inside · How it works · The 12 techniques · Sample + curva do esquecimento · For the adult paying · Buy ·
 * Questions. Sem depoimento, selo ou número inventado.
 */
export function HomePage() {
  return (
    <>
      <main id="content" className="max-md:pb-20">
        <Hero />
        <Inside />
        <How />
        <Techniques />
        <Sample />
        <Adult />
        <Buy />
        <Questions />
      </main>
      <StickyBuyBar />
    </>
  );
}
