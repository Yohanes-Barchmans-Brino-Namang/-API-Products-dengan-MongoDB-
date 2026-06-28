import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TodoDocument = HydratedDocument<Todo>;

@Schema({ timestamps: true })  // otomatis tambah createdAt & updatedAt
export class Todo {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ default: false })
  completed!: boolean;

  @Prop({ default: 'low', enum: ['low', 'medium', 'high'] })
  priority!: string;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);