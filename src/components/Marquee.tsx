import { marqueeItems } from "../data";

// the list is rendered twice so the -50% translate loops seamlessly
const Marquee = () => (
  <div
    aria-hidden="true"
    className="marquee overflow-hidden border-y border-line bg-glass py-5 backdrop-blur"
  >
    <div className="marquee-track">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center">
          {marqueeItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-8 pr-8 font-display text-3xl font-semibold tracking-tight text-muted sm:text-5xl sm:pr-12 sm:gap-12"
            >
              {item}
              <span className="text-accent-2">/</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default Marquee;
