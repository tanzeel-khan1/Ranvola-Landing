"use client";

import { LuX, LuPlay, LuStar, LuArrowRight, LuRotateCcw } from "react-icons/lu";
import { useState, useRef } from "react";

export default function ReviewDemo() {
  const dialog = useRef(null);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <>
      <button type="button" className="btn g" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <LuPlay aria-hidden="true" /> Try review demo
      </button>
      <dialog ref={dialog} className="reviewDialog" aria-label="Try a client review">
        <button type="button" className="closeReview" aria-label="Close demo" onClick={() => dialog.current.close()}><LuX /></button>
      <div className="reviewSheet">
        <div className="demoLabel">Ranvola <span>Client view · Demo</span></div>
        <div className="monogram" aria-hidden="true">AM</div>
        <h3>How was your experience?</h3>
        <div className="agentName">Alex Morgan · Estate agent</div>
        <div className="rating" role="group" aria-label="Choose a rating" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map(n => (
            <button key={n} type="button" aria-label={n === 1 ? "1 star" : n + " stars"}
              aria-pressed={rating === n} disabled={done}
              onMouseEnter={() => !done && setHover(n)}
              onClick={() => setRating(n)}>
              <LuStar aria-hidden="true" fill={n <= (hover || rating) ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {done ? (
            <p className="demoResult">In Ranvola, your {rating}-star review would now go to the team for checking.</p>
          ) : (
            <textarea aria-label="Sample feedback" maxLength={300} placeholder="Write a few words about your experience…" />
          )}
        </div>
        <button className="demoAction" type="button" onClick={() => { setHover(0); setDone(!done); }}>
          {done ? <>Try again <LuRotateCcw aria-hidden="true" /></> : <>Try submitting a review <LuArrowRight aria-hidden="true" /></>}
        </button>
        <small>No sign-up or password · Nothing is sent</small>
      </div>
    </dialog>
    </>
  );
}
