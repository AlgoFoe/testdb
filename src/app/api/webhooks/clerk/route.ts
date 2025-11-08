import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest } from "next/server";
import { ClerkUserPayload, createUser, deleteUser, updateUser } from "../../../../../lib/actions/user.actions";

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);

    const eventType = evt.type;
    const data = evt.data as ClerkUserPayload;

    switch (eventType) {
      case "user.created":
        await createUser(data);
        console.log("User created:", data.id);
        break;

      case "user.updated":
        await updateUser(data);
        console.log("User updated:", data.id);
        break;

      case "user.deleted":
        await deleteUser(data);
        console.log("User deleted:", data.id);
        break;

      default:
        console.log(`Unhandled Clerk event type: ${eventType}`);
    }

    return new Response("Webhook processed successfully", { status: 200 });
  } catch (err) {
    console.error("Error verifying Clerk webhook:", err);
    return new Response("Webhook verification failed", { status: 400 });
  }
}
