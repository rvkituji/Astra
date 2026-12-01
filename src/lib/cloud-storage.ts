"use server";

import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";

export const uploadImage = async (file: File) => {
  const fileName = randomUUID();
  const result = await put(`upload-images/${fileName}`, file, {
    access: "private",
    contentType: file.type,
  });

  return result.pathname;
};
