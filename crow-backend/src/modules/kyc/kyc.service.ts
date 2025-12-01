import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  KycDocument,
  KycDocumentDocument,
  KycStatus,
} from '../../database/mongo/schemas/kyc-document.schema';
import { S3Service } from 'src/database/s3/s3.service';

@Injectable()
export class KycService {
  constructor(
    @InjectModel(KycDocument.name)
    private readonly kycModel: Model<KycDocumentDocument>,
    private readonly s3Service: S3Service,
  ) {}

  // Usuario sube un documento KYC
  async uploadKycDocument(
    userId: number,
    type: string,
    file: Express.Multer.File,
  ) {
    const filename = `kyc/${userId}/${type}-${Date.now()}-${file.originalname}`;

    const url = await this.s3Service.uploadFile(
      file.buffer,
      filename,
      false, // privado
      file.mimetype,
    );

    const doc = await this.kycModel.create({
      userId,
      type,
      fileKey: filename,
      fileUrl: url,
      status: KycStatus.PENDING,
    });

    return doc;
  }

  // Estado KYC del usuario (simple: si tiene docs y su estado)
  async getUserKycStatus(userId: number) {
    const docs = await this.kycModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    // Ejemplo de resumen simple
    const hasPending = docs.some((d) => d.status === KycStatus.PENDING);
    const hasRejected = docs.some((d) => d.status === KycStatus.REJECTED);
    const hasApproved = docs.some((d) => d.status === KycStatus.APPROVED);

    let overall: KycStatus | 'none' = 'none';
    if (hasApproved && !hasPending && !hasRejected) overall = KycStatus.APPROVED;
    else if (hasPending) overall = KycStatus.PENDING;
    else if (hasRejected && !hasPending) overall = KycStatus.REJECTED;

    return {
      overallStatus: overall,
      documents: docs,
    };
  }

  // Admin: listar KYC pendientes
  async listPending(limit = 50) {
    return this.kycModel
      .find({ status: KycStatus.PENDING })
      .sort({ createdAt: 1 })
      .limit(limit)
      .lean()
      .exec();
  }

  // Admin: cambiar estado de un documento KYC
  async reviewDocument(
    docId: string,
    reviewerId: number,
    status: KycStatus,
    rejectionReason?: string,
  ) {
    const doc = await this.kycModel.findById(docId);
    if (!doc) throw new NotFoundException('KYC document not found');

    doc.status = status;
    doc.reviewerId = reviewerId;
    if (status === KycStatus.REJECTED) {
      doc.rejectionReason = rejectionReason;
    }

    await doc.save();
    return doc;
  }

  // Generar presigned URL para que el admin vea el documento (si se desea)
  async getPresignedUrlForAdmin(docId: string) {
    const doc = await this.kycModel.findById(docId);
    if (!doc) throw new NotFoundException('KYC document not found');

    const url = await this.s3Service.getPresignedUrl(doc.fileKey);
    return { url };
  }
}
