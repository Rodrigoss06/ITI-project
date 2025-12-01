// src/modules/uploads/uploads.controller.ts
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Get,
  Param,
  Req,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';

@Controller('uploads')
@UseGuards(JwtAuthGuard)
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  // 1) Foto de perfil del usuario logueado
  @Post('profile')
  @UseInterceptors(FileInterceptor('file'))
  async uploadProfile(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
  ) {
    const userId = req.user.userId;
    return this.uploadsService.uploadUserAvatar(userId, file);
  }

  // 2) Imagen de proyecto (user logueado + projectId en path)
  @Post('projects/:projectId/images')
  @UseInterceptors(FileInterceptor('file'))
  async uploadProjectImage(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
    @Param('projectId', ParseIntPipe) projectId: number,
  ) {
    const userId = req.user.userId;
    return this.uploadsService.uploadProjectImage(userId, projectId, file);
  }

  // 3) Video de proyecto
  @Post('projects/:projectId/videos')
  @UseInterceptors(FileInterceptor('file'))
  async uploadProjectVideo(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
    @Param('projectId', ParseIntPipe) projectId: number,
  ) {
    const userId = req.user.userId;
    return this.uploadsService.uploadProjectVideo(userId, projectId, file);
  }

  // 4) Listar media de un proyecto
  @Get('projects/:projectId/media')
  async getProjectMedia(
    @Param('projectId', ParseIntPipe) projectId: number,
  ) {
    return this.uploadsService.getProjectMedia(projectId);
  }

  // 5) Obtener URL de descarga (para archivos privados)
  @Get('download')
  async getDownloadUrl(@Query('key') key: string) {
    return this.uploadsService.getPresignedDownloadUrl(key);
  }
}
