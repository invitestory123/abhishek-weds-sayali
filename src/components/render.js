const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export const BLOOM_DIVIDER_SVG = `<svg viewBox="0 0 320 64" fill="none" aria-hidden="true">
  <path d="M8 34 C 60 18, 104 46, 150 32 M312 34 C 260 18, 216 46, 170 32" stroke="#7d927a" stroke-width="1.4" stroke-linecap="round"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(34 27) rotate(-30)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(62 30) rotate(25)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(90 34) rotate(-20)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(118 33) rotate(30)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(286 27) rotate(30)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(258 30) rotate(-25)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(230 34) rotate(20)" fill="#7d927a" fill-opacity=".75"></path>
  <path d="M0 0 C 5 -7 14 -8 18 -3 C 13 3 5 4 0 0 Z" transform="translate(202 33) rotate(-30)" fill="#7d927a" fill-opacity=".75"></path>
  <circle cx="46" cy="38" r="3.2" fill="#d7aaa7"></circle>
  <circle cx="46" cy="38" r="1.2" fill="#c9b17e"></circle>
  <circle cx="270" cy="38" r="3.2" fill="#d7aaa7"></circle>
  <circle cx="270" cy="38" r="1.2" fill="#c9b17e"></circle>
  <g transform="translate(160 32)">
    <ellipse cx="0" cy="-9" rx="6.5" ry="9.5" transform="rotate(0)" fill="#e8c4c1" stroke="#b7777f" stroke-width=".8"></ellipse>
    <ellipse cx="0" cy="-9" rx="6.5" ry="9.5" transform="rotate(72)" fill="#e8c4c1" stroke="#b7777f" stroke-width=".8"></ellipse>
    <ellipse cx="0" cy="-9" rx="6.5" ry="9.5" transform="rotate(144)" fill="#e8c4c1" stroke="#b7777f" stroke-width=".8"></ellipse>
    <ellipse cx="0" cy="-9" rx="6.5" ry="9.5" transform="rotate(216)" fill="#e8c4c1" stroke="#b7777f" stroke-width=".8"></ellipse>
    <ellipse cx="0" cy="-9" rx="6.5" ry="9.5" transform="rotate(288)" fill="#e8c4c1" stroke="#b7777f" stroke-width=".8"></ellipse>
    <circle r="4.2" fill="#c9b17e"></circle>
    <circle r="1.8" fill="#fbf7ef"></circle>
  </g>
</svg>`;

