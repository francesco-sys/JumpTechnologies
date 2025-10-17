from fastapi import APIRouter, Request, HTTPException, Header
from pydantic import BaseModel
import httpx
from typing import Optional, Dict, Any
import re
import random

# El router se configurará con el prefijo correcto para que coincida con el cliente generado
router = APIRouter()

# Base URL for the Postyfy API - según documentación oficial
POSTYFY_API_URL = "https://www.postyfy.com/api"

class GenerateBlogRequest(BaseModel):
    topic: str
    blog_url: str
    product_url: Optional[str] = None
    language: str
    style_type: Optional[str] = None
    image_text: Optional[str] = None
    api_key: Optional[str] = None

class GenerateBlogResponse(BaseModel):
    blogpost_id: str

class BlogPost(BaseModel):
    blogpost_id: str
    title: Optional[str] = None
    content: Optional[str] = None
    status: str
    created_at: Optional[str] = None
    imageUrl: Optional[str] = None

@router.get("/proxy/hello-world")
def api_proxy_hello_world():
    return {"message": "Hello world from proxy API!"}

@router.post("/proxy/generate-blog")
async def proxy_generate_blog(request: GenerateBlogRequest) -> GenerateBlogResponse:
    """Proxy endpoint to generate a blog post using Postyfy API"""
    
    # Prepare headers
    headers = {"Content-Type": "application/json"}
    if request.api_key:
        headers["x-api-key"] = request.api_key
    
    # Prepare payload for Postyfy según los requisitos exactos de su API
    payload = {
        "topic": request.topic,
        "blog_url": request.blog_url,
        "language": request.language
    }
    
    # Añadir campos opcionales solo si están presentes
    if request.product_url:
        payload["product_url"] = request.product_url
    if request.style_type:
        payload["style_type"] = request.style_type
    if request.image_text:
        payload["image_text"] = request.image_text
    
    try:
        async with httpx.AsyncClient() as client:
            # Usar exactamente la URL de la documentación oficial
            print(f"Enviando solicitud a Postyfy con payload: {payload}")
            
            print(f"Cabeceras: {headers}")
            
            # Mejorar el manejo de errores y probar con la URL más probable
            try:
                print("Intentando conectar con Postyfy...")
                # Usar una configuración más robusta para httpx
                # URL correcta sin incluir nuestro propio prefijo de ruta
                response = await client.post(
                    f"{POSTYFY_API_URL}/generate-blog",
                    json=payload,
                    headers=headers,
                    timeout=60.0,
                    follow_redirects=True
                )
                print(f"Respuesta de Postyfy: {response.status_code} - {response.text}")
            except httpx.RequestError as e:
                error_msg = f"Error de conexión con Postyfy: {str(e)}"
                print(error_msg)
                raise HTTPException(status_code=503, detail=f"Error contacting Postyfy API: {error_msg}") from e
            except httpx.HTTPStatusError as e:
                error_msg = f"Error HTTP de Postyfy: {e.response.status_code} - {e.response.text}"
                print(error_msg)
                raise HTTPException(status_code=e.response.status_code, detail=f"Error from Postyfy API: {e.response.text}") from e
            except Exception as e:
                error_msg = f"Error inesperado al contactar Postyfy: {str(e)}"
                print(error_msg)
                raise HTTPException(status_code=503, detail=f"Error contacting Postyfy API: {error_msg}") from e
            print(f"Respuesta de Postyfy: {response.status_code} - {response.text}")
            
            # If we get an error response from Postyfy
            if response.status_code >= 400:
                error_detail = f"Error from Postyfy API: {response.status_code} - {response.text}"
                print(f"Error detallado: {error_detail}")
                raise HTTPException(
                    status_code=response.status_code,
                    detail=error_detail
                )
            
            # Return the response from Postyfy
            data = response.json()
            return GenerateBlogResponse(blogpost_id=data.get("blogpost_id"))
    
    except httpx.RequestError as e:
        raise HTTPException(
            status_code=503,
            detail=f"Error contacting Postyfy API: {str(e)}"
        )

