"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import getBirthdayData from "./get";
import { COOKIE_NAME, MAX_AGE } from "../_constants/constants";
import { BirthdayData } from "../_types/types";

const saveBirthdayData = async (formData: FormData): Promise<void> => {
  const fullname = formData.get("fullname") as string;
  const dateOfBirth = formData.get("date") as string;
  const comment = formData.get("comment") as string;

  if (!fullname || !dateOfBirth) {
    throw new Error("Nombre y fecha de nacimiento son requeridos");
  }

  const nameRegex = /^[\p{L}\s]+$/gu;
  if (!nameRegex.test(fullname)) {
    throw new Error("El nombre solo puede contener letras, tildes y espacios");
  }

  if (comment) {
    const commentRegex = /^[\p{L}0-9&@$*()\-;\?¿\s]+$/gu;
    if (!commentRegex.test(comment)) {
      throw new Error("El comentario contiene caracteres no permitidos");
    }
  }

  if (format(dateOfBirth, "yyyy-MM-dd") < "1900-01-01") {
    throw new Error("Favor ingresar una fecha válida");
  }



  const newBirthday: BirthdayData = {
    fullname,
    dateOfBirth,
    comment: comment || "",
  };

  const birthdays = await getBirthdayData();

  const updatedData = [...birthdays, newBirthday];

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, JSON.stringify(updatedData), {
    maxAge: MAX_AGE,
    path: "/",
    sameSite: "lax",
  });

  redirect("/");
};

export default saveBirthdayData;
