// src/ai/flows/order-update-notifications.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending order update notifications to customers via email/SMS.
 *
 * - `sendOrderUpdateNotification`: Sends an order update notification.
 * - `SendOrderUpdateNotificationInput`: The input type for the `sendOrderUpdateNotification` function.
 * - `SendOrderUpdateNotificationOutput`: The return type for the `sendOrderUpdateNotification` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendOrderUpdateNotificationInputSchema = z.object({
  orderId: z.string().describe('The ID of the order.'),
  customerId: z.string().describe('The ID of the customer.'),
  status: z.string().describe('The new status of the order.'),
  email: z.string().email().describe('The email address of the customer.'),
  phoneNumber: z.string().describe('The phone number of the customer.'),
});

export type SendOrderUpdateNotificationInput = z.infer<typeof SendOrderUpdateNotificationInputSchema>;

const SendOrderUpdateNotificationOutputSchema = z.object({
  emailSent: z.boolean().describe('Whether the email notification was sent successfully.'),
  smsSent: z.boolean().describe('Whether the SMS notification was sent successfully.'),
});

export type SendOrderUpdateNotificationOutput = z.infer<typeof SendOrderUpdateNotificationOutputSchema>;

export async function sendOrderUpdateNotification(input: SendOrderUpdateNotificationInput): Promise<SendOrderUpdateNotificationOutput> {
  return sendOrderUpdateNotificationFlow(input);
}

const sendNotificationPrompt = ai.definePrompt({
  name: 'sendNotificationPrompt',
  input: {schema: SendOrderUpdateNotificationInputSchema},
  prompt: `You are responsible for informing customers about the status of their orders.
Order ID: {{{orderId}}}
Customer ID: {{{customerId}}}
New Status: {{{status}}}

Send an email and SMS to the customer with the provided email and phone number, informing them about the order status. Be concise and professional.

Output format: JSON { emailSent: true/false, smsSent: true/false }`,
  output: {schema: SendOrderUpdateNotificationOutputSchema},
});

const sendOrderUpdateNotificationFlow = ai.defineFlow(
  {
    name: 'sendOrderUpdateNotificationFlow',
    inputSchema: SendOrderUpdateNotificationInputSchema,
    outputSchema: SendOrderUpdateNotificationOutputSchema,
  },
  async input => {
    // Here, you would integrate with your actual email and SMS services.
    // For this example, we'll simulate sending the notifications.

    // Call prompt to allow LLM to generate the content of the message. Then send it with an actual service.
    const {output} = await sendNotificationPrompt(input);

    // Simulate sending email
    const emailSent = Math.random() < 0.9; // Simulate 90% success rate
    // Simulate sending SMS
    const smsSent = Math.random() < 0.8; // Simulate 80% success rate

    return {
      emailSent: emailSent && output?.emailSent || false,
      smsSent: smsSent && output?.smsSent || false,
    };
  }
);
