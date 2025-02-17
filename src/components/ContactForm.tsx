"use client";
import { useState } from "react";
import * as Form from "@radix-ui/react-form";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    // HIT API ROUTE send-email
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setStatus("Error sending message.");
    }
  };

  return (
    <Form.Root onSubmit={handleSubmit} className="space-y-4">
      <Form.Field name="email">
        <div className="flex flex-col gap-2">
          <Form.Label className="font-medium">Email</Form.Label>
          <Form.Control asChild>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border rounded p-2 w-full"
            />
          </Form.Control>
          <Form.Message match="valueMissing" className="text-red-500 text-sm">
            Please enter your email
          </Form.Message>
          <Form.Message match="typeMismatch" className="text-red-500 text-sm">
            Please enter a valid email
          </Form.Message>
        </div>
      </Form.Field>

      <Form.Field name="message">
        <div className="flex flex-col gap-2">
          <Form.Label className="font-medium">Message</Form.Label>
          <Form.Control asChild>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="border rounded p-2 w-full min-h-[100px]"
            />
          </Form.Control>
          <Form.Message match="valueMissing" className="text-red-500 text-sm">
            Please enter your message
          </Form.Message>
        </div>
      </Form.Field>

      <Form.Submit asChild>
        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors">
          Send Message
        </button>
      </Form.Submit>

      {status && <p className="text-sm mt-2">{status}</p>}
    </Form.Root>
  );
}
