import UserModel, { IUser } from "../database/models/user.model";
import { connectToDatabase } from "../database/mongoose";

export interface ClerkUserPayload {
  id: string;
  email_addresses?: { email_address: string }[];
  username?: string;
  profile_image_url?: string;
  first_name?: string;
  last_name?: string;
}

export async function createUser(payload: ClerkUserPayload) {
  try {
    await connectToDatabase();

    const userData: Partial<IUser> = {
      clerkId: payload.id,
      email: payload.email_addresses?.[0]?.email_address || "",
      username: payload.username || "",
      photo: payload.profile_image_url || "",
      firstName: payload.first_name || "",
      lastName: payload.last_name || "",
    };

    const newUser = await UserModel.create(userData);
    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

export async function updateUser(payload: ClerkUserPayload) {
  try {
    await connectToDatabase();

    const updatedUser = await UserModel.findOneAndUpdate(
      { clerkId: payload.id },
      {
        email: payload.email_addresses?.[0]?.email_address,
        username: payload.username,
        photo: payload.profile_image_url,
        firstName: payload.first_name,
        lastName: payload.last_name,
      },
      { new: true }
    );

    return updatedUser ? JSON.parse(JSON.stringify(updatedUser)) : null;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}

export async function deleteUser(payload: Pick<ClerkUserPayload, "id">) {
  try {
    await connectToDatabase();
    await UserModel.findOneAndDelete({ clerkId: payload.id });
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}
