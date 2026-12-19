import { jsx, jsxs } from "react/jsx-runtime";
import { Beams } from "./Beams.js";
import { cx } from "./cx.js";
function LightFooter({ question, word, href, external = false, wordHint, children, className, ...rest }) {
  return /* @__PURE__ */ jsxs("footer", { className: cx("jb-light-footer", className), ...rest, children: [
    /* @__PURE__ */ jsx(Beams, { variant: "footer", start: 40 }),
    /* @__PURE__ */ jsx("p", { className: "jb-light-footer__question", children: question }),
    /* @__PURE__ */ jsxs("a", { className: "jb-light-footer__word", "data-glow": true, href, ...external ? { target: "_blank", rel: "noreferrer" } : {}, children: [
      word,
      wordHint && /* @__PURE__ */ jsxs("span", { className: "jb-visually-hidden", children: [
        "\xA0",
        "(",
        wordHint,
        ")"
      ] })
    ] }),
    children && /* @__PURE__ */ jsx("div", { className: "jb-light-footer__end", children })
  ] });
}
export {
  LightFooter
};
