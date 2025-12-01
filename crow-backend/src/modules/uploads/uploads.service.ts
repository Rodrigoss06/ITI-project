// src/modules/uploads/uploads.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { S3Service } from 'src/database/s3/s3.service';
import { PrismaService } from 'src/database/prisma/prisma.service';

@Injectable()
export class UploadsService {
  constructor(
    private readonly s3Service: S3Service,
    private readonly prisma: PrismaService,
  ) {}

  // 1) Foto de perfil de usuario
  async uploadUserAvatar(userId: number, file: Express.Multer.File) {
    // Creamos una "ruta" dentro del bucket, ej: public/profiles/USERID/...
    const filename = `profiles/${userId}/${Date.now()}-${file.originalname}`;

    const url = await this.s3Service.uploadFile(
      file.buffer,
      filename,
      true, // isPublic (puedes cambiarlo a false si quieres que sea privado)
      file.mimetype,
    );

    // Guardamos URL en Postgres
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { profileImageUrl: url },
      select: { id: true, email: true, name: true, profileImageUrl: true },
    });

    return { user, url };
  }

  // 2) Imagen de proyecto
  async uploadProjectImage(
    userId: number,
    projectId: number,
    file: Express.Multer.File,
  ) {
    const project = await this.prisma.project.findUnique({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');
    // Aquí podrías validar que el userId sea owner/creador del proyecto

    const filename = `projects/${projectId}/images/${Date.now()}-${file.originalname}`;

    const url = await this.s3Service.uploadFile(
      file.buffer,
      filename,
      true, // usualmente imágenes públicas
      file.mimetype,
    );

    // Guardar media en tabla ProjectMedia
    const media = await this.prisma.projectMedia.create({
      data: {
        projectId,
        url,
        type: 'image',
      },
    });

    return { media, url };
  }

  // 3) Video de proyecto
  async uploadProjectVideo(
    userId: number,
    projectId: number,
    file: Express.Multer.File,
  ) {
    const project = await this.prisma.project.findUnique({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');

    const filename = `projects/${projectId}/videos/${Date.now()}-${file.originalname}`;

    const url = await this.s3Service.uploadFile(
      file.buffer,
      filename,
      true, // podrías poner false si quieres videos privados + presigned URL
      file.mimetype,
    );

    const media = await this.prisma.projectMedia.create({
      data: {
        projectId,
        url,
        type: 'video',
      },
    });

    return { media, url };
  }

  // 4) Listar media de un proyecto
  async getProjectMedia(projectId: number) {
    const media = await this.prisma.projectMedia.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });
    return media;
  }

  // 5) Generar URL de descarga (si decides que algunos archivos sean privados)
  async getPresignedDownloadUrl(key: string) {
    const url = await this.s3Service.getPresignedUrl(key);
    return { url };
  }
}
