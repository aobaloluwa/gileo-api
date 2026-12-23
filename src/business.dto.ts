import { ArrayUnique, IsArray, IsBoolean, IsDateString, IsIn, IsInt, IsObject, IsOptional, IsString, IsUUID, Max, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateServiceDto {
  @IsString() @MinLength(2) @MaxLength(160) title!: string;
  @IsString() @MinLength(2) @MaxLength(120) slug!: string;
  @IsString() @MinLength(5) description!: string;
  @IsOptional() @IsString() audience?: string;
  @IsOptional() @IsString() whatIsIncluded?: string;
  @IsOptional() @IsInt() @Min(0) priceKobo?: number;
  @IsOptional() @IsString() priceLabel?: string;
  @IsOptional() @IsBoolean() isIndicative?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class CreateServiceRequestDto {
  @IsUUID() serviceId!: string;
  @IsOptional() @IsDateString() preferredDate?: string;
  @IsOptional() @IsString() @MaxLength(255) location?: string;
  @IsOptional() @IsString() @MaxLength(2000) customerNote?: string;
}
export class CreateCategoryDto {
  @IsString() @MinLength(2) @MaxLength(100) name!: string;
  @IsString() @MinLength(2) @MaxLength(120) slug!: string;
  @IsOptional() @IsString() description?: string;
}
export class CreateProductDto {
  @IsOptional() @IsUUID() categoryId?: string;
  @IsOptional() @IsString() categoryName?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) slug?: string;
  @IsString() @MinLength(2) @MaxLength(180) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsInt() @Min(0) priceKobo!: number;
  @IsOptional() @IsInt() @Min(0) @Max(1000000) stock?: number;
  @IsOptional() @IsArray() images?: string[];
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsArray() colors?: any[];
  @IsOptional() @IsArray() sizes?: any[];
  @IsOptional() @IsBoolean() isDemo?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class CreateVariantDto {
  @IsUUID() productId!: string;
  @IsString() @MinLength(2) @MaxLength(100) sku!: string;
  @IsString() @MinLength(1) @MaxLength(120) name!: string;
  @IsOptional() @IsString() size?: string;
  @IsOptional() @IsString() colour?: string;
  @IsOptional() @IsInt() @Min(0) @Max(100000) stock?: number;
}
export class CreateOrderItemDto {
  @IsUUID() productId!: string;
  @IsOptional() @IsUUID() variantId?: string;
  @IsInt() @Min(1) @Max(100) quantity!: number;
}
export class CreateOrderDto {
  @IsArray() @ValidateNested({ each: true }) @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];
  @IsOptional() @IsObject() shippingAddress?: Record<string, unknown>;
}
export class InitializePaymentDto {
  @IsIn(['SHOP_ORDER','SERVICE_REQUEST','EBOOK','ELEVATE_COHORT']) purchaseType!: 'SHOP_ORDER'|'SERVICE_REQUEST'|'EBOOK'|'ELEVATE_COHORT';
  @IsUUID() targetId!: string;
}
export class CreateEbookDto {
  @IsString() @MinLength(2) @MaxLength(160) slug!: string;
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() @MinLength(5) description!: string;
  @IsOptional() @IsString() author?: string;
  @IsInt() @Min(0) priceKobo!: number;
  @IsOptional() @IsString() @MaxLength(120) priceLabel?: string;
  @IsOptional() @IsBoolean() isIndicative?: boolean;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsString() fileKey?: string;
  @IsOptional() @IsBoolean() isDemo?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class CreateCohortDto {
  @IsString() @MinLength(2) @MaxLength(160) slug!: string;
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() @MinLength(5) overview!: string;
  @IsArray() learningOutcomes!: string[];
  @IsOptional() @IsString() eligibility?: string;
  @IsOptional() @IsDateString() startsAt?: string;
  @IsOptional() @IsDateString() endsAt?: string;
  @IsOptional() @IsString() schedule?: string;
  @IsInt() @Min(0) priceKobo!: number;
  @IsOptional() @IsInt() @Min(1) capacity?: number;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class CreateSupportTicketDto {
  @IsString() @MinLength(2) @MaxLength(60) category!: string;
  @IsString() @MinLength(2) @MaxLength(180) subject!: string;
  @IsString() @MinLength(5) @MaxLength(4000) message!: string;
}
export class UpdateStatusDto {
  @IsString() @MinLength(2) status!: string;
  @IsOptional() @IsString() @MaxLength(2000) note?: string;
}

export class CreateCommunityResourceDto {
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() @MinLength(2) @MaxLength(160) slug!: string;
  @IsString() @MinLength(5) description!: string;
  @IsOptional() @IsString() content?: string;
  @IsOptional() @IsString() resourceUrl?: string;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class CreateAnnouncementDto {
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) slug?: string;
  @IsString() @MinLength(5) body!: string;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}

export class UpdateUserRoleDto {
  @IsIn(['CUSTOMER','ADMIN']) role!: 'CUSTOMER'|'ADMIN';
}

export class UpdateProductDto {
  @IsOptional() @IsUUID() categoryId?: string;
  @IsOptional() @IsString() categoryName?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) slug?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(180) title?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsInt() @Min(0) priceKobo?: number;
  @IsOptional() @IsInt() @Min(0) @Max(1000000) stock?: number;
  @IsOptional() @IsArray() images?: string[];
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsArray() colors?: any[];
  @IsOptional() @IsArray() sizes?: any[];
  @IsOptional() @IsBoolean() isDemo?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class UpdateServiceDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) title?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(120) slug?: string;
  @IsOptional() @IsString() @MinLength(5) description?: string;
  @IsOptional() @IsString() audience?: string;
  @IsOptional() @IsString() whatIsIncluded?: string;
  @IsOptional() @IsInt() @Min(0) priceKobo?: number;
  @IsOptional() @IsString() priceLabel?: string;
  @IsOptional() @IsBoolean() isIndicative?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}
export class UpdateEbookDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) slug?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(200) title?: string;
  @IsOptional() @IsString() @MinLength(5) description?: string;
  @IsOptional() @IsString() author?: string;
  @IsOptional() @IsInt() @Min(0) priceKobo?: number;
  @IsOptional() @IsString() @MaxLength(120) priceLabel?: string;
  @IsOptional() @IsBoolean() isIndicative?: boolean;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsString() fileKey?: string;
  @IsOptional() @IsBoolean() isDemo?: boolean;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}

