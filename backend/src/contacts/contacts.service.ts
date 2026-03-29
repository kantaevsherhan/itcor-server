import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import { ContactFeedback } from "./models/contact-feedback.model";
import { CreateContactFeedbackDto } from "./dto/create-contact-feedback.dto";

@Injectable()
export class ContactsService {
  constructor(
    @InjectModel(ContactFeedback)
    private readonly contactFeedbackModel: typeof ContactFeedback,
  ) {}

  async createUserContactFeedback(dto: CreateContactFeedbackDto) {
    this.contactFeedbackModel.create(dto);
  }
}
