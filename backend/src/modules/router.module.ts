import { DynamicModule } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";

import { ContactsModule } from "src/contacts/contacts.module";

export const createRouterModule = (): DynamicModule => {
  return RouterModule.register([
    {
      path: "api",
      children: [
        {
          path: "contacts",
          module: ContactsModule,
        },
      ],
    },
  ]);
};
