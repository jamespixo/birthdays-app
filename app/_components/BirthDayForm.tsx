'use client'
import Form from "next/form";
import DatePickerInput from "./DatePickerInput";
import CommentTextarea from "./CommentTextarea";
import Fullname from "./Fullname";
import post from "../_actions/post";
import { Button } from "@/components/ui/button";

const BirthDayForm = () => {
  return (
    <Form className="flex flex-col gap-4 w-full max-w-xs" action={post}>
      <Fullname />
      <DatePickerInput />
      <CommentTextarea />
      <Button type="submit">Guardar</Button>
    </Form>
  );
};

export default BirthDayForm;
