import {
  ApiProxyHelloWorldData,
  CheckHealthData,
  EmailRequest,
  GenerateBlogRequest,
  ProxyGenerateBlogData,
  ProxyGetBlogpostByIdData,
  ProxyRefreshBlogpostImageData,
  ProxyUpdateBlogpostData,
  RefreshImageRequest,
  SendEmailData,
  UpdateBlogRequest,
} from "./data-contracts";

export namespace Brain {
  /**
   * @description Check health of application. Returns 200 when OK, 500 when not.
   * @name check_health
   * @summary Check Health
   * @request GET:/_healthz
   */
  export namespace check_health {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CheckHealthData;
  }

  /**
   * No description
   * @tags dbtn/module:email_api
   * @name send_email
   * @summary Send Email
   * @request POST:/routes/send-email
   */
  export namespace send_email {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = EmailRequest;
    export type RequestHeaders = {};
    export type ResponseBody = SendEmailData;
  }

  /**
   * No description
   * @tags dbtn/module:proxy
   * @name api_proxy_hello_world
   * @summary Api Proxy Hello World
   * @request GET:/routes/proxy/hello-world
   */
  export namespace api_proxy_hello_world {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ApiProxyHelloWorldData;
  }

  /**
   * @description Proxy endpoint to generate a blog post using Postyfy API
   * @tags dbtn/module:proxy
   * @name proxy_generate_blog
   * @summary Proxy Generate Blog
   * @request POST:/routes/proxy/generate-blog
   */
  export namespace proxy_generate_blog {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GenerateBlogRequest;
    export type RequestHeaders = {};
    export type ResponseBody = ProxyGenerateBlogData;
  }

  /**
   * @description Proxy endpoint to update a blog post in Postyfy API
   * @tags dbtn/module:proxy
   * @name proxy_update_blogpost
   * @summary Proxy Update Blogpost
   * @request POST:/routes/proxy/blogposts/{blogpost_id}
   */
  export namespace proxy_update_blogpost {
    export type RequestParams = {
      /** Blogpost Id */
      blogpostId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBlogRequest;
    export type RequestHeaders = {
      /** X-Api-Key */
      "x-api-key"?: string | null;
    };
    export type ResponseBody = ProxyUpdateBlogpostData;
  }

  /**
   * @description Proxy endpoint to get a blog post from Postyfy API
   * @tags dbtn/module:proxy
   * @name proxy_get_blogpost_by_id
   * @summary Proxy Get Blogpost By Id
   * @request GET:/routes/proxy/blogposts/{blogpost_id}
   */
  export namespace proxy_get_blogpost_by_id {
    export type RequestParams = {
      /** Blogpost Id */
      blogpostId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      /** Authorization */
      authorization?: string | null;
    };
    export type ResponseBody = ProxyGetBlogpostByIdData;
  }

  /**
   * @description Endpoint para refrescar la imagen de un blog post en Postyfy
   * @tags dbtn/module:proxy
   * @name proxy_refresh_blogpost_image
   * @summary Proxy Refresh Blogpost Image
   * @request POST:/routes/proxy/blogposts/{blogpost_id}/refresh-image
   */
  export namespace proxy_refresh_blogpost_image {
    export type RequestParams = {
      /** Blogpost Id */
      blogpostId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = RefreshImageRequest;
    export type RequestHeaders = {
      /** X-Api-Key */
      "x-api-key"?: string | null;
    };
    export type ResponseBody = ProxyRefreshBlogpostImageData;
  }
}
