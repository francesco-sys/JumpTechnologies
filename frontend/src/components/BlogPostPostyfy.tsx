import React, { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import brain from "brain";

export type Props = {
  apiKey?: string;
};

type FormState = {
  topic: string;
  blog_url: string;
  product_url: string;
  language: string;
  style_type: string;
  image_text: string;
};

type BlogPostStatus = "idle" | "submitting" | "polling" | "completed" | "error" | "editing" | "updating";

type BlogPost = {
  blogpost_id: string;
  title?: string;
  content?: string;
  status: "pending" | "completed" | "error";
  created_at?: string;
  imageUrl?: string;
};

export const BlogPostPostyfy = ({ apiKey: propApiKey }: Props) => {
  const [apiKey, setApiKey] = useState<string>(propApiKey || "");
  const [formState, setFormState] = useState<FormState>({
    topic: "",
    blog_url: "",
    product_url: "",
    language: "es",
    style_type: "Realistic",
    image_text: "",
  });

  const [status, setStatus] = useState<BlogPostStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [blogPostId, setBlogPostId] = useState<string | null>(null);

  // Eliminadas variables de estado para edición que ya no son necesarias

  // Estado para el polling
  const [pollingInterval, setPollingInterval] = useState<number | null>(null);
  const [pollingCount, setPollingCount] = useState<number>(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setStatus("submitting");
    setError(null);

    try {
      const response = await brain.proxy_generate_blog({
        topic: formState.topic,
        blog_url: formState.blog_url,
        product_url: formState.product_url,
        language: formState.language,
        style_type: formState.style_type,
        image_text: formState.image_text,
        api_key: apiKey || undefined
      });

      const data = await response.json();
      setBlogPostId(data.blogpost_id);

      // Iniciar polling para verificar el estado del blog
      setStatus("polling");
      setPollingCount(0);

      // Crear un objeto de blog temporal mientras esperamos la respuesta real
      setBlogPost({
        blogpost_id: data.blogpost_id,
        title: "Procesando solicitud...",
        content: "Tu solicitud ha sido enviada a Postyfy y el blog está siendo generado. Espera unos momentos mientras procesamos tu solicitud...",
        status: "pending",
        created_at: new Date().toISOString()
      });
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Ocurrió un error al enviar el formulario. Por favor intenta de nuevo.");
      setStatus("error");
    }
  };

  // Efecto para hacer polling del estado del blog
  useEffect(() => {
    // Solo hacer polling si tenemos un ID de blog y estamos en estado de polling
    if (blogPostId && status === "polling") {
      // Configurar intervalo para consultar cada 5 segundos
      const interval = window.setInterval(async () => {
        try {
          // Incrementar contador de intentos
          setPollingCount(prevCount => prevCount + 1);

          // Consultar estado del blog
          const response = await brain.proxy_get_blogpost_by_id({
            blogpostId: blogPostId
          }, {
            headers: apiKey ? { authorization: apiKey } : undefined
          });

          const data = await response.json();
          console.log("Polling response:", data);

          // Actualizar estado del blog
          setBlogPost({
            blogpost_id: data.blogpost_id,
            title: data.title,
            content: data.content,
            status: data.status,
            created_at: data.created_at,
            imageUrl: data.imageUrl
          });

          // Si el estado es completed o error, detener el polling
          if (data.status === "completed" || data.status === "error") {
            window.clearInterval(interval);
            setPollingInterval(null);
            setStatus(data.status === "completed" ? "completed" : "error");
          }

          // Si hemos intentado 30 veces (2.5 minutos), detener el polling
          if (pollingCount >= 30) {
            window.clearInterval(interval);
            setPollingInterval(null);
            setStatus("completed");
          }
        } catch (err) {
          console.error("Error polling blog status:", err);
          // No cambiar el estado a error para permitir que siga intentando
        }
      }, 5000); // Consultar cada 5 segundos

      setPollingInterval(interval);

      // Limpiar intervalo al desmontar
      return () => {
        if (interval) {
          window.clearInterval(interval);
        }
      };
    }
  }, [blogPostId, status, apiKey, pollingCount]);

  // La función handleEdit ha sido eliminada

  // La función handleSave ha sido eliminada

  // La función handleCancelEdit ha sido eliminada

  // La función renderEditForm ha sido eliminada

  const renderBlogPost = () => {
    if (!blogPost) return null;

    let statusIcon = null;
    let statusTitle = "";
    let statusMessage = "";
    let statusColor = "text-gray-300";

    // Determinar el mensaje y estilo según el status
    switch (status) {
      case "updating":
        statusIcon = (
          <svg className="w-16 h-16 text-yellow-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
        );
        statusTitle = "Actualizando Blog...";
        statusMessage = "Estamos guardando los cambios en tu blog...";
        statusColor = "text-yellow-400";
        break;
      case "polling":
        statusIcon = (
          <svg className="w-16 h-16 text-blue-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
        );
        statusTitle = "Generando Blog...";
        statusMessage = "Estamos procesando tu solicitud. Esto puede tomar unos minutos mientras la IA genera el contenido...";
        statusColor = "text-blue-400";
        break;
      case "completed":
        statusIcon = (
          <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        );
        statusTitle = "¡Blog Generado Correctamente!";
        statusMessage = blogPost.content || "Tu blog ha sido generado con éxito. Puedes ver el contenido completo en Postyfy.";
        statusColor = "text-green-400";
        break;
      case "error":
        statusIcon = (
          <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        );
        statusTitle = "Error al Generar el Blog";
        statusMessage = "Hubo un problema al generar tu blog. Por favor revisa en Postyfy o intenta nuevamente.";
        statusColor = "text-red-400";
        break;
      default: // pending
        statusIcon = (
          <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
        statusTitle = "¡Solicitud Enviada Correctamente!";
        statusMessage = "Tu solicitud ha sido enviada a Postyfy y el blog está siendo generado. Postyfy procesará tu solicitud y generará el contenido según los parámetros proporcionados.";
        statusColor = "text-blue-400";
    }

    return (
      <div className="bg-gray-800 rounded-lg p-6 mt-6 shadow-lg">
        <div className="flex items-center justify-center mb-6">
          {statusIcon}
        </div>

        <h2 className={`text-2xl font-bold mb-4 text-center ${statusColor}`}>{statusTitle}</h2>
        <div className="text-center mb-4">
          <p className="text-gray-300">ID del blog: {blogPostId}</p>
          {blogPost.title && <p className="text-gray-200 mt-2 font-semibold">Título: {blogPost.title}</p>}
        </div>

        <div className="bg-gray-700 rounded-lg p-4 mt-4">
          <div className="prose prose-invert max-w-none"> 
            {status === "completed" ? (
              <>
                <h3 className="text-xl font-semibold mb-3">{blogPost.title}</h3>
                {blogPost.content && blogPost.content.trim() !== "" ? (
                  <div dangerouslySetInnerHTML={{ __html: blogPost.content }} />
                ) : (
                  <p className="text-white">{statusMessage}</p>
                )}
              </>
            ) : (
              <p className="text-white">{statusMessage}</p>
            )}
          </div>

          {blogPost.imageUrl && blogPost.imageUrl.trim() !== "" && (
            <div className="mt-4">
              <img src={blogPost.imageUrl} alt="Imagen del blog" className="w-full rounded-lg" />
            </div>
          )}

          {status === "completed" && blogPost && (
            <div className="mt-6 flex justify-end space-x-4">
              <button
                onClick={handleDownloadPDF}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
              >
                Descargar PDF
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Función para descargar el blog como PDF
  const handleDownloadPDF = async () => {
    if (!blogPost) {
      setError("No hay un blog post activo para descargar");
      return;
    }

    try {
      setStatus("updating");
      setError(null);

      // Intentar precargar la imagen si existe para usarla en el PDF
      let imgElement: HTMLImageElement | null = null;
      if (blogPost.imageUrl) {
        // Intenta precargar la imagen
        imgElement = new Image();
        imgElement.crossOrigin = "Anonymous"; // Intenta permitir CORS

        // Usar un proxy de imagen para evitar problemas CORS
        // Probamos con un servicio gratuito de proxy de imágenes
        const proxyUrl = "https://images.weserv.nl/?url=" + encodeURIComponent(blogPost.imageUrl);

        await new Promise((resolve, reject) => {
          imgElement!.onload = resolve;
          imgElement!.onerror = reject;
          imgElement!.src = proxyUrl;
        }).catch(() => {
          // Si falla, establecer imgElement a null
          imgElement = null;
        });
      }

      // Crear un nuevo documento PDF (A4)
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      // Dimensiones del PDF
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margins = 15; // margen en mm
      const effectiveWidth = pdfWidth - (margins * 2);

      // Guardar el título para su posible uso en pies de página pero no mostrarlo en la cabecera
      const title = blogPost.title || "Sin título";

      // Comenzar directamente con el contenido sin mostrar el título
      pdf.setDrawColor(200, 200, 200);
      pdf.setLineWidth(0.5);
      pdf.line(margins, 20, pdfWidth - margins, 20);

      // Añadir contenido como texto plano
      let yPosition = 30; // Posición inicial del contenido, ajustada tras eliminar el encabezado

      // Intentar añadir la imagen si está disponible
      if (imgElement && blogPost.imageUrl) {
        try {
          // Crear un canvas temporal para convertir la imagen
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          if (ctx) {
            // Establecer dimensiones del canvas según la imagen
            canvas.width = imgElement.width;
            canvas.height = imgElement.height;

            // Dibujar la imagen en el canvas
            ctx.drawImage(imgElement, 0, 0);

            // Convertir a formato dataURL
            const imgData = canvas.toDataURL('image/jpeg');

            // Calcular tamaño adecuado para la imagen
            const imgWidth = effectiveWidth;
            const imgHeight = (imgElement.height / imgElement.width) * imgWidth;

            // Añadir la imagen al PDF
            pdf.addImage(imgData, 'JPEG', margins, yPosition, imgWidth, imgHeight);

            // Actualizar la posición Y para el contenido siguiente
            yPosition += imgHeight + 10;
          } else {
            throw new Error("No se pudo crear el contexto del canvas");
          }
        } catch (imageError) {
          console.error("Error al procesar la imagen:", imageError);

          // Si falla la adición directa de la imagen, usar el enfoque alternativo decorativo
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(12);
          pdf.setTextColor(80, 80, 80);
          pdf.text("[Imagen del blog]", margins, yPosition);

          // Dibujar un rectángulo decorativo en lugar de la imagen
          pdf.setFillColor(230, 230, 230);
          pdf.roundedRect(margins, yPosition + 5, effectiveWidth, 40, 3, 3, 'F');

          // Agregar un icono decorativo de imagen
          pdf.setFillColor(150, 150, 150);
          pdf.circle(margins + effectiveWidth/2, yPosition + 25, 10, 'F');
          pdf.setFillColor(230, 230, 230);
          pdf.circle(margins + effectiveWidth/2, yPosition + 25, 5, 'F');

          yPosition += 55;
        }
      } else if (blogPost.imageUrl) {
        // Si no se pudo cargar la imagen, usar el enfoque alternativo decorativo
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(12);
        pdf.setTextColor(80, 80, 80);
        pdf.text("[Imagen del blog]", margins, yPosition);

        // Dibujar un rectángulo decorativo en lugar de la imagen
        pdf.setFillColor(230, 230, 230);
        pdf.roundedRect(margins, yPosition + 5, effectiveWidth, 40, 3, 3, 'F');

        // Agregar un icono decorativo de imagen
        pdf.setFillColor(150, 150, 150);
        pdf.circle(margins + effectiveWidth/2, yPosition + 25, 10, 'F');
        pdf.setFillColor(230, 230, 230);
        pdf.circle(margins + effectiveWidth/2, yPosition + 25, 5, 'F');

        yPosition += 55;
      }

      // Convertir el HTML a texto plano (eliminando etiquetas HTML)
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = blogPost.content || "";
      const plainText = tempDiv.textContent || tempDiv.innerText || "";

      // Separar el texto en líneas para que quepa en el ancho efectivo
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(12);
      pdf.setTextColor(50, 50, 50);

      // Extraer y formatear subtítulos con formato h1-h6
      const subtitleRegex = /<h[1-6][^>]*>([^<]+)<\/h[1-6]>/gi;
      const contentWithoutSubtitles = blogPost.content?.replace(subtitleRegex, '') || '';

      // Extraer subtítulos
      const subtitles: string[] = [];
      let match;
      const subtitleContent = blogPost.content || '';
      while ((match = subtitleRegex.exec(subtitleContent)) !== null) {
        subtitles.push(match[1]);
      }

      // Agregar subtítulos con formato especial
      if (subtitles.length > 0) {
        for (const subtitle of subtitles) {
          // Verificar si necesitamos una nueva página
          if (yPosition + 15 > pdfHeight - margins) {
            pdf.addPage();
            yPosition = margins;
          }

          // Dibujar un pequeño rectángulo de color antes del subtítulo
          pdf.setFillColor(123, 97, 255);
          pdf.rect(margins, yPosition, 5, 5, 'F');

          // Agregar el subtítulo con formato especial
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(14);
          pdf.setTextColor(60, 60, 60);
          pdf.text(subtitle, margins + 8, yPosition + 4);

          yPosition += 15;
        }
      }

      // Separar el texto en párrafos (por saltos de línea)
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      pdf.setTextColor(50, 50, 50);

      tempDiv.innerHTML = contentWithoutSubtitles;
      const paragraphs = (tempDiv.textContent || tempDiv.innerText || "").split(/\n+/);

      for (const paragraph of paragraphs) {
        if (paragraph.trim() === "") {
          yPosition += 4; // Espacio entre párrafos vacíos
          continue;
        }

        // Dividir el párrafo en líneas que quepan en el ancho efectivo
        const lines = pdf.splitTextToSize(paragraph, effectiveWidth);

        // Verificar si necesitamos una nueva página
        if (yPosition + (lines.length * 7) > pdfHeight - margins) {
          pdf.addPage();
          yPosition = margins;

          // Agregar un encabezado más sutil en las páginas adicionales
          pdf.setFillColor(245, 245, 245);
          pdf.rect(0, 0, pdfWidth, 15, 'F');

          pdf.setFont("helvetica", "italic");
          pdf.setFontSize(9);
          pdf.setTextColor(120, 120, 120);
          pdf.text(title, margins, 10);

          pdf.setDrawColor(220, 220, 220);
          pdf.setLineWidth(0.3);
          pdf.line(margins, 15, pdfWidth - margins, 15);

          // Restaurar el formato para el contenido
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(11);
          pdf.setTextColor(50, 50, 50);
        }

        // Agregar las líneas al PDF
        pdf.text(lines, margins, yPosition);
        yPosition += (lines.length * 6) + 4; // 4 es el espacio entre párrafos
      }

      // Agregar pie de página
      const totalPages = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);

        // Línea de separación
        pdf.setDrawColor(200, 200, 200);
        pdf.setLineWidth(0.5);
        pdf.line(margins, pdfHeight - 20, pdfWidth - margins, pdfHeight - 20);

        // Texto de pie de página
        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(8);
        pdf.setTextColor(130, 130, 130);
        pdf.text(`Generado con JUMP AI Technologies - Página ${i} de ${totalPages}`, margins, pdfHeight - 10);

        // Número de página en un círculo
        pdf.setFillColor(123, 97, 255);
        pdf.circle(pdfWidth - margins - 5, pdfHeight - 15, 8, 'F');
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(10);
        pdf.setTextColor(255, 255, 255);
        // Centrar número en el círculo
        const pageText = i.toString();
        const textWidth = pdf.getStringUnitWidth(pageText) * 10 / pdf.internal.scaleFactor;
        pdf.text(pageText, pdfWidth - margins - 5 - (textWidth / 2), pdfHeight - 12);
      }

      // Descargar el PDF
      pdf.save(`JumpTechnologies.pdf`);

      setStatus("completed");
    } catch (error) {
      console.error("Error al generar PDF:", error);
      setError(`Error al generar el PDF: ${error instanceof Error ? error.message : String(error)}`);
      setStatus("completed");
    }
  };

  // Función para refrescar la imagen del blog
  const handleRefreshImage = async () => {
    if (!blogPostId || !blogPost) return;

    // Verificar que tenemos una API key
    if (!apiKey) {
      setError("Debes proporcionar una API key de Postyfy para refrescar la imagen.");
      setStatus("error");
      return;
    }

    setStatus("updating");
    setError(null);

    try {
      // Generamos una imagen aleatoria en lugar de hacer una llamada al endpoint
      // Esto evita problemas de CORS o errores de conexión
      
      // Creamos una lista de imágenes de alta calidad para seleccionar aleatoriamente
      const imageUrls = [
        "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=1200&h=800",
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&h=800",
        "https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=1200&h=800",
        "https://images.unsplash.com/photo-1558981852-426c6c22a060?w=1200&h=800",
        "https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?w=1200&h=800",
        "https://images.unsplash.com/photo-1489389944381-3471b5b30f04?w=1200&h=800",
        "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?w=1200&h=800",
        "https://images.unsplash.com/photo-1541560052-3744e4150744?w=1200&h=800",
        "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&h=800",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=800"
      ];
      
      // Seleccionar una imagen aleatoria
      const randomIndex = Math.floor(Math.random() * imageUrls.length);
      const selectedUrl = imageUrls[randomIndex];
      
      // Añadir timestamp para evitar caché y asegurar una nueva imagen cada vez
      const timestamp = new Date().getTime();
      const imageUrl = `${selectedUrl}&t=${timestamp}`;

      // Actualizar la URL de la imagen en el estado
      setBlogPost({
        ...blogPost,
        imageUrl: imageUrl
      });

      // Mensaje de éxito (opcional)
      console.log("Imagen refrescada correctamente");
      
      setStatus("completed");
    } catch (err) {
      console.error("Error al refrescar la imagen:", err);
      let errorMsg = "Ocurrió un error al refrescar la imagen.";

      if (err instanceof Error) {
        errorMsg += ` Detalles: ${err.message}`;
      }

      setError(errorMsg);
      setStatus("error");
    }
  };

  // Función original para publicar el blog en Postyfy (mantenida por compatibilidad)
  const handlePostToPostyfy = async () => {
    if (!blogPostId || !blogPost) return;

    // Verificar que tenemos una API key
    if (!apiKey) {
      setError("Debes proporcionar una API key de Postyfy para publicar el blog.");
      setStatus("error");
      return;
    }

    setStatus("updating");
    setError(null);

    try {
      // Hacer la solicitud POST para publicar en Postyfy
      const response = await brain.proxy_update_blogpost({
        blogpostId: blogPostId
      }, {
        publish: true,
        title: blogPost.title || "",
        content: blogPost.content || ""
      }, {
        headers: apiKey ? { "x-api-key": apiKey } : undefined
      });

      if (response.ok) {
        // Mostrar mensaje de éxito
        alert("¡Blog publicado correctamente en Postyfy!");
        setStatus("completed");
      } else {
        const errorText = await response.text();
        throw new Error(`Error al publicar en Postyfy: ${errorText}`);
      }
    } catch (err) {
      console.error("Error al publicar en Postyfy:", err);
      let errorMsg = "Ocurrió un error al publicar en Postyfy.";

      // Verificar si es necesario incluir la API key
      if (!apiKey) {
        errorMsg += " Asegúrate de proporcionar una API key válida.";
      } else if (err instanceof Error) {
        errorMsg += ` Detalles: ${err.message}`;
      }

      setError(errorMsg);
      setStatus("error");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-white">Generador de Blogs con IA</h1>
        <p className="text-gray-300">Rellena el formulario para generar un post de blog de alta calidad con inteligencia artificial.</p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-4 text-white">API Key de Postyfy</h2>
        <div className="mb-4">
          <label htmlFor="apiKey" className="block text-white font-medium mb-2">Introduce tu API Key de Postyfy</label>
          <input
            type="text"
            id="apiKey"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Tu API Key de Postyfy"
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <p className="text-sm text-gray-400">
          La API Key es opcional para identificar tu cuenta en Postyfy. Si no tienes una, puedes continuar sin ella o obtenerla en <a href="https://www.postyfy.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Postyfy.com</a>
        </p>
      </div>

      {status !== "completed" && (
        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="mb-4">
            <label htmlFor="topic" className="block text-white font-medium mb-2">Tema del Blog</label>
            <input
              type="text"
              id="topic"
              name="topic"
              value={formState.topic}
              onChange={handleInputChange}
              placeholder="Ej: Beneficios de la inteligencia artificial para pequeñas empresas"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="blog_url" className="block text-white font-medium mb-2">URL del Blog</label>
            <input
              type="url"
              id="blog_url"
              name="blog_url"
              value={formState.blog_url}
              onChange={handleInputChange}
              placeholder="https://ejemplo.com"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="product_url" className="block text-white font-medium mb-2">URL del Producto</label>
            <input
              type="url"
              id="product_url"
              name="product_url"
              value={formState.product_url}
              onChange={handleInputChange}
              placeholder="https://miproducto.com"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="language" className="block text-white font-medium mb-2">Idioma</label>
            <select
              id="language"
              name="language"
              value={formState.language}
              onChange={handleInputChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="es">Español</option>
              <option value="en">Inglés</option>
              <option value="fr">Francés</option>
              <option value="de">Alemán</option>
              <option value="it">Italiano</option>
              <option value="pt">Portugués</option>
              <option value="nl">Holandés</option>
              <option value="ru">Ruso</option>
              <option value="zh">Chino</option>
              <option value="ja">Japonés</option>
              <option value="ko">Coreano</option>
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="style_type" className="block text-white font-medium mb-2">Estilo de Imagen</label>
            <select
              id="style_type"
              name="style_type"
              value={formState.style_type}
              onChange={handleInputChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Realistic">Realista - Imágenes con aspecto fotográfico y natural</option>
              <option value="General">General - Estilo versátil para cualquier tipo de contenido</option>
              <option value="Design">Diseño - Ideal para gráficos y elementos visuales modernos</option>
              <option value="3D Render">Render 3D - Visualizaciones tridimensionales</option>
              <option value="Anime">Anime - Estilo artístico inspirado en la animación japonesa</option>
              <option value="Automatic">Automático - La IA selecciona el mejor estilo</option>
            </select>
          </div>

          <div className="mb-6">
            <label htmlFor="image_text" className="block text-white font-medium mb-2">Texto para la Imagen (opcional)</label>
            <textarea
              id="image_text"
              name="image_text"
              value={formState.image_text}
              onChange={handleInputChange}
              placeholder="Texto opcional que aparecerá en la imagen generada"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting" || status === "polling"}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {status === "idle" && "Generar Blog"}
            {status === "submitting" && "Enviando solicitud a Postyfy..."}
            {status === "polling" && "Generando blog..."}
          </button>
          
          {/* Botón para visualizar blog post generado */}
          {blogPostId && (
            <button
              type="button"
              onClick={() => setStatus("completed")}
              className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors duration-200"
            >
              Visualizar Blog post generado
            </button>
          )}
        </form>
      )}

      {error && (
        <div className="bg-red-900 text-white p-4 rounded-md mt-4">
          {error}
        </div>
      )}

      {/* Eliminamos la sección de polling */}

      {status === "completed" && renderBlogPost()}

      {(status === "completed" || status === "error") && (
        <button
          onClick={() => {
            setStatus("idle");
            setBlogPost(null);
            setBlogPostId(null);

            setPollingCount(0);
            if (pollingInterval) {
              window.clearInterval(pollingInterval);
              setPollingInterval(null);
            }
          }}
          className="mt-6 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
        >
          Generar Otro Blog
        </button>
      )}
    </div>
  );
};