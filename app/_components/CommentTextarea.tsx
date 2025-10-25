import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CommentTextarea = () => {
  const [comment, setComment] = useState("");
  return (
    <>
      <Label htmlFor="comment" className="px-1">
        Comentario
      </Label>
      <Textarea
        id="comment"
        name="comment"
        placeholder="Escribe tu mensaje aquí."
        value={comment}
        onChange={(e) => {
          const value = e.target.value.replace(/[^\p{L}0-9&@$*()\-;\?¿\s]/gu, "");
          setComment(value);
        }}
      />
    </>
  );
};

export default CommentTextarea;
