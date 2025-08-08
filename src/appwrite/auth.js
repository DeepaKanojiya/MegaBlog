import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        return await this.login({ email, password }); // auto-login after sign-up
      }
      return userAccount;
    } catch (error) {
      console.error("❌ Failed to create account:", error.message);
      throw new Error(`Create account error: ${error.message}`);
    }
  }

async login({ email, password }) {
  try {
   

    return await this.account.createEmailPasswordSession(email, password);
  } catch (error) {
    console.error("❌ Login failed:", error.message);
    throw new Error(`Login error: ${error.message}`);
  }
}
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.warn("⚠️ No current user or session expired.");
      return null;
    }
  }

  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.error("❌ Logout failed:", error.message);
      throw new Error(`Logout error: ${error.message}`);
    }
  }

  async checkSession() {
    const user = await this.getCurrentUser();
    return !!user;
  }

  // Optional: Password recovery
  async resetPassword(email) {
    try {
      return await this.account.createRecovery(email, conf.recoveryRedirectUrl);
    } catch (error) {
      console.error("❌ Password reset failed:", error.message);
      throw new Error(`Reset password error: ${error.message}`);
    }
  }

  // Optional: Update name
  async updateName(newName) {
    try {
      return await this.account.updateName(newName);
    } catch (error) {
      console.error("❌ Name update failed:", error.message);
      throw new Error(`Update name error: ${error.message}`);
    }
  }
}

// ✅ Export as Singleton
const authService = new AuthService();
export default authService;
