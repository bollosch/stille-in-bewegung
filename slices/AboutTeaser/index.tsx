import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `AboutTeaser`.
 */
export type AboutTeaserProps = SliceComponentProps<Content.AboutTeaserSlice>;

/**
 * Component for "About Teaser" Slices.
 */
const AboutTeaser: FC<AboutTeaserProps> = ({ slice }) => {
	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
		>
			Placeholder component for {slice.slice_type} (variation: {slice.variation}) slices.
			<br />
			<strong>You can edit this slice directly in your code editor.</strong>
		</section>
	)
};

export default AboutTeaser