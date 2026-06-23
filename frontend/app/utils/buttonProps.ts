import type { PropType } from "vue";

type Buttontype = "button" | "submit" | "reset";
type Buttonhover = "translate" | "line" | "default";

export const buttonsProps = {
	buttonType: {
		type: String as PropType<Buttontype>,
		default: "button",
	},
	buttonDisabled: { type: Boolean, default: false },
	buttonHover: { type: String as PropType<Buttonhover>, default: "default" },
};
