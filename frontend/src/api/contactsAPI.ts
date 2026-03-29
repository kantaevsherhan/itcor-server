import type { IContactFeedback } from "../types/contacts.ts";
import http from "./http.ts";

class ContactsAPI {
  async createFeedback(data: IContactFeedback) {
    return await http.post("/contacts/create-user-contact-feedback", data);
  }
}

export default new ContactsAPI();
