import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";

import { ContactsService } from "./contacts.service";
import { ContactsController } from "./contacts.controller";

import { ContactFeedback } from "./models/contact-feedback.model";

@Module({
  imports: [SequelizeModule.forFeature([ContactFeedback])],
  providers: [ContactsService],
  controllers: [ContactsController],
})
export class ContactsModule {}
