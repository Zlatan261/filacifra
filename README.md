# FilaCifra

[Calculadora](https://filacifra.santiago-serio26.chatgpt.site/) · [Guía](https://filacifra.santiago-serio26.chatgpt.site/precio-impresion-3d/) · [English](https://filacifra.santiago-serio26.chatgpt.site/en/)

Cotización FDM local por lote. Marca con capas apiladas, carrete vectorial, azul tinta #112A48, azul #165EDA y menta #6CE8CA. Tipografía system-ui y cifras tabulares. El importe que recibe el cliente excluye el desglose interno.

## Operación

Python 3.10+ genera páginas, alternancias de idioma, sitemap y robots con python3 build.py. Node 24 y npm ci --ignore-scripts instalan únicamente el entorno de pruebas. Ejecutar node test.mjs y luego de publicar python3 audit.py. El segundo compara el contenido remoto con dist y detecta rutas rotas, archivos de 50 kB o más (200 kB para las dos capturas de la demo) y tipos de módulos incorrectos. GitHub Actions ejecutará la prueba por push y la auditoría semanal solo en repositorio público. El flujo no despliega ni requiere secretos. Sitio estático en Sites con manifiesto .openai/hosting.json. Cada cambio requiere guardar y desplegar una versión del commit en Sites, verificar estado y repetir auditoría. No subir tokens ni el producto comercial al repositorio.

Los archivos fuente JS, CSS y el logotipo viven en dist. build.py regenera los demás archivos. origin.txt fija el origen público sin barra final. El enlace público de FilaCifra Log está en build.py. Para desactivar la oferta, cambiar el valor predeterminado a cadena vacía y regenerar el sitio. Si cambia el precio o la URL, actualizar los textos y las pruebas. El producto de pago permanece fuera del repositorio. Verificar la entrega mediante una compra de prueba del proveedor.

## Modelo

Intentos esperados = cantidad / (1 − probabilidad de fallo). Cada intento consume material, energía y desgaste completos. Mano de obra y extras se pagan una sola vez. Precio = costo / (1 − comisión − margen), redondeado hacia arriba a centavos. El unitario es orientativo. Sin impuestos ni conversión de moneda. No subir archivos ni ingresar datos personales. Una sola cotización por navegador bajo fila1. Borrar datos del sitio para eliminarla. Sin bibliotecas en producción. Las tarifas y materiales los carga el usuario.

## Verificación pública

[Control en GitHub Actions](https://github.com/Zlatan261/filacifra/actions/workflows/control.yml) ejecuta las pruebas locales con cada push. La ejecución manual y la de los martes a las 11:23 UTC también comparan los archivos de producción y ejecutan browser.mjs en Chrome del runner. La comparación HTML excluye el script de detección de Cloudflare cuando el proveedor lo agrega. Se comprueban dos tamaños de pantalla, validación, persistencia, portapapeles e impresión PDF con datos de ejemplo. Si cambia el origen, verificar el destino antes de ejecutar estas pruebas. GitHub puede suspender las tareas programadas después de 60 días sin actividad en repositorios públicos.
