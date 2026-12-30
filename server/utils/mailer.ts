import { useRuntimeConfig } from "nuxt/server";
import { SMTPClient } from "emailjs";

export const createMailClient = () => {
    const config = useRuntimeConfig();

    return new SMTPClient({
        user: config.emailId + "",
        password: config.emailPassword + "",
        host: 'smtp.gmail.com',
        port: 465,
        ssl: true,
    });
}
