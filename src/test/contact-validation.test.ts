import { describe, it, expect } from "vitest";
import { validateContact } from "@/components/portfolio/Contact";

const ok = { name: "Jane", email: "jane@example.com", subject: "Website", message: "I need a landing page." };

describe("contact form validation", () => {
  it("accepts a complete message", () => expect(validateContact(ok)).toEqual({}));
  it("rejects an invalid email", () => expect(validateContact({ ...ok, email: "jane@" }).email).toBeTruthy());
  it("requires all fields", () => {
    const e = validateContact({ name: "", email: "", subject: "", message: "" });
    expect(Object.keys(e).sort()).toEqual(["email", "message", "name", "subject"]);
  });
});
