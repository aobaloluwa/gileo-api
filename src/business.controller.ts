import { Body, Controller, Delete, Get, Headers, Param, Patch, Post, Put, Query, Req, Sse, UseGuards, UseInterceptors, UploadedFile, StreamableFile, NotFoundException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from './auth/guards/jwt-auth/jwt-auth.guard';
import { BusinessService } from './business.service';
import {
  AssignProviderDto, AssignSupportTicketDto, CareOnboardingDto, CreateAnnouncementDto, CreateCategoryDto, CreateCohortDto, CreateCommunityResourceDto, CreateConversationDto, CreateEbookDto, CreateElevateModuleDto, CreateManagerEscalationDto, CreateManagerTaskDto, CreateOrderDto, CreateReviewDto, CreateStaffAccountDto, CreateStaffApprovalRequestDto, CreateSupportMessageDto, RespondAssignmentDto, RespondStaffApprovalDto, SendMessageDto, SetUserPermissionsDto, SubmitCareReportDto, SubmitTaskUpdateDto, ToggleUserVerificationDto, UpdateProviderAvailabilityDto, UpdateStaffRoleDto, UpdateTaskStatusDto,
  CreateProductDto, CreateServiceDto, CreateServiceRequestDto,
  CreateSupportTicketDto, CreateVariantDto, InitializePaymentDto, UpdateCohortDto, UpdateEbookDto, UpdateElevateModuleDto, UpdateProductDto, UpdateServiceDto, UpdateStatusDto, UpdateUserRoleDto,
} from './business.dto';

interface AuthRequest extends Request { user: { userId: string } }
@ApiTags('GILEO Business')
@Controller()
export class BusinessController {
  constructor(private readonly business: BusinessService) {}

  @Get('profile/me') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  myProfile(@Req() r: AuthRequest) { return this.business.myProfile(r.user.userId); }
  @Patch('profile/me') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateMyProfile(@Req() r: AuthRequest, @Body() dto: { displayName?: string; phoneNumber?: string }) { return this.business.updateMyProfile(r.user.userId, dto); }
  @Get('admin/users') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  listUsers(@Req() r: AuthRequest, @Query('search') search?: string) { return this.business.listUsers(r.user.userId, search); }
  @Get('admin/users/:id/permissions') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getUserPermissions(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.getUserPermissions(r.user.userId, id); }
  @Put('admin/users/:id/permissions') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  setUserPermissions(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: SetUserPermissionsDto) { return this.business.setUserPermissions(r.user.userId, id, dto); }
  @Patch('admin/users/:id/role') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateUserRole(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateUserRoleDto) { return this.business.updateUserRole(r.user.userId, id, dto); }
  @Delete('admin/users/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteUser(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteUser(r.user.userId, id); }

  @Get('services') @ApiOperation({ summary: 'List published healthcare services' })
  listServices() { return this.business.listServices(); }
  @Patch('services/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateService(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateServiceDto) { return this.business.updateService(r.user.userId, id, dto); }
  @Delete('services/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteService(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteService(r.user.userId, id); }
  @Post('services') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createService(@Req() r: AuthRequest, @Body() dto: CreateServiceDto) { return this.business.createService(r.user.userId, dto); }
  @Post('service-requests') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createServiceRequest(@Req() r: AuthRequest, @Body() dto: CreateServiceRequestDto) { return this.business.createServiceRequest(r.user.userId, dto); }
  @Get('service-requests/mine') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  myServiceRequests(@Req() r: AuthRequest) { return this.business.listMyServiceRequests(r.user.userId); }
  @Get('service-requests/assigned') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  assignedServiceRequests(@Req() r: AuthRequest) { return this.business.listAssignedServiceRequests(r.user.userId); }
  @Patch('service-requests/:id/provider-status') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateAssignedServiceStatus(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateStatusDto) { return this.business.updateAssignedServiceStatus(r.user.userId, id, dto); }
  @Get('service-requests') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  allServiceRequests(@Req() r: AuthRequest) { return this.business.listAllServiceRequests(r.user.userId); }
  @Patch('service-requests/:id/status') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateServiceRequest(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateStatusDto) { return this.business.updateServiceStatus(r.user.userId, id, dto); }

  @Post('service-requests/onboarding') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createCareOnboarding(@Req() r: AuthRequest, @Body() dto: CareOnboardingDto) { return this.business.createCareOnboarding(r.user.userId, dto); }
  @Get('service-requests/:id/onboarding') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getCareOnboarding(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.getCareOnboarding(r.user.userId, id); }
  @Post('service-requests/:id/assign-provider') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  assignProvider(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: AssignProviderDto) { return this.business.assignProvider(r.user.userId, id, dto); }

  @Post('admin/care-requests/:id/assign') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  assignCareProvider(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: AssignProviderDto) { return this.business.assignProvider(r.user.userId, id, dto); }

  @Post('admin/care-requests/:id/reminder') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  sendProviderAssignmentReminder(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.sendProviderAssignmentReminder(r.user.userId, id); }

  @Get('shop/categories') listCategories() { return this.business.listCategories(); }
  @Post('shop/categories') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createCategory(@Req() r: AuthRequest, @Body() dto: CreateCategoryDto) { return this.business.createCategory(r.user.userId, dto); }
  @Get('shop/products') listProducts(@Query('categoryId') categoryId?: string) { return this.business.listProducts(categoryId); }
  @Post('shop/products') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createProduct(@Req() r: AuthRequest, @Body() dto: CreateProductDto) { return this.business.createProduct(r.user.userId, dto); }
  @Patch('shop/products/:id/stock') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateProductStock(@Req() r: AuthRequest, @Param('id') id: string, @Body('stock') stock: number) { return this.business.updateProductStock(r.user.userId, id, stock); }
  @Patch('shop/products/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateProduct(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateProductDto) { return this.business.updateProduct(r.user.userId, id, dto); }
  @Delete('shop/products/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteProduct(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteProduct(r.user.userId, id); }
  @Post('shop/variants') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createVariant(@Req() r: AuthRequest, @Body() dto: CreateVariantDto) { return this.business.createVariant(r.user.userId, dto); }
  @Patch('shop/variants/:id/stock') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateStock(@Req() r: AuthRequest, @Param('id') id: string, @Body('stock') stock: number) { return this.business.updateStock(r.user.userId, id, stock); }
  @Post('shop/orders') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createOrder(@Req() r: AuthRequest, @Body() dto: CreateOrderDto) { return this.business.createOrder(r.user.userId, dto); }
  @Get('shop/orders/mine') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  myOrders(@Req() r: AuthRequest) { return this.business.listMyOrders(r.user.userId); }
  @Get('shop/orders') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  allOrders(@Req() r: AuthRequest) { return this.business.listAllOrders(r.user.userId); }
  @Patch('shop/orders/:id/status') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateOrder(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateStatusDto) { return this.business.updateOrderStatus(r.user.userId, id, dto); }

  @Get('learning/ebooks') listEbooks() { return this.business.listEbooks(); }
  @Post('learning/ebooks') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createEbook(@Req() r: AuthRequest, @Body() dto: CreateEbookDto) { return this.business.createEbook(r.user.userId, dto); }
  @Post('admin/learning/ebooks/:id/file') @UseGuards(JwtAuthGuard) @ApiBearerAuth() @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 25 * 1024 * 1024 } }))
  async uploadEbookFile(@Req() r: AuthRequest, @Param('id') id: string, @UploadedFile() file?: { originalname: string; mimetype: string; size: number; buffer: Buffer }) {
    if (!file) throw new NotFoundException('Upload a PDF file in the file field.');
    return this.business.uploadEbookContent(r.user.userId, id, file);
  }
  @Post('admin/upload/cloudinary')
  @Post('community/upload/cloudinary')
  @Post('upload/cloudinary')
  @UseGuards(JwtAuthGuard) @ApiBearerAuth() @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 25 * 1024 * 1024 } }))
  uploadCloudinaryImage(@Req() r: AuthRequest, @UploadedFile() file?: { originalname: string; mimetype: string; size: number; buffer: Buffer }) {
    return this.business.uploadToCloudinary(r.user.userId, file);
  }
  @Get('learning/ebooks/:id/content') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  async ebookContent(@Req() r: AuthRequest, @Param('id') id: string) {
    const result = await this.business.ebookContent(r.user.userId, id);
    return new StreamableFile(result.stream, { type: 'application/pdf', disposition: `attachment; filename="${result.filename.replace(/[\"\\]/g, '_')}"` });
  }
  @Patch('learning/ebooks/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateEbook(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateEbookDto) { return this.business.updateEbook(r.user.userId, id, dto); }
  @Delete('learning/ebooks/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteEbook(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteEbook(r.user.userId, id); }
  @Get('learning/cohorts') listCohorts() { return this.business.listCohorts(); }
  @Post('learning/cohorts') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createCohort(@Req() r: AuthRequest, @Body() dto: CreateCohortDto) { return this.business.createCohort(r.user.userId, dto); }
  @Patch('learning/cohorts/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateCohort(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateCohortDto) { return this.business.updateCohort(r.user.userId, id, dto); }
  @Delete('learning/cohorts/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteCohort(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteCohort(r.user.userId, id); }
  @Get('learning/library') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  myLibrary(@Req() r: AuthRequest) { return this.business.myLibrary(r.user.userId); }
  @Get('learning/cohorts/:id/content') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  cohortContent(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.cohortContent(r.user.userId, id); }
  @Post('community/resources') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createCommunityResource(@Req() r: AuthRequest, @Body() dto: CreateCommunityResourceDto) { return this.business.createCommunityResource(r.user.userId, dto); }
  @Post('community/announcements') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createAnnouncement(@Req() r: AuthRequest, @Body() dto: CreateAnnouncementDto) { return this.business.createAnnouncement(r.user.userId, dto); }
  @Delete('community/announcements/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteAnnouncement(@Req() r: AuthRequest, @Param('id') id: string) { return this.business.deleteAnnouncement(r.user.userId, id); }
  @Post('community/join') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  joinCommunity(@Req() r: AuthRequest) { return this.business.joinCommunity(r.user.userId); }
  @Get('community/resources') communityResources() { return this.business.communityResources(); }
  @Get('community/members') communityMembers() { return this.business.communityMembers(); }
  @Get('community/members/:id/profile')
  getMemberProfile(@Param('id') memberId: string) {
    return this.business.getMemberProfile(memberId);
  }

  @Get('community/conversations') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getConversations(@Req() r: AuthRequest) {
    return this.business.getConversations(r.user.userId);
  }

  @Post('community/conversations') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createConversation(@Req() r: AuthRequest, @Body() dto: CreateConversationDto) {
    return this.business.createConversation(r.user.userId, dto);
  }

  @Get('community/conversations/:id/messages') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getMessages(@Req() r: AuthRequest, @Param('id') conversationId: string) {
    return this.business.getMessages(conversationId, r.user.userId);
  }

  @Sse('community/conversations/:id/stream')
  streamMessages(@Param('id') conversationId: string) {
    return this.business.getMessagesStream(conversationId);
  }

  @Post('community/conversations/:id/messages') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  sendMessage(@Req() r: AuthRequest, @Param('id') conversationId: string, @Body() dto: SendMessageDto) {
    return this.business.sendMessage(r.user.userId, conversationId, dto);
  }

  @Patch('community/messages/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  editCommunityMessage(@Req() r: AuthRequest, @Param('id') id: string, @Body('message') message: string) {
    return this.business.editMessage(r.user.userId, id, message);
  }

  @Delete('community/messages/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteCommunityMessage(@Req() r: AuthRequest, @Param('id') id: string) {
    return this.business.deleteMessage(r.user.userId, id);
  }

  @Get('community/conversations/:id/members') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getConversationMembers(@Req() r: AuthRequest, @Param('id') conversationId: string) {
    return this.business.getConversationMembers(r.user.userId, conversationId);
  }

  @Delete('community/conversations/:id/members/:memberUserId') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  removeGroupMember(
    @Req() r: AuthRequest,
    @Param('id') conversationId: string,
    @Param('memberUserId') memberUserId: string,
  ) {
    return this.business.removeGroupMember(r.user.userId, conversationId, memberUserId);
  }

  @Get('community/elevate') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  listCommunityElevate(@Req() r: AuthRequest) {
    return this.business.listElevateCourses(r.user.userId);
  }

  @Post('community/elevate') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createElevateModule(@Req() r: AuthRequest, @Body() dto: CreateElevateModuleDto) {
    return this.business.createElevateModule(r.user.userId, dto);
  }

  @Patch('community/elevate/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateElevateModule(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateElevateModuleDto) {
    return this.business.updateElevateModule(r.user.userId, id, dto);
  }

  @Delete('community/elevate/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteElevateModule(@Req() r: AuthRequest, @Param('id') id: string) {
    return this.business.deleteElevateModule(r.user.userId, id);
  }

  @Get('provider/dashboard') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getProviderDashboard(@Req() r: AuthRequest) {
    return this.business.getProviderDashboard(r.user.userId);
  }

  @Get('provider/assignments/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getProviderAssignmentDetail(@Req() r: AuthRequest, @Param('id') id: string) {
    return this.business.getProviderAssignmentDetail(r.user.userId, id);
  }

  @Post('provider/assignments/:id/respond') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  respondToAssignment(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: RespondAssignmentDto) {
    return this.business.respondToAssignment(r.user.userId, id, dto.action);
  }

  @Post('provider/assignments/:id/report') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  submitProviderCareReport(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: SubmitCareReportDto) {
    return this.business.submitProviderCareReport(r.user.userId, id, dto);
  }

  @Post('provider/availability') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateProviderAvailability(@Req() r: AuthRequest, @Body() dto: UpdateProviderAvailabilityDto) {
    return this.business.updateProviderAvailability(r.user.userId, dto);
  }

  @Get('staff/dashboard') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getStaffDashboard(@Req() r: AuthRequest) {
    return this.business.getStaffDashboard(r.user.userId);
  }

  @Patch('staff/tasks/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateStaffTaskStatus(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateTaskStatusDto) {
    return this.business.updateStaffTaskStatus(r.user.userId, id, dto);
  }

  @Post('staff/tasks/:id/updates') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  submitStaffTaskUpdate(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: SubmitTaskUpdateDto) {
    return this.business.submitStaffTaskUpdate(r.user.userId, id, dto);
  }

  @Post('staff/approval-requests') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createStaffApprovalRequest(@Req() r: AuthRequest, @Body() dto: CreateStaffApprovalRequestDto) {
    return this.business.createStaffApprovalRequest(r.user.userId, dto);
  }

  @Get('manager/dashboard') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getManagerDashboard(@Req() r: AuthRequest) {
    return this.business.getManagerDashboard(r.user.userId);
  }

  @Post('manager/tasks') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createManagerTask(@Req() r: AuthRequest, @Body() dto: CreateManagerTaskDto) {
    return this.business.createManagerTask(r.user.userId, dto);
  }

  @Post('manager/approval-requests/:id/respond') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  respondStaffApprovalRequest(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: RespondStaffApprovalDto) {
    return this.business.respondStaffApprovalRequest(r.user.userId, id, dto);
  }

  @Post('manager/escalations') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createManagerEscalation(@Req() r: AuthRequest, @Body() dto: CreateManagerEscalationDto) {
    return this.business.createManagerEscalation(r.user.userId, dto);
  }

  @Get('admin/dashboard') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getExecutiveDashboard(@Req() r: AuthRequest) {
    return this.business.getExecutiveDashboard(r.user.userId);
  }

  @Post('admin/users/toggle-verification') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  toggleUserVerificationFlags(@Req() r: AuthRequest, @Body() dto: ToggleUserVerificationDto) {
    return this.business.toggleUserVerificationFlags(r.user.userId, dto);
  }

  @Post('admin/users/:id/toggle-status') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  toggleUserAccountStatus(@Req() r: AuthRequest, @Param('id') id: string) {
    return this.business.toggleUserAccountStatus(r.user.userId, id);
  }

  @Delete('admin/users/:id') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  deleteUserAccountPermanently(@Req() r: AuthRequest, @Param('id') id: string) {
    return this.business.deleteUserAccountPermanently(r.user.userId, id);
  }

  @Post('admin/staff/create') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createStaffAccount(@Req() r: AuthRequest, @Body() dto: CreateStaffAccountDto) {
    return this.business.createStaffAccount(r.user.userId, dto);
  }

  @Patch('admin/staff/:id/update-role') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateStaffRole(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateStaffRoleDto) {
    return this.business.updateStaffRole(r.user.userId, id, dto);
  }

  @Get('admin/audit-logs') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getAuditLogs(
    @Req() r: AuthRequest,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('sort') sort?: 'desc' | 'asc',
  ) {
    return this.business.getAuditLogs(
      r.user.userId,
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 20,
      search,
      startDate,
      endDate,
      sort,
    );
  }

  @Get('notifications') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  getUserNotifications(@Req() r: AuthRequest) {
    return this.business.getUserNotifications(r.user.userId);
  }
  @Post('notifications') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createNotification(@Req() r: AuthRequest, @Body() dto: { title: string; body: string; icon?: string; iconBg?: string; iconColor?: string }) {
    return this.business.createNotification(r.user.userId, dto);
  }
  @Post('notifications/mark-read') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  markNotificationsRead(@Req() r: AuthRequest) {
    return this.business.markNotificationsRead(r.user.userId);
  }

  @Patch('notifications/read-all') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  markNotificationsReadAll(@Req() r: AuthRequest) {
    return this.business.markNotificationsRead(r.user.userId);
  }

  @Post('support/tickets') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createSupportTicket(@Req() r: AuthRequest, @Body() dto: CreateSupportTicketDto) { return this.business.createSupportTicket(r.user.userId, dto); }
  @Get('support/tickets/mine') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  myTickets(@Req() r: AuthRequest) { return this.business.mySupportTickets(r.user.userId); }
  @Get('support/tickets') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  allTickets(@Req() r: AuthRequest) { return this.business.listSupportTickets(r.user.userId); }
  @Post('support/tickets/:id/messages') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  addTicketMessage(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: CreateSupportMessageDto) { return this.business.addSupportMessage(r.user.userId, id, dto.message); }
  @Patch('admin/support/tickets/:id/assignment') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  assignTicket(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: AssignSupportTicketDto) { return this.business.assignSupportTicket(r.user.userId, id, dto.assignedTo); }
  @Patch('support/tickets/:id/status') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  updateTicket(@Req() r: AuthRequest, @Param('id') id: string, @Body() dto: UpdateStatusDto) { return this.business.updateSupportTicket(r.user.userId, id, dto); }

  @Post('reviews') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  createReview(@Req() r: AuthRequest, @Body() dto: CreateReviewDto) {
    return this.business.createReview(r.user.userId, dto);
  }

  @Get('reviews')
  getReviews(@Query('serviceId') serviceId?: string, @Query('productId') productId?: string) {
    return this.business.getReviews({ serviceId, productId });
  }

  @Get('admin/dashboard') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  adminDashboard(
    @Req() r: AuthRequest,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('period') period?: string,
  ) {
    return this.business.adminDashboard(r.user.userId, startDate, endDate, period);
  }
  @Get('admin/payments') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  listPayments(@Req() r: AuthRequest) { return this.business.listPayments(r.user.userId); }

  @Post('admin/payments/:reference/reconcile-cancelled') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  reconcileCancelledPayment(@Req() r: AuthRequest, @Param('reference') reference: string) { return this.business.reconcileCancelledPayment(r.user.userId, reference); }
  @Post('admin/payments/:reference/refund') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  refundPayment(@Req() r: AuthRequest, @Param('reference') reference: string, @Body('reason') reason?: string) { return this.business.refundPayment(r.user.userId, reference, reason); }
  @Post('admin/payments/:reference/refund/reconcile') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  reconcileRefund(@Req() r: AuthRequest, @Param('reference') reference: string) { return this.business.reconcileRefund(r.user.userId, reference); }

  @Post('payments/initialize') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  @ApiOperation({ summary: 'Initialize a Paystack transaction for an eligible purchase' })
  initializePayment(@Req() r: AuthRequest, @Body() dto: InitializePaymentDto) { return this.business.initializePayment(r.user.userId, dto); }
  @Post('payments/verify/:reference') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  @ApiOperation({ summary: 'Verify a Paystack transaction server-side' })
  verifyPayment(@Req() r: AuthRequest, @Param('reference') reference: string) { return this.business.verifyPayment(r.user.userId, reference); }
  @Post('payments/paystack/webhook')
  @ApiOperation({ summary: 'Paystack webhook endpoint; validates x-paystack-signature' })
  async webhook(@Req() r: Request & { rawBody?: Buffer }, @Headers('x-paystack-signature') signature?: string) {
    if (!this.business.verifyPaystackSignature(r.rawBody, signature)) {
      const { UnauthorizedException } = await import('@nestjs/common');
      throw new UnauthorizedException('Invalid Paystack webhook signature.');
    }
    return this.business.handlePaystackWebhook(r.body);
  }
}
