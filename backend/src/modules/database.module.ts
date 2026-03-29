import { DynamicModule } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";

import { ContactFeedback } from "src/contacts/models/contact-feedback.model";

export const createDatabaseModule = (): DynamicModule => {
  return SequelizeModule.forRoot({
    dialect: "postgres",

    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),

    username: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,

    models: [ContactFeedback],
  });
};
