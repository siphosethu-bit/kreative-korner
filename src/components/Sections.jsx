// src/components/Sections.jsx
function Pane({ id, title, blurb, children }) {
  return (
    <section id={id} className="kk-pane">
      <div className="kk-pane-inner">
        <h2>{title}</h2>
        {blurb && <p className="kk-pane-blurb">{blurb}</p>}
        {children}
      </div>
    </section>
  );
}
export default function Sections(){
  return (
    <>
      <Pane id="art" title="Art" blurb="Visual stories, exhibitions, mixed media."></Pane>
      <Pane id="lifestyle" title="Lifestyle" blurb="City guides, culture diaries, creative living."></Pane>
      <Pane id="music" title="Music" blurb="Amapiano, hip-hop, house — releases, interviews, sets."></Pane>
      <Pane id="sports" title="Sports" blurb="Athlete profiles, street courts, community games."></Pane>
      <Pane id="style" title="Style" blurb="Runway to sidewalk — fits, designers, streetwear."></Pane>
      <Pane id="contact" title="Get In Touch" blurb="Bookings, press, partnerships.">
        <form className="kk-form" onSubmit={(e)=>e.preventDefault()}>
          <div className="row">
            <input placeholder="Your name" required />
            <input placeholder="Email" type="email" required />
          </div>
          <textarea rows="6" placeholder="Tell us about your project or request…" required />
          <button>Send</button>
        </form>
      </Pane>
    </>
  );
}
