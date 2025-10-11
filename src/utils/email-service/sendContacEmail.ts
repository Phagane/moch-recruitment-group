import emailjs from "@emailjs/browser";

export interface IEmailData {
  name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
}

export const sendContactEmail = async (data: IEmailData) => {
  try {
    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      {
        user_name: data.name,
        user_email: data.email,
        subject: data.subject,
        service_interest: data.service,
        message: data.message,
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    );
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error };
  }
};
