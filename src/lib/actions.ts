// src/lib/actions.ts
'use server';

import { sendOrderUpdateNotification } from '@/ai/flows/order-update-notifications';
import { revalidatePath } from 'next/cache';
import type { Order } from './types';

export async function updateOrderStatus(order: Order, newStatus: Order['status']) {
  console.log(`Updating order ${order.id} to status ${newStatus}`);

  // In a real application, you would add logic here to update the order status in your database (e.g., Firestore).
  // For this example, we'll assume the update is successful.

  console.log('Sending notification to customer...');
  try {
    const notificationResult = await sendOrderUpdateNotification({
      orderId: order.id,
      customerId: order.customerId,
      status: newStatus,
      email: order.customerEmail,
      phoneNumber: order.customerPhone,
    });

    console.log('Notification result:', notificationResult);

    if (!notificationResult.emailSent && !notificationResult.smsSent) {
        throw new Error("Both email and SMS notifications failed to send.");
    }
    
  } catch (error) {
    console.error('Failed to send notification:', error);
    // In a real app, you would handle this error more gracefully, e.g., by returning an error message to the client.
    return { success: false, message: 'Failed to send notification.' };
  }

  // Revalidate the paths to ensure the UI is updated with the new order status.
  revalidatePath(`/admin/orders/${order.id}`);
  revalidatePath('/admin/orders');

  return { success: true, message: `Order status updated to ${newStatus} and notification sent.` };
}
