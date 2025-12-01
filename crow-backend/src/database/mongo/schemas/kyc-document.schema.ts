import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type KycDocumentDocument = KycDocument & Document;

export enum KycStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Schema({ timestamps: true })
export class KycDocument {
  @Prop({ required: true })
  userId: number; // lo conectas con el User de Postgres

  @Prop({ required: true })
  type: string; // 'dni_front', 'dni_back', 'selfie', 'proof_of_address', etc.

  @Prop({ required: true })
  fileKey: string; // key en S3 (ej: private/kyc/1/...)
  
  @Prop({ required: true })
  fileUrl: string; // URL base o presigned que guardes

  @Prop({ enum: KycStatus, default: KycStatus.PENDING })
  status: KycStatus;

  @Prop()
  reviewerId?: number; // admin que revisó

  @Prop()
  rejectionReason?: string;
}

export const KycDocumentSchema = SchemaFactory.createForClass(KycDocument);
