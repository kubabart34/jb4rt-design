import { jsx, jsxs } from "react/jsx-runtime";
import { Beams } from "./Beams.js";
import { cx } from "./cx.js";
function LightHero({ title, lead, leadClassName, pauseLabel, playLabel, contentProps, className, ...rest }) {
  return /* @__PURE__ */ jsxs("section", { className: cx("jb-light-hero", className), ...rest, children: [
    /* @__PURE__ */ jsx(Beams, { variant: "hero", pauseLabel, playLabel }),
    /* @__PURE__ */ jsxs("div", { ...contentProps, className: cx("jb-light-hero__content", contentProps?.className), children: [
      title,
      lead && /* @__PURE__ */ jsx("p", { className: cx("jb-light-hero__lead", leadClassName), children: lead })
    ] })
  ] });
}
export {
  LightHero
};
