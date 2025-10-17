/** BlogPost */
export interface BlogPost {
  /** Blogpost Id */
  blogpost_id: string;
  /** Title */
  title?: string | null;
  /** Content */
  content?: string | null;
  /** Status */
  status: string;
  /** Created At */
  created_at?: string | null;
  /** Imageurl */
  imageUrl?: string | null;
}

/** EmailRequest */
export interface EmailRequest {
  /** Name */
  name: string;
  /** Email */
  email: string;
  /** Message */
  message: string;
}

/** EmailResponse */
export interface EmailResponse {
  /** Success */
  success: boolean;
  /** Message */
  message: string;
}

/** GenerateBlogRequest */
export interface GenerateBlogRequest {
  /** Topic */
  topic: string;
  /** Blog Url */
  blog_url: string;
  /** Product Url */
  product_url?: string | null;
  /** Language */
  language: string;
  /** Style Type */
  style_type?: string | null;
  /** Image Text */
  image_text?: string | null;
  /** Api Key */
  api_key?: string | null;
}

/** GenerateBlogResponse */
export interface GenerateBlogResponse {
  /** Blogpost Id */
  blogpost_id: string;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** HealthResponse */
export interface HealthResponse {
  /** Status */
  status: string;
}

/** RefreshImageRequest */
export interface RefreshImageRequest {
  /** Image Text */
  image_text?: string | null;
}

/** UpdateBlogRequest */
export interface UpdateBlogRequest {
  /** Title */
  title?: string | null;
  /** Content */
  content?: string | null;
  /**
   * Publish
   * @default false
   */
  publish?: boolean | null;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
}

export type CheckHealthData = HealthResponse;

export type SendEmailData = EmailResponse;

export type SendEmailError = HTTPValidationError;

export type ApiProxyHelloWorldData = any;

export type ProxyGenerateBlogData = GenerateBlogResponse;

export type ProxyGenerateBlogError = HTTPValidationError;

export interface ProxyUpdateBlogpostParams {
  /** Blogpost Id */
  blogpostId: string;
}

/** Response Proxy Update Blogpost */
export type ProxyUpdateBlogpostData = Record<string, any>;

export type ProxyUpdateBlogpostError = HTTPValidationError;

export interface ProxyGetBlogpostByIdParams {
  /** Blogpost Id */
  blogpostId: string;
}

export type ProxyGetBlogpostByIdData = BlogPost;

export type ProxyGetBlogpostByIdError = HTTPValidationError;

export interface ProxyRefreshBlogpostImageParams {
  /** Blogpost Id */
  blogpostId: string;
}

/** Response Proxy Refresh Blogpost Image */
export type ProxyRefreshBlogpostImageData = Record<string, any>;

export type ProxyRefreshBlogpostImageError = HTTPValidationError;
