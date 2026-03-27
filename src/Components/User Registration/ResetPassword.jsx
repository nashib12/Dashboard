import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

function ResetPassword() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p></p>",
  });

  if (!editor) return null;

  return (
    <div className="h-60 w-60 border">
      <div className="prose prose-sm max-w-none">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

export default ResetPassword;
