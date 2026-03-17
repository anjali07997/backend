import firebaseAdmin from "../helpers/Firebase";
import _RS from "../helpers/ResponseHelper";
import User from "../models/User";

class NotificationService {
  async sendNotification(user, title) {
    try {
      const receiver = await User.findById(user);

      if (!receiver) {
        console.warn("User not found:", user);
        return;
      }

      const token = receiver?.deviceToken;

      // Basic token validation
      if (!token || typeof token !== 'string' || token.length < 100) {
        console.warn("Invalid or missing FCM token for user:", user, "Token:", token);
        return;
      }

      const message = {
        notification: {
          title: title,
          body: title,
        },
        token: token,
      };

      // Use await + try-catch to handle Firebase errors gracefully
      const response = await firebaseAdmin.messaging().send(message);
      console.log("Notification sent successfully:", response);
    } catch (error) {
      console.error("Error while sending notification:", error?.message || error);
    }
  }
}

export default new NotificationService();
