import {
  ApiProxyHelloWorldData,
  CheckHealthData,
  EmailRequest,
  GenerateBlogRequest,
  ProxyGenerateBlogData,
  ProxyGenerateBlogError,
  ProxyGetBlogpostByIdData,
  ProxyGetBlogpostByIdError,
  ProxyGetBlogpostByIdParams,
  ProxyRefreshBlogpostImageData,
  ProxyRefreshBlogpostImageError,
  ProxyRefreshBlogpostImageParams,
  ProxyUpdateBlogpostData,
  ProxyUpdateBlogpostError,
  ProxyUpdateBlogpostParams,
  RefreshImageRequest,
  SendEmailData,
  SendEmailError,
  UpdateBlogRequest,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Brain<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Check health of application. Returns 200 when OK, 500 when not.
   *
   * @name check_health
   * @summary Check Health
   * @request GET:/_healthz
   */
  check_health = (params: RequestParams = {}) =>
    this.request<CheckHealthData, any>({
      path: `/_healthz`,
      method: "GET",
      ...params,
    });

  /**
   * No description
   *
   * @tags dbtn/module:email_api
   * @name send_email
   * @summary Send Email
   * @request POST:/routes/send-email
   */
  send_email = (data: EmailRequest, params: RequestParams = {}) =>
    this.request<SendEmailData, SendEmailError>({
      path: `/routes/send-email`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });

  /**
   * No description
   *
   * @tags dbtn/module:proxy
   * @name api_proxy_hello_world
   * @summary Api Proxy Hello World
   * @request GET:/routes/proxy/hello-world
   */
  api_proxy_hello_world = (params: RequestParams = {}) =>
    this.request<ApiProxyHelloWorldData, any>({
      path: `/routes/proxy/hello-world`,
      method: "GET",
      ...params,
    });

  /**
   * @description Proxy endpoint to generate a blog post using Postyfy API
   *
   * @tags dbtn/module:proxy
   * @name proxy_generate_blog
   * @summary Proxy Generate Blog
   * @request POST:/routes/proxy/generate-blog
   */
  proxy_generate_blog = (data: GenerateBlogRequest, params: RequestParams = {}) =>
    this.request<ProxyGenerateBlogData, ProxyGenerateBlogError>({
      path: `/routes/proxy/generate-blog`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });

  /**
   * @description Proxy endpoint to update a blog post in Postyfy API
   *
   * @tags dbtn/module:proxy
   * @name proxy_update_blogpost
   * @summary Proxy Update Blogpost
   * @request POST:/routes/proxy/blogposts/{blogpost_id}
   */
  proxy_update_blogpost = (
    { blogpostId, ...query }: ProxyUpdateBlogpostParams,
    data: UpdateBlogRequest,
    params: RequestParams = {},
  ) =>
    this.request<ProxyUpdateBlogpostData, ProxyUpdateBlogpostError>({
      path: `/routes/proxy/blogposts/${blogpostId}`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });

  /**
   * @description Proxy endpoint to get a blog post from Postyfy API
   *
   * @tags dbtn/module:proxy
   * @name proxy_get_blogpost_by_id
   * @summary Proxy Get Blogpost By Id
   * @request GET:/routes/proxy/blogposts/{blogpost_id}
   */
  proxy_get_blogpost_by_id = ({ blogpostId, ...query }: ProxyGetBlogpostByIdParams, params: RequestParams = {}) =>
    this.request<ProxyGetBlogpostByIdData, ProxyGetBlogpostByIdError>({
      path: `/routes/proxy/blogposts/${blogpostId}`,
      method: "GET",
      ...params,
    });

  /**
   * @description Endpoint para refrescar la imagen de un blog post en Postyfy
   *
   * @tags dbtn/module:proxy
   * @name proxy_refresh_blogpost_image
   * @summary Proxy Refresh Blogpost Image
   * @request POST:/routes/proxy/blogposts/{blogpost_id}/refresh-image
   */
  proxy_refresh_blogpost_image = (
    { blogpostId, ...query }: ProxyRefreshBlogpostImageParams,
    data: RefreshImageRequest,
    params: RequestParams = {},
  ) =>
    this.request<ProxyRefreshBlogpostImageData, ProxyRefreshBlogpostImageError>({
      path: `/routes/proxy/blogposts/${blogpostId}/refresh-image`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
}
