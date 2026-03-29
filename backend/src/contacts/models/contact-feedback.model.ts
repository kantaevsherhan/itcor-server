import { Column, DataType, Model, Table } from "sequelize-typescript";

export interface IContactFeedbackCreationAttributes {
  firstName: string;
  phoneNumber: string;
  email: string;
  message: string;
}

@Table({
  tableName: "contact_feedbacks",
  timestamps: true,
})
export class ContactFeedback extends Model<
  ContactFeedback,
  IContactFeedbackCreationAttributes
> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  id!: number;

  @Column({
    type: DataType.STRING(30),
    allowNull: false,
  })
  firstName!: string;

  @Column({
    type: DataType.STRING(30),
    allowNull: false,
  })
  phoneNumber!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  email!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  message!: string;
}
