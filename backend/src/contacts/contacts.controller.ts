import { Body, Controller, Post } from "@nestjs/common";

import { ContactsService } from "./contacts.service";
import { CreateContactFeedbackDto } from "./dto/create-contact-feedback.dto";

@Controller()
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Post("/create-user-contact-feedback")
  async createUserContactFeedback(@Body() dto: CreateContactFeedbackDto) {
    return await this.contactsService.createUserContactFeedback(dto);
  }
}
