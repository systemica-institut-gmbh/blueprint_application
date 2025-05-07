"use client";

import { useState } from "react";
import { SerializedEditorState } from "lexical";
import { LexicalEditor } from "@/components/blocks/LexicalEditor/editor";
import LexicalPreview from "@/components/blocks/LexicalEditor/preview";
import H1 from "@/components/portal/typography/h1";
import H4 from "@/components/portal/typography/h4";

const initialValue = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: "Hello World 🚀",
            type: "text",
            version: 1,
          },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        type: "paragraph",
        version: 1,
      },
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: "Hello World 🚀",
            type: "text",
            version: 1,
          },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        type: "heading",
        tag: "h5",
        version: 1,
      },
    ],
    direction: "ltr",
    format: "",
    indent: 0,
    type: "root",
    version: 1,
  },
} as unknown as SerializedEditorState;

export default function ExamplesPage() {
  const [editorState, setEditorState] =
    useState<SerializedEditorState>(initialValue);

  return (
    <section className="wrap">
      <div className="py-8">
        <H1 className="mb-4">Lexical Editor</H1>
        <LexicalEditor
          editorSerializedState={editorState}
          onSerializedChange={(value) => setEditorState(value)}
        />
        <H4 className="my-4 text-center">Preview</H4>
        <LexicalPreview editorState={editorState} />
      </div>
    </section>
  );
}
