import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;

if (!RESEND_API_KEY && process.env.NODE_ENV === 'production') {
    console.warn("RESEND_API_KEY is missing");
}

const resend = new Resend(RESEND_API_KEY || 're_123'); // Fallback for build time if needed

interface SendContactEmailParams {
    name: string;
    email: string;
    message: string;
    locale?: string;
}

const TEMPLATES: Record<string, (name: string) => { subject: string; html: string }> = {
    ru: (name) => ({
        subject: `Спасибо за ваше сообщение`,
        html: `
        <p>Привет ${name},</p>
        <p>Спасибо, что связались со мной через портфолио. Я получил ваше сообщение и отвечу вам в ближайшее время.</p>
        <br />
        <p>С уважением,</p>
        <p><strong>Джамшидбек Бойназаров</strong></p>
        <p>Senior Backend Engineer</p>
        `
    }),
    uz: (name) => ({
        subject: `Xabaringiz uchun rahmat`,
        html: `
        <p>Salom ${name},</p>
        <p>Portfolio orqali bog'langaningiz uchun rahmat. Xabaringizni qabul qildim va tez orada sizga javob qaytaraman.</p>
        <br />
        <p>Hurmat bilan,</p>
        <p><strong>Jamshidbek Boynazarov</strong></p>
        <p>Senior Backend Engineer</p>
        `
    }),
    en: (name) => ({
        subject: `Thanks for reaching out`,
        html: `
        <p>Hi ${name},</p>
        <p>Thanks for getting in touch through my portfolio. I've received your message and will get back to you as soon as possible.</p>
        <br />
        <p>Best regards,</p>
        <p><strong>Jamshidbek Boynazarov</strong></p>
        <p>Senior Backend Engineer</p>
        `
    })
};

export async function sendContactEmails({ name, email, message, locale = 'en' }: SendContactEmailParams) {
    // Validate Env Vars at runtime when function is called
    if (!RESEND_API_KEY) throw new Error("Missing RESEND_API_KEY");
    if (!CONTACT_FROM_EMAIL) throw new Error("Missing CONTACT_FROM_EMAIL");
    if (!CONTACT_TO_EMAIL) throw new Error("Missing CONTACT_TO_EMAIL");

    const timestamp = new Date().toLocaleString();
    const template = TEMPLATES[locale] ? TEMPLATES[locale](name) : TEMPLATES['en'](name);

    try {
        // 1. Send Notification to Owner
        await resend.emails.send({
            from: `Jamshidbek Portfolio <${CONTACT_FROM_EMAIL}>`,
            to: CONTACT_TO_EMAIL,
            subject: `New message from jamshiddev.uz (${locale.toUpperCase()})`,
            html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Language:</strong> ${locale.toUpperCase()}</p>
        <p><strong>Time:</strong> ${timestamp}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
        });

        // 2. Send Auto-Reply to Sender
        await resend.emails.send({
            from: `Jamshidbek Portfolio <${CONTACT_FROM_EMAIL}>`,
            to: email, // Reply to the user
            subject: template.subject,
            html: template.html,
        });

        return { success: true };
    } catch (error) {
        console.error("Resend Error:", error);
        throw new Error("Failed to send emails");
    }
}