export class UpdateCohortDto {
  @IsOptional() @IsString() @MinLength(2) @MaxLength(160) slug?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(200) title?: string;
  @IsOptional() @IsString() @MinLength(5) overview?: string;
  @IsOptional() @IsArray() learningOutcomes?: string[];
  @IsOptional() @IsString() eligibility?: string;
  @IsOptional() @IsDateString() startsAt?: string;
  @IsOptional() @IsDateString() endsAt?: string;
  @IsOptional() @IsString() schedule?: string;
  @IsOptional() @IsInt() @Min(0) priceKobo?: number;
  @IsOptional() @IsInt() @Min(1) capacity?: number;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}

export class CareOnboardingDto {
  @IsUUID() serviceRequestId!: string;
  @IsString() @MinLength(2) @MaxLength(160) patientName!: string;
  @IsString() @MinLength(7) @MaxLength(30) contactPhone!: string;
  @IsString() @MinLength(2) @MaxLength(160) emergencyContactName!: string;
  @IsString() @MinLength(7) @MaxLength(30) emergencyContactPhone!: string;
  @IsOptional() @IsString() @MaxLength(3000) careNotes?: string;
  @IsBoolean() consentToCareData!: boolean;
}
export class AssignProviderDto {
  @IsUUID() providerId!: string;
}

export class CreateSupportMessageDto {
  @IsString() @MinLength(1) @MaxLength(4000) message!: string;
}
export class AssignSupportTicketDto {
  @IsOptional() @IsUUID() assignedTo?: string | null;
}

export class CreateConversationDto {
  @IsString() @MinLength(2) @MaxLength(160) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsBoolean() isGroup?: boolean;
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) memberUserIds?: string[];
}

export class SendMessageDto {
  @IsOptional() @IsString() @MaxLength(4000) message?: string;
  @IsOptional() @IsString() mediaUrl?: string;
  @IsOptional() @IsString() mediaType?: string;
  @IsOptional() @IsString() mediaName?: string;
  @IsOptional() @IsString() replyToId?: string;
  @IsOptional() @IsString() replyToSenderName?: string;
  @IsOptional() @IsString() replyToText?: string;
  @IsOptional() @IsBoolean() isSystem?: boolean;
}

