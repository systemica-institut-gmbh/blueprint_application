import AppH1 from "@/components/app/typography/h1";
import AppH2 from "@/components/app/typography/h2";
import AppH3 from "@/components/app/typography/h3";
import AppH4 from "@/components/app/typography/h4";
import AppH5 from "@/components/app/typography/h5";
import AppH6 from "@/components/app/typography/h6";
import AppSubtitleLarge from "@/components/app/typography/subtitle-large";
import AppSubtitleSmall from "@/components/app/typography/subtitle-small";
import AppSubtitleExtraSmall from "@/components/app/typography/subtitle-extra-small";
import AppBodyLarge from "@/components/app/typography/body-large";
import AppBodySmall from "@/components/app/typography/body-small";

import WebH1 from "@/components/web/typography/h1";
import WebH2 from "@/components/web/typography/h2";
import WebH3 from "@/components/web/typography/h3";
import WebH4 from "@/components/web/typography/h4";
import WebH5 from "@/components/web/typography/h5";
import WebH6 from "@/components/web/typography/h6";
import WebSubtitleLarge from "@/components/web/typography/subtitle-large";
import WebSubtitleSmall from "@/components/web/typography/subtitle-small";
import WebSubtitleExtraSmall from "@/components/web/typography/subtitle-extra-small";
import WebBodyLarge from "@/components/web/typography/body-large";
import WebBodySmall from "@/components/web/typography/body-small";


export default function TypographyExamplePage() {
    return (
        <section className="wrap py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {/* App Typography */}
                <div>
                    <AppH1 className="mb-4">App Heading 1</AppH1>
                    <AppH2 className="mb-4">App Heading 2</AppH2>
                    <AppH3 className="mb-4">App Heading 3</AppH3>
                    <AppH4 className="mb-4">App Heading 4</AppH4>
                    <AppH5 className="mb-4">App Heading 5</AppH5>
                    <AppH6 className="mb-4">App Heading 6</AppH6>
                    <AppSubtitleLarge className="mb-4">App Subtitle Large</AppSubtitleLarge>
                    <AppSubtitleSmall className="mb-4">App Subtitle Small</AppSubtitleSmall>
                    <AppSubtitleExtraSmall className="mb-4">App Subtitle Extra Small</AppSubtitleExtraSmall>
                    <AppBodyLarge className="mb-4">App Body Large</AppBodyLarge>
                    <AppBodySmall className="mb-4">App Body Small</AppBodySmall>
                </div>

                {/* Web Typography */}
                <div>
                    <WebH1 className="mb-4">Web Heading 1</WebH1>
                    <WebH2 className="mb-4">Web Heading 2</WebH2>
                    <WebH3 className="mb-4">Web Heading 3</WebH3>
                    <WebH4 className="mb-4">Web Heading 4</WebH4>
                    <WebH5 className="mb-4">Web Heading 5</WebH5>
                    <WebH6 className="mb-4">Web Heading 6</WebH6>
                    <WebSubtitleLarge className="mb-4">Web Subtitle Large</WebSubtitleLarge>
                    <WebSubtitleSmall className="mb-4">Web Subtitle Small</WebSubtitleSmall>
                    <WebSubtitleExtraSmall className="mb-4">Web Subtitle Extra Small</WebSubtitleExtraSmall>
                    <WebBodyLarge className="mb-4">Web Body Large</WebBodyLarge>
                    <WebBodySmall className="mb-4">Web Body Small</WebBodySmall>
                </div>
            </div>
        </section>
    );
}