import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

@Injectable()
export class S3Service {
    private bucket: string;
    private publicPrefix: string;
    private privatePrefix: string;

    constructor(
        private readonly config: ConfigService,
        private readonly s3Client: S3Client
    ){
        this.bucket = this.config.get<string>('S3_BUCKET_NAME') || '';
        this.publicPrefix = this.config.get<string>('S3_PUBLIC_PREFIX') || 'public/';
        this.privatePrefix = this.config.get<string>('S3_PRIVATE_PREFIX') || 'private/';
    }

    async uploadFile(fileBuffer: Buffer, filename: string, isPublic = false, contentType = 'application/octet-stream'): Promise<string> {
    const keyPrefix = isPublic ? this.publicPrefix : this.privatePrefix;
    const key = `${keyPrefix}${Date.now()}-${filename}`;

    try {
      await this.s3Client.send(new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: fileBuffer,
        ContentType: contentType,
        ACL: isPublic ? 'public-read' : undefined,
      }));
      return `https://${this.bucket}.s3.${this.config.get<string>('AWS_REGION')}.amazonaws.com/${key}`;
    } catch (error) {
      throw new InternalServerErrorException('Error uploading to S3');
    }
  }
  async getPresignedUrl(key: string, expiresInSeconds = 300): Promise<string> {
    try {
      const command = new GetObjectCommand({
        Bucket: this.bucket,
        Key: key,
      });
      const url = await getSignedUrl(this.s3Client, command, { expiresIn: expiresInSeconds });
      return url;
    } catch (error) {
      throw new InternalServerErrorException('Error generating presigned URL');
    }
  }

}
