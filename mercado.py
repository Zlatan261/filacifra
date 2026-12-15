from pathlib import Path
w=[22,14,8,25,10,11,10]
rows="""Presupuestos FDM por lote|5355555|Consumibles y pedidos repetidos
Corte láser|4354545|Variedad de equipos y materiales
Velas|4454545|Kits y recetas
Crochet|4453545|Precio sensible al tiempo
Tortas|4344445|Recetas y unidades locales
Etsy|5244255|Comisiones variables
eBay|5144255|Tablas por categoría
PayPal|5143255|Reglas por país
Tarifa freelance|4254555|Plantillas y contratos
Margen|5153555|Consulta genérica
ROI|5134355|Múltiples sectores
Facturas|5134254|Normativa fiscal
QR|5152555|Canva y Adobe
Compresión|5132554|Baja intención de compra
Resina|4353545|Búsqueda ambigua""".splitlines()
out=['# Selección de mercado · 15/12/2026','Escala favorable de 1 a 5. Pesos en el encabezado. Total sobre 100 = suma de nota × peso / 5. Juicio comercial propio, sin mediciones de volumen ni dificultad SEO.','Nicho|Demanda 22|Menor competencia 14|Facilidad 8|Monetización 25|Mantenimiento 10|Escala 11|Costo 10|Total|Motivo','---|'*9+'---']
for row in rows:
 a,b,c=row.split('|')
 out.append('|'.join([a,*b,str(sum(x*int(y) for x,y in zip(w,b))/5),c]))
Path('Mercado.md').write_text('\n'.join(out)+'\n\n## Autocompletado de Google, primeras sugerencias por consulta\n\n'+''.join('- '+x for x in Path('consultas.txt').read_text().splitlines(True)))
print(max(out[4:],key=lambda x:float(x.split('|')[-2])))
