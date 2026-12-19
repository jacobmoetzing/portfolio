"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const HOLD_MS = 800; // keep in step with --hold in _hold-button.scss
const RESET_MS = 4000;
const noSubscription = () => () => {};

export default function HoldButton({ href, text }) {
  // Before React runs, or without JavaScript, this is a normal email link
  const interactive = useSyncExternalStore(noSubscription, () => true, () => false);
  const [phase, setPhase] = useState("idle"); // idle, holding, done
  const [message, setMessage] = useState("");
  const hold = useRef({ active: false, complete: false, touch: false, byHand: false });
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!interactive) {
    return <p className="hold"><a className="btn" href={href}>{text.send}</a></p>;
  }

  function openEmail() {
    setPhase("done");
    setMessage(text.opening);
    window.location.href = href;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPhase("idle");
      setMessage("");
    }, RESET_MS);
  }

  function start(touch) {
    if (hold.current.active || phase === "done") return;
    hold.current = { active: true, complete: false, touch, byHand: true };
    setPhase("holding");
    setMessage(text.keepHolding);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      hold.current.complete = true;
      if (touch) {
        // Browsers only let a touch open another app once the finger lifts
        setPhase("done");
        setMessage(text.release);
      } else {
        hold.current.active = false;
        openEmail();
      }
    }, HOLD_MS);
  }

  function stop(cancelled) {
    const { active, complete, touch } = hold.current;
    if (!active) return;
    hold.current.active = false;
    if (complete && touch && !cancelled) {
      openEmail();
      return;
    }
    clearTimeout(timer.current);
    setPhase("idle");
    if (cancelled) setMessage("");
  }

  const isHoldKey = (event) => event.key === "Enter" || event.key === " ";

  return (
    <div className="hold">
      <button
        type="button"
        className={`hold__button is-${phase}`}
        data-magnetic
        onPointerDown={(event) => event.button === 0 && start(event.pointerType === "touch")}
        onPointerUp={() => stop(false)}
        onPointerLeave={() => stop(true)}
        onPointerCancel={() => stop(true)}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (!isHoldKey(event)) return;
          event.preventDefault();
          if (!event.repeat) start(false);
        }}
        onKeyUp={(event) => {
          if (!isHoldKey(event)) return;
          event.preventDefault();
          stop(false);
        }}
        onBlur={() => stop(true)}
        onClick={() => {
          // A click without a press comes from assistive technology
          if (!hold.current.byHand) openEmail();
          hold.current.byHand = false;
        }}
      >
        <span className="hold__label">{text.hold}</span>
        <span className="hold__fill" aria-hidden="true">
          <span className="hold__label">{text.hold}</span>
          <svg className="hold__tick" viewBox="0 0 32 32">
            <path d="M6 17l7 7L26 9" pathLength="1" />
          </svg>
        </span>
      </button>
      <p className="hold__message" role="status">{message}</p>
    </div>
  );
}
