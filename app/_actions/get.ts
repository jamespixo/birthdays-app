"use server";

import { cookies } from "next/headers";
import { BirthdayData } from "../_types/types";
import { COOKIE_NAME } from "../_constants/constants";

const getBirthdayData = async (): Promise<BirthdayData[]> => {
  const cookieStore = await cookies();
  const data = cookieStore.get(COOKIE_NAME);

  if (!data?.value) {
    return [];
  }

  try {
    return JSON.parse(data.value);
  } catch (error) {
    console.error("Error parsing birthday data:", error);
    return [];
  }
};

export default getBirthdayData;
