import H1 from "@/components/typography/h1";
import RichTextEditor from "@/components/examples/RichTextEditor";

export default function ExamplesPage() {
  return (
    <section className="wrap">
      <div className="py-8">
        <H1 className="mb-4">Lexical Editor</H1>
        <RichTextEditor />
      </div>
    </section>
  );
}