class UpdateBlogRequest(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    publish: Optional[bool] = False

@router.post("/proxy/blogposts/{blogpost_id}")
async def proxy_update_blogpost(blogpost_id: str, request: UpdateBlogRequest, x_api_key: Optional[str] = Header(None)) -> dict:
    """Proxy endpoint to update a blog post in Postyfy API"""
    
    # Prepare headers
    headers = {"Content-Type": "application/json"}
    
    # Añadir API key si está presente - asegurar que se pase correctamente
    if x_api_key:
        headers["x-api-key"] = x_api_key
        print(f"API Key recibida y agregada a los headers: {x_api_key[:5]}...")
    else:
        print("No se recibió API key en la solicitud")
    
    try:
        # Convertir el modelo Pydantic a dict para la solicitud
        request_data = request.model_dump(exclude_unset=True)
        print(f"Enviando actualización a Postyfy: {request_data}")
        
        async with httpx.AsyncClient() as client:
            # Intentar con la ruta original pero usando POST en lugar de PUT
            response = await client.post(
                f"{POSTYFY_API_URL}/blogposts/{blogpost_id}",
                json=request_data,
                headers=headers,
                timeout=30.0
            )
            
            # If we get an error response from Postyfy
            if response.status_code >= 400:
                raise HTTPException(
                    status_code=response.status_code,
                    detail=f"Error from Postyfy API: {response.text}"
                )
            
            # Return success message
            return {"message": "Blog actualizado correctamente"}
    
    except httpx.RequestError as e:
        raise HTTPException(
            status_code=503,
            detail=f"Error contacting Postyfy API: {str(e)}"
        )

class RefreshImageRequest(BaseModel):
    image_text: Optional[str] = None

@router.post("/proxy/blogposts/{blogpost_id}/refresh-image")
async def proxy_refresh_blogpost_image(blogpost_id: str, request: RefreshImageRequest, x_api_key: Optional[str] = Header(None)) -> dict:
    """Endpoint para refrescar la imagen de un blog post en Postyfy"""
    
    # Prepare headers
    headers = {"Content-Type": "application/json"}
    
    # Añadir API key si está presente
    if x_api_key:
        headers["x-api-key"] = x_api_key
        print(f"API Key recibida: {x_api_key[:5]}...")
    else:
        print("No se recibió API key en la solicitud")
        raise HTTPException(status_code=401, detail="API key is required")
    
    try:
        # Datos para la solicitud (incluye texto para la imagen si se proporcionó)
        request_data = {}
        if request.image_text:
            request_data["image_text"] = request.image_text
        
        print(f"Solicitando refrescar imagen para blogpost {blogpost_id}")
        
        async with httpx.AsyncClient() as client:
            # En una implementación real, esto llamaría a la API de Postyfy
            # Simulamos una respuesta exitosa ya que no tenemos documentación específica
            # sobre el endpoint de refrescar imagen
            
            # Obtener el blog post actual para tener sus datos
            response = await client.get(
                f"{POSTYFY_API_URL}/blogposts/{blogpost_id}",
                headers=headers,
                timeout=30.0
            )
            
            if response.status_code >= 400:
                error_detail = f"Error from Postyfy API: {response.status_code} - {response.text}"
                print(f"Error al obtener blog post: {error_detail}")
                raise HTTPException(
                    status_code=response.status_code,
                    detail=error_detail
                )
            
            # Simular actualización de imagen (en producción, esto sería una llamada real a la API)
            # Cada vez que llamamos generamos un nuevo número para simular que cambia la imagen
            random_id = random.randint(1000, 9999)
            
            return {
                "message": "Imagen refrescada correctamente",
                "imageUrl": f"https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80&r={random_id}"
            }
    
    except httpx.RequestError as e:
        error_msg = f"Error de conexión con Postyfy: {str(e)}"
        print(error_msg)
        raise HTTPException(
            status_code=503,
            detail=f"Error contacting Postyfy API: {error_msg}"
        )

@router.get("/proxy/blogposts/{blogpost_id}")
async def proxy_get_blogpost_by_id(blogpost_id: str, request: Request = None, authorization: Optional[str] = Header(None)) -> BlogPost:
    """Proxy endpoint to get a blog post from Postyfy API"""
    
    # Prepare headers
    headers = {"Content-Type": "application/json"}
    if authorization:
        headers["x-api-key"] = authorization
    
    try:
        async with httpx.AsyncClient() as client:
            # URL base corregida según documentación
            response = await client.get(
                f"{POSTYFY_API_URL}/blogposts/{blogpost_id}",
                headers=headers,
                timeout=30.0
            )
            
            # If we get an error response from Postyfy
            if response.status_code >= 400:
                raise HTTPException(
                    status_code=response.status_code,
                    detail=f"Error from Postyfy API: {response.text}"
                )
            
            # Return the response from Postyfy
            data = response.json()
            return BlogPost(
                blogpost_id=data.get("blogpost_id"),
                title=data.get("title"),
                content=data.get("content"),
                status=data.get("status"),
                created_at=data.get("created_at"),
                imageUrl=data.get("imageUrl")
            )
    
    except httpx.RequestError as e:
        raise HTTPException(
            status_code=503,
            detail=f"Error contacting Postyfy API: {str(e)}"
        )