export class CreateElevateModuleDto {
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() category!: string;
  @IsString() duration!: string;
  @IsString() instructor!: string;
  @IsString() description!: string;
  @IsOptional() @IsString() iconName?: string;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}

export class UpdateElevateModuleDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() duration?: string;
  @IsOptional() @IsString() instructor?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() iconName?: string;
  @IsOptional() @IsIn(['DRAFT','PUBLISHED','ARCHIVED']) status?: 'DRAFT'|'PUBLISHED'|'ARCHIVED';
}

export class CreateReviewDto {
  @IsOptional() @IsUUID() serviceId?: string;
  @IsOptional() @IsUUID() productId?: string;
  @IsInt() @Min(1) @Max(5) rating!: number;
  @IsOptional() @IsString() @MaxLength(2000) comment?: string;
}

export class RespondAssignmentDto {
  @IsIn(['ACCEPT', 'DECLINE']) action!: 'ACCEPT' | 'DECLINE';
  @IsOptional() @IsString() reason?: string;
}

export class SubmitCareReportDto {
  @IsOptional() @IsString() vitalsSummary?: string;
  @IsString() treatmentGiven!: string;
  @IsString() clinicalNotes!: string;
  @IsOptional() @IsString() recommendations?: string;
}

export class UpdateProviderAvailabilityDto {
  @IsBoolean() isAvailable!: boolean;
  @IsOptional() workingDays?: string[];
  @IsOptional() @IsString() workingHours?: string;
}

export class UpdateTaskStatusDto {
  @IsString() status!: string;
  @IsOptional() @IsInt() @Min(0) @Max(100) progressPct?: number;
}

export class SubmitTaskUpdateDto {
  @IsString() @MinLength(2) content!: string;
}

export class CreateStaffApprovalRequestDto {
  @IsString() requestType!: string;
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() @MinLength(2) details!: string;
  @IsOptional() @IsInt() @Min(0) amountKobo?: number;
}

export class CreateManagerTaskDto {
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsString() department!: string;
  @IsUUID() assignedToId!: string;
  @IsOptional() @IsString() priority?: string;
  @IsOptional() @IsString() dueDate?: string;
}

export class RespondStaffApprovalDto {
  @IsIn(['APPROVED', 'REJECTED']) status!: 'APPROVED' | 'REJECTED';
  @IsOptional() @IsString() adminNote?: string;
}

export class CreateManagerEscalationDto {
  @IsString() @MinLength(2) @MaxLength(200) title!: string;
  @IsString() @MinLength(2) details!: string;
  @IsOptional() @IsString() priority?: string;
}

export class ToggleUserVerificationDto {
  @IsUUID() targetUserId!: string;
  @IsOptional() @IsBoolean() isVerifiedProfessional?: boolean;
  @IsOptional() @IsBoolean() isHealthcareProvider?: boolean;
  @IsOptional() @IsBoolean() isStaff?: boolean;
  @IsOptional() @IsBoolean() isManager?: boolean;
}

export class CreateStaffAccountDto {
  @IsUUID() targetUserId!: string;
  @IsString() department!: string;
  @IsString() jobTitle!: string;
  @IsOptional() @IsBoolean() isManager?: boolean;
  @IsOptional() @IsString() responsibilities?: string;
}

export class UpdateStaffRoleDto {
  @IsOptional() @IsString() department?: string;
  @IsOptional() @IsString() jobTitle?: string;
  @IsOptional() @IsBoolean() isManager?: boolean;
  @IsOptional() @IsBoolean() isStaff?: boolean;
}

export const GILEO_USER_PERMISSIONS = [
  'DASHBOARD_READ', 'SERVICE_CATALOG_MANAGE', 'SERVICE_REQUESTS_READ', 'SERVICE_REQUESTS_MANAGE',
  'SERVICE_PROVIDER_ASSIGN', 'INVENTORY_MANAGE', 'ORDERS_READ', 'ORDERS_MANAGE', 'PAYMENTS_READ',
  'SUPPORT_MANAGE', 'LEARNING_MANAGE', 'COMMUNITY_MANAGE',
] as const;
export class SetUserPermissionsDto {
  @IsArray() @ArrayUnique() @IsIn([...GILEO_USER_PERMISSIONS], { each: true }) permissions!: Array<typeof GILEO_USER_PERMISSIONS[number]>;
}
