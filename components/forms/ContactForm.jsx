import { useState } from 'react';
import emailjs from '@emailjs/browser';

const initialForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
};

export default function ContactForm() {
    const [formData, setFormData] = useState(initialForm);
    const [status, setStatus] = useState({
        type: '',
        message: '',
    });
    const [isSending, setIsSending] = useState(false);
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus({ type: '', message: '' });
        setIsSending(true);

        try {
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    to_email: 'luiseogara.dev@gmail.com'
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
            );

            setStatus({
                type: 'success',
                message: 'Your message has been sent successfully. Thank you for reaching out!',
            });

            setFormData(initialForm);
        } catch (error) {
            console.error('EmailJS error:', error);

            setStatus({
                type: 'error',
                message: 'Something went wrong. Please try again or contact me directly by email.'
            });
        } finally {
            setIsSending(false);
        }
    };

    const inputStyles = 'mt-2 w-full rounded-lg border border-white/10 bg-[#0E2042] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#AAB7C9]/50 focus:border-[#4371AC]';

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label htmlFor="name" className="text-sm font-medium text-white">
                    Your Name
                </label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputStyles}
                    required
                />
            </div>

            <div>
                <label htmlFor="email" className="text-sm font-medium text-white">
                    Email Address
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputStyles}
                    required
                />
            </div>

            <div>
                <label htmlFor="subject" className="text-sm font-medium text-white">
                    Subject
                </label>
                <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What type of website are you looking for?"
                    className={inputStyles}
                    required
                />
            </div>

            <div>
                <label htmlFor="message" className="text-sm font-medium text-white">
                    Message
                </label>

                <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your project..."
                    className={`${inputStyles} resize-none`}
                    required
                />
            </div>

            {status.message && (
                <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm ${
                        status.type === 'success' ? 'text-green-400' : 'text-red-400'
                    }`}
                >
                    {status.message}
                </p>
            )}

            <button
                type='submit'
                disabled={isSending}
                className="w-full rounded-lg bg-[#295287] px-4 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4371AC] disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSending ? 'Sending Message...' : 'Send Message'}
            </button>
        </form>
    );
}