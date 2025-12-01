import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  Get,
  Req,
  Query,
  Param,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { KycService } from './kyc.service';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { KycStatus } from './../../database/mongo/schemas/kyc-document.schema';

@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  // Usuario sube documento KYC
  @UseGuards(JwtAuthGuard)
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @Req() req: any,
    @UploadedFile() file: Express.Multer.File,
    @Body('type') type: string,
  ) {
    const userId = req.user.userId;
    return this.kycService.uploadKycDocument(userId, type, file);
  }

  // Usuario ve su estado KYC
  @UseGuards(JwtAuthGuard)
  @Get('status')
  async status(@Req() req: any) {
    const userId = req.user.userId;
    return this.kycService.getUserKycStatus(userId);
  }

  // Admin: listar KYC pendientes
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('pending')
  async listPending(@Query('limit') limit?: string) {
    return this.kycService.listPending(limit ? +limit : 50);
  }

  // Admin: revisar documento (aprobar/rechazar)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post(':id/review')
  async review(
    @Param('id') id: string,
    @Req() req: any,
    @Body('status') status: KycStatus,
    @Body('rejectionReason') rejectionReason?: string,
  ) {
    const reviewerId = req.user.userId;
    return this.kycService.reviewDocument(id, reviewerId, status, rejectionReason);
  }

  // Admin: obtener presigned URL para ver documento
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get(':id/view')
  async viewDoc(@Param('id') id: string) {
    return this.kycService.getPresignedUrlForAdmin(id);
  }
}
