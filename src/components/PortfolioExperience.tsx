"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChilliLoader } from "@/components/ChilliLoader";
import { Navbar } from "@/components/Navbar";
import { LazyChilliStage } from "@/components/three/LazyChilliStage";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { SignatureSection } from "@/components/sections/SignatureSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { useMotionProfile } from "@/hooks/useMotionProfile";
import { chilliMotionState } from "@/lib/chilliMotionState";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionProfile();

  useEffect(() => {
    if (reducedMotion) {
      chilliMotionState.storyProgress = 0;
      chilliMotionState.pastStory = 0;
      return;
    }

    const ctx = gsap.context(() => {
      // Hero entrance after short loader reveal
      gsap.from(".hero-animate", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.85,
        clearProps: "transform,opacity",
      });

      // Drive 3D chilli motion across the screen during Story
      ScrollTrigger.create({
        trigger: "#story",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.4,
        onUpdate: (self) => {
          chilliMotionState.storyProgress = self.progress;
        },
      });

      // Ease hero/story chilli offstage as lower sections enter
      ScrollTrigger.create({
        trigger: "#signatures",
        start: "top 95%",
        end: "top 40%",
        scrub: 0.4,
        onUpdate: (self) => {
          chilliMotionState.pastStory = self.progress;
        },
      });

      // Story chapters reveal on scroll
      gsap.utils.toArray<HTMLElement>(".story-reveal").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Signature 3D tilt cards stagger reveal
      gsap.from(".signature-card", {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#signatures",
          start: "top 80%",
          once: true,
        },
      });

      // Review cards stagger reveal
      gsap.from(".review-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#reviews",
          start: "top 82%",
          once: true,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="bg-charcoal-radial relative min-h-screen">
      <ChilliLoader />
      <LazyChilliStage />
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <SignatureSection />
        <GallerySection />
        <ReviewsSection />
      </main>
      <ContactSection />
    </div>
  );
}