export function renderInvitation(config) {
  const {
    couple,
    copy,
    wedding,
    media,
    venue,
    dressCode,
    preWeddingEvents,
    program,
    rsvp,
    sections
  } = config;

  const waNumber = String(rsvp?.whatsappNumber || "").replace(/\D/g, "");
  const waDisplay = rsvp?.whatsappDisplay || (waNumber ? `+${waNumber}` : "");
  const directWaUrl = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(
        `Namaste! I would like to RSVP for ${couple.closingNames || `${couple.brideName} & ${couple.groomName}`}'s wedding celebrations.`
      )}`
    : "#";

  const galleryItems = Array.isArray(media.gallery) ? media.gallery : [];
  const closingNames = couple.closingNames
    ? escapeHtml(couple.closingNames).replace(/\s*&amp;\s*/g, " <span>&amp;</span> ")
    : `${escapeHtml(couple.brideName)} <span>&amp;</span> ${escapeHtml(couple.groomName)}`;

  return `
    <section class="hero" id="top" aria-label="Opening invitation">
      <video
        class="hero__video"
        id="intro-video"
        preload="auto"
        playsinline
        webkit-playsinline
        muted
        poster="${escapeHtml(media.introPoster)}"
      >
        <source src="${escapeHtml(media.introVideo)}" type="video/mp4" />
      </video>

      <img
        class="hero__poster-frame"
        id="hero-poster-frame"
        src="${escapeHtml(media.introPoster)}"
        alt=""
        aria-hidden="true"
      />

      <div class="botanical-corner botanical-corner--top" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="botanical-corner botanical-corner--bottom" aria-hidden="true"><i></i><i></i><i></i></div>

      <button class="music-control" id="music-control" type="button" aria-label="Turn music on">
        <span class="music-control__icon" aria-hidden="true">♪</span>
        <span class="music-control__label">Sound ready</span>
      </button>

      <button class="opening-gate" id="opening-gate" type="button" aria-label="Open wedding invitation"></button>

      <div class="hero__content" id="hero-content" aria-hidden="true">
        <p class="hero__kicker">${escapeHtml(copy.heroKicker)}</p>
        ${copy.heroInvitationLineOne ? `<p class="hero__intro">${escapeHtml(copy.heroInvitationLineOne)}</p>` : ""}

        <h1 class="hero__names">
          <span class="hero__person">
            <span class="hero__name">${escapeHtml(couple.brideName)}</span>
            <span class="hero__parents">${escapeHtml(couple.brideParents)}</span>
          </span>

          <span class="hero__ampersand">&amp;</span>

          <span class="hero__person">
            <span class="hero__name">${escapeHtml(couple.groomName)}</span>
            <span class="hero__parents">${escapeHtml(couple.groomParents)}</span>
          </span>
        </h1>

        ${copy.heroInvitationLineTwo ? `<p class="hero__intro hero__intro--after">${escapeHtml(copy.heroInvitationLineTwo)}</p>` : ""}
        ${copy.heroClosingLine ? `<p class="hero__closing-line">${escapeHtml(copy.heroClosingLine)}</p>` : ""}
      </div>

      <a class="scroll-cue" id="scroll-cue" href="#welcome" aria-label="Scroll to invitation details">
        <span>Scroll down</span><i></i>
      </a>
    </section>

    <audio id="background-music" src="${escapeHtml(media.backgroundMusic)}" preload="auto" loop></audio>

    ${
      sections.welcome
        ? `<section class="section verse-section reveal-on-scroll" id="welcome">
            <div class="section__inner section__inner--narrow">
              ${copy.bismillah ? `<p class="verse__bismillah" lang="ar" dir="rtl">${escapeHtml(copy.bismillah)}</p>` : ""}
              <p class="verse__text">${escapeHtml(copy.verseText)}</p>
              <p class="verse__ref">— ${escapeHtml(copy.verseReference)}</p>
            </div>
          </section>`
        : ""
    }

    ${
      sections.scratchReveal
        ? `<section class="section date-reveal reveal-on-scroll" id="date-reveal">
            <div class="section__inner">
              <p class="section-kicker" id="date-kicker">${escapeHtml(copy.dateIntro)}</p>
              <h2 id="date-heading">${escapeHtml(copy.datePrompt)}</h2>
              <p class="gesture-hint">Use your finger across the card</p>

              <div class="scratch-wrap" id="scratch-wrap">
                <div class="date-card" aria-live="polite">
                  <span class="date-card__flower" aria-hidden="true">❀</span>
                  <p class="date-card__eyebrow">You’re invited</p>
                  <p class="date-card__date">${escapeHtml(wedding.displayDate)}</p>
                  <div class="date-card__meta">
                    <span>${escapeHtml(wedding.day)}</span>
                    <i></i>
                    <span>${escapeHtml(wedding.time)}</span>
                  </div>
                  <p class="date-card__venue">${escapeHtml(venue.name)}</p>
                </div>
                <canvas id="scratch-canvas" aria-label="Reveal the wedding date" role="button" tabindex="0"></canvas>
              </div>

              <div class="petal-layer" id="petal-layer" aria-hidden="true"></div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.gallery && galleryItems.length
        ? `<section class="section gallery-section reveal-on-scroll" id="gallery">
            <div class="section__inner">
              <p class="section-kicker">${escapeHtml(copy.galleryKicker)}</p>
              <h2>${escapeHtml(copy.galleryTitle)}</h2>

              <div class="gallery" id="gallery-slider">
                <div class="gallery__track">
                  ${galleryItems
                    .map(
                      (item, idx) => `
                    <figure class="gallery__slide ${idx === 0 ? "is-active" : ""}" aria-hidden="${idx === 0 ? "false" : "true"}">
                      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || "")}" loading="lazy" />
                    </figure>`
                    )
                    .join("")}
                </div>

                ${
                  galleryItems.length > 1
                    ? `<div class="gallery__dots" aria-label="Choose gallery image">
                        ${galleryItems
                          .map(
                            (_, idx) => `
                          <button
                            type="button"
                            data-slide="${idx}"
                            aria-label="View image ${idx + 1}"
                            aria-current="${idx === 0 ? "true" : "false"}"
                            class="${idx === 0 ? "is-active" : ""}"
                          ></button>`
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.countdown
        ? `<section class="section countdown-section reveal-on-scroll" id="countdown">
            <div class="section__inner">
              <p class="section-kicker">${escapeHtml(copy.countdownKicker)}</p>
              <h2 id="countdown-heading">${escapeHtml(copy.countdownTitle)}</h2>
              <div class="countdown" id="countdown-clock" data-target="${escapeHtml(wedding.isoDateTime)}">
                ${["Days", "Hours", "Minutes", "Seconds"]
                  .map(
                    (unit) => `
                  <div class="countdown__unit">
                    <strong data-unit="${unit.toLowerCase()}">00</strong>
                    <span>${unit}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.timeline && Array.isArray(program) && program.length
        ? `<section class="section timeline-section reveal-on-scroll" id="timeline">
            <div class="section__inner section__inner--narrow">
              <p class="section-kicker">${escapeHtml(copy.timelineKicker)}</p>
              <h2>${escapeHtml(copy.timelineTitle)}</h2>
              <div class="timeline">
                ${program
                  .map(
                    (step, idx) => `
                  <article class="timeline__item">
                    <div class="timeline__marker"><span>${idx + 1}</span></div>
                    <div class="timeline__content">
                      <time>${escapeHtml(step.time)}</time>
                      <h3>${escapeHtml(step.title)}</h3>
                      <p>${escapeHtml(step.detail)}</p>
                    </div>
                  </article>`
                  )
                  .join("")}
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.venue
        ? `<section class="section venue-section reveal-on-scroll" id="venue">
            <div class="venue-card">
              <div class="venue-card__leaves" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
              <div class="venue-card__content">
                <p class="section-kicker">${escapeHtml(copy.venueKicker)}</p>
                <h2>${escapeHtml(copy.venueTitle)}</h2>
                <h3>${escapeHtml(venue.name)}</h3>
                <address>${escapeHtml(venue.address)}</address>
                <p>${escapeHtml(venue.note)}</p>
                <a class="button button--light" href="${escapeHtml(venue.mapsUrl)}" target="_blank" rel="noreferrer">View on Google Maps ↗</a>
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.dressCode
        ? `<section class="section dress-section reveal-on-scroll" id="dress-code">
            <div class="section__inner section__inner--narrow">
              <p class="section-kicker">${escapeHtml(copy.dressCodeKicker)}</p>
              <h2>${escapeHtml(copy.dressCodeTitle)}</h2>
              <h3>${escapeHtml(dressCode.title)}</h3>
              <p class="lead">${escapeHtml(dressCode.description)}</p>
              <div class="palette" aria-label="Suggested colour palette">
                ${(dressCode.palette || [])
                  .map(
                    (swatch, idx) =>
                      `<span style="--swatch:${escapeHtml(swatch)};--i:${idx - 2}" title="${escapeHtml(swatch)}"></span>`
                  )
                  .join("")}
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.preWeddingEvents && Array.isArray(preWeddingEvents) && preWeddingEvents.length
        ? `<section class="section events-section reveal-on-scroll" id="events">
            <div class="section__inner">
              <p class="section-kicker">${escapeHtml(copy.preWeddingKicker)}</p>
              <h2>${escapeHtml(copy.preWeddingTitle)}</h2>
              <div class="event-grid">
                ${preWeddingEvents
                  .map(
                    (ev, idx) => `
                  <article class="event-card">
                    <span class="event-card__flower" aria-hidden="true">❀</span>
                    <h3>${escapeHtml(ev.title)}</h3>
                    <p class="event-card__date">${escapeHtml(ev.date)}</p>
                    <p>${escapeHtml(ev.time)} · ${escapeHtml(ev.venue)}</p>
                    <small>${escapeHtml(ev.note)}</small>
                    <div class="event-card__actions">
                      <button type="button" class="event-card__cal" data-cal="${idx}">Add to calendar</button>
                      <a class="event-card__map" href="${escapeHtml(ev.mapsUrl)}" target="_blank" rel="noreferrer">View on Google Maps ↗</a>
                    </div>
                  </article>`
                  )
                  .join("")}
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.gifts
        ? `<section class="section gifts-section reveal-on-scroll" id="gifts">
            <div class="section__inner section__inner--narrow">
              <div class="gift-icon" aria-hidden="true">♡</div>
              <h2>${escapeHtml(copy.giftsTitle)}</h2>
              <p class="lead">${escapeHtml(copy.giftsBody)}</p>
            </div>
          </section>`
        : ""
    }

    ${
      sections.rsvp && waNumber
        ? `<section class="section rsvp-section reveal-on-scroll" id="rsvp">
            <div class="section__inner section__inner--narrow">
              ${copy.rsvpKicker ? `<p class="section-kicker">${escapeHtml(copy.rsvpKicker)}</p>` : ""}
              <h2>${escapeHtml(copy.rsvpTitle || "Will you celebrate with us?")}</h2>
              ${copy.rsvpSubtitle ? `<p class="rsvp-subtitle">${escapeHtml(copy.rsvpSubtitle)}</p>` : ""}

              <div class="rsvp-card">
                <form class="rsvp-form" id="rsvp-form" novalidate>
                  <label>
                    <span>Your Full Name</span>
                    <input type="text" name="guestName" placeholder="Enter your name" required />
                  </label>

                  <fieldset>
                    <legend>Will you be attending?</legend>
                    <div class="choice-row">
                      <label class="choice">
                        <input type="radio" name="attendance" value="Joyfully Accepts" checked />
                        <span>Joyfully Accepts</span>
                      </label>
                      <label class="choice">
                        <input type="radio" name="attendance" value="Regretfully Declines" />
                        <span>Regretfully Declines</span>
                      </label>
                    </div>
                  </fieldset>

                  <label>
                    <span>Number of Guests</span>
                    <select name="guestCount">
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests" selected>2 Guests</option>
                      <option value="3 Guests">3 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="5+ Guests">5+ Guests</option>
                    </select>
                  </label>

                  ${
                    Array.isArray(preWeddingEvents) && preWeddingEvents.length
                      ? `<fieldset>
                          <legend>Events Attending</legend>
                          <div class="check-grid">
                            ${preWeddingEvents
                              .map(
                                (ev) => `
                              <label class="check">
                                <input type="checkbox" name="events" value="${escapeHtml(ev.title)}" checked />
                                <span>${escapeHtml(ev.title)}</span>
                              </label>`
                              )
                              .join("")}
                          </div>
                        </fieldset>`
                      : ""
                  }

                  <label>
                    <span>Message or Blessings (Optional)</span>
                    <textarea name="message" rows="3" placeholder="Share your warm wishes for Sayali &amp; Abhishek"></textarea>
                  </label>

                  <button type="submit" class="button button--rose button--full">
                    Send RSVP on WhatsApp ↗
                  </button>

                  <p class="form-status" id="rsvp-status" role="status" aria-live="polite"></p>
                  <p class="form-note">
                    Or message directly on WhatsApp:
                    <a class="rsvp-direct-link" href="${escapeHtml(directWaUrl)}" target="_blank" rel="noreferrer">${escapeHtml(waDisplay)} ↗</a>
                  </p>
                </form>
              </div>
            </div>
          </section>`
        : ""
    }

    ${
      sections.closing
        ? `<footer class="closing" id="closing">
            <div class="closing__botanical" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            <div class="closing__content reveal-on-scroll">
              <p class="section-kicker">${escapeHtml(copy.closingKicker)}</p>
              <h2>${escapeHtml(copy.closingTitle)}</h2>
              <p>${escapeHtml(copy.closingBody)}</p>
              <div class="closing__names">${closingNames}</div>
              <time>${escapeHtml(wedding.displayDate)}</time>
              <a href="#top" class="back-to-top">Back to the beginning ↑</a>
            </div>
          </footer>`
        : ""
    }
  `;
}
