import H1 from "@/components/typography-new/h1";
import H2 from "@/components/typography-new/h2";
import H3 from "@/components/typography-new/h3";
import H4 from "@/components/typography-new/h4";
import H5 from "@/components/typography-new/h5";
import H6 from "@/components/typography-new/h6";
import SubtitleLarge from "@/components/typography-new/subtitle-large";
import SubtitleSmall from "@/components/typography-new/subtitle-small";
import SubtitleExtraSmall from "@/components/typography-new/subtitle-extra-small";
import BodyLarge from "@/components/typography-new/body-large";
import BodySmall from "@/components/typography-new/body-small";

export default function TypographyExamplePage() {
    return (
        <section className="wrap">
            <div className="py-8">
                <div className="mb-4">
                    <H1>Heading 1</H1>
                </div>
                <div className="mb-4">
                    <H2>Heading 2</H2>
                </div>
                <div className="mb-4">
                    <H3>Heading 3</H3>
                </div>
                <div className="mb-4">
                    <H4>Heading 4</H4>
                </div>
                <div className="mb-4">
                    <H5>Heading 5</H5>
                </div>
                <div className="mb-4">
                    <H6>Heading 6</H6>
                </div>
                <div className="mb-4">
                    <SubtitleLarge>Subtitle Large</SubtitleLarge>
                </div>
                <div className="mb-4">
                    <SubtitleSmall>Subtitle Small</SubtitleSmall>
                </div>
                <div className="mb-4">
                    <SubtitleExtraSmall>Subtitle Extra Small</SubtitleExtraSmall>
                </div>
                <div className="mb-4">
                    <BodyLarge>Body Large</BodyLarge>
                </div>
                <div className="mb-4">
                    <BodySmall>Body Small</BodySmall>
                </div>
            </div>
        </section>
    );
}