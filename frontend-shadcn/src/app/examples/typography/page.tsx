import * as AppTypography from "@/components/app/typography";
import * as WebTypography from "@/components/web/typography";

export default function TypographyExamplePage() {
    return (
        <section className="wrap py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {/* App Typography */}
                <div>
                    <AppTypography.H1 className="mb-4">App Heading 1</AppTypography.H1>
                    <AppTypography.H2 className="mb-4">App Heading 2</AppTypography.H2>
                    <AppTypography.H3 className="mb-4">App Heading 3</AppTypography.H3>
                    <AppTypography.H4 className="mb-4">App Heading 4</AppTypography.H4>
                    <AppTypography.H5 className="mb-4">App Heading 5</AppTypography.H5>
                    <AppTypography.H6 className="mb-4">App Heading 6</AppTypography.H6>
                    <AppTypography.SubtitleLarge className="mb-4">App Subtitle Large</AppTypography.SubtitleLarge>
                    <AppTypography.SubtitleSmall className="mb-4">App Subtitle Small</AppTypography.SubtitleSmall>
                    <AppTypography.SubtitleExtraSmall className="mb-4">App Subtitle Extra Small</AppTypography.SubtitleExtraSmall>
                    <AppTypography.BodyLarge className="mb-4">App Body Large</AppTypography.BodyLarge>
                    <AppTypography.BodySmall className="mb-4">App Body Small</AppTypography.BodySmall>
                </div>

                {/* Web Typography */}
                <div>
                    <WebTypography.H1 className="mb-4">Web Heading 1</WebTypography.H1>
                    <WebTypography.H2 className="mb-4">Web Heading 2</WebTypography.H2>
                    <WebTypography.H3 className="mb-4">Web Heading 3</WebTypography.H3>
                    <WebTypography.H4 className="mb-4">Web Heading 4</WebTypography.H4>
                    <WebTypography.H5 className="mb-4">Web Heading 5</WebTypography.H5>
                    <WebTypography.H6 className="mb-4">Web Heading 6</WebTypography.H6>
                    <WebTypography.SubtitleLarge className="mb-4">Web Subtitle Large</WebTypography.SubtitleLarge>
                    <WebTypography.SubtitleSmall className="mb-4">Web Subtitle Small</WebTypography.SubtitleSmall>
                    <WebTypography.SubtitleExtraSmall className="mb-4">Web Subtitle Extra Small</WebTypography.SubtitleExtraSmall>
                    <WebTypography.BodyLarge className="mb-4">Web Body Large</WebTypography.BodyLarge>
                    <WebTypography.BodySmall className="mb-4">Web Body Small</WebTypography.BodySmall>
                    <WebTypography.Link className="mb-4">Web Link</WebTypography.Link>
                </div>
            </div>
        </section>
    );
}