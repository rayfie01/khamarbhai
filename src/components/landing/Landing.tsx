"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Sprout } from "lucide-react";
import { chapterStarts, chapters, sampleStory, scrollLength } from "./timeline";
import styles from "./landing.module.css";

const LegacyApp = dynamic(() => import("../../app/ProductApp"), { ssr: false });
const legacyViews = new Set([
  "market",
  "producer",
  "partner",
  "admin",
  "cart",
  "groups",
  "orders",
  "demo",
  "match",
  "impact",
]);

export default function Landing() {
  const [legacy, setLegacy] = useState(false);
  useEffect(() => {
    const sync = () => setLegacy(legacyViews.has(location.hash.slice(1)));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return legacy ? <LegacyApp /> : <HarvestStory />;
}

function HarvestStory() {
  const story = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const chapterList = useRef<HTMLOListElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [showReplay, setShowReplay] = useState(false);
  const [chapterId, setChapterId] = useState<string>("origin");

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const root = story.current;
    const surface = stage.current;
    const visual = canvas.current;
    const items = Array.from(
      chapterList.current?.children ?? [],
    ) as HTMLElement[];
    if (!root || !surface || !visual || !items.length) return;

    let live = true;
    let dispose = () => {};
    let active = -1;
    let frame = 0;
    let position = 0;
    let target = 0;
    let available = 1;
    let storyTop = 0;
    let last = 0;
    let previous = -1;
    let reachedEnd = false;
    const preferStatic = matchMedia("(prefers-reduced-motion: reduce)");

    async function start() {
      if (preferStatic.matches || !visual || !surface || !root) return;
      try {
        const { createLandingRenderer } =
          await import("../../../motion/landing.mjs");
        await document.fonts.load(
          "42px 'Hind Siliguri'",
          "\u099f\u09be\u099f\u0995\u09be",
        );
        if (!live || preferStatic.matches) return;
        const renderer = createLandingRenderer(visual);

        function measure() {
          if (!root || !surface) return;
          const viewport = surface.getBoundingClientRect();
          renderer.resize(viewport.width, viewport.height);
          root.style.setProperty(
            "--story-distance",
            (viewport.height * scrollLength).toFixed(0) + "px",
          );
          storyTop = root.getBoundingClientRect().top + scrollY;
          available = Math.max(1, root.offsetHeight - surface.offsetHeight);
          target = Math.max(0, Math.min(1, (scrollY - storyTop) / available));
          position = target;
          previous = -1;
          requestDraw();
        }

        function onScroll() {
          target = Math.max(0, Math.min(1, (scrollY - storyTop) / available));
          requestDraw();
        }

        function requestDraw() {
          if (!frame) frame = requestAnimationFrame(tick);
        }

        function draw() {
          if (!root) return;
          const current = sampleStory(position);
          renderer.draw(current.time, current.inputs);
          root.dataset.time = current.time.toFixed(3);
          if (active !== current.index) {
            for (const [index, item] of items.entries()) {
              item.dataset.active = String(index === current.index);
              item.setAttribute("aria-hidden", String(index !== current.index));
            }
            active = current.index;
            setChapterId(chapters[active].id);
            if (status.current)
              status.current.textContent = chapters[active].topic;
          }
          const item = items[active];
          item.style.setProperty("--reveal", current.opacity.toFixed(4));
          item.style.setProperty("--rise", current.offset.toFixed(2) + "px");
          meter.current?.style.setProperty("--position", position.toFixed(5));
          const ended = position > 0.987;
          if (ended !== reachedEnd) {
            reachedEnd = ended;
            setShowReplay(ended);
          }
        }

        function tick(now: number) {
          frame = 0;
          const elapsed = last ? Math.min(40, now - last) : 16.7;
          last = now;
          const remaining = target - position;
          position =
            Math.abs(remaining) < 0.00032
              ? target
              : position + remaining * (1 - Math.exp(-elapsed / 61));

          if (position !== previous) {
            previous = position;
            try {
              draw();
            } catch {
              dispose();
              setReady(false);
              return;
            }
          }
          if (position !== target) requestDraw();
          else last = 0;
        }

        function seekHash() {
          const id = location.hash.slice(1);
          const index = chapters.findIndex((chapter) => chapter.id === id);
          if (index < 0) return;
          const offset =
            (chapterStarts[index] + chapters[index].space * 0.36) /
            scrollLength;
          window.scrollTo({
            top: storyTop + offset * available,
            behavior: "instant",
          });
          onScroll();
        }

        root.dataset.mode = "motion";
        measure();
        seekHash();
        position = target;
        draw();
        setReady(true);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("hashchange", seekHash);
        const resize = new ResizeObserver(measure);
        resize.observe(surface);
        dispose = () => {
          resize.disconnect();
          cancelAnimationFrame(frame);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("hashchange", seekHash);
          root.dataset.mode = "static";
          delete root.dataset.time;
          items.forEach((item) => {
            item.removeAttribute("aria-hidden");
            delete item.dataset.active;
          });
        };
      } catch {
        root.dataset.mode = "static";
        items.forEach((item) => item.removeAttribute("aria-hidden"));
        setReady(false);
      }
    }

    void start();
    return () => {
      live = false;
      dispose();
    };
  }, [reduced]);

  const animate = ready && !reduced;
  const illustrative = [
    "closer",
    "innovation",
    "quality",
    "price",
    "voice",
    "delivery",
  ].includes(chapterId);

  function moveStory() {
    if (showReplay) window.scrollTo({ top: 0, behavior: "smooth" });
    else if (animate)
      window.scrollBy({
        top: (stage.current?.offsetHeight ?? innerHeight) * 0.98,
        behavior: "smooth",
      });
    else
      chapterList.current?.children[1]?.scrollIntoView({
        behavior: reduced ? "instant" : "smooth",
      });
  }

  return (
    <div className={styles.page}>
      <Link prefetch={false} className={styles.skip} href="/explore">
        Skip to marketplace
      </Link>
      <main className={styles.story} ref={story} id="story" data-mode="static">
        <div className={styles.stage} ref={stage}>
          <div className={styles.visual} aria-hidden="true">
            <picture>
              <source
                media="(max-aspect-ratio: 28/25)"
                srcSet="/landing/seed-portrait.webp"
              />
              <img
                src="/landing/seed-poster.webp"
                alt=""
                fetchPriority="high"
                className={styles.poster}
              />
            </picture>
            <canvas
              ref={canvas}
              className={styles.canvas}
              data-ready={animate}
              aria-hidden="true"
            />
            <div className={styles.shade} />
          </div>
          <header className={styles.header}>
            <div className={styles.brand} aria-label="Khamar bhAi">
              <span className={styles.mark}>
                <Sprout size={23} strokeWidth={1.4} />
              </span>
              <span>
                Khamar <strong>bhAi</strong>
                <small lang="bn">খামার ভাই</small>
              </span>
            </div>
          </header>

          <ol
            ref={chapterList}
            className={styles.chapters}
            aria-label="The harvest journey"
          >
            {chapters.map(({ id, topic, title, accent, text }, index) => (
              <li key={id} id={id} className={styles.chapter}>
                <span className={styles.topic}>{topic}</span>
                {index === 0 ? (
                  <h1>
                    {title}
                    <br />
                    <em>{accent}</em>
                  </h1>
                ) : (
                  <h2>
                    {title}
                    <br />
                    <em>{accent}</em>
                  </h2>
                )}
                <p>{text}</p>
              </li>
            ))}
          </ol>

          <div className={styles.foot} hidden={!animate}>
            <button
              className={styles.scrollCue}
              onClick={moveStory}
              type="button"
            >
              {showReplay ? "Back to the seed" : "Scroll to follow"}
            </button>
            <div className={styles.progress} ref={meter}>
              <span ref={status}>Our story</span>
            </div>
          </div>
          <div className={styles.credit} aria-hidden="true">
            AI-generated illustration
            {illustrative ? " · Illustrative product data" : ""}
          </div>
          <span className={styles.srOnly}>
            Visuals are AI-generated illustrations. Marketplace features and
            data are illustrative.
          </span>
        </div>
      </main>

      <form className={styles.enterForm} action="/explore" method="get">
        <button className={styles.enter} type="submit">
          Enter Marketplace
        </button>
      </form>
    </div>
  );
}
