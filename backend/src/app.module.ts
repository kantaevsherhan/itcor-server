import { Module } from "@nestjs/common";

import { ContactsModule } from "./contacts/contacts.module";

import { createDatabaseModule } from "./modules/database.module";
import { createRouterModule } from "./modules/router.module";

@Module({
  imports: [createRouterModule(), createDatabaseModule(), ContactsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
